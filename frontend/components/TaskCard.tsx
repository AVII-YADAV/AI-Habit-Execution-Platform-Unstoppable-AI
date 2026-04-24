import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface Task {
  id: number;
  title: string;
  status: 'pending' | 'completed';
}

interface TaskCardProps {
  task: Task;
  onToggle: (task: Task) => void;
  isMutating: boolean;
}

export function TaskCard({ task, onToggle, isMutating }: TaskCardProps) {
  const isCompleted = task.status === 'completed';

  return (
    <motion.li 
      whileHover={{ scale: 1.01 }}
      className={`flex items-center p-5 rounded-xl border transition-all duration-300 ease-in-out cursor-pointer ${
        isCompleted 
          ? 'bg-green-900/10 border-green-500/30' 
          : 'bg-gray-900 border-gray-800 hover:border-green-500/50 hover:shadow-[0_0_15px_rgba(34,197,94,0.1)]'
      } ${isMutating ? 'opacity-50 pointer-events-none' : ''}`}
      onClick={() => onToggle(task)}
    >
      <div 
        className={`flex items-center justify-center h-7 w-7 rounded border transition-colors duration-300 mr-4 shrink-0 ${
          isCompleted 
            ? 'bg-green-500 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' 
            : 'border-gray-600 bg-transparent'
        }`}
      >
        {isCompleted && <Check className="w-5 h-5 text-white" strokeWidth={3} />}
      </div>
      
      <label 
        className={`block text-base font-bold cursor-pointer flex-1 transition-all duration-300 ${
          isCompleted ? 'text-gray-500 line-through' : 'text-gray-200'
        }`}
      >
        {task.title}
      </label>
    </motion.li>
  );
}
