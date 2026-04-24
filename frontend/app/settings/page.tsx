'use client';

import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import { authApi } from '@/lib/api-client';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ToastContext';

export default function SettingsPage() {
  const router = useRouter();
  const { showToast } = useToast();

  const { data: user, isLoading } = useQuery({
    queryKey: ['user', 'me'],
    queryFn: authApi.getMe,
  });

  const handleLogout = () => {
    localStorage.removeItem('token');
    showToast('Logged out successfully', 'info');
    window.location.href = '/login';
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-6 animate-pulse space-y-8">
        <div className="h-12 bg-gray-800 rounded w-1/3 mb-8"></div>
        <div className="h-64 bg-gray-800 rounded-3xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
          Account <span className="text-gray-500">Settings.</span>
        </h1>
        <p className="text-gray-400 font-bold tracking-widest uppercase text-sm mt-2">
          Manage your profile
        </p>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-2xl space-y-8">
        <div>
          <h3 className="text-xl font-black text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="text-green-500">///</span> User Profile
          </h3>
          
          <div className="bg-gray-900/50 p-6 rounded-2xl border border-gray-800">
            <div className="flex items-center gap-4 mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-800 text-2xl font-bold text-green-400 ring-2 ring-green-500/50 shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                {user?.email?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Email Address</p>
                <p className="text-xl font-bold text-white">{user?.email}</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-800">
              <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-1">Account ID</p>
              <p className="font-mono text-gray-400">{user?.id}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-800">
          <h3 className="text-xl font-black text-white uppercase tracking-wider mb-6 flex items-center gap-2">
            <span className="text-red-500">///</span> Danger Zone
          </h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="danger" onClick={handleLogout} className="w-full sm:w-auto">
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
