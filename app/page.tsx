'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useApp } from '@/lib/context';

export default function MainPage() {
  const router = useRouter();
  const { activeRole, currentUser } = useApp();

  useEffect(() => {
    if (activeRole) {
      router.replace(`/${activeRole.toLowerCase()}/dashboard`);
    } else {
      router.replace('/login');
    }
  }, [activeRole, router]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-400 flex items-center justify-center text-xs font-mono">
      Redirecting to PEP Portal...
    </div>
  );
}
