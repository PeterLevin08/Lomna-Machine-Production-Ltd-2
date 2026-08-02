'use server';

import { revalidatePath } from 'next/cache';
import { createLead, updateLead } from '@/lib/db';
import { sendOwnerNotification, sendCustomerConfirmation } from '@/lib/email';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';

export async function submitQuote(_prev: unknown, formData: FormData) {
  const name        = (formData.get('name') as string)?.trim();
  const email       = (formData.get('email') as string)?.trim();
  const phone       = (formData.get('phone') as string)?.trim() || null;
  const service     = (formData.get('service') as string) || null;
  const propertyType = (formData.get('property_type') as string) || null;
  const preferredDate = (formData.get('preferred_date') as string) || null;
  const description = (formData.get('project_description') as string)?.trim() || null;
  const files       = formData.getAll('images') as File[];

  if (!name || !email) return { error: 'Name and email are required.' };

  // Save uploaded images
  const imageUrls: string[] = [];
  const validFiles = files.filter(f => f.size > 0);
  if (validFiles.length > 0) {
    const uploadDir = join(process.cwd(), 'public', 'uploads');
    await mkdir(uploadDir, { recursive: true });
    for (const file of validFiles.slice(0, 5)) {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filename = `${randomUUID()}.${ext}`;
      await writeFile(join(uploadDir, filename), Buffer.from(await file.arrayBuffer()));
      imageUrls.push(`/uploads/${filename}`);
    }
  }

  const lead = await createLead({
    name, phone, email, service,
    property_type: propertyType,
    preferred_date: preferredDate,
    project_description: description,
    image_urls: imageUrls,
    lead_source: 'website',
  });

  // Fire-and-forget emails — don't block the response
  void Promise.all([
    sendOwnerNotification(lead).catch(e => console.error('[email] owner:', e)),
    sendCustomerConfirmation(lead).catch(e => console.error('[email] customer:', e)),
  ]);

  return { success: true as const };
}

export async function updateLeadAction(id: number, formData: FormData) {
  const status      = (formData.get('status') as string) || undefined;
  const quoteStr    = (formData.get('quote_value') as string)?.trim();
  const notes       = (formData.get('notes') as string) ?? undefined;
  const quote_value = quoteStr ? parseFloat(quoteStr) : quoteStr === '' ? null : undefined;

  await updateLead(id, { status, quote_value, notes });
  revalidatePath('/dashboard');
  revalidatePath(`/dashboard/leads/${id}`);
  return { success: true };
}
