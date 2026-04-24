'use client';

import { Button } from '@/components/ui/Button';

export default function PricingPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-10 py-6">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
          Upgrade Your <span className="text-green-500">Arsenal.</span>
        </h1>
        <p className="text-gray-400 font-bold tracking-widest uppercase text-sm mt-4">
          Choose the plan that fits your execution level. No excuses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* FREE TIER */}
        <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-xl flex flex-col hover:-translate-y-2 transition-transform duration-300">
          <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest mb-2">Rookie</h3>
          <p className="text-5xl font-black text-white mb-6">$0<span className="text-lg text-gray-500">/mo</span></p>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-gray-300 font-bold">
              <span className="text-green-500">✓</span> 1 Active Goal
            </li>
            <li className="flex items-center gap-3 text-gray-300 font-bold">
              <span className="text-green-500">✓</span> 7-Day AI Plans
            </li>
            <li className="flex items-center gap-3 text-gray-300 font-bold">
              <span className="text-green-500">✓</span> Basic Streak Tracking
            </li>
          </ul>
          <Button variant="outline" className="w-full" size="lg">Current Plan</Button>
        </div>

        {/* PRO TIER */}
        <div className="bg-gray-900 border-2 border-green-500 rounded-3xl p-8 shadow-[0_0_30px_rgba(34,197,94,0.15)] flex flex-col hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-green-500 text-black font-black text-xs uppercase tracking-widest px-4 py-1 rounded-bl-xl">Most Popular</div>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <h3 className="text-xl font-black text-green-500 uppercase tracking-widest mb-2 relative z-10">Pro Athlete</h3>
          <p className="text-5xl font-black text-white mb-6 relative z-10">$12<span className="text-lg text-gray-500">/mo</span></p>
          <ul className="space-y-4 mb-8 flex-1 relative z-10">
            <li className="flex items-center gap-3 text-white font-bold">
              <span className="text-green-500">✓</span> Unlimited Goals
            </li>
            <li className="flex items-center gap-3 text-white font-bold">
              <span className="text-green-500">✓</span> 90-Day Advanced AI Plans
            </li>
            <li className="flex items-center gap-3 text-white font-bold">
              <span className="text-green-500">✓</span> Full Analytics Dashboard
            </li>
            <li className="flex items-center gap-3 text-white font-bold">
              <span className="text-green-500">✓</span> Priority AI Processing
            </li>
          </ul>
          <Button variant="primary" className="w-full relative z-10" size="lg">Upgrade to Pro</Button>
        </div>

        {/* PREMIUM TIER */}
        <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-xl flex flex-col hover:-translate-y-2 transition-transform duration-300">
          <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest mb-2">Elite</h3>
          <p className="text-5xl font-black text-white mb-6">$29<span className="text-lg text-gray-500">/mo</span></p>
          <ul className="space-y-4 mb-8 flex-1">
            <li className="flex items-center gap-3 text-gray-300 font-bold">
              <span className="text-green-500">✓</span> Everything in Pro
            </li>
            <li className="flex items-center gap-3 text-gray-300 font-bold">
              <span className="text-green-500">✓</span> 1-on-1 Coach Access
            </li>
            <li className="flex items-center gap-3 text-gray-300 font-bold">
              <span className="text-green-500">✓</span> Custom Meal Plans
            </li>
          </ul>
          <Button variant="outline" className="w-full" size="lg">Go Elite</Button>
        </div>
      </div>
    </div>
  );
}
