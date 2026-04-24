'use client';

import Link from 'next/link';
import { Target, Flame, BarChart2 } from 'lucide-react';
import { TaskCard } from '@/components/TaskCard';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center w-full relative overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-20 left-0 w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-20 right-0 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

      {/* 1. HERO SECTION */}
      <section className="w-full max-w-7xl mx-auto px-6 py-24 md:py-32 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter italic mb-6 leading-tight">
          Build Your Dream <br className="hidden md:block" />
          <span className="text-green-500">Physique with AI <span className="not-italic">💪</span></span>
        </h1>
        <p className="text-lg md:text-xl text-gray-400 font-bold max-w-2xl tracking-wide mb-12">
          Get daily workout plans, track streaks, stay consistent. The ultimate execution engine for your fitness journey.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
          <Link 
            href="/register"
            className="w-full sm:w-auto px-8 py-5 bg-green-500 text-black text-lg font-black uppercase tracking-widest rounded-xl hover:bg-green-400 transition-all neon-glow-hover active:scale-95 text-center"
          >
            Start Free
          </Link>
          <Link 
            href="/dashboard"
            className="w-full sm:w-auto px-8 py-5 bg-transparent border-2 border-gray-700 text-white text-lg font-black uppercase tracking-widest rounded-xl hover:bg-gray-800 hover:border-gray-600 transition-all active:scale-95 text-center"
          >
            Go to Dashboard
          </Link>
        </div>
      </section>

      {/* 2. FEATURES SECTION */}
      <section className="w-full max-w-7xl mx-auto px-6 py-20 border-t border-gray-800/50">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#111] p-8 rounded-3xl border border-gray-800 shadow-xl hover:-translate-y-2 transition-transform duration-300">
            <Target className="w-12 h-12 text-green-500 mb-6" />
            <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-3">AI Workout Plans</h3>
            <p className="text-gray-400 font-bold">Set your goal and let our AI generate a brutal, hyper-optimized daily roadmap.</p>
          </div>
          <div className="bg-[#111] p-8 rounded-3xl border border-gray-800 shadow-xl hover:-translate-y-2 transition-transform duration-300">
            <Flame className="w-12 h-12 text-orange-500 mb-6" />
            <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-3">Daily Streak Tracking</h3>
            <p className="text-gray-400 font-bold">Never miss a day. Execute your tasks and watch your streak catch fire.</p>
          </div>
          <div className="bg-[#111] p-8 rounded-3xl border border-gray-800 shadow-xl hover:-translate-y-2 transition-transform duration-300">
            <BarChart2 className="w-12 h-12 text-blue-500 mb-6" />
            <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-3">Progress Analytics</h3>
            <p className="text-gray-400 font-bold">Visualize your velocity with advanced completion metrics and 7-day charts.</p>
          </div>
        </div>
      </section>

      {/* 3. DEMO SECTION */}
      <section className="w-full bg-[#111] border-y border-gray-800 py-24 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight italic mb-4">
            Execute. <span className="text-green-500">No Excuses.</span>
          </h2>
          <p className="text-gray-400 font-bold mb-12">Experience the satisfying click of progress.</p>
          
          <div className="bg-[#0a0a0a] p-8 md:p-12 rounded-3xl border border-gray-800 shadow-2xl max-w-2xl mx-auto text-left space-y-4">
            <TaskCard 
              task={{ id: 1, title: '100 Push-ups', status: 'completed' }} 
              onToggle={() => {}} 
            />
            <TaskCard 
              task={{ id: 2, title: '200 Squats', status: 'pending' }} 
              onToggle={() => {}} 
            />
            <TaskCard 
              task={{ id: 3, title: '10km Run', status: 'pending' }} 
              onToggle={() => {}} 
            />
          </div>
        </div>
      </section>

      {/* 4. CTA SECTION */}
      <section className="w-full max-w-4xl mx-auto px-6 py-32 text-center">
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tight italic mb-8">
          Start your fitness <br />
          <span className="text-green-500">journey today.</span>
        </h2>
        <Link 
          href="/register"
          className="inline-block px-12 py-6 bg-green-500 text-black text-xl font-black uppercase tracking-widest rounded-xl hover:bg-green-400 transition-all neon-glow-hover active:scale-95 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
        >
          Get Started
        </Link>
      </section>

    </div>
  );
}
