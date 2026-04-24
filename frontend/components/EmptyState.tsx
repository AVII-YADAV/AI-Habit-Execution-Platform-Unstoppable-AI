import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  message: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({ title, message, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="text-center py-16 bg-gray-900/50 rounded-3xl border border-gray-800 border-dashed relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10">
        <h3 className="text-2xl font-black text-white uppercase tracking-wider mb-2">{title}</h3>
        <p className="text-gray-400 font-bold mb-8 max-w-md mx-auto">{message}</p>
        
        {actionLabel && actionHref && (
          <Link 
            href={actionHref}
            className="inline-block px-8 py-4 bg-green-500 text-black font-black uppercase tracking-widest rounded-xl hover:bg-green-400 transition-colors neon-glow-hover active:scale-95"
          >
            {actionLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
