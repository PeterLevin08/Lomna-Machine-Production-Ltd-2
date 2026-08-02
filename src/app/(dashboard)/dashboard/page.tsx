import { getLeads, getLeadStats } from '@/lib/db';
import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/app/actions/auth';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { formatDistanceToNow } from '@/lib/format';
import type { LeadStatus } from '@/lib/db';

const STATUS_TABS = [
  { value: 'all',       label: 'All' },
  { value: 'new',       label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'quoted',    label: 'Quoted' },
  { value: 'won',       label: 'Won' },
  { value: 'lost',      label: 'Lost' },
] as const;

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { isAuthenticated } = await getSession();
  if (!isAuthenticated) redirect('/login');

  const { status = 'all' } = await searchParams;
  const [leads, stats] = await Promise.all([getLeads(status), getLeadStats()]);

  const statCards = [
    { label: 'Total Leads',  value: stats.total },
    { label: 'New',          value: stats.new,     highlight: true },
    { label: 'Quoted',       value: stats.quoted },
    { label: 'Won',          value: stats.won },
  ];

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 shrink-0 flex-col bg-[#0e1a2c] text-white">
        <div className="px-5 pt-6 pb-4 border-b border-white/10">
          <p className="label-mono text-white/40 text-[0.62rem] tracking-widest mb-1">LOMNA</p>
          <p className="font-display text-sm font-semibold">Admin</p>
        </div>
        <nav className="flex-1 p-3 space-y-0.5">
          <SideLink href="/dashboard" label="Leads" active />
        </nav>
        <div className="p-3 border-t border-white/10">
          <form action={logout}>
            <button type="submit" className="w-full text-left px-3 py-2 rounded text-sm text-white/50 hover:text-white hover:bg-white/10 transition-colors">
              Sign out
            </button>
          </form>
          <a href="/" className="block px-3 py-2 rounded text-sm text-white/50 hover:text-white hover:bg-white/10 transition-colors mt-0.5">
            ← View site
          </a>
        </div>
      </aside>

      {/* Main */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-border px-6 py-4 flex items-center justify-between shrink-0">
          <h1 className="font-display text-lg font-semibold text-[#0f1a2b]">Quote Leads</h1>
          <Link
            href="/quote"
            className="text-xs text-muted-foreground hover:text-primary transition-colors"
            target="_blank"
          >
            View quote form ↗
          </Link>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {statCards.map(c => (
              <div key={c.label} className="bg-white rounded border border-border p-4">
                <p className="text-xs text-muted-foreground mb-1">{c.label}</p>
                <p className={`font-display text-2xl font-semibold ${c.highlight && c.value > 0 ? 'text-[#1e6fd9]' : 'text-[#0f1a2b]'}`}>
                  {c.value}
                </p>
              </div>
            ))}
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1 bg-white rounded border border-border p-1 w-fit">
            {STATUS_TABS.map(tab => (
              <Link
                key={tab.value}
                href={tab.value === 'all' ? '/dashboard' : `/dashboard?status=${tab.value}`}
                className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                  status === tab.value || (tab.value === 'all' && status === 'all')
                    ? 'bg-[#0e1a2c] text-white'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          {/* Leads table */}
          {leads.length === 0 ? (
            <div className="bg-white rounded border border-border p-12 text-center">
              <p className="text-muted-foreground text-sm">No leads yet in this category.</p>
            </div>
          ) : (
            <div className="bg-white rounded border border-border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-secondary/40">
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground">Received</th>
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground">Name</th>
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden sm:table-cell">Contact</th>
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden lg:table-cell">Service</th>
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground">Status</th>
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground hidden md:table-cell">Quote</th>
                      <th className="text-left px-4 py-3 font-medium text-muted-foreground">Source</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {leads.map(lead => (
                      <tr key={lead.id} className="hover:bg-secondary/30 transition-colors">
                        <td className="px-4 py-3 text-muted-foreground text-xs whitespace-nowrap">
                          {formatDistanceToNow(lead.created_at)}
                        </td>
                        <td className="px-4 py-3">
                          <Link
                            href={`/dashboard/leads/${lead.id}`}
                            className="font-medium text-[#0f1a2b] hover:text-[#1e6fd9] transition-colors"
                          >
                            {lead.name}
                          </Link>
                          <p className="text-xs text-muted-foreground truncate max-w-[140px]">{lead.service ?? '—'}</p>
                        </td>
                        <td className="px-4 py-3 hidden sm:table-cell">
                          <p className="text-xs">{lead.phone ?? '—'}</p>
                          <p className="text-xs text-muted-foreground truncate max-w-[180px]">{lead.email}</p>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell text-muted-foreground text-xs">
                          {lead.property_type ?? '—'}
                        </td>
                        <td className="px-4 py-3">
                          <StatusBadge status={lead.status as LeadStatus} />
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell text-xs">
                          {lead.quote_value ? `$${Number(lead.quote_value).toLocaleString('en-CA')}` : '—'}
                        </td>
                        <td className="px-4 py-3 text-xs text-muted-foreground capitalize">
                          {lead.lead_source}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SideLink({ href, label, active }: { href: string; label: string; active?: boolean }) {
  return (
    <Link
      href={href}
      className={`block px-3 py-2 rounded text-sm transition-colors ${
        active ? 'bg-white/10 text-white font-medium' : 'text-white/60 hover:text-white hover:bg-white/10'
      }`}
    >
      {label}
    </Link>
  );
}
