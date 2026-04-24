'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/axios';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function GeneratePlanPage() {
  const router = useRouter();
  const [goal, setGoal] = useState('');
  const [duration, setDuration] = useState(7);
  const [isLoading, setIsLoading] = useState(false);
  const [statusText, setStatusText] = useState('');
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!goal.trim()) {
      setError('Please enter a goal.');
      return;
    }

    setIsLoading(true);

    try {
      setStatusText('Creating goal...');
      // 1. Create the Goal in the DB
      const goalRes = await api.post('/goals/', {
        title: goal,
        duration: Number(duration),
      });
      const goalId = goalRes.data.id;

      setStatusText('AI is designing your plan... This may take a few seconds.');
      // 2. Generate the AI Plan
      const aiRes = await api.post('/ai/generate-plan', {
        goal: goal,
        duration: Number(duration),
      });
      const planData = aiRes.data;

      setStatusText('Saving tasks to your dashboard...');
      // 3. Save the generated tasks to the database
      await api.post('/tasks/bulk-save', {
        goal_id: goalId,
        plan_data: planData,
      });

      // Redirect to dashboard after successful creation
      router.push('/dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || 'An error occurred while generating the plan. Please try again.');
    } finally {
      setIsLoading(false);
      setStatusText('');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-lg space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
        <div className="text-center">
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900">
            Let AI Build Your Path
          </h2>
          <p className="mt-3 text-sm text-gray-500">
            Tell us what you want to achieve, and our AI will break it down into an actionable daily plan.
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleGenerate}>
          <div className="space-y-5 rounded-md shadow-sm">
            <Input
              label="What is your main goal?"
              id="goal"
              name="goal"
              type="text"
              required
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="e.g., Run a 5k under 25 minutes, Learn Next.js"
              disabled={isLoading}
              className="py-3"
            />
            
            <div>
              <label htmlFor="duration" className="block text-sm font-medium text-gray-700 mb-1">
                Duration (Days)
              </label>
              <select
                id="duration"
                name="duration"
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                disabled={isLoading}
                className="flex h-11 w-full rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors"
              >
                <option value={3}>3 Days (Sprint)</option>
                <option value={7}>7 Days (Weekly Plan)</option>
                <option value={14}>14 Days (Two Weeks)</option>
                <option value={30}>30 Days (Monthly Challenge)</option>
              </select>
            </div>
          </div>

          {error && (
            <div className="text-red-600 text-sm font-medium bg-red-50 p-3 rounded-lg border border-red-100">
              {error}
            </div>
          )}

          {statusText && (
            <div className="text-indigo-600 text-sm font-medium text-center animate-pulse">
              {statusText}
            </div>
          )}

          <div className="pt-2">
            <Button 
              type="submit" 
              className="w-full text-base font-semibold py-6 shadow-md hover:shadow-lg transition-all" 
              isLoading={isLoading} 
              size="lg"
            >
              Generate AI Plan ✨
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
