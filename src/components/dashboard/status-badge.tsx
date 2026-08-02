import { cn } from '@/lib/utils';
import type { LeadStatus } from '@/lib/db';

const map: Record<LeadStatus, { label: string; className: string }> = {
  new:       { label: 'New',        className: 'bg-blue-50 text-blue-700 border border-blue-200' },
  contacted: { label: 'Contacted',  className: 'bg-amber-50 text-amber-700 border border-amber-200' },
  quoted:    { label: 'Quoted',     className: 'bg-purple-50 text-purple-700 border border-purple-200' },
  won:       { label: 'Won',        className: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
  lost:      { label: 'Lost',       className: 'bg-slate-100 text-slate-500 border border-slate-200' },
};

export function StatusBadge({ status }: { status: LeadStatus }) {
  const { label, className } = map[status] ?? { label: status, className: 'bg-secondary text-foreground' };
  return (
    <span className={cn('inline-flex items-center rounded px-2 py-0.5 text-xs font-medium', className)}>
      {label}
    </span>
  );
}

export const STATUS_OPTIONS: { value: LeadStatus; label: string }[] = [
  { value: 'new',       label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'quoted',    label: 'Quoted' },
  { value: 'won',       label: 'Won' },
  { value: 'lost',      label: 'Lost' },
];
