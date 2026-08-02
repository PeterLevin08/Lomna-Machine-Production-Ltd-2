import { getLead } from '@/lib/db';
import { getSession } from '@/lib/session';
import { updateLeadAction } from '@/app/actions/leads';
import { redirect, notFound } from 'next/navigation';
import Link from 'next/link';
import { logout } from '@/app/actions/auth';
import { StatusBadge } from '@/components/dashboard/status-badge';
import { LeadEditForm } from '@/components/dashboard/lead-edit-form';
import { formatDate } from '@/lib/format';
import { ArrowLeft } from 'lucide-react';

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { isAuthenticated } = await getSession();
  if (!isAuthenticated) redirect('/login');

  const { id } = await params;
  const lead = await getLead(parseInt(id, 10));
  if (!lead) notFound();

  // Bind the action with the lead id — this is a Server Component so .bind() works
  const action = updateLeadAction.bind(null, lead.id);

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Sidebar */}
      <aside className="hidden md:flex w-56 shrink-0 flex-col bg-[#0e1a2c] text-white">
        <div className="px-5 pt-6 pb-4 border-b border-white/10">
          <p className="label-mono text-white/40 text-[0.62rem] tracking-widest mb-1">LOMNA</p>
          <p className="font-display text-sm font-semibold">Admin</p>
        </div>
        <nav className="flex-1 p-3">
          <Link href="/dashboard" className="block px-3 py-2 rounded text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors">
            Leads
          </Link>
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
        <header className="bg-white border-b border-border px-6 py-4 flex items-center gap-4 shrink-0">
          <Link href="/dashboard" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-4" />
            All Leads
          </Link>
          <div className="h-4 w-px bg-border" />
          <h1 className="font-display text-base font-semibold text-[#0f1a2b] flex-1 truncate">{lead.name}</h1>
          <StatusBadge status={lead.status} />
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid lg:grid-cols-[1fr_360px] gap-6 max-w-5xl">
            {/* ── Lead Info ── */}
            <div className="space-y-5">
              <InfoCard title="Contact Details">
                <Row label="Name"  value={lead.name} />
                <Row label="Phone" value={lead.phone ?? '—'} href={lead.phone ? `tel:${lead.phone}` : undefined} />
                <Row label="Email" value={lead.email} href={`mailto:${lead.email}`} />
                <Row label="Received" value={formatDate(lead.created_at)} />
                <Row label="Source" value={lead.lead_source} className="capitalize" />
              </InfoCard>

              <InfoCard title="Project Details">
                <Row label="Service"        value={lead.service ?? '—'} />
                <Row label="Property Type"  value={lead.property_type ?? '—'} />
                <Row label="Preferred Date" value={lead.preferred_date ?? '—'} />
              </InfoCard>

              {lead.project_description && (
                <InfoCard title="Project Description">
                  <p className="text-sm text-foreground whitespace-pre-wrap leading-relaxed">
                    {lead.project_description}
                  </p>
                </InfoCard>
              )}

              {lead.image_urls.length > 0 && (
                <InfoCard title={`Images (${lead.image_urls.length})`}>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {lead.image_urls.map((url, i) => (
                      <a key={i} href={url} target="_blank" rel="noopener noreferrer">
                        <img
                          src={url}
                          alt={`Upload ${i + 1}`}
                          className="w-full aspect-square object-cover rounded border border-border hover:opacity-80 transition-opacity"
                        />
                      </a>
                    ))}
                  </div>
                </InfoCard>
              )}
            </div>

            {/* ── Admin Panel ── */}
            <LeadEditForm lead={lead} action={action} />
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded border border-border overflow-hidden">
      <div className="px-5 py-3 border-b border-border bg-secondary/40">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{title}</h2>
      </div>
      <div className="p-5 space-y-3">{children}</div>
    </div>
  );
}

function Row({ label, value, href, className }: { label: string; value: string; href?: string; className?: string }) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <span className="text-muted-foreground shrink-0 w-36">{label}</span>
      {href ? (
        <a href={href} className="text-[#1e6fd9] hover:underline text-right">{value}</a>
      ) : (
        <span className={`text-foreground text-right ${className ?? ''}`}>{value}</span>
      )}
    </div>
  );
}
