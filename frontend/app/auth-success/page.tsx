'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useToast } from '@/components/ToastContext';

export default function AuthSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  useEffect(() => {
    const token = searchParams.get('token');
    
    if (token) {
      localStorage.setItem('token', token);
      showToast('Authentication successful', 'success');
      router.push('/dashboard');
    } else {
      showToast('Authentication failed', 'error');
      router.push('/login');
    }
  }, [router, searchParams, showToast]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="text-center space-y-6">
        <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
        <h2 className="text-2xl font-black text-white uppercase tracking-widest italic animate-pulse">
          Authenticating...
        </h2>
      </div>
    </div>
  );
}
