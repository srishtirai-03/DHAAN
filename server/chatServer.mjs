import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { retrieveRelevantChunks } from './knowledgeBase.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Load .env from project root if present (without extra dependency)
function loadEnvFile() {
  const envPath = path.join(rootDir, '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile();

const PORT = Number(process.env.CHAT_API_PORT || 5174);
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.0-flash';
const OPENAI_API_KEY = process.env.OPENAI_API_KEY || '';
const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';

function getProvider() {
  if (GEMINI_API_KEY) return 'gemini';
  if (OPENAI_API_KEY) return 'openai';
  return null;
}

function buildSystemPrompt(language, chunks) {
  const langInstruction =
    language === 'hi'
      ? 'Respond strictly in clear, respectful, farmer-friendly Hindi (Devanagari script).'
      : 'Respond strictly in clear, simple, farmer-friendly English.';

  const contextBlock = chunks
    .map(
      (c, i) =>
        `[Source ${i + 1}: ${c.title} — ${c.source}]\n${c.content}`
    )
    .join('\n\n');

  return `You are DHAAN AI Assistant, a trustworthy crop insurance information assistant for Indian farmers inspired by the official PMFBY Web AI Bot.

CRITICAL RULES:
1. ${langInstruction}
2. Answer ONLY using the verified official context retrieved below. Do NOT invent policy rules, deadlines, district numbers, claim payouts, or personal application statuses.
3. Never guarantee that a farmer is eligible for a claim without checking applicable notified policy conditions.
4. Smart multi-turn guidance: If the user says their crop has been damaged/lost without giving details, politely express empathy and ask ONE concise follow-up question at a time (State -> District -> Crop -> Cause of damage such as heavy rainfall, flood, drought, hailstorm, or pest attack). Once details are gathered, outline relevant scheme context (PMFBY / RWBCIS), the 72-hour reporting rule for localized calamities/post-harvest losses, required documents, official reporting links, and helpline 14447.
5. Keep responses concise, structured with short bullets when helpful, and include the official helpline 14447 whenever human assistance or crop loss is involved.

VERIFIED RETRIEVED OFFICIAL CONTEXT:
${contextBlock}`;
}

async function callGemini(systemPrompt, messages) {
  const contents = messages.slice(-10).map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: String(m.content || '') }],
  }));

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(
    GEMINI_API_KEY
  )}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: {
        temperature: 0.25,
        maxOutputTokens: 600,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const reply =
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join('').trim() || '';
  if (!reply) throw new Error('Empty response from Gemini API.');
  return reply;
}

async function callOpenAI(systemPrompt, messages) {
  const apiMessages = [
    { role: 'system', content: systemPrompt },
    ...messages.slice(-10).map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: String(m.content || ''),
    })),
  ];

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${OPENAI_API_KEY}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      messages: apiMessages,
      temperature: 0.25,
      max_tokens: 600,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${errText.slice(0, 200)}`);
  }

  const data = await res.json();
  const reply = data?.choices?.[0]?.message?.content?.trim() || '';
  if (!reply) throw new Error('Empty response from OpenAI API.');
  return reply;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 200_000) {
        reject(new Error('Request payload too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        reject(new Error('Invalid JSON body.'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(payload));
}

function collectLinks(chunks) {
  const seen = new Set();
  const out = [];
  for (const c of chunks) {
    for (const l of c.links || []) {
      if (!seen.has(l.url)) {
        seen.add(l.url);
        out.push(l);
      }
    }
  }
  return out.slice(0, 4);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  if (req.method === 'GET' && url.pathname === '/api/health') {
    const provider = getProvider();
    sendJson(res, 200, {
      ok: true,
      configured: Boolean(provider),
      provider: provider || 'none',
    });
    return;
  }

  if (req.method === 'POST' && url.pathname === '/api/chat') {
    try {
      const body = await readJsonBody(req);
      const messages = Array.isArray(body.messages) ? body.messages : [];
      const language = body.language === 'hi' ? 'hi' : 'en';
      const lastUserMsg = [...messages].reverse().find((m) => m.role === 'user');
      if (!lastUserMsg || !String(lastUserMsg.content || '').trim()) {
        sendJson(res, 400, { error: 'Please provide a non-empty message.' });
        return;
      }

      // Build RAG retrieval query from recent user context so multi-turn follow-ups stay grounded
      const retrievalQuery = messages
        .filter((m) => m.role === 'user')
        .slice(-3)
        .map((m) => m.content)
        .join(' ');
      const chunks = retrieveRelevantChunks(retrievalQuery, 3);
      const links = collectLinks(chunks);
      const sources = chunks.map((c) => ({ title: c.title, source: c.source }));

      const provider = getProvider();
      if (!provider) {
        sendJson(res, 503, {
          configured: false,
          error:
            language === 'hi'
              ? 'इस सर्वर पर अभी कोई लाइव AI API कुंजी (GEMINI_API_KEY या OPENAI_API_KEY) कॉन्फ़िगर नहीं है। सत्यापित आधिकारिक स्रोत और सीधी लिंक नीचे दिए गए हैं। AI उत्तर चालू करने के लिए प्रोजेक्ट रूट में .env फ़ाइल जोड़ें।'
              : 'Live AI generation is not yet configured on this server (no GEMINI_API_KEY or OPENAI_API_KEY set in .env). Verified official resources relevant to your question are shown below. Add an API key to .env and restart the chat server to enable full AI responses.',
          sources,
          links,
          retrievedSnippets: chunks.map((c) => ({ title: c.title, content: c.content })),
        });
        return;
      }

      const systemPrompt = buildSystemPrompt(language, chunks);
      const reply =
        provider === 'gemini'
          ? await callGemini(systemPrompt, messages)
          : await callOpenAI(systemPrompt, messages);

      sendJson(res, 200, {
        configured: true,
        provider,
        reply,
        sources,
        links,
      });
    } catch (err) {
      sendJson(res, 500, {
        configured: Boolean(getProvider()),
        error: err.message || 'Unable to process chat request right now.',
      });
    }
    return;
  }

  sendJson(res, 404, { error: 'Not found' });
});

server.listen(PORT, '127.0.0.1', () => {
  const provider = getProvider();
  console.log(
    `DHAAN AI Chat API listening on http://127.0.0.1:${PORT} (provider: ${provider || 'NOT CONFIGURED — set GEMINI_API_KEY or OPENAI_API_KEY in .env'})`
  );
});
