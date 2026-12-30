import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import {
  getDb,
  saveDb,
  hashPassword,
  verifyPassword,
  createId,
  addNotification,
  addAuditLog,
  sanitizeUser,
} from './db.mjs';
import {
  fetchLiveWeather,
  computeGrowthAndYield,
  runVisionAnalysis,
  recommendSchemes,
} from './engines.mjs';
import { retrieveRelevantChunks } from './knowledgeBase.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Load .env without external deps
function loadEnvFile() {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !(key in process.env)) process.env[key] = val;
  }
}
loadEnvFile();

const PORT = Number(process.env.CHAT_API_PORT || 5174);
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.createHash('sha256').update(`dhaan-local-${rootDir}`).digest('hex');

const revokedTokens = new Set();

function signToken(payload) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + 1000 * 60 * 60 * 12 })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');
  return `${header}.${body}.${sig}`;
}

function verifyToken(token) {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expected = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (!payload.exp || Date.now() > payload.exp) return null;
    return payload;
  } catch {
    return null;
  }
}

function getAuthToken(req) {
  const auth = req.headers.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7).trim();
  const cookies = (req.headers.cookie || '').split(';').map((c) => c.trim());
  for (const c of cookies) {
    if (c.startsWith('dhaan_token=')) return decodeURIComponent(c.slice(12));
  }
  return null;
}

function getAuthUser(req) {
  const token = getAuthToken(req);
  const payload = verifyToken(token);
  if (!payload) return null;
  const db = getDb();
  const user = db.users.find((u) => u.id === payload.userId && u.status === 'Active');
  return user || null;
}

function requireRole(req, res, allowedRoles) {
  const user = getAuthUser(req);
  if (!user) {
    sendJson(res, 401, { error: 'Authentication required. Please sign in.' });
    return null;
  }
  if (!allowedRoles.includes(user.role)) {
    sendJson(res, 403, { error: 'Forbidden: insufficient role permissions for this resource.' });
    return null;
  }
  return user;
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

function readJsonBody(req, maxBytes = 6_000_000) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > maxBytes) {
        reject(new Error('Request payload exceeds size limit.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('Invalid JSON payload.'));
      }
    });
    req.on('error', reject);
  });
}

function getAccessibleFarms(db, user) {
  if (user.role === 'admin' || user.role === 'gov_officer') return db.farms;
  if (user.role === 'farm_assistant') {
    const allowed = new Set(user.assignedFarmIds || []);
    return db.farms.filter((f) => allowed.has(f.id));
  }
  return db.farms.filter((f) => f.ownerUserId === user.id);
}

// Chatbot helpers (preserved RAG engine)
function getAiProvider() {
  if (process.env.GEMINI_API_KEY) return 'gemini';
  if (process.env.OPENAI_API_KEY) return 'openai';
  return null;
}

async function callChatLLM(provider, systemPrompt, messages) {
  if (provider === 'gemini') {
    const model = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
    const contents = messages.slice(-10).map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: String(m.content || '') }],
    }));
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        process.env.GEMINI_API_KEY
      )}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.25, maxOutputTokens: 600 },
        }),
      }
    );
    if (!res.ok) throw new Error(`Gemini API error (${res.status})`);
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim() || '';
  }
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        ...messages.slice(-10).map((m) => ({ role: m.role, content: String(m.content || '') })),
      ],
      temperature: 0.25,
      max_tokens: 600,
    }),
  });
  if (!res.ok) throw new Error(`OpenAI API error (${res.status})`);
  const data = await res.json();
  return data?.choices?.[0]?.message?.content?.trim() || '';
}

