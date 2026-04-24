'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export function PublicNavbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, [pathname]); // Re-check on route change

  return (
    <nav className="sticky top-0 z-50 w-full flex h-20 items-center justify-between border-b border-gray-800 bg-[#0a0a0a]/90 backdrop-blur-md px-6 shadow-sm lg:px-8">
      {/* Logo */}
      <div className="flex shrink-0">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-black text-white uppercase tracking-tight italic group-hover:text-green-400 transition-colors">
            Unstoppable AI <span className="text-xl not-italic">💪</span>
          </span>
        </Link>
      </div>

      {/* Center Links */}
      <div className="hidden md:flex items-center gap-8">
        <Link 
          href="/" 
          className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === '/' ? 'text-green-500 neon-glow' : 'text-gray-400 hover:text-green-400'}`}
        >
          Home
        </Link>
        <Link 
          href="/dashboard" 
          className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname?.startsWith('/dashboard') ? 'text-green-500 neon-glow' : 'text-gray-400 hover:text-green-400'}`}
        >
          Dashboard
        </Link>
        <Link 
          href="/pricing" 
          className={`text-sm font-bold uppercase tracking-widest transition-colors ${pathname === '/pricing' ? 'text-green-500 neon-glow' : 'text-gray-400 hover:text-green-400'}`}
        >
          Pricing
        </Link>
      </div>

      {/* Right side (Auth / Profile) */}
      <div className="flex items-center gap-4">
        {isLoggedIn ? (
          <Link href="/settings" className="flex items-center gap-3 cursor-pointer hover:scale-105 transition-transform duration-300">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-sm font-bold text-green-400 ring-2 ring-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]">
              U
            </div>
          </Link>
        ) : (
          <>
            <Link 
              href="/login" 
              className="hidden sm:block text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              className="px-6 py-3 bg-green-500 text-black text-sm font-black uppercase tracking-widest rounded-xl hover:bg-green-400 transition-colors neon-glow-hover active:scale-95"
            >
              Start Free
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
