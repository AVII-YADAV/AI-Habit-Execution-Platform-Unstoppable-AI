'use client';

import { useQuery } from '@tanstack/react-query';
import { analyticsApi } from '@/lib/api-client';
import { motion } from 'framer-motion';

export default function AnalyticsPage() {
  const { data: analytics, isLoading } = useQuery({
    queryKey: ['analytics', 'full'],
    queryFn: analyticsApi.getAnalytics,
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-6 animate-pulse space-y-8">
        <div className="h-12 bg-gray-800 rounded w-1/3 mb-8"></div>
        <div className="h-64 bg-gray-800 rounded-3xl"></div>
      </div>
    );
  }

  const completionRate = analytics?.completion_rate || 0;
  const weeklyProgress = analytics?.weekly_progress || [];

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
          Performance <span className="text-blue-500">Analytics.</span>
        </h1>
        <p className="text-gray-400 font-bold tracking-widest uppercase text-sm mt-2">
          Data driven execution.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 text-center shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-2">Completion Rate</p>
          <p className="text-5xl font-black text-white">{completionRate}%</p>
        </div>
        <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 text-center shadow-lg">
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-2">Completed Tasks</p>
          <p className="text-5xl font-black text-white">{analytics?.completed_tasks || 0}</p>
        </div>
        <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 text-center shadow-lg">
          <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-2">Total Tasks</p>
          <p className="text-5xl font-black text-white">{analytics?.total_tasks || 0}</p>
        </div>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-3xl p-8 shadow-2xl">
        <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-8 flex items-center gap-2">
          <span className="text-blue-500">///</span> 7-Day Velocity
        </h3>
        <div className="h-48 flex items-end justify-between gap-2">
          {weeklyProgress.map((day: any, i: number) => {
            const height = day.total > 0 ? (day.completed / day.total) * 100 : 0;
            return (
              <div key={i} className="flex-1 flex flex-col items-center group relative">
                <div className="w-full bg-gray-800 rounded-t-md flex items-end overflow-hidden h-full">
                  <motion.div
                    className="w-full bg-blue-500 rounded-t-md hover:bg-blue-400 transition-colors cursor-pointer"
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  />
                </div>
                <span className="mt-4 text-xs font-bold text-gray-500 uppercase">{day.date.split('-')[2]}</span>
                
                {/* Tooltip */}
                <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs font-bold py-1 px-2 rounded whitespace-nowrap pointer-events-none z-10 border border-gray-700">
                  {day.completed}/{day.total} Tasks
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
