'use client';

import { useActionState } from 'react';
import { STATUS_OPTIONS, StatusBadge } from './status-badge';
import { Button } from '@/components/ui/button';
import type { Lead, LeadStatus } from '@/lib/db';

type ActionFn = (prev: unknown, fd: FormData) => Promise<{ success: boolean }>;

export function LeadEditForm({ lead, action }: { lead: Lead; action: ActionFn }) {
  const [state, formAction, isPending] = useActionState(action, null);

  return (
    <div className="bg-white rounded border border-border overflow-hidden sticky top-6">
      <div className="px-5 py-3 border-b border-border bg-secondary/40">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Admin Panel</h2>
      </div>

      <form action={formAction} className="p-5 space-y-5">
        {/* Status */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Lead Status</label>
          <div className="space-y-1.5">
            {STATUS_OPTIONS.map(opt => (
              <label key={opt.value} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value={opt.value}
                  defaultChecked={lead.status === opt.value}
                  className="accent-[#1e6fd9]"
                />
                <StatusBadge status={opt.value as LeadStatus} />
              </label>
            ))}
          </div>
        </div>

        {/* Quote Value */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Quote Value (CAD)</label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">$</span>
            <input
              type="number"
              name="quote_value"
              min="0"
              step="0.01"
              defaultValue={lead.quote_value ?? ''}
              placeholder="0.00"
              className="w-full rounded border border-input bg-background pl-7 pr-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">Internal Notes</label>
          <textarea
            name="notes"
            rows={5}
            defaultValue={lead.notes ?? ''}
            placeholder="Pricing notes, follow-up reminders, special requirements…"
            className="w-full rounded border border-input bg-background px-3.5 py-2.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
          />
        </div>

        {state && 'success' in state && (
          <p className="text-sm text-emerald-700 bg-emerald-50 rounded px-3 py-2">✓ Saved.</p>
        )}

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? 'Saving…' : 'Save Changes'}
        </Button>
      </form>

      <div className="px-5 py-4 border-t border-border bg-secondary/20 space-y-1">
        <p className="text-xs text-muted-foreground">
          <span className="font-medium">Created:</span>{' '}
          {new Date(lead.created_at).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
        <p className="text-xs text-muted-foreground">
          <span className="font-medium">Updated:</span>{' '}
          {new Date(lead.updated_at).toLocaleString('en-CA', { dateStyle: 'medium', timeStyle: 'short' })}
        </p>
      </div>
    </div>
  );
}
