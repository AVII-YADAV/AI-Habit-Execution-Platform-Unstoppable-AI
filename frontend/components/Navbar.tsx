import React from 'react';

export function Navbar() {
  return (
    <div className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-800 bg-[#0a0a0a]/80 backdrop-blur-md px-4 shadow-sm sm:px-6 lg:px-8">
      <div className="flex flex-1">
        <h1 className="text-lg font-black text-white uppercase tracking-widest ml-12 lg:ml-0">
          Training Hub
        </h1>
      </div>
      <div className="flex items-center gap-x-4 lg:gap-x-6">
        {/* User profile placeholder */}
        <div className="flex items-center gap-x-3 cursor-pointer hover:scale-105 transition-transform duration-300">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-800 text-sm font-bold text-green-400 ring-2 ring-green-500/50 shadow-[0_0_10px_rgba(34,197,94,0.3)]">
            U
          </div>
        </div>
      </div>
    </div>
  );
}
