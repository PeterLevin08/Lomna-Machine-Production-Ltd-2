import { Pool } from 'pg';

let _pool: Pool | undefined;
function pool(): Pool {
  if (!_pool) _pool = new Pool({ connectionString: process.env.DATABASE_URL });
  return _pool;
}

export type LeadStatus = 'new' | 'contacted' | 'quoted' | 'won' | 'lost';

export interface Lead {
  id: number;
  name: string;
  phone: string | null;
  email: string;
  service: string | null;
  property_type: string | null;
  preferred_date: string | null;
  project_description: string | null;
  image_urls: string[];
  status: LeadStatus;
  quote_value: number | null;
  notes: string | null;
  lead_source: string;
  created_at: string;
  updated_at: string;
}

export async function getLeads(status?: string): Promise<Lead[]> {
  const db = pool();
  if (status && status !== 'all') {
    const { rows } = await db.query(
      'SELECT * FROM leads WHERE status = $1 ORDER BY created_at DESC',
      [status]
    );
    return rows;
  }
  const { rows } = await db.query('SELECT * FROM leads ORDER BY created_at DESC');
  return rows;
}

export async function getLead(id: number): Promise<Lead | null> {
  const { rows } = await pool().query('SELECT * FROM leads WHERE id = $1', [id]);
  return rows[0] ?? null;
}

export async function createLead(data: {
  name: string; phone: string | null; email: string; service: string | null;
  property_type: string | null; preferred_date: string | null;
  project_description: string | null; image_urls: string[]; lead_source: string;
}): Promise<Lead> {
  const { rows } = await pool().query(
    `INSERT INTO leads (name, phone, email, service, property_type, preferred_date,
      project_description, image_urls, lead_source)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
    [data.name, data.phone, data.email, data.service, data.property_type,
     data.preferred_date || null, data.project_description,
     JSON.stringify(data.image_urls), data.lead_source]
  );
  return rows[0];
}

export async function updateLead(
  id: number,
  updates: { status?: string; quote_value?: number | null; notes?: string | null }
): Promise<Lead | null> {
  const sets: string[] = ['updated_at = NOW()'];
  const vals: unknown[] = [];
  let i = 1;
  if (updates.status !== undefined)      { sets.push(`status = $${i++}`);      vals.push(updates.status); }
  if (updates.quote_value !== undefined) { sets.push(`quote_value = $${i++}`); vals.push(updates.quote_value); }
  if (updates.notes !== undefined)       { sets.push(`notes = $${i++}`);       vals.push(updates.notes); }
  vals.push(id);
  const { rows } = await pool().query(
    `UPDATE leads SET ${sets.join(', ')} WHERE id = $${i} RETURNING *`, vals
  );
  return rows[0] ?? null;
}

export async function getLeadStats() {
  const { rows } = await pool().query(`
    SELECT
      COUNT(*)::int                                        AS total,
      COUNT(*) FILTER (WHERE status='new')::int           AS "new",
      COUNT(*) FILTER (WHERE status='contacted')::int     AS contacted,
      COUNT(*) FILTER (WHERE status='quoted')::int        AS quoted,
      COUNT(*) FILTER (WHERE status='won')::int           AS won,
      COUNT(*) FILTER (WHERE status='lost')::int          AS lost
    FROM leads
  `);
  return rows[0] as { total: number; new: number; contacted: number; quoted: number; won: number; lost: number };
}
