import { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  Landmark,
  Users,
  MessageSquareWarning,
  Sparkles,
  ShieldAlert,
  IndianRupee,
  FileBarChart2,
  Loader2,
  ExternalLink,
  Download,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import PortalLayout from '../layouts/PortalLayout';
import IndiaCoverageMap from '../components/IndiaCoverageMap';
import { useAuth } from '../context/AuthContext';
import { OFFICIAL_LINKS } from '../data/officialLinks';

const PIE_COLORS = ['#4F7F2B', '#8DBB55', '#DDA58E', '#24451F', '#A9B77B'];

export default function GovPortalPage() {
  const { apiFetch } = useAuth();
  const [section, setSection] = useState('dashboard');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedState, setSelectedState] = useState('All States');
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const flash = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 5000);
  };

  const load = useCallback(async () => {
    try {
      const res = await apiFetch('/api/gov/overview');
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
    { key: 'policy', label: 'Policy Oversight', icon: Landmark },
    { key: 'enrollment', label: 'Farmer Enrollment', icon: Users },
    { key: 'grievances', label: 'Grievances', icon: MessageSquareWarning },
    { key: 'intelligence', label: 'Crop Intelligence', icon: Sparkles },
    { key: 'fraud', label: 'Fraud Alerts', icon: ShieldAlert, badge: data?.platformAggregates?.fraudAlertsOpen || 0 },
    { key: 'budget', label: 'Budget Tracking', icon: IndianRupee },
    { key: 'reports', label: 'Reports', icon: FileBarChart2 },
  ];

  const updateAlert = async (id, status, decisionNotes) => {
    try {
      await apiFetch(`/api/gov/fraud-alerts/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ status, decisionNotes }),
      });
      flash('success', `Investigation lead ${id} updated to ${status}.`);
      await load();
    } catch (err) {
      flash('error', err.message);
    }
  };

  const exportCsv = () => {
    if (!data) return;
    const rows = [
      ['State', 'Farms', 'Area (Ha)', 'Active Policies', 'Discrepancies'],
      ...data.stateDistribution.map((s) => [s.state, s.farms, s.areaHa, s.policies, s.discrepancies]),
    ];
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dhaan-gov-state-oversight.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PortalLayout
      portalTitle="DHAAN GOV Portal"
      portalSubtitle="Government Oversight, Policy Analytics & Budget Monitoring"
      navItems={navItems}
      activeKey={section}
      onSelect={setSection}
    >
      {feedback.text && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
            feedback.type === 'error'
              ? 'border-[#DDA58E] bg-[#F4E4E5] text-[#7D4447]'
              : 'border-[#4F7F2B]/40 bg-[#F5E9B5] text-[#24451F]'
          }`}
        >
          {feedback.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {loading ? (
        <div className="py-20 flex items-center justify-center gap-2 text-sm text-[#4D6648]">
          <Loader2 className="w-5 h-5 animate-spin text-[#4F7F2B]" />
          <span>Loading DHAAN GOV oversight console...</span>
        </div>
      ) : (
        <>
          {/* 1. DASHBOARD */}
          {section === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-bold text-[#24451F]">State-Level Oversight Dashboard</h1>
                <p className="text-sm text-[#4D6648]">
                  Combines verified PIB national PMFBY totals with live aggregated DHAAN platform records.
                </p>
              </div>

              {/* Verified National Totals */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'National Applications Insured (PIB)', value: data.officialPibNational.applicationsInsured },
                  { label: 'National Claims Disbursed (PIB)', value: data.officialPibNational.claimsDisbursed },
                  { label: 'FY 2026–27 Budget Outlay (PIB)', value: `₹${data.officialPibNational.fy2026BudgetCr.toLocaleString('en-IN')} Cr` },
                  { label: 'Platform Compliance Rate', value: `${data.platformAggregates.compliancePct}%` },
                  { label: 'DHAAN Enrolled Farmers', value: data.platformAggregates.enrolledFarmers },
                  { label: 'Active Policies (Platform)', value: data.platformAggregates.activePolicies },
                  { label: 'Pending Grievances', value: data.platformAggregates.pendingGrievances },
                  { label: 'Open Fraud Investigation Leads', value: data.platformAggregates.fraudAlertsOpen },
                ].map((k) => (
                  <div key={k.label} className="rounded-xl border border-[#C8D3A8] bg-white p-4">
                    <p className="text-[11px] font-bold uppercase tracking-wide text-[#4D6648]">{k.label}</p>
                    <p className="mt-1.5 text-xl font-bold text-[#24451F] tabular-nums">{k.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 rounded-xl border border-[#C8D3A8] bg-white p-5">
                  <h2 className="text-base font-bold text-[#24451F] mb-3">Platform Registered Area by State (Hectares)</h2>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={data.stateDistribution}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#F5E9B5" vertical={false} />
                        <XAxis dataKey="state" tick={{ fontSize: 12 }} />
                        <YAxis tick={{ fontSize: 12 }} />
                        <Tooltip />
                        <Bar dataKey="areaHa" name="Area (Ha)" fill="#4F7F2B" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="lg:col-span-5 rounded-xl border border-[#C8D3A8] bg-white p-5">
                  <h2 className="text-base font-bold text-[#24451F] mb-3">Crop Distribution (Area Ha)</h2>
                  <div className="h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={data.cropDistribution} dataKey="areaHa" nameKey="crop" innerRadius={50} outerRadius={85}>
                          {data.cropDistribution.map((c, idx) => <Cell key={c.crop} fill={PIE_COLORS[idx % PIE_COLORS.length]} />)}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. POLICY OVERSIGHT */}
          {section === 'policy' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-2xl font-bold text-[#24451F]">Policy Oversight & India Participation Map</h1>
                <a href={OFFICIAL_LINKS.stateWiseReport} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3E6621]">
                  <span>Official State-wise Report</span> <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <div className="rounded-xl border border-[#C8D3A8] bg-white p-5">
                <IndiaCoverageMap selectedState={selectedState} onSelectState={setSelectedState} />
              </div>
            </div>
          )}

          {/* 3. FARMER ENROLLMENT */}
          {section === 'enrollment' && (
            <div className="space-y-5">
              <h1 className="text-2xl font-bold text-[#24451F]">Farmer Enrollment Monitoring</h1>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl border border-[#C8D3A8] bg-white p-5"><p className="text-xs font-bold text-[#4D6648]">Owner Farmers</p><p className="text-2xl font-bold text-[#24451F]">{data.platformAggregates.ownerFarmers}</p></div>
                <div className="rounded-xl border border-[#C8D3A8] bg-white p-5"><p className="text-xs font-bold text-[#4D6648]">Renter Farmers</p><p className="text-2xl font-bold text-[#24451F]">{data.platformAggregates.renterFarmers}</p></div>
                <div className="rounded-xl border border-[#C8D3A8] bg-white p-5"><p className="text-xs font-bold text-[#4D6648]">Total Area Covered</p><p className="text-2xl font-bold text-[#24451F]">{data.platformAggregates.totalRegisteredAreaHa} Ha</p></div>
              </div>
              <div className="rounded-xl border border-[#C8D3A8] bg-white overflow-x-auto portal-scroll">
                <table className="w-full text-left text-xs min-w-[540px]">
                  <thead className="bg-[#F5E9B5] border-b border-[#A9B77B] text-[#24451F] uppercase">
                    <tr><th className="p-3">State</th><th className="p-3">Farms</th><th className="p-3">Area (Ha)</th><th className="p-3">Active Policies</th><th className="p-3">Flagged</th></tr>
                  </thead>
                  <tbody className="divide-y divide-[#E9EFDA]">
                    {data.stateDistribution.map((s) => (
                      <tr key={s.state} className="odd:bg-white even:bg-[#FFF8E5]/60">
                        <td className="p-3 font-bold text-[#24451F]">{s.state}</td>
                        <td className="p-3">{s.farms}</td>
                        <td className="p-3">{s.areaHa}</td>
                        <td className="p-3">{s.policies}</td>
                        <td className="p-3 font-semibold text-[#7D4447]">{s.discrepancies}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. GRIEVANCES */}
          {section === 'grievances' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#24451F]">Government Grievance Monitoring</h1>
              <div className="space-y-3">
                {data.grievances.map((g) => (
                  <div key={g.id} className="rounded-xl border border-[#C8D3A8] bg-white p-4 text-xs flex justify-between gap-2">
                    <div>
                      <p className="font-bold text-[#24451F]">{g.id}: {g.subject}</p>
                      <p className="text-[#4D6648]">{g.state} • {g.district} • {g.category}</p>
                    </div>
                    <span className="rounded-full bg-[#F5E9B5] px-2.5 py-0.5 font-bold text-[#24451F] self-start">{g.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 5. CROP INTELLIGENCE */}
          {section === 'intelligence' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#24451F]">Aggregated Crop Intelligence</h1>
              <div className="space-y-3">
                {data.verificationSummary.map((v) => (
                  <div key={v.id} className="rounded-xl border border-[#C8D3A8] bg-white p-4 text-xs">
                    <p className="font-bold text-[#24451F]">{v.id} • Farm {v.farmId} — {v.confidenceLabel}</p>
                    <p className="text-[#4D6648] mt-1">Declared: {v.declaredCrop} ({v.declaredAreaHa} Ha) • AI: {v.aiStatus} • Satellite: {v.satelliteStatus}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 6. FRAUD ALERTS */}
          {section === 'fraud' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#24451F]">Fraud Alerts & Investigation Leads</h1>
              <div className="rounded-lg border border-[#8DBB55]/60 bg-[#F5E9B5] px-4 py-3 text-xs text-[#24451F]">
                <strong>Governance Principle:</strong> Automated alerts are investigation leads requiring human verification, never automatic proof of fraud.
              </div>
              <div className="space-y-3">
                {data.fraudAlerts.map((a) => (
                  <div key={a.id} className="rounded-xl border border-[#C8D3A8] bg-white p-5 space-y-3">
                    <div className="flex flex-wrap justify-between gap-2">
                      <div>
                        <p className="text-sm font-bold text-[#24451F]">{a.id}: {a.alertType}</p>
                        <p className="text-xs text-[#4D6648]">{a.district}, {a.state} • Farm {a.farmId} • Linked Ticket: {a.ticketId}</p>
                      </div>
                      <span className="rounded-full bg-[#F5E9B5] px-2.5 py-0.5 text-xs font-bold text-[#4F7F2B] self-start">{a.status}</span>
                    </div>
                    <p className="text-xs text-[#24451F]">{a.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      <button type="button" onClick={() => updateAlert(a.id, 'Under Investigation', 'Requested district officer verification.')} className="rounded border border-[#C8D3A8] px-3 py-1 text-xs font-semibold">Investigate</button>
                      <button type="button" onClick={() => updateAlert(a.id, 'Escalated', 'Escalated to State Level Grievance Committee.')} className="rounded border border-[#7D4447] px-3 py-1 text-xs font-semibold text-[#7D4447]">Escalate</button>
                      <button type="button" onClick={() => updateAlert(a.id, 'Closed', 'Verified and closed — no irregularity found.')} className="rounded bg-[#4F7F2B] px-3 py-1 text-xs font-semibold text-white hover:bg-[#3E6621]">Close Lead</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 7. BUDGET TRACKING */}
          {section === 'budget' && (
            <div className="space-y-4">
              <h1 className="text-2xl font-bold text-[#24451F]">Budget Tracking</h1>
              <div className="rounded-xl border border-[#C8D3A8] bg-white p-6 space-y-3">
                {data.budgetRecords.map((b) => (
                  <div key={b.id} className="rounded-lg bg-[#F5E9B5] border border-[#C8D3A8] p-4">
                    <p className="text-xs font-bold uppercase text-[#4F7F2B]">{b.fiscalYear} • Verified Source</p>
                    <h2 className="text-lg font-bold text-[#24451F] mt-1">{b.scheme}</h2>
                    <p className="text-2xl font-bold text-[#24451F] mt-2">₹{b.allocatedCr.toLocaleString('en-IN')} Crore Allocated</p>
                    <p className="text-xs text-[#4D6648] mt-1">
                      State-wise / district-wise real-time disbursement split is currently unavailable on this public interface. Source: {b.source}.
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. REPORTS */}
          {section === 'reports' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-2xl font-bold text-[#24451F]">Government Reports & Official Downloads</h1>
                <button type="button" onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7F2B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3E6621]">
                  <Download className="w-4 h-4" /> Export State Oversight CSV
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { label: 'Official PMFBY Enrolment Report (ZIP)', url: OFFICIAL_LINKS.enrolmentReportZip },
                  { label: 'Official PMFBY Parliament Report (ZIP)', url: OFFICIAL_LINKS.parliamentReportZip },
                  { label: 'Official Graphical Dashboard', url: OFFICIAL_LINKS.dashboard },
                  { label: 'Official State-wise Report', url: OFFICIAL_LINKS.stateWiseReport },
                ].map((r) => (
                  <a key={r.label} href={r.url} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-[#C8D3A8] bg-white p-4 flex items-center justify-between hover:border-[#4F7F2B]">
                    <span className="text-sm font-bold text-[#24451F]">{r.label}</span>
                    <ExternalLink className="w-4 h-4 text-[#4F7F2B]" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </PortalLayout>
  );
}
