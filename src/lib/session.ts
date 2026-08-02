import { cookies } from 'next/headers';
import { createHmac, timingSafeEqual } from 'crypto';

export const COOKIE_NAME = 'lomna-admin';
const PAYLOAD = 'authenticated';

function sign(secret: string): string {
  const mac = createHmac('sha256', secret).update(PAYLOAD).digest('hex');
  return `${PAYLOAD}.${mac}`;
}

function verify(raw: string, secret: string): boolean {
  try {
    const expected = Buffer.from(sign(secret));
    const actual   = Buffer.from(raw);
    if (expected.length !== actual.length) return false;
    return timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

export async function getSession(): Promise<{ isAuthenticated: boolean }> {
  const secret = process.env.SESSION_SECRET;
  if (!secret) return { isAuthenticated: false };
  const store = await cookies();
  const raw   = store.get(COOKIE_NAME)?.value;
  if (!raw) return { isAuthenticated: false };
  return { isAuthenticated: verify(raw, secret) };
}

export async function createSession(): Promise<void> {
  const secret = process.env.SESSION_SECRET;
  if (!secret) throw new Error('SESSION_SECRET not set');
  const store = await cookies();
  store.set(COOKIE_NAME, sign(secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  });
}

export async function destroySession(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
