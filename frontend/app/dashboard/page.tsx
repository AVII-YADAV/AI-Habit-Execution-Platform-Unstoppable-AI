'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { taskApi, analyticsApi } from '@/lib/api-client';
import { motion, AnimatePresence } from 'framer-motion';
import { StreakCard } from '@/components/StreakCard';
import { TaskCard } from '@/components/TaskCard';
import { ProgressBar } from '@/components/ProgressBar';
import { useToast } from '@/components/ToastContext';

interface Task {
  id: number;
  title: string;
  status: 'pending' | 'completed';
}

const quotes = [
  "No pain, no gain. Execute today.",
  "Consistency beats motivation. Show up.",
  "Your only competition is who you were yesterday.",
  "Pain is weakness leaving the body.",
];

export default function DashboardPage() {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  // Fetch tasks
  const { data: tasks = [], isLoading: isLoadingTasks } = useQuery<Task[]>({
    queryKey: ['tasks', 'today'],
    queryFn: taskApi.getToday,
  });

  // Fetch Streak
  const { data: streakData, isLoading: isLoadingStreak } = useQuery({
    queryKey: ['analytics', 'streak'],
    queryFn: analyticsApi.getStreak,
  });

  // Toggle Task Status Mutation
  const mutation = useMutation({
    mutationFn: ({ taskId, newStatus }: { taskId: number; newStatus: string }) => 
      taskApi.updateStatus(taskId, newStatus),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['tasks', 'today'] });
      queryClient.invalidateQueries({ queryKey: ['analytics', 'streak'] });
      if (variables.newStatus === 'completed') {
        showToast('Task completed', 'success');
      }
    },
    onError: () => {
      showToast('Something went wrong updating task', 'error');
    }
  });

  const handleToggleTask = (task: Task) => {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed';
    mutation.mutate({ taskId: task.id, newStatus });
  };

  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const totalTasks = tasks.length;
  const completionPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  if (isLoadingTasks || isLoadingStreak) {
    return <DashboardSkeleton />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
            Your Fitness Journey
          </h1>
          <p className="text-green-400 font-bold tracking-widest uppercase text-sm mt-2">
            {quote}
          </p>
        </div>
      </div>

      {/* STREAK WIDGET */}
      <StreakCard 
        currentStreak={streakData?.current_streak || 0} 
        longestStreak={streakData?.longest_streak || 0} 
      />

      {/* PROGRESS BAR SECTION */}
      {totalTasks > 0 && (
        <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
          <ProgressBar percentage={completionPercentage} />
        </div>
      )}

      {/* TODAYS WORKOUT CARD */}
      <div className="bg-[#111] border border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-32 bg-green-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black text-white uppercase tracking-wider flex items-center gap-2">
            <span className="text-green-500">///</span> Today's Workout
          </h2>
          <span className="bg-gray-800 text-gray-300 py-1 px-3 rounded-full text-xs font-bold border border-gray-700">
            {completedTasks} / {totalTasks}
          </span>
        </div>

        {totalTasks === 0 ? (
          <div className="text-center py-12 bg-gray-900/50 rounded-2xl border border-gray-800 border-dashed">
            <p className="text-gray-400 font-bold text-lg mb-4">No workout scheduled for today.</p>
            <button 
              onClick={() => window.location.href = '/goal'}
              className="px-6 py-3 bg-green-500 text-black font-bold uppercase tracking-wider rounded-lg hover:bg-green-400 transition-colors neon-glow"
            >
              Generate Workout Plan
            </button>
          </div>
        ) : (
          <ul className="space-y-4">
            <AnimatePresence>
              {tasks.map((task) => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onToggle={handleToggleTask} 
                  isMutating={mutation.isPending} 
                />
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>

      {/* DANGEROUS ACTIONS */}
      {totalTasks > 0 && (
        <div className="flex justify-end pt-8">
          <button
            onClick={() => {
              if (window.confirm("Are you sure you want to delete this goal and all its tasks? This action cannot be undone.")) {
                // Mock deletion API call
                showToast("Goal deleted", "info");
                queryClient.invalidateQueries({ queryKey: ['tasks', 'today'] });
              }
            }}
            className="text-xs font-bold text-gray-500 hover:text-red-500 transition-colors uppercase tracking-widest border-b border-transparent hover:border-red-500 pb-1"
          >
            Reset / Delete Current Goal
          </button>
        </div>
      )}

    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="max-w-4xl mx-auto space-y-10 py-6 animate-pulse">
      <div className="h-12 bg-gray-800 rounded w-1/3 mb-2"></div>
      <div className="h-4 bg-gray-800 rounded w-1/4"></div>
      
      <div className="grid grid-cols-2 gap-4 mt-8">
        <div className="h-40 bg-gray-800 rounded-2xl"></div>
        <div className="h-40 bg-gray-800 rounded-2xl"></div>
      </div>

      <div className="h-20 bg-gray-800 rounded-2xl mt-8"></div>
      
      <div className="h-96 bg-gray-800 rounded-3xl mt-8"></div>
    </div>
  );
}
