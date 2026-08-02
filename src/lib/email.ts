import nodemailer from 'nodemailer';
import type { Lead } from './db';
import { site } from './site';

function getTransport() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT ?? '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function sendOwnerNotification(lead: Lead): Promise<void> {
  const t = getTransport();
  const to = process.env.OWNER_EMAIL ?? process.env.SMTP_USER;
  if (!t || !to) {
    console.log(`[email] SMTP not configured — skipping owner notification for lead #${lead.id}`);
    return;
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? '';
  await t.sendMail({
    from: `"${site.name}" <${process.env.SMTP_USER}>`,
    to,
    subject: `New Quote Request — ${lead.service ?? 'General'} from ${lead.name}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#0f1a2b">New Quote Request #${lead.id}</h2>
        <table style="border-collapse:collapse;width:100%">
          <tr><td style="padding:8px 0;font-weight:600;width:160px">Name</td><td>${lead.name}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Phone</td><td>${lead.phone ?? '—'}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Email</td><td><a href="mailto:${lead.email}">${lead.email}</a></td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Service</td><td>${lead.service ?? '—'}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Property Type</td><td>${lead.property_type ?? '—'}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Preferred Date</td><td>${lead.preferred_date ?? '—'}</td></tr>
          <tr><td style="padding:8px 0;font-weight:600">Images</td><td>${lead.image_urls.length > 0 ? `${lead.image_urls.length} file(s)` : 'None'}</td></tr>
        </table>
        <h3 style="color:#0f1a2b;margin-top:24px">Project Description</h3>
        <p style="background:#f2f5f9;padding:16px;border-left:3px solid #1e6fd9;margin:0">${lead.project_description ?? '—'}</p>
        <p style="margin-top:24px">
          <a href="${siteUrl}/dashboard/leads/${lead.id}"
             style="background:#1e6fd9;color:#fff;padding:12px 24px;text-decoration:none;border-radius:4px;display:inline-block">
            View in Dashboard →
          </a>
        </p>
      </div>`,
  });
}

export async function sendCustomerConfirmation(lead: Lead): Promise<void> {
  const t = getTransport();
  if (!t) return;
  await t.sendMail({
    from: `"${site.name}" <${process.env.SMTP_USER}>`,
    to: lead.email,
    subject: `Quote Request Received — ${site.name}`,
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
        <h2 style="color:#0f1a2b">Thank you, ${lead.name}!</h2>
        <p>We've received your quote request${lead.service ? ` for <strong>${lead.service}</strong>` : ''} and will be in touch within <strong>1 business day</strong>.</p>
        <p>If you have any urgent questions you can reach us directly:</p>
        <p>
          <a href="tel:${site.phone}" style="color:#1e6fd9;font-weight:600">${site.phoneDisplay}</a><br>
          ${site.address.line1}, ${site.address.city}, ${site.address.province} ${site.address.postal}
        </p>
        <hr style="border:none;border-top:1px solid #dce3ec;margin:24px 0">
        <p style="color:#55637a;font-size:13px">${site.name} · Est. ${site.established}</p>
      </div>`,
  });
}
