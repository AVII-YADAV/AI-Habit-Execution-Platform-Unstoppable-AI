'use client';

import { useQuery } from '@tanstack/react-query';
import { goalApi } from '@/lib/api-client';
import { EmptyState } from '@/components/EmptyState';

export default function WorkoutPlanPage() {
  const { data: goals = [], isLoading } = useQuery({
    queryKey: ['goals'],
    queryFn: goalApi.getAll,
  });

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto py-6 animate-pulse">
        <div className="h-12 bg-gray-800 rounded w-1/3 mb-8"></div>
        <div className="h-96 bg-gray-800 rounded-3xl"></div>
      </div>
    );
  }

  if (goals.length === 0) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <EmptyState 
          title="No Workout Plan Active" 
          message="You haven't generated a workout plan yet. Set a goal and let AI build your roadmap."
          actionLabel="Generate Plan"
          actionHref="/goal"
        />
      </div>
    );
  }

  const currentGoal = goals[goals.length - 1]; // Assume latest is current

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">
      <div>
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
          Workout <span className="text-green-500">Plan.</span>
        </h1>
        <p className="text-gray-400 font-bold tracking-widest uppercase text-sm mt-2">
          Current Goal: {currentGoal.title}
        </p>
      </div>

      <div className="bg-[#111] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 text-center py-12">
           <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">Master Plan View</h3>
           <p className="text-gray-500 font-bold max-w-md mx-auto">
             Your full multi-day workout roadmap will be displayed here in the upcoming release. For now, focus on your daily execution in the Dashboard!
           </p>
        </div>
      </div>
    </div>
  );
}
