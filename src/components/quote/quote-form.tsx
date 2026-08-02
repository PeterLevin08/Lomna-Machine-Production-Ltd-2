'use client';

import { useRef, useState, useActionState } from 'react';
import { submitQuote } from '@/app/actions/leads';
import { Button } from '@/components/ui/button';
import { CheckCircle2, Upload, X } from 'lucide-react';

const SERVICES = [
  'Precision Machining',
  'Custom Machining / Build-to-Print',
  'Welded Industrial Fittings (TSSA)',
  'Non-Welded Fittings & Nipples',
  'Pipe Threading & Prep',
  'Repair / Retrofit',
  'Other / Not Sure',
];

const PROPERTY_TYPES = [
  'Industrial / Manufacturing',
  'Oil & Gas',
  'Municipal / Utilities',
  'Commercial',
  'Residential',
  'Other',
];

export function QuoteForm() {
  const fileRef = useRef<HTMLInputElement>(null);
  const [previews, setPreviews] = useState<{ name: string; url: string }[]>([]);
  const [state, action, isPending] = useActionState(submitQuote, null);

  function handleFiles(files: FileList | null) {
    if (!files) return;
    Array.from(files).slice(0, 5).forEach(f => {
      setPreviews(p => [...p, { name: f.name, url: URL.createObjectURL(f) }]);
    });
  }

  if (state?.success) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="rounded-full bg-emerald-50 p-5 mb-6">
          <CheckCircle2 className="size-10 text-emerald-600" />
        </div>
        <h2 className="font-display text-2xl font-semibold text-[#0f1a2b] mb-3">Request Received</h2>
        <p className="text-muted-foreground max-w-md">
          Thank you — we&apos;ve received your quote request and will be in touch within one business day.
          Check your email for a confirmation.
        </p>
        <a href="/" className="mt-8 text-sm text-primary hover:underline">
          ← Back to Lomna
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-10">
      {/* ── 01 Contact ─────────────────────────────────────────── */}
      <section>
        <SectionHeader n="01" title="Contact Details" />
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Full Name" name="name" required placeholder="Jane Smith" />
          <Field label="Phone Number" name="phone" type="tel" placeholder="(416) 555-0100" />
          <Field label="Email Address" name="email" type="email" required placeholder="jane@company.com" />
        </div>
      </section>

      {/* ── 02 Project Details ─────────────────────────────────── */}
      <section>
        <SectionHeader n="02" title="Project Details" />
        <div className="grid gap-5 sm:grid-cols-3">
          <SelectField label="Service Required" name="service" options={SERVICES} placeholder="Select a service…" />
          <SelectField label="Industry / Property Type" name="property_type" options={PROPERTY_TYPES} placeholder="Select type…" />
          <Field label="Preferred Start Date" name="preferred_date" type="date" />
        </div>
      </section>

      {/* ── 03 Description + Images ────────────────────────────── */}
      <section>
        <SectionHeader n="03" title="About Your Project" />
        <div className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Project Description{' '}
              <span className="text-muted-foreground font-normal">
                (dimensions, material, quantity, deadline, or anything else useful)
              </span>
            </label>
            <textarea
              name="project_description"
              rows={5}
              placeholder="e.g. 50 × 1½″ NPT × 6″ 316 SS nipples, threaded both ends, to DIN standard…"
              className="w-full rounded border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Reference Images or Drawings{' '}
              <span className="text-muted-foreground font-normal">(photos, prints, worn parts — optional)</span>
            </label>
            <div
              role="button"
              tabIndex={0}
              className="rounded border-2 border-dashed border-border bg-secondary/40 hover:border-primary/50 hover:bg-secondary/70 transition-colors cursor-pointer"
              onClick={() => fileRef.current?.click()}
              onKeyDown={e => e.key === 'Enter' && fileRef.current?.click()}
              onDragOver={e => e.preventDefault()}
              onDrop={e => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
            >
              <input
                ref={fileRef}
                type="file"
                name="images"
                multiple
                accept="image/*,.pdf"
                className="sr-only"
                onChange={e => handleFiles(e.target.files)}
              />
              <div className="flex flex-col items-center py-8 px-4 text-center pointer-events-none">
                <Upload className="size-7 text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  <span className="text-primary font-medium">Click to browse</span> or drag &amp; drop
                </p>
                <p className="text-xs text-muted-foreground mt-1">JPG, PNG, PDF · up to 5 files</p>
              </div>
            </div>

            {previews.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {previews.map((p, i) => (
                  <div key={i} className="relative group rounded border border-border bg-card overflow-hidden w-20 h-20">
                    <img src={p.url} alt={p.name} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPreviews(ps => ps.filter((_, j) => j !== i))}
                      className="absolute top-0.5 right-0.5 rounded-full bg-black/60 p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="size-3 text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {state?.error && (
        <p className="text-sm text-destructive bg-destructive/10 rounded px-4 py-3">{state.error}</p>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Prefer to call?{' '}
          <a href="tel:+14162333136" className="text-primary font-medium hover:underline">(416) 233-3136</a>
          {' '}· Mon–Fri 9 am–5 pm
        </p>
        <Button type="submit" size="lg" disabled={isPending} className="sm:min-w-52">
          {isPending ? 'Submitting…' : 'Submit Quote Request'}
        </Button>
      </div>
    </form>
  );
}

function SectionHeader({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="label-mono text-primary text-[0.68rem] tracking-widest">{n}</span>
      <h2 className="font-display text-base font-semibold text-[#0f1a2b]">{title}</h2>
      <div className="flex-1 border-t border-border" />
    </div>
  );
}

function Field({ label, name, type = 'text', required, placeholder }: {
  label: string; name: string; type?: string; required?: boolean; placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}{required && <span className="text-primary ml-0.5">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        className="w-full rounded border border-input bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}

function SelectField({ label, name, options, placeholder, required }: {
  label: string; name: string; options: string[]; placeholder?: string; required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">
        {label}{required && <span className="text-primary ml-0.5">*</span>}
      </label>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full rounded border border-input bg-card px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      >
        {placeholder && <option value="" disabled>{placeholder}</option>}
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}
