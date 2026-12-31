import { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Users,
  MapPin,
  Sparkles,
  ShieldCheck,
  FileWarning,
  AlertOctagon,
  ClipboardCheck,
  MessageSquareWarning,
  Bell,
  Settings,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Search,
  Printer,
} from 'lucide-react';
import PortalLayout from '../layouts/PortalLayout';
import FarmLocationsMap from '../components/FarmLocationsMap';
import { useAuth } from '../context/AuthContext';
import {
  HoldToConfirmButton,
  PortalSkeletonGrid,
  SkeletonHandoff,
} from '../components/MotionPrimitives';

const BADGE_MAP = {
  Approved: 'bg-[#FFFFFF] text-[#204B37]',
  Verified: 'bg-[#FFFFFF] text-[#204B37]',
  Active: 'bg-[#FFFFFF] text-[#204B37]',
  Resolved: 'bg-[#FFFFFF] text-[#204B37]',
  Open: 'bg-[#FFFFFF] text-[#204B37]',
  Applied: 'bg-[#FFFFFF] text-[#204B37]',
  'Under Review': 'bg-[#FFFFFF] text-[#204B37]',
  Submitted: 'bg-[#FFFFFF] text-[#204B37]',
  'Pending Verification': 'bg-[#FFFFFF] text-[#204B37]',
  'Pending Documents': 'bg-[#F3E7EA] text-[#5E2135]',
  Rejected: 'bg-[#F3E7EA] text-[#5E2135]',
  'Discrepancy Flagged': 'bg-[#F3E7EA] text-[#5E2135]',
  High: 'bg-[#F3E7EA] text-[#5E2135]',
  Medium: 'bg-[#FFFFFF] text-[#204B37]',
};

function StatusPill({ value }) {
  return (
    <span className={`inline-flex rounded-sm px-2.5 py-0.5 text-[11px] font-bold ${BADGE_MAP[value] || 'bg-white text-[#204B37]/70'}`}>
      {value}
    </span>
  );
}

