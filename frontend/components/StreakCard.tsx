import { motion } from 'framer-motion';

interface StreakCardProps {
  currentStreak: number;
  longestStreak: number;
}

export function StreakCard({ currentStreak, longestStreak }: StreakCardProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="bg-gradient-to-br from-orange-600 to-red-600 rounded-2xl p-6 flex items-center justify-between shadow-[0_0_20px_rgba(234,88,12,0.3)] border border-orange-500/30"
      >
        <div>
          <p className="text-xs font-bold text-orange-200 uppercase tracking-widest mb-1">Current Streak</p>
          <div className="flex items-baseline gap-1">
            <p className="text-5xl font-black text-white">{currentStreak}</p>
            <span className="text-orange-200 font-bold text-lg">Days</span>
          </div>
        </div>
        <span className="text-6xl drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] animate-pulse">🔥</span>
      </motion.div>
      
      <motion.div 
        whileHover={{ scale: 1.02 }}
        className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center justify-between relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
        <div className="relative z-10">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Best Streak</p>
          <div className="flex items-baseline gap-1">
            <p className="text-5xl font-black text-white">{longestStreak}</p>
            <span className="text-gray-500 font-bold text-lg">Days</span>
          </div>
        </div>
        <span className="text-5xl opacity-80 relative z-10">🏆</span>
      </motion.div>
    </div>
  );
}
