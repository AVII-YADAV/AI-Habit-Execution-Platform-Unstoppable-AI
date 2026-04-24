import { motion } from 'framer-motion';

interface ProgressBarProps {
  percentage: number;
}

export function ProgressBar({ percentage }: ProgressBarProps) {
  const isComplete = percentage === 100;

  return (
    <div className="w-full">
      <div className="flex justify-between text-sm font-bold mb-2">
        <span className="text-gray-400 tracking-wide uppercase">Daily Progress</span>
        <span className={isComplete ? 'text-green-400' : 'text-gray-200'}>
          {percentage}%
        </span>
      </div>
      <div className="h-3 w-full bg-gray-800 rounded-full overflow-hidden border border-gray-700">
        <motion.div 
          className={`h-full rounded-full transition-all duration-500 ease-out ${
            isComplete ? 'bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.6)]' : 'bg-green-500/80'
          }`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