export default function AdminPortalPage() {
  const { apiFetch } = useAuth();
  const [section, setSection] = useState('dashboard');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const flash = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 5000);
  };

  const load = useCallback(async () => {
    try {
      const res = await apiFetch('/api/admin/overview');
      setData(res);
    } catch (err) {
      flash('error', err.message);
    } finally {
      setLoading(false);
    }
  }, [apiFetch]);

  useEffect(() => {
    load();
  }, [load]);

  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { key: 'farmers', label: 'Farmers', icon: Users },
    { key: 'farms', label: 'Farm & Land Records', icon: MapPin },
    { key: 'intelligence', label: 'Crop Intelligence', icon: Sparkles },
    { key: 'insurance', label: 'Insurance', icon: ShieldCheck, badge: data?.stats?.pendingInsurance || 0 },
    { key: 'claims', label: 'Claims Management', icon: FileWarning },
    { key: 'discrepancies', label: 'Discrepancies & Agents', icon: AlertOctagon, badge: data?.stats?.discrepancyTickets || 0 },
    { key: 'verification', label: 'Verification & Reports', icon: ClipboardCheck },
    { key: 'grievances', label: 'Grievances', icon: MessageSquareWarning },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'settings', label: 'Settings', icon: Settings },
  ];

  const updateAppStatus = async (id, status, remarks) => {
    try {
      await apiFetch(`/api/admin/applications/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, remarks }),
      });
      flash('success', `Application ${id} updated to ${status}. Farmer notified.`);
      await load();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const updateClaimStatus = async (id, status, decisionNotes) => {
    try {
      await apiFetch(`/api/admin/claims/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, decisionNotes }),
      });
      flash('success', `Claim ${id} set to ${status}. Farmer notified.`);
      await load();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const updateTicket = async (id, patch) => {
    try {
      await apiFetch(`/api/admin/discrepancies/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(patch),
      });
      flash('success', `Discrepancy ticket ${id} updated.`);
      await load();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const updateGrievance = async (id, status, response) => {
    try {
      await apiFetch(`/api/admin/grievances/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, response }),
      });
      flash('success', `Grievance ${id} updated to ${status}.`);
      await load();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const verifyFarm = async (farmId, verificationStatus) => {
    try {
      await apiFetch(`/api/admin/farms/${farmId}/verify`, {
        method: 'PATCH',
        body: JSON.stringify({ verificationStatus }),
      });
      flash('success', `Farm ${farmId} marked ${verificationStatus}.`);
      await load();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const filteredFarmers = (data?.farmers || []).filter((f) => {
    if (roleFilter !== 'all' && f.role !== roleFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      f.name.toLowerCase().includes(q) ||
      f.email.toLowerCase().includes(q) ||
      (f.district || '').toLowerCase().includes(q) ||
      (f.village || '').toLowerCase().includes(q)
    );
  });

  return (
    <PortalLayout
      portalTitle="DHAAN Admin Portal"
      portalSubtitle="Administration, Verification & Operations Desk"
      navItems={navItems}
      activeKey={section}
      onSelect={setSection}
      notifications={data?.notifications || []}
    >
      {feedback.text && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-md border px-4 py-3 text-sm ${
            feedback.type === 'error'
              ? 'border-[#792E46]/40 bg-[#F3E7EA] text-[#5E2135]'
              : 'border-[#204B37]/40 bg-[#FFFFFF] text-[#204B37]'
          }`}
        >
          {feedback.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>{feedback.text}</span>
        </div>
      )}

      <SkeletonHandoff loading={loading} skeleton={<PortalSkeletonGrid cards={8} />}>
        {data && (
        <>
          {/* 1. DASHBOARD */}
          {section === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Administration Dashboard</h1>
                <p className="text-sm text-[#204B37]/70">Live operational summary synced with Farmer & Government portals.</p>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'Total Farmers', value: data.stats.totalFarmers },
                  { label: 'Active Insurance', value: data.stats.activeInsurance },
                  { label: 'Applied Insurance', value: data.stats.appliedInsurance },
                  { label: 'Approved Insurance', value: data.stats.approvedInsurance },
                  { label: 'Pending Insurance', value: data.stats.pendingInsurance },
                  { label: 'Discrepancy Tickets', value: data.stats.discrepancyTickets },
                  { label: 'Pending Verification', value: data.stats.pendingVerification },
                  { label: 'Resolved Cases', value: data.stats.resolvedCases },
                ].map((kpi) => (
                  <div key={kpi.label} className="rounded-md border border-[#C9D8C7] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#204B37]/70">{kpi.label}</p>
                    <p className="mt-1.5 font-serif-editorial text-3xl font-semibold text-[#204B37] tabular-nums">{kpi.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                  <h2 className="text-base font-bold text-[#204B37]">Pending Verification & Alerts</h2>
                  {(data.discrepancyTickets || []).filter((t) => t.status !== 'Resolved').map((t) => (
                    <div key={t.id} className="rounded-sm border border-[#792E46]/40 bg-[#F3E7EA] p-3 text-xs flex justify-between gap-2">
                      <div>
                        <p className="font-bold text-[#5E2135]">{t.id}: {t.type}</p>
                        <p className="text-[#204B37]">{t.summary}</p>
                      </div>
                      <button type="button" onClick={() => setSection('discrepancies')} className="text-[#5E2135] font-bold underline shrink-0">
                        Review
                      </button>
                    </div>
                  ))}
                </div>

                <div className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                  <h2 className="text-base font-bold text-[#204B37]">Recent Audit Trail</h2>
                  <ul className="divide-y divide-[#C9D8C7] text-xs">
                    {(data.auditLogs || []).slice(0, 6).map((a) => (
                      <li key={a.id} className="py-2">
                        <span className="font-bold text-[#204B37]">{a.action}</span> • {a.target} — <span className="text-[#204B37]/70">{a.details}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* 2. FARMERS */}
          {section === 'farmers' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Farmer Management</h1>
                <div className="flex flex-wrap gap-2">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#204B37]/70 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name, district..." className="rounded-sm border border-[#C9D8C7] bg-white pl-8 pr-3 py-1.5 text-sm text-[#204B37]" />
                  </div>
                  <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className="rounded-sm border border-[#C9D8C7] bg-white px-3 py-1.5 text-sm text-[#204B37]">
                    <option value="all">All Roles</option>
                    <option value="owner_farmer">Owner Farmers</option>
                    <option value="renter_farmer">Renter Farmers</option>
                    <option value="farm_assistant">Farm Assistants</option>
                  </select>
                </div>
              </div>
              <div className="rounded-md border border-[#C9D8C7] bg-white overflow-x-auto portal-scroll">
                <table className="w-full text-left text-xs min-w-[680px]">
                  <thead className="bg-[#FFFFFF] border-b border-[#C9D8C7] text-[#204B37] uppercase">
                    <tr><th className="p-3">Name</th><th className="p-3">Role</th><th className="p-3">Location</th><th className="p-3">Email</th><th className="p-3">Status</th></tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9D8C7]">
                    {filteredFarmers.map((f) => (
                      <tr key={f.id} className="odd:bg-white even:bg-white">
                        <td className="p-3 font-bold text-[#204B37]">{f.name}</td>
                        <td className="p-3 text-[#204B37]">{f.role.replace('_', ' ')}</td>
                        <td className="p-3 text-[#204B37]/70">{f.village ? `${f.village}, ` : ''}{f.district}, {f.state}</td>
                        <td className="p-3 text-[#204B37]/70">{f.email}</td>
                        <td className="p-3"><StatusPill value={f.status} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. FARMS & LAND RECORDS */}
          {section === 'farms' && (
            <div className="space-y-5">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Farm & Land Records</h1>
              <FarmLocationsMap farms={data.farms || []} />
              <div className="rounded-md border border-[#C9D8C7] bg-white overflow-x-auto portal-scroll">
                <table className="w-full text-left text-xs min-w-[760px]">
                  <thead className="bg-[#FFFFFF] border-b border-[#C9D8C7] text-[#204B37] uppercase">
                    <tr><th className="p-3">Parcel ID</th><th className="p-3">Farm</th><th className="p-3">Crop / Area</th><th className="p-3">Location</th><th className="p-3">Status</th><th className="p-3">Action</th></tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9D8C7]">
                    {data.farms.map((f) => (
                      <tr key={f.id} className="odd:bg-white even:bg-white">
                        <td className="p-3 font-mono font-semibold text-[#204B37]">{f.parcelId}</td>
                        <td className="p-3 font-bold text-[#204B37]">{f.name} ({f.ownershipType})</td>
                        <td className="p-3 text-[#204B37]">{f.crop} • {f.areaHa} Ha</td>
                        <td className="p-3 text-[#204B37]/70">{f.district}, {f.state}</td>
                        <td className="p-3"><StatusPill value={f.verificationStatus} /></td>
                        <td className="p-3 flex gap-1.5">
                          <button type="button" onClick={() => verifyFarm(f.id, 'Verified')} className="rounded bg-[#204B37] px-2.5 py-1 text-white font-semibold hover:bg-[#183829]">Verify</button>
                          <HoldToConfirmButton
                            onConfirm={() => verifyFarm(f.id, 'Discrepancy Flagged')}
                            label="Hold to Flag"
                            holdingLabel="Flagging..."
                            confirmedLabel="Flagged"
                            className="px-2.5 py-1 font-semibold"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. CROP INTELLIGENCE */}
          {section === 'intelligence' && (
            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Crop Intelligence Monitoring</h1>
              <div className="space-y-3">
                {(data.aiAnalyses || []).map((a) => (
                  <div key={a.id} className="rounded-md border border-[#C9D8C7] bg-white p-4 text-xs flex flex-wrap justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#204B37]">{a.id} • Farm {a.farmId} • {a.type.replace('_', ' ')}</p>
                      <p className="text-[#204B37]">Declared: <strong>{a.declaredCrop}</strong> • AI Finding: <strong>{a.predictedCrop}</strong> {a.confidence != null ? `(${a.confidence}%)` : ''}</p>
                      <p className="text-[#204B37]/70 mt-0.5">{a.notes}</p>
                    </div>
                    <StatusPill value={a.status} />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. INSURANCE MANAGEMENT */}
          {section === 'insurance' && (
            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Insurance Application Management</h1>
              <div className="rounded-md border border-[#C9D8C7] bg-white overflow-x-auto portal-scroll">
                <table className="w-full text-left text-xs min-w-[760px]">
                  <thead className="bg-[#FFFFFF] border-b border-[#C9D8C7] text-[#204B37] uppercase">
                    <tr><th className="p-3">App ID</th><th className="p-3">Scheme</th><th className="p-3">Crop / Area</th><th className="p-3">Sum Insured</th><th className="p-3">Status</th><th className="p-3">Decision</th></tr>
                  </thead>
                  <tbody className="divide-y divide-[#C9D8C7]">
                    {data.applications.map((a) => (
                      <tr key={a.id} className="odd:bg-white even:bg-white">
                        <td className="p-3 font-bold text-[#204B37]">{a.id}</td>
                        <td className="p-3 text-[#204B37]">{a.schemeCode}</td>
                        <td className="p-3 text-[#204B37]">{a.crop} • {a.areaHa} Ha</td>
                        <td className="p-3 text-[#204B37]">₹{a.sumInsured?.toLocaleString('en-IN')}</td>
                        <td className="p-3"><StatusPill value={a.status} /></td>
                        <td className="p-3 flex flex-wrap gap-1.5">
                          <button type="button" onClick={() => updateAppStatus(a.id, 'Approved', 'Approved after document & parcel verification.')} className="rounded bg-[#204B37] px-2.5 py-1 text-white font-semibold hover:bg-[#183829]">Approve</button>
                          <button type="button" onClick={() => updateAppStatus(a.id, 'Pending Documents', 'Additional land/tenancy record requested.')} className="rounded border border-[#204B37] px-2.5 py-1 text-[#204B37] font-semibold hover:bg-[#FFFFFF]">Req Docs</button>
                          <HoldToConfirmButton
                            onConfirm={() => updateAppStatus(a.id, 'Rejected', 'Ineligible or inconsistent application records.')}
                            label="Hold to Reject"
                            holdingLabel="Rejecting..."
                            confirmedLabel="Rejected"
                            className="px-2.5 py-1 font-semibold"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. CLAIMS MANAGEMENT */}
          {section === 'claims' && (
            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Claims Management</h1>
              <div className="space-y-3">
                {data.claims.map((c) => (
                  <div key={c.id} className="rounded-md border border-[#C9D8C7] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="text-xs space-y-1">
                      <p className="text-sm font-bold text-[#204B37]">{c.id} • Policy {c.policyId}</p>
                      <p className="text-[#204B37]"><strong>{c.crop}</strong> — {c.cause} on {c.lossDate}</p>
                      <p className="text-[#204B37]/70">{c.description}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <StatusPill value={c.status} />
                      <button type="button" onClick={() => updateClaimStatus(c.id, 'Under Review', 'Survey assessment scheduled.')} className="rounded border border-[#C9D8C7] bg-white px-2.5 py-1 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]">Review</button>
                      <button type="button" onClick={() => updateClaimStatus(c.id, 'Approved', 'Claim approved after field verification.')} className="rounded bg-[#204B37] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#183829]">Approve</button>
                      <HoldToConfirmButton
                        onConfirm={() => updateClaimStatus(c.id, 'Rejected', 'Insufficient supporting loss evidence.')}
                        label="Hold to Reject"
                        holdingLabel="Rejecting..."
                        confirmedLabel="Rejected"
                        className="px-2.5 py-1 text-xs font-semibold"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. DISCREPANCIES & AGENTS */}
          {section === 'discrepancies' && (
            <div className="space-y-5">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Discrepancies & Verification Agents</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.agents.map((ag) => (
                  <div key={ag.id} className="rounded-md border border-[#C9D8C7] bg-[#FFFFFF] p-4 text-xs flex justify-between items-center">
                    <div>
                      <p className="text-sm font-bold text-[#204B37]">{ag.name}</p>
                      <p className="text-[#204B37]/70">{ag.region}</p>
                    </div>
                    <StatusPill value={ag.status} />
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                {data.discrepancyTickets.map((t) => (
                  <div key={t.id} className="rounded-md border border-[#C9D8C7] bg-white p-5 space-y-3">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#204B37]">{t.id}: {t.type}</p>
                        <p className="text-xs text-[#204B37]/70">Farm {t.farmId} • {t.summary}</p>
                      </div>
                      <div className="flex gap-2">
                        <StatusPill value={t.severity} />
                        <StatusPill value={t.status} />
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <select
                        value={t.assignedAgentId || ''}
                        onChange={(e) => updateTicket(t.id, { assignedAgentId: e.target.value })}
                        className="rounded border border-[#C9D8C7] bg-white px-2.5 py-1 text-xs text-[#204B37]"
                      >
                        {data.agents.map((ag) => <option key={ag.id} value={ag.id}>Assign: {ag.name}</option>)}
                      </select>
                      <button type="button" onClick={() => updateTicket(t.id, { status: 'Resolved', resolutionNotes: 'Verified and reconciled by operations desk.' })} className="rounded bg-[#204B37] px-3 py-1 text-xs font-semibold text-white hover:bg-[#183829]">Mark Resolved</button>
                      <HoldToConfirmButton
                        onConfirm={() => updateTicket(t.id, { status: 'Escalated' })}
                        label="Hold to Escalate"
                        holdingLabel="Escalating..."
                        confirmedLabel="Escalated"
                        className="px-3 py-1 text-xs font-semibold"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. VERIFICATION & REPORTS */}
          {section === 'verification' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-2">
                <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Verification Reports & Audit Trail</h1>
                <button type="button" onClick={() => window.print()} className="no-print inline-flex items-center gap-1.5 rounded-sm border border-[#204B37] bg-white px-3.5 py-2 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]">
                  <Printer className="w-4 h-4" /> Print Report
                </button>
              </div>
              <div className="space-y-3">
                {data.verificationReports.map((v) => (
                  <div key={v.id} className="rounded-md border border-[#C9D8C7] bg-white p-4 text-xs flex justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#204B37]">{v.id} • Farm {v.farmId} — {v.confidenceLabel}</p>
                      <p className="text-[#204B37]/70">Declared: {v.declaredCrop} ({v.declaredAreaHa} Ha) • AI: {v.aiStatus} • Satellite: {v.satelliteStatus}</p>
                    </div>
                    <StatusPill value={v.status} />
                  </div>
                ))}
              </div>
              <div className="rounded-md border border-[#C9D8C7] bg-white p-5">
                <h2 className="text-sm font-bold text-[#204B37] mb-2">System Audit Log</h2>
                <ul className="divide-y divide-[#C9D8C7] text-xs">
                  {data.auditLogs.map((a) => (
                    <li key={a.id} className="py-2 flex flex-wrap justify-between gap-2 text-[#204B37]">
                      <span><strong>{a.actorName}</strong> — {a.action} ({a.target}): {a.details}</span>
                      <span className="text-[#204B37]/70">{a.createdAt.slice(0, 16).replace('T', ' ')}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 9. GRIEVANCES */}
          {section === 'grievances' && (
            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Grievance Management</h1>
              {data.grievances.map((g) => (
                <div key={g.id} className="rounded-md border border-[#C9D8C7] bg-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="text-xs space-y-1">
                    <p className="text-sm font-bold text-[#204B37]">{g.id}: {g.subject}</p>
                    <p className="text-[#204B37]/70">{g.category} • {g.district}, {g.state} — {g.description}</p>
                    {g.response && <p className="text-[#204B37] font-medium">Response: {g.response}</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <StatusPill value={g.status} />
                    <button type="button" onClick={() => updateGrievance(g.id, 'In Progress', 'Assigned to verification desk for follow-up.')} className="rounded border border-[#C9D8C7] bg-white px-2.5 py-1 text-xs font-semibold text-[#204B37] hover:bg-[#FFFFFF]">Mark In Progress</button>
                    <button type="button" onClick={() => updateGrievance(g.id, 'Resolved', 'Resolved by DHAAN Administration Desk.')} className="rounded bg-[#204B37] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#183829]">Resolve</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 10. NOTIFICATIONS */}
          {section === 'notifications' && (
            <div className="space-y-4">
              <h1 className="font-serif-editorial text-3xl font-semibold tracking-tight text-[#204B37]">Admin Notifications</h1>
              <div className="rounded-md border border-[#C9D8C7] bg-white divide-y divide-[#C9D8C7]">
                {(data.notifications || []).map((n) => (
                  <div key={n.id} className="p-4 text-sm">
                    <p className="font-bold text-[#204B37]">{n.title}</p>
                    <p className="text-xs text-[#204B37]/70 mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 11. SETTINGS */}
          {section === 'settings' && (
            <div className="rounded-md border border-[#C9D8C7] bg-white p-6 space-y-3">
              <h1 className="font-serif-editorial text-2xl sm:text-3xl font-semibold tracking-tight text-[#204B37]">Administration & Engine Settings</h1>
              <ul className="space-y-2 text-sm text-[#204B37]">
                <li><strong>Database:</strong> Persistent local JSON store (<code>server/data/dhaan-db.json</code>)</li>
                <li><strong>Auth Security:</strong> <code>scrypt</code> password hashing + HMAC-SHA256 signed role tokens</li>
                <li><strong>Weather API:</strong> Open-Meteo live forecast integration (active, no key required)</li>
                <li><strong>AI Vision & Chat:</strong> Set <code>GEMINI_API_KEY</code> or <code>OPENAI_API_KEY</code> in <code>.env</code></li>
                <li><strong>Satellite NDVI:</strong> Set Sentinel Hub / Bhuvan credentials on server to enable live raster ingestion</li>
              </ul>
            </div>
          )}
        </>
        )}
      </SkeletonHandoff>
    </PortalLayout>
  );
}
