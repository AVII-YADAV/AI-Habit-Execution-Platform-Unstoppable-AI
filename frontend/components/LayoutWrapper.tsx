'use client';

import { usePathname } from 'next/navigation';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';
import { PublicNavbar } from './PublicNavbar';
import { Footer } from './Footer';

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Define routes that shouldn't have the dashboard layout
  const isMarketingRoute = pathname === '/' || pathname === '/login' || pathname === '/register';

  if (isMarketingRoute) {
    return (
      <div className="flex flex-col min-h-screen bg-[#0a0a0a]">
        <PublicNavbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      <div className="flex w-full flex-1 flex-col lg:pl-64">
        <Navbar />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 flex flex-col min-h-screen">
          <div className="flex-1">
            {children}
          </div>
          <Footer />
        </main>
      </div>
    </div>
  );
}
