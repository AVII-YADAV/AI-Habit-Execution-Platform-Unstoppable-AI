import { GoalForm } from '@/components/GoalForm';

export default function GoalPage() {
  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 min-h-full">
      <div className="max-w-3xl mx-auto text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight italic">
          Forge Your Path
        </h1>
        <p className="mt-4 text-lg text-gray-400 font-bold tracking-wide max-w-2xl mx-auto">
          Tell our AI what you want to achieve, and we'll break it down into a highly actionable, brutal daily roadmap guaranteed to get you results.
        </p>
      </div>
      
      <GoalForm />
    </div>
  );
}
