'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Dumbbell, Target, Calendar, Flame, BarChart2, CreditCard, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Dumbbell },
  { name: 'Goals', href: '/goal', icon: Target },
  { name: 'Workout Plan', href: '/workout', icon: Calendar },
  { name: 'Streak', href: '/streak', icon: Flame },
  { name: 'Analytics', href: '/analytics', icon: BarChart2 },
  { name: 'Pricing', href: '/pricing', icon: CreditCard },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-0 left-0 z-50 p-3">
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 bg-gray-900 rounded-md shadow-sm border border-gray-800 text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/80 z-40 lg:hidden transition-opacity backdrop-blur-sm" 
          onClick={() => setIsOpen(false)} 
        />
      )}

      {/* Sidebar component */}
      <div 
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-gray-900 border-r border-gray-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 shrink-0 items-center px-6 border-b border-gray-800 bg-gray-900/50 backdrop-blur-md">
          <Dumbbell className="w-6 h-6 text-green-500 mr-2" />
          <span className="text-xl font-black text-white tracking-tight uppercase italic">UNSTOPPABLE</span>
        </div>
        
        <nav className="flex flex-1 flex-col px-4 py-6 space-y-2 overflow-y-auto">
          {navigation.map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`group flex items-center px-3 py-3 text-sm font-bold rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20 neon-glow'
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white border border-transparent'
                }`}
                onClick={() => setIsOpen(false)}
              >
                <item.icon
                  className={`mr-3 h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isActive ? 'text-green-400 scale-110' : 'text-gray-500 group-hover:text-gray-300'
                  }`}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}
