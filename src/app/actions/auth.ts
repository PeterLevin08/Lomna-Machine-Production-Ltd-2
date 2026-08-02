'use server';

import { redirect } from 'next/navigation';
import { createSession, destroySession } from '@/lib/session';

export async function login(_prev: { error?: string } | null, formData: FormData) {
  const password = formData.get('password') as string;
  if (!password || password !== process.env.DASHBOARD_PASSWORD) {
    return { error: 'Incorrect password. Please try again.' };
  }
  await createSession();
  redirect('/dashboard');
}

export async function logout() {
  await destroySession();
  redirect('/login');
}
