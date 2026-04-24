'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { aiApi } from '@/lib/api-client';
import { useToast } from '@/components/ToastContext';

export function GoalForm() {
  const router = useRouter();
  const { showToast } = useToast();
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState(7);
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState('');

  const pollJobStatus = async (jobId: string) => {
    return new Promise((resolve, reject) => {
      const interval = setInterval(async () => {
        try {
          const res = await aiApi.checkJobStatus(jobId);
          if (res.status === 'SUCCESS' || res.status === 'completed') {
            clearInterval(interval);
            resolve(res);
          } else if (res.status === 'FAILURE' || res.status === 'failed') {
            clearInterval(interval);
            reject(new Error(res.result?.error || 'Job failed'));
          }
          // Otherwise, continue polling
        } catch (err) {
          clearInterval(interval);
          reject(err);
        }
      }, 2000);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setStatusMessage('');

    if (!goal.trim()) {
      setError('Please enter a fitness goal.');
      return;
    }

    setIsLoading(true);
    setStatusMessage('Analyzing fitness parameters...');

    try {
      const response = await aiApi.generateAndSavePlan({
        goal,
        duration: Number(duration),
      });
      
      if (response.job_id) {
        setStatusMessage('AI is building your ultimate workout roadmap...');
        await pollJobStatus(response.job_id);
        setStatusMessage('Workout generated! Redirecting to dashboard...');
        showToast('Plan generated successfully', 'success');
        router.push('/dashboard');
      } else {
        showToast('Plan generated successfully', 'success');
        router.push('/dashboard');
      }
    } catch (err: any) {
      console.error(err);
      const errorMessage = err.message || err.response?.data?.detail || 'An error occurred while generating the plan.';
      setError(errorMessage);
      showToast('Something went wrong', 'error');
      setIsLoading(false);
      setStatusMessage('');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-8">
      <div className="bg-[#111] p-8 rounded-3xl shadow-2xl border border-gray-800 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <h2 className="text-3xl font-black text-white mb-2 uppercase italic tracking-tight flex items-center gap-2">
            <span className="text-green-500">///</span> Set Your Target
          </h2>
          <p className="text-gray-400 font-bold tracking-wide mb-8">Define your fitness objective and let AI build the roadmap.</p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="goal" className="block text-sm font-bold text-gray-300 uppercase tracking-wider mb-2">
                What is your main goal?
              </label>
              <input
                id="goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="e.g. Build muscle in 60 days"
                disabled={isLoading}
                required
                className="flex w-full rounded-xl border border-gray-700 bg-gray-900/50 px-4 py-4 text-base text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all disabled:opacity-50"
              />
            </div>
            
            <div>
              <label htmlFor="duration" className="block text-sm font-bold text-gray-300 uppercase tracking-wider mb-2">
                Duration (Days)
              </label>
              <select
                id="duration"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                disabled={isLoading}
                className="flex w-full rounded-xl border border-gray-700 bg-gray-900/50 px-4 py-4 text-base text-white focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all disabled:opacity-50 cursor-pointer"
              >
                <option value={7}>7 Days (Sprint)</option>
                <option value={14}>14 Days (Challenge)</option>
                <option value={30}>30 Days (Transformation)</option>
                <option value={60}>60 Days (Evolution)</option>
              </select>
            </div>

            {error && (
              <div className="text-red-400 text-sm font-bold bg-red-900/20 p-4 rounded-xl border border-red-500/30">
                {error}
              </div>
            )}

            {statusMessage && !error && (
              <div className="text-green-400 text-sm font-bold bg-green-900/20 p-4 rounded-xl border border-green-500/30 animate-pulse flex items-center gap-3">
                <div className="w-4 h-4 border-2 border-green-500 border-t-transparent rounded-full animate-spin"></div>
                {statusMessage}
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full text-lg font-black uppercase tracking-widest py-5 rounded-xl transition-all disabled:opacity-70 disabled:cursor-not-allowed bg-green-500 text-black hover:bg-green-400 neon-glow-hover active:scale-95" 
            >
              {isLoading ? 'Processing...' : 'Generate Workout Plan'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
