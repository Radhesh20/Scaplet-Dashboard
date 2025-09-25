'use client';

import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [auth, router]);

  if (!auth.currentUser) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <h1 className="text-4xl font-bold">Welcome to your Dashboard</h1>
      <p className="mt-4 text-lg">You are logged in as {auth.currentUser.email}</p>
      <button
        onClick={() => auth.signOut().then(() => router.push('/login'))}
        className="mt-8 rounded-md bg-primary px-4 py-2 text-primary-foreground"
      >
        Sign Out
      </button>
    </div>
  );
}