const USER_ROLES = ['owner_farmer', 'renter_farmer', 'farm_assistant'];

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const p = url.pathname;
  const method = req.method || 'GET';
  const db = getDb();

  try {
    // ─────────────────────────────────────────────
    // HEALTH & CHATBOT RAG
    // ─────────────────────────────────────────────
    if (method === 'GET' && p === '/api/health') {
      const provider = getAiProvider();
      return sendJson(res, 200, {
        ok: true,
        configured: Boolean(provider),
        provider: provider || 'none',
        database: 'dhaan-json-persistent',
      });
    }

    if (method === 'POST' && p === '/api/chat') {
      const body = await readJsonBody(req);
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const language = body.language === 'hi' ? 'hi' : 'en';
      const lastUser = [...messages].reverse().find((m) => m.role === 'user');
      if (!lastUser?.content?.trim()) return sendJson(res, 400, { error: 'Message is required.' });

      const query = messages.filter((m) => m.role === 'user').slice(-3).map((m) => m.content).join(' ');
      const chunks = retrieveRelevantChunks(query, 3);
      const seenLinks = new Set();
      const links = [];
      for (const c of chunks) {
        for (const l of c.links || []) {
          if (!seenLinks.has(l.url)) {
            seenLinks.add(l.url);
            links.push(l);
          }
        }
      }
      const sources = chunks.map((c) => ({ title: c.title, source: c.source }));
      const provider = getAiProvider();
      if (!provider) {
        return sendJson(res, 503, {
          configured: false,
          error:
            language === 'hi'
              ? 'इस सर्वर पर अभी कोई लाइव AI API कुंजी (GEMINI_API_KEY या OPENAI_API_KEY) कॉन्फ़िगर नहीं है। सत्यापित आधिकारिक जानकारी और लिंक नीचे दिए गए हैं।'
              : 'Live AI generation requires GEMINI_API_KEY or OPENAI_API_KEY in .env on the server. Verified official resources matching your question are shown below.',
          sources,
          links: links.slice(0, 4),
          retrievedSnippets: chunks.map((c) => ({ title: c.title, content: c.content })),
        });
      }

      const sysPrompt = `You are DHAAN AI Assistant for Indian farmers supporting BOTH PMFBY (yield-based) and RWBCIS (weather-index-based). ${
        language === 'hi' ? 'Respond in clear Hindi (Devanagari).' : 'Respond in clear, simple English.'
      } Ground answers ONLY in these verified official sources. Do not assume RWBCIS is notified in every district/crop; ask follow-up questions one at a time (State -> District -> Crop -> Season) when a farmer reports crop damage or asks about availability. Never promise that rainfall or weather damage automatically qualifies for a claim without checking applicable notified triggers/term sheets and policy conditions. Always mention Helpline 14447 for urgent loss/human help.\n\n${chunks
        .map((c, i) => `[Source ${i + 1}: ${c.title} - ${c.source}]\n${c.content}`)
        .join('\n\n')}`;

      const reply = await callChatLLM(provider, sysPrompt, messages);
      return sendJson(res, 200, { configured: true, provider, reply, sources, links: links.slice(0, 4) });
    }

    // ─────────────────────────────────────────────
    // PUBLIC INSURANCE SCHEMES & RECOMMENDER
    // ─────────────────────────────────────────────
    if (method === 'GET' && p === '/api/schemes') {
      return sendJson(res, 200, { schemes: db.insuranceSchemes });
    }

    if (method === 'POST' && p === '/api/schemes/recommend') {
      const body = await readJsonBody(req);
      const recommended = recommendSchemes({
        schemes: db.insuranceSchemes,
        state: body.state,
        crop: body.crop,
        farmerCategory: body.farmerCategory,
        areaHa: body.areaHa,
        season: body.season,
      });
      return sendJson(res, 200, { recommendations: recommended });
    }

    // ─────────────────────────────────────────────
    // UNIFIED AUTHENTICATION
    // ─────────────────────────────────────────────
    if (method === 'POST' && p === '/api/auth/register') {
      const body = await readJsonBody(req);
      const { name, email, username, password, role, phone, state, district, village } = body;
      if (!name?.trim() || !email?.trim() || !password || String(password).length < 6) {
        return sendJson(res, 400, { error: 'Name, valid email, and password (min 6 chars) are required.' });
      }
      const allowedRegRole = ['owner_farmer', 'renter_farmer', 'farm_assistant'].includes(role)
        ? role
        : 'owner_farmer';
      const emailNorm = email.trim().toLowerCase();
      if (db.users.some((u) => u.email.toLowerCase() === emailNorm)) {
        return sendJson(res, 409, { error: 'An account with this email already exists.' });
      }
      const newUser = {
        id: createId('USR'),
        name: name.trim(),
        email: emailNorm,
        username: (username || emailNorm.split('@')[0]).trim(),
        passwordHash: hashPassword(password),
        role: allowedRegRole,
        portal: 'user',
        phone: phone?.trim() || '',
        state: state || 'Madhya Pradesh',
        district: district || '',
        village: village || '',
        verified: false,
        status: 'Active',
        assignedFarmIds: [],
        createdAt: new Date().toISOString(),
      };
      db.users.push(newUser);
      if (allowedRegRole !== 'farm_assistant') {
        db.farmerProfiles.push({
          userId: newUser.id,
          farmerId: `DHN-F-${Math.floor(10000 + Math.random() * 89999)}`,
          category: allowedRegRole === 'renter_farmer' ? 'Tenant / Sharecropper' : 'Owner Farmer',
          aadhaarMasked: 'Not Provided',
          bankName: 'Not Provided',
          accountMasked: 'Not Provided',
          ifsc: '',
          kycStatus: 'Pending Verification',
          address: [village, district, state].filter(Boolean).join(', '),
        });
      }
      addNotification(newUser.id, 'Welcome to DHAAN', 'Your account has been registered. Complete your profile and register your farm parcels.');
      addAuditLog(newUser, 'USER_REGISTERED', newUser.id, `Registered as ${allowedRegRole}`);
      saveDb();

      const token = signToken({ userId: newUser.id, role: newUser.role });
      return sendJson(
        res,
        201,
        { token, user: sanitizeUser(newUser) },
        { 'Set-Cookie': `dhaan_token=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200` }
      );
    }

    if (method === 'POST' && p === '/api/auth/login') {
      const body = await readJsonBody(req);
      const iden = String(body.identifier || body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const portal = body.portal || '';
      if (!iden || !password) return sendJson(res, 400, { error: 'Email/username and password are required.' });

      const user = db.users.find(
        (u) => u.email.toLowerCase() === iden || (u.username && u.username.toLowerCase() === iden)
      );
      if (!user || !verifyPassword(password, user.passwordHash)) {
        return sendJson(res, 401, { error: 'Invalid credentials. Please check your email/username and password.' });
      }
      if (user.status !== 'Active') {
        return sendJson(res, 403, { error: 'Account is suspended or inactive. Contact support.' });
      }
      if (portal === 'admin' && user.role !== 'admin') {
        return sendJson(res, 403, { error: 'This account is not authorised for the Admin Portal.' });
      }
      if (portal === 'gov' && user.role !== 'gov_officer') {
        return sendJson(res, 403, { error: 'This account is not authorised for the Government Portal (DHAAN GOV).' });
      }
      if (portal === 'user' && !USER_ROLES.includes(user.role)) {
        return sendJson(res, 403, { error: 'Please sign in via your assigned Admin or Government portal tab.' });
      }

      const token = signToken({ userId: user.id, role: user.role });
      addAuditLog(user, 'USER_LOGIN', user.id, `Signed into ${user.portal} portal`);
      saveDb();
      return sendJson(
        res,
        200,
        { token, user: sanitizeUser(user) },
        { 'Set-Cookie': `dhaan_token=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=43200` }
      );
    }

    if (method === 'POST' && p === '/api/auth/logout') {
      const token = getAuthToken(req);
      if (token) revokedTokens.add(token);
      return sendJson(
        res,
        200,
        { ok: true },
        { 'Set-Cookie': 'dhaan_token=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0' }
      );
    }

    if (method === 'GET' && p === '/api/auth/me') {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Not authenticated' });
      const profile = db.farmerProfiles.find((fp) => fp.userId === user.id) || null;
      return sendJson(res, 200, { user: sanitizeUser(user), profile });
    }

    if (method === 'POST' && p === '/api/auth/forgot-password') {
      const body = await readJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const user = db.users.find((u) => u.email.toLowerCase() === email);
      if (!user) return sendJson(res, 200, { ok: true, message: 'If that account exists, a reset code has been generated.' });
      const code = String(Math.floor(100000 + Math.random() * 900000));
      db.resetTokens[email] = { code, expiresAt: Date.now() + 15 * 60 * 1000 };
      saveDb();
      // Returned strictly in local development mode so testing works without SMTP
      return sendJson(res, 200, {
        ok: true,
        message: 'Password reset code generated (valid 15 minutes).',
        devResetCode: code,
      });
    }

    if (method === 'POST' && p === '/api/auth/reset-password') {
      const body = await readJsonBody(req);
      const email = String(body.email || '').trim().toLowerCase();
      const code = String(body.code || '').trim();
      const newPassword = String(body.newPassword || '');
      const rec = db.resetTokens[email];
      if (!rec || rec.code !== code || Date.now() > rec.expiresAt) {
        return sendJson(res, 400, { error: 'Invalid or expired reset code.' });
      }
      if (newPassword.length < 6) return sendJson(res, 400, { error: 'New password must be at least 6 characters.' });
      const user = db.users.find((u) => u.email.toLowerCase() === email);
      if (!user) return sendJson(res, 404, { error: 'User not found.' });
      user.passwordHash = hashPassword(newPassword);
      delete db.resetTokens[email];
      addAuditLog(user, 'PASSWORD_RESET', user.id, 'Password updated via reset flow');
      saveDb();
      return sendJson(res, 200, { ok: true, message: 'Password updated successfully. You may now sign in.' });
    }

    // ─────────────────────────────────────────────
    // NOTIFICATIONS
    // ─────────────────────────────────────────────
    if (method === 'GET' && p === '/api/notifications') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const list = db.notifications.filter((n) => n.userId === user.id || n.userId === 'ALL');
      return sendJson(res, 200, { notifications: list.slice(0, 30) });
    }

    if (method === 'POST' && p.startsWith('/api/notifications/') && p.endsWith('/read')) {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const id = p.split('/')[3];
      const n = db.notifications.find((item) => item.id === id && item.userId === user.id);
      if (n) {
        n.read = true;
        saveDb();
      }
      return sendJson(res, 200, { ok: true });
    }

    // ─────────────────────────────────────────────
    // USER PORTAL: PROFILE, FARMS, AI, WEATHER, HYBRID VERIFICATION, APPS, CLAIMS
    // ─────────────────────────────────────────────
    if (method === 'PUT' && p === '/api/user/profile') {
      const user = requireRole(req, res, USER_ROLES);
      if (!user) return;
      const body = await readJsonBody(req);
      if (body.name) user.name = String(body.name).trim();
      if (body.phone !== undefined) user.phone = String(body.phone).trim();
      if (body.state) user.state = String(body.state).trim();
      if (body.district !== undefined) user.district = String(body.district).trim();
      if (body.block !== undefined) user.block = String(body.block).trim();
      if (body.village !== undefined) user.village = String(body.village).trim();

      let profile = db.farmerProfiles.find((fp) => fp.userId === user.id);
      if (profile) {
        if (body.bankName) profile.bankName = String(body.bankName).trim();
        if (body.ifsc !== undefined) profile.ifsc = String(body.ifsc).trim();
        if (body.address !== undefined) profile.address = String(body.address).trim();
        if (body.category) profile.category = String(body.category).trim();
      }
      addAuditLog(user, 'PROFILE_UPDATED', user.id, 'Updated farmer profile information');
      saveDb();
      return sendJson(res, 200, { user: sanitizeUser(user), profile });
    }

    if (method === 'GET' && p === '/api/user/dashboard') {
      const user = requireRole(req, res, USER_ROLES);
      if (!user) return;
      const farms = getAccessibleFarms(db, user);
      const farmIds = new Set(farms.map((f) => f.id));
      const totalAreaHa = Number(farms.reduce((acc, f) => acc + (Number(f.areaHa) || 0), 0).toFixed(2));
      const activeApps = db.insuranceApplications.filter((a) => farmIds.has(a.farmId) || a.userId === user.id);
      const policies = db.insurancePolicies.filter((pol) => farmIds.has(pol.farmId) || pol.userId === user.id);
      const claims = db.claims.filter((c) => farmIds.has(c.farmId) || c.userId === user.id);
      const grievances = db.grievances.filter((g) => g.userId === user.id);
      const aiAnalyses = db.aiAnalyses.filter((a) => farmIds.has(a.farmId));
      const yields = farms.map((f) => ({ farmId: f.id, farmName: f.name, ...computeGrowthAndYield(f).yield }));
      const totalPredictedTons = Number(yields.reduce((s, y) => s + y.totalProductionTons, 0).toFixed(2));
      const notifications = db.notifications.filter((n) => n.userId === user.id).slice(0, 10);

      return sendJson(res, 200, {
        summary: {
          totalFarms: farms.length,
          totalAreaHa,
          activeCrops: farms.length,
          predictedProductionTons: totalPredictedTons,
          activePolicies: policies.filter((pol) => pol.status === 'Active').length,
          pendingApplications: activeApps.filter((a) => ['Applied', 'Under Review', 'Pending Documents'].includes(a.status)).length,
          pendingClaims: claims.filter((c) => ['Submitted', 'Under Review', 'Pending Documents'].includes(c.status)).length,
          openGrievances: grievances.filter((g) => g.status !== 'Resolved').length,
        },
        farms,
        applications: activeApps,
        policies,
        claims,
        grievances,
        aiAnalyses: aiAnalyses.slice(0, 10),
        yields,
        notifications,
      });
    }

    if (method === 'GET' && p === '/api/farms') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const farms = getAccessibleFarms(db, user);
      return sendJson(res, 200, { farms });
    }

    if (method === 'POST' && p === '/api/farms') {
      const user = requireRole(req, res, ['owner_farmer', 'renter_farmer']);
      if (!user) return;
      const body = await readJsonBody(req);
      if (!body.name?.trim() || !body.parcelId?.trim() || !body.crop?.trim() || !(Number(body.areaHa) > 0)) {
        return sendJson(res, 400, { error: 'Farm name, parcel ID, crop, and positive area (Ha) are required.' });
      }
      const dupParcel = db.farms.find(
        (f) => f.parcelId.toLowerCase() === String(body.parcelId).trim().toLowerCase()
      );

      const newFarm = {
        id: createId('FRM'),
        ownerUserId: user.id,
        parcelId: String(body.parcelId).trim(),
        name: String(body.name).trim(),
        ownershipType: user.role === 'renter_farmer' ? 'Rented' : body.ownershipType || 'Owned',
        state: body.state || user.state || 'Madhya Pradesh',
        district: body.district || user.district || '',
        block: body.block || '',
        village: body.village || '',
        areaHa: Number(body.areaHa),
        lat: Number(body.lat) || 22.9,
        lng: Number(body.lng) || 75.8,
        crop: String(body.crop).trim(),
        season: body.season || 'Rabi',
        sowingDate: body.sowingDate || new Date().toISOString().slice(0, 10),
        growthStage: 'Sowing / Emergence',
        healthStatus: 'Good',
        documents: body.documentName
          ? [{ name: String(body.documentName).trim(), status: 'Pending Review', uploadedAt: new Date().toISOString() }]
          : [],
        history: [],
        verificationStatus: dupParcel ? 'Discrepancy Flagged' : 'Pending Verification',
        createdAt: new Date().toISOString(),
      };
      db.farms.unshift(newFarm);

      // Automatic cross-portal discrepancy & fraud-lead detection on duplicate land parcel ID!
      if (dupParcel) {
        const ticketId = createId('DSC');
        db.discrepancyTickets.unshift({
          id: ticketId,
          farmId: newFarm.id,
          userId: user.id,
          type: 'Duplicate Land Parcel ID',
          severity: 'High',
          summary: `Parcel ID "${newFarm.parcelId}" matches existing farm ${dupParcel.id} (${dupParcel.name}). Manual verification required.`,
          status: 'Open',
          assignedAgentId: 'AGT-01',
          resolutionNotes: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        db.fraudAlerts.unshift({
          id: createId('FRD'),
          state: newFarm.state,
          district: newFarm.district,
          farmId: newFarm.id,
          ticketId,
          alertType: 'Duplicate Land Registration Lead',
          severity: 'High',
          summary: `Repeated parcel ID ${newFarm.parcelId} flagged across ${dupParcel.id} and ${newFarm.id}. Investigation lead only — not confirmed fraud.`,
          status: 'Open',
          decisionNotes: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        addNotification('USR-ADMIN-1', `Duplicate Land ID Flagged (${ticketId})`, `Parcel ${newFarm.parcelId} requires verification.`);
      }

      addAuditLog(user, 'FARM_REGISTERED', newFarm.id, `Registered ${newFarm.name} (${newFarm.crop}, ${newFarm.areaHa} Ha)`);
      saveDb();
      return sendJson(res, 201, { farm: newFarm, duplicateFlagged: Boolean(dupParcel) });
    }

    if (method === 'PUT' && p.startsWith('/api/farms/')) {
      const user = requireRole(req, res, USER_ROLES);
      if (!user) return;
      const farmId = p.split('/')[3];
      const farm = getAccessibleFarms(db, user).find((f) => f.id === farmId);
      if (!farm) return sendJson(res, 404, { error: 'Farm not found or not assigned to your account.' });
      const body = await readJsonBody(req);
      if (body.growthStage) farm.growthStage = String(body.growthStage);
      if (body.healthStatus) farm.healthStatus = String(body.healthStatus);
      if (user.role !== 'farm_assistant') {
        if (body.crop) farm.crop = String(body.crop);
        if (Number(body.areaHa) > 0) farm.areaHa = Number(body.areaHa);
        if (body.sowingDate) farm.sowingDate = String(body.sowingDate);
      }
      addAuditLog(user, 'FARM_UPDATED', farm.id, `Updated crop/field status (${farm.growthStage}, ${farm.healthStatus})`);
      saveDb();
      return sendJson(res, 200, { farm });
    }

    // Weather Intelligence (LIVE Open-Meteo API)
    if (method === 'GET' && p === '/api/intelligence/weather') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const lat = url.searchParams.get('lat');
      const lng = url.searchParams.get('lng');
      const farmId = url.searchParams.get('farmId');
      let targetLat = lat;
      let targetLng = lng;
      if (farmId) {
        const farm = getAccessibleFarms(db, user).find((f) => f.id === farmId);
        if (farm) {
          targetLat = farm.lat;
          targetLng = farm.lng;
        }
      }
      try {
        const weather = await fetchLiveWeather(targetLat || 22.86, targetLng || 75.94);
        return sendJson(res, 200, { weather });
      } catch (err) {
        return sendJson(res, 502, {
          error: `Live weather data temporarily unavailable (${err.message}).`,
        });
      }
    }

    // Growth Stage & Yield Prediction
    if (method === 'GET' && p.startsWith('/api/intelligence/farm/')) {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const farmId = p.split('/')[4];
      const farm = getAccessibleFarms(db, user).find((f) => f.id === farmId);
      if (!farm) return sendJson(res, 404, { error: 'Farm not accessible.' });

      let weather = null;
      try {
        weather = await fetchLiveWeather(farm.lat, farm.lng);
      } catch {
        weather = null;
      }
      const { growth, yield: yieldPred } = computeGrowthAndYield(farm, weather?.alerts?.length || 0);
      const satellite = db.satelliteObservations.find((s) => s.farmId === farm.id) || {
        farmId: farm.id,
        source: 'Sentinel-2 / Bhuvan Integration Ready',
        status: 'Integration Required',
        ndvi: null,
        imageryDate: null,
        limitations: 'Live satellite NDVI ingestion requires Sentinel Hub / Bhuvan API credentials on the server. No fabricated imagery values are returned.',
      };
      const analyses = db.aiAnalyses.filter((a) => a.farmId === farm.id);
      const verification = db.verificationReports.filter((v) => v.farmId === farm.id);
      return sendJson(res, 200, { farm, growth, yield: yieldPred, weather, satellite, analyses, verification });
    }

    // AI Vision Crop Identification / Disease Detection
    if (method === 'POST' && p === '/api/intelligence/analyze-image') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin']);
      if (!user) return;
      const body = await readJsonBody(req);
      const farm = getAccessibleFarms(db, user).find((f) => f.id === body.farmId);
      if (!farm) return sendJson(res, 404, { error: 'Selected farm not found or not accessible.' });
      if (!body.imageBase64) return sendJson(res, 400, { error: 'Please upload a crop photograph.' });

      const vision = await runVisionAnalysis({
        imageBase64: body.imageBase64,
        mimeType: body.mimeType || 'image/jpeg',
        taskType: body.taskType || 'crop_identification',
        declaredCrop: farm.crop,
      });

      const analysisRecord = {
        id: createId('AI'),
        farmId: farm.id,
        userId: user.id,
        type: body.taskType || 'crop_identification',
        declaredCrop: farm.crop,
        predictedCrop: vision.predictedCrop || vision.possibleIssue || 'Pending Vision API',
        confidence: vision.confidence ?? null,
        notes: vision.summary || vision.disclaimer || (vision.recommendations || []).join(' '),
        recommendations: vision.recommendations || [],
        configured: vision.configured,
        status: vision.configured ? 'Completed' : 'Recorded (API Key Required)',
        createdAt: new Date().toISOString(),
      };
      db.aiAnalyses.unshift(analysisRecord);

      // Hybrid Crop Verification Check: if AI detects a DIFFERENT crop with >=60% confidence -> auto-flag Admin & Gov!
      let discrepancyCreated = null;
      if (
        vision.configured &&
        body.taskType !== 'disease_detection' &&
        vision.predictedCrop &&
        vision.confidence >= 60 &&
        !vision.predictedCrop.toLowerCase().includes(farm.crop.toLowerCase()) &&
        !farm.crop.toLowerCase().includes(vision.predictedCrop.toLowerCase())
      ) {
        const ticketId = createId('DSC');
        discrepancyCreated = {
          id: ticketId,
          farmId: farm.id,
          userId: farm.ownerUserId,
          type: 'Crop Mismatch (AI vs Declared)',
          severity: 'High',
          summary: `Declared crop "${farm.crop}" differs from AI-detected "${vision.predictedCrop}" (${vision.confidence}% confidence).`,
          status: 'Open',
          assignedAgentId: 'AGT-02',
          resolutionNotes: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        db.discrepancyTickets.unshift(discrepancyCreated);
        farm.verificationStatus = 'Discrepancy Flagged';
        db.fraudAlerts.unshift({
          id: createId('FRD'),
          state: farm.state,
          district: farm.district,
          farmId: farm.id,
          ticketId,
          alertType: 'AI Crop Mismatch Lead',
          severity: 'High',
          summary: discrepancyCreated.summary + ' Investigation lead only — not automatic proof of fraud.',
          status: 'Open',
          decisionNotes: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        addNotification('USR-ADMIN-1', `Crop Mismatch Flagged (${ticketId})`, discrepancyCreated.summary);
        addNotification(farm.ownerUserId, `Verification Notice (${ticketId})`, `Your farm ${farm.name} was flagged for crop verification review.`);
      }

      addAuditLog(user, 'AI_ANALYSIS_SUBMITTED', farm.id, `${analysisRecord.type}: ${analysisRecord.status}`);
      saveDb();
      return sendJson(res, 201, { analysis: analysisRecord, vision, discrepancyCreated });
    }

    // Hybrid Verification Report Generation
    if (method === 'POST' && p === '/api/intelligence/verify') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin']);
      if (!user) return;
      const body = await readJsonBody(req);
      const farm = getAccessibleFarms(db, user).find((f) => f.id === body.farmId);
      if (!farm) return sendJson(res, 404, { error: 'Farm not found.' });

      const discrepancies = [];
      const dupParcel = db.farms.some((f) => f.id !== farm.id && f.parcelId.toLowerCase() === farm.parcelId.toLowerCase());
      if (dupParcel) discrepancies.push(`Duplicate parcel ID "${farm.parcelId}" detected in registry.`);
      if (!farm.documents || farm.documents.length === 0) discrepancies.push('No land ownership or tenancy document uploaded.');
      const lastAi = db.aiAnalyses.find((a) => a.farmId === farm.id && a.type === 'crop_identification' && a.configured);
      if (
        lastAi &&
        lastAi.predictedCrop &&
        !lastAi.predictedCrop.toLowerCase().includes(farm.crop.toLowerCase())
      ) {
        discrepancies.push(`Declared crop (${farm.crop}) differs from AI finding (${lastAi.predictedCrop}).`);
      }

      const report = {
        id: createId('VER'),
        farmId: farm.id,
        declaredCrop: farm.crop,
        declaredAreaHa: farm.areaHa,
        aiStatus: lastAi ? `${lastAi.predictedCrop} (${lastAi.confidence}%)` : 'Awaiting live Vision API scan',
        satelliteStatus: 'Sentinel-2 / Bhuvan integration required',
        discrepancyCount: discrepancies.length,
        discrepancies,
        confidenceLabel: discrepancies.length > 0 ? 'Discrepancies Found — Review Needed' : 'Consistent (Pending Field Check)',
        status: discrepancies.length > 0 ? 'Pending Verification' : 'Verified',
        reviewedBy: null,
        updatedAt: new Date().toISOString(),
      };
      db.verificationReports.unshift(report);
      if (discrepancies.length > 0) {
        farm.verificationStatus = 'Discrepancy Flagged';
        if (!db.discrepancyTickets.some((t) => t.farmId === farm.id && t.status === 'Open')) {
          const tid = createId('DSC');
          db.discrepancyTickets.unshift({
            id: tid,
            farmId: farm.id,
            userId: farm.ownerUserId,
            type: 'Hybrid Verification Flag',
            severity: 'Medium',
            summary: discrepancies.join(' '),
            status: 'Open',
            assignedAgentId: 'AGT-01',
            resolutionNotes: '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          });
          addNotification('USR-ADMIN-1', `New Verification Case (${tid})`, `${farm.name}: ${discrepancies[0]}`);
        }
      }
      saveDb();
      return sendJson(res, 201, { report });
    }

    // Insurance Applications
    if (method === 'GET' && p === '/api/insurance/applications') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const list =
        user.role === 'admin' || user.role === 'gov_officer'
          ? db.insuranceApplications
          : db.insuranceApplications.filter((a) => a.userId === user.id);
      return sendJson(res, 200, { applications: list });
    }

    if (method === 'POST' && p === '/api/insurance/applications') {
      const user = requireRole(req, res, ['owner_farmer', 'renter_farmer']);
      if (!user) return;
      const body = await readJsonBody(req);
      const farm = db.farms.find((f) => f.id === body.farmId && f.ownerUserId === user.id);
      if (!farm) return sendJson(res, 404, { error: 'Valid registered farm is required.' });
      const scheme = db.insuranceSchemes.find((s) => s.code === body.schemeCode) || db.insuranceSchemes[0];
      const capRate = farm.season === 'Rabi' ? 1.5 : farm.season === 'Annual' ? 5.0 : 2.0;
      const sumInsured = Math.round((Number(body.sumInsuredPerHa) || 50000) * Number(farm.areaHa));
      const farmerPremiumCap = Math.round((sumInsured * capRate) / 100);

      const app = {
        id: createId('APP'),
        farmId: farm.id,
        userId: user.id,
        schemeCode: scheme.code,
        schemeName: scheme.name,
        state: farm.state,
        district: farm.district,
        crop: farm.crop,
        season: body.season || `${farm.season} 2026-27`,
        areaHa: farm.areaHa,
        sumInsured,
        farmerPremiumCap,
        status: 'Applied',
        documents: body.documentName ? [String(body.documentName)] : [],
        remarks: 'Submitted by farmer — awaiting administrative review.',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.insuranceApplications.unshift(app);
      addNotification('USR-ADMIN-1', `New Insurance Application (${app.id})`, `${user.name} applied under ${scheme.code} for ${farm.crop} (${farm.district}).`);
      addAuditLog(user, 'APPLICATION_SUBMITTED', app.id, `${scheme.code} • ${farm.crop} • ${farm.areaHa} Ha`);
      saveDb();
      return sendJson(res, 201, { application: app });
    }

    // Claims
    if (method === 'GET' && p === '/api/claims') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const list =
        user.role === 'admin' || user.role === 'gov_officer'
          ? db.claims
          : db.claims.filter((c) => c.userId === user.id);
      return sendJson(res, 200, { claims: list });
    }

    if (method === 'POST' && p === '/api/claims') {
      const user = requireRole(req, res, ['owner_farmer', 'renter_farmer']);
      if (!user) return;
      const body = await readJsonBody(req);
      const policy = db.insurancePolicies.find((pol) => pol.id === body.policyId && pol.userId === user.id);
      if (!policy) return sendJson(res, 404, { error: 'Active policy not found for this account.' });
      if (!body.cause?.trim() || !body.lossDate || !body.description?.trim()) {
        return sendJson(res, 400, { error: 'Cause, loss date, and damage description are required.' });
      }
      const claim = {
        id: createId('CLM'),
        policyId: policy.id,
        farmId: policy.farmId,
        userId: user.id,
        crop: policy.crop,
        cause: String(body.cause).trim(),
        lossDate: String(body.lossDate),
        description: String(body.description).trim(),
        documents: body.documentName ? [String(body.documentName)] : [],
        status: 'Submitted',
        decisionNotes: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.claims.unshift(claim);
      addNotification('USR-ADMIN-1', `New Crop Loss Claim (${claim.id})`, `${user.name} reported ${claim.cause} on ${claim.crop}.`);
      addAuditLog(user, 'CLAIM_SUBMITTED', claim.id, `${claim.cause} (${claim.lossDate})`);
      saveDb();
      return sendJson(res, 201, { claim });
    }

    // Grievances
    if (method === 'GET' && p === '/api/grievances') {
      const user = requireRole(req, res, [...USER_ROLES, 'admin', 'gov_officer']);
      if (!user) return;
      const list =
        user.role === 'admin' || user.role === 'gov_officer'
          ? db.grievances
          : db.grievances.filter((g) => g.userId === user.id);
      return sendJson(res, 200, { grievances: list });
    }

    if (method === 'POST' && p === '/api/grievances') {
      const user = requireRole(req, res, USER_ROLES);
      if (!user) return;
      const body = await readJsonBody(req);
      if (!body.subject?.trim() || !body.description?.trim()) {
        return sendJson(res, 400, { error: 'Subject and description are required.' });
      }
      const grv = {
        id: createId('GRV'),
        userId: user.id,
        state: user.state || 'Madhya Pradesh',
        district: user.district || '',
        category: body.category || 'General Query',
        subject: String(body.subject).trim(),
        description: String(body.description).trim(),
        status: 'Open',
        assignedAgentId: 'AGT-01',
        response: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      db.grievances.unshift(grv);
      addNotification('USR-ADMIN-1', `New Grievance (${grv.id})`, `${user.name}: ${grv.subject}`);
      addAuditLog(user, 'GRIEVANCE_CREATED', grv.id, grv.subject);
      saveDb();
      return sendJson(res, 201, { grievance: grv });
    }

    // ─────────────────────────────────────────────
    // ADMIN PORTAL (STRICTLY role === 'admin')
    // ─────────────────────────────────────────────
    if (method === 'GET' && p === '/api/admin/overview') {
      const admin = requireRole(req, res, ['admin']);
      if (!admin) return;
      const farmers = db.users.filter((u) => USER_ROLES.includes(u.role)).map(sanitizeUser);
      return sendJson(res, 200, {
        stats: {
          totalFarmers: farmers.filter((u) => u.role !== 'farm_assistant').length,
          activeInsurance: db.insurancePolicies.filter((pol) => pol.status === 'Active').length,
          appliedInsurance: db.insuranceApplications.length,
          approvedInsurance: db.insuranceApplications.filter((a) => a.status === 'Approved').length,
          pendingInsurance: db.insuranceApplications.filter((a) => ['Applied', 'Under Review', 'Pending Documents'].includes(a.status)).length,
          discrepancyTickets: db.discrepancyTickets.filter((t) => t.status !== 'Resolved').length,
          pendingVerification: db.verificationReports.filter((v) => v.status !== 'Verified').length,
          resolvedCases: db.discrepancyTickets.filter((t) => t.status === 'Resolved').length,
        },
        farmers,
        profiles: db.farmerProfiles,
        farms: db.farms,
        aiAnalyses: db.aiAnalyses,
        verificationReports: db.verificationReports,
        applications: db.insuranceApplications,
        policies: db.insurancePolicies,
        claims: db.claims,
        discrepancyTickets: db.discrepancyTickets,
        agents: db.verificationAgents,
        grievances: db.grievances,
        auditLogs: db.auditLogs.slice(0, 40),
        notifications: db.notifications.filter((n) => n.userId === admin.id).slice(0, 20),
      });
    }

    if (method === 'PATCH' && p.startsWith('/api/admin/applications/')) {
      const admin = requireRole(req, res, ['admin']);
      if (!admin) return;
      const id = p.split('/')[4];
      const app = db.insuranceApplications.find((a) => a.id === id);
      if (!app) return sendJson(res, 404, { error: 'Application not found.' });
      const body = await readJsonBody(req);
      const allowed = ['Under Review', 'Approved', 'Rejected', 'Pending Documents'];
      if (!allowed.includes(body.status)) return sendJson(res, 400, { error: 'Invalid status transition.' });
      app.status = body.status;
      app.remarks = body.remarks !== undefined ? String(body.remarks) : app.remarks;
      app.updatedAt = new Date().toISOString();

      if (body.status === 'Approved' && !db.insurancePolicies.some((pol) => pol.applicationId === app.id)) {
        db.insurancePolicies.unshift({
          id: `POL-${app.schemeCode}-${app.id.replace('APP-', '')}`,
          applicationId: app.id,
          userId: app.userId,
          farmId: app.farmId,
          schemeCode: app.schemeCode,
          crop: app.crop,
          season: app.season,
          sumInsured: app.sumInsured,
          premiumPaid: app.farmerPremiumCap,
          status: 'Active',
          issuedAt: new Date().toISOString(),
        });
      }
      addNotification(app.userId, `Application ${app.id}: ${app.status}`, app.remarks || `Status updated by administration.`);
      addAuditLog(admin, 'APPLICATION_STATUS_UPDATED', app.id, `Changed to ${app.status}`);
      saveDb();
      return sendJson(res, 200, { application: app });
    }

    if (method === 'PATCH' && p.startsWith('/api/admin/claims/')) {
      const admin = requireRole(req, res, ['admin']);
      if (!admin) return;
      const id = p.split('/')[4];
      const claim = db.claims.find((c) => c.id === id);
      if (!claim) return sendJson(res, 404, { error: 'Claim not found.' });
      const body = await readJsonBody(req);
      claim.status = body.status || claim.status;
      claim.decisionNotes = body.decisionNotes !== undefined ? String(body.decisionNotes) : claim.decisionNotes;
      claim.updatedAt = new Date().toISOString();
      addNotification(claim.userId, `Claim ${claim.id}: ${claim.status}`, claim.decisionNotes || 'Claim status updated.');
      addAuditLog(admin, 'CLAIM_UPDATED', claim.id, `Status set to ${claim.status}`);
      saveDb();
      return sendJson(res, 200, { claim });
    }

    if (method === 'PATCH' && p.startsWith('/api/admin/discrepancies/')) {
      const admin = requireRole(req, res, ['admin']);
      if (!admin) return;
      const id = p.split('/')[4];
      const ticket = db.discrepancyTickets.find((t) => t.id === id);
      if (!ticket) return sendJson(res, 404, { error: 'Discrepancy ticket not found.' });
      const body = await readJsonBody(req);
      if (body.status) ticket.status = String(body.status);
      if (body.assignedAgentId) ticket.assignedAgentId = String(body.assignedAgentId);
      if (body.resolutionNotes !== undefined) ticket.resolutionNotes = String(body.resolutionNotes);
      ticket.updatedAt = new Date().toISOString();
      if (ticket.status === 'Resolved') {
        const farm = db.farms.find((f) => f.id === ticket.farmId);
        if (farm) farm.verificationStatus = 'Verified';
        addNotification(ticket.userId, `Discrepancy Resolved (${ticket.id})`, ticket.resolutionNotes || 'Your farm verification issue has been resolved.');
      }
      addAuditLog(admin, 'DISCREPANCY_UPDATED', ticket.id, `Status: ${ticket.status}, Agent: ${ticket.assignedAgentId}`);
      saveDb();
      return sendJson(res, 200, { ticket });
    }

    if (method === 'PATCH' && p.startsWith('/api/admin/grievances/')) {
      const admin = requireRole(req, res, ['admin']);
      if (!admin) return;
      const id = p.split('/')[4];
      const grv = db.grievances.find((g) => g.id === id);
      if (!grv) return sendJson(res, 404, { error: 'Grievance not found.' });
      const body = await readJsonBody(req);
      if (body.status) grv.status = String(body.status);
      if (body.response !== undefined) grv.response = String(body.response);
      grv.updatedAt = new Date().toISOString();
      addNotification(grv.userId, `Grievance Update (${grv.id}): ${grv.status}`, grv.response || 'Administration updated your complaint.');
      addAuditLog(admin, 'GRIEVANCE_UPDATED', grv.id, `Status set to ${grv.status}`);
      saveDb();
      return sendJson(res, 200, { grievance: grv });
    }

    if (method === 'PATCH' && p.startsWith('/api/admin/farms/') && p.endsWith('/verify')) {
      const admin = requireRole(req, res, ['admin']);
      if (!admin) return;
      const farmId = p.split('/')[4];
      const farm = db.farms.find((f) => f.id === farmId);
      if (!farm) return sendJson(res, 404, { error: 'Farm not found.' });
      const body = await readJsonBody(req);
      farm.verificationStatus = body.verificationStatus || 'Verified';
      addNotification(farm.ownerUserId, `Farm Verification: ${farm.verificationStatus}`, `${farm.name} verification status updated.`);
      addAuditLog(admin, 'FARM_VERIFICATION_UPDATED', farm.id, `Set to ${farm.verificationStatus}`);
      saveDb();
      return sendJson(res, 200, { farm });
    }

    // ─────────────────────────────────────────────
    // GOVERNMENT PORTAL — DHAAN GOV (STRICTLY role === 'gov_officer')
    // ─────────────────────────────────────────────
    if (method === 'GET' && p === '/api/gov/overview') {
      const officer = requireRole(req, res, ['gov_officer']);
      if (!officer) return;

      const farmers = db.users.filter((u) => ['owner_farmer', 'renter_farmer'].includes(u.role));
      const byState = {};
      for (const f of db.farms) {
        if (!byState[f.state]) {
          byState[f.state] = { state: f.state, farms: 0, areaHa: 0, policies: 0, discrepancies: 0 };
        }
        byState[f.state].farms += 1;
        byState[f.state].areaHa = Number((byState[f.state].areaHa + Number(f.areaHa || 0)).toFixed(2));
        if (f.verificationStatus === 'Discrepancy Flagged') byState[f.state].discrepancies += 1;
      }
      for (const pol of db.insurancePolicies) {
        const farm = db.farms.find((f) => f.id === pol.farmId);
        if (farm && byState[farm.state]) byState[farm.state].policies += 1;
      }

      const byCrop = {};
      for (const f of db.farms) {
        byCrop[f.crop] = (byCrop[f.crop] || 0) + Number(f.areaHa || 0);
      }

      const verifiedCount = db.farms.filter((f) => f.verificationStatus === 'Verified').length;
      const compliancePct = db.farms.length > 0 ? Math.round((verifiedCount / db.farms.length) * 100) : 0;

      return sendJson(res, 200, {
        platformAggregates: {
          enrolledFarmers: farmers.length,
          ownerFarmers: farmers.filter((u) => u.role === 'owner_farmer').length,
          renterFarmers: farmers.filter((u) => u.role === 'renter_farmer').length,
          totalRegisteredAreaHa: Number(db.farms.reduce((s, f) => s + Number(f.areaHa || 0), 0).toFixed(2)),
          activePolicies: db.insurancePolicies.filter((pol) => pol.status === 'Active').length,
          totalApplications: db.insuranceApplications.length,
          approvedApplications: db.insuranceApplications.filter((a) => a.status === 'Approved').length,
          claimsSubmitted: db.claims.length,
          pendingGrievances: db.grievances.filter((g) => g.status !== 'Resolved').length,
          fraudAlertsOpen: db.fraudAlerts.filter((a) => a.status !== 'Closed').length,
          compliancePct,
        },
        officialPibNational: {
          applicationsInsured: '92.46+ Crore',
          claimsPaidApplications: '26.33+ Crore',
          claimsDisbursed: '₹2.06+ Lakh Cr',
          fy2026BudgetCr: 12200,
          source: 'Press Information Bureau (PIB), Government of India',
        },
        stateDistribution: Object.values(byState),
        cropDistribution: Object.entries(byCrop).map(([crop, areaHa]) => ({
          crop,
          areaHa: Number(areaHa.toFixed(2)),
        })),
        fraudAlerts: db.fraudAlerts,
        grievances: db.grievances,
        budgetRecords: db.budgetRecords,
        auditLogs: db.auditLogs.slice(0, 30),
        verificationSummary: db.verificationReports,
      });
    }

    if (method === 'PATCH' && p.startsWith('/api/gov/fraud-alerts/')) {
      const officer = requireRole(req, res, ['gov_officer']);
      if (!officer) return;
      const id = p.split('/')[4];
      const alert = db.fraudAlerts.find((a) => a.id === id);
      if (!alert) return sendJson(res, 404, { error: 'Alert not found.' });
      const body = await readJsonBody(req);
      if (body.status) alert.status = String(body.status);
      if (body.decisionNotes !== undefined) alert.decisionNotes = String(body.decisionNotes);
      alert.updatedAt = new Date().toISOString();
      addAuditLog(officer, 'GOV_ALERT_UPDATED', alert.id, `Status set to ${alert.status}`);
      saveDb();
      return sendJson(res, 200, { alert });
    }

    sendJson(res, 404, { error: `API endpoint not found: ${method} ${p}` });
  } catch (err) {
    console.error('[API ERROR]', err);
    sendJson(res, 500, { error: err.message || 'Internal server error.' });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  getDb();
  const provider = getAiProvider();
  console.log(
    `DHAAN Unified Backend listening on http://127.0.0.1:${PORT} (DB: server/data/dhaan-db.json, AI: ${provider || 'Unconfigured — add GEMINI_API_KEY or OPENAI_API_KEY in .env'})`
  );
});
