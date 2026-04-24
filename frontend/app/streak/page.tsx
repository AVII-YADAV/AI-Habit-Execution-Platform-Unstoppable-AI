'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api-client';
import { StreakCard } from '@/components/StreakCard';

export default function StreakPage() {
  const { data: streakData, isLoading } = useQuery({
    queryKey: ['analytics', 'streak'],
    queryFn: analyticsApi.getStreak,
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-6 animate-pulse space-y-8">
        <div className="h-12 bg-gray-800 rounded w-1/3 mb-8"></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-40 bg-gray-800 rounded-2xl"></div>
          <div className="h-40 bg-gray-800 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
          Streak <span className="text-orange-500">History.</span>
        </h1>
        <p className="text-gray-400 font-bold tracking-widest uppercase text-sm mt-2">
          Never miss a day.
        </p>
      </div>

      <StreakCard 
        currentStreak={streakData?.current_streak || 0} 
        longestStreak={streakData?.longest_streak || 0} 
      />

      <div className="bg-[#111] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl">
        <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-6 flex items-center gap-2">
          <span className="text-orange-500">///</span> Consistency Rules
        </h3>
        <ul className="space-y-4 text-gray-300 font-medium">
          <li className="flex items-start gap-3">
            <span className="text-orange-500 font-black">1.</span>
            Complete all tasks in your daily workout to extend your streak.
          </li>
          <li className="flex items-start gap-3">
            <span className="text-orange-500 font-black">2.</span>
            Missing a day resets your Current Streak to ZERO.
          </li>
          <li className="flex items-start gap-3">
            <span className="text-orange-500 font-black">3.</span>
            Your Best Streak is forever immortalized. Beat it.
          </li>
        </ul>
      </div>
    </div>
  );
}
