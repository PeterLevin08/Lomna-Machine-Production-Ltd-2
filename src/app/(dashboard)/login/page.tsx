import { getSession } from '@/lib/session';
import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { LoginFormClient } from '@/components/dashboard/login-form';
import { login } from '@/app/actions/auth';

export const metadata: Metadata = { title: 'Admin Login — Lomna', robots: { index: false } };

export default async function LoginPage() {
  const { isAuthenticated } = await getSession();
  if (isAuthenticated) redirect('/dashboard');

  return (
    <div className="flex flex-1 items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="label-mono text-[#1e6fd9] text-[0.62rem] tracking-widest mb-1">LOMNA MACHINE PRODUCTS</p>
          <h1 className="font-display text-2xl font-semibold text-[#0f1a2b]">Admin Dashboard</h1>
        </div>
        <div className="bg-white rounded border border-border shadow-sm p-8">
          <LoginFormClient action={login} />
        </div>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">← Back to site</a>
        </p>
      </div>
    </div>
  );
}
