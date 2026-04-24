import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full mt-auto py-8 border-t border-gray-800 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center justify-center space-y-4">
        <p className="text-sm font-bold text-gray-500 uppercase tracking-widest text-center">
          &copy; 2026 Unstoppable AI — Stay Consistent 💪
        </p>
        <div className="flex items-center gap-6 text-xs font-bold text-gray-600 uppercase tracking-widest">
          <Link href="/privacy" className="hover:text-green-500 transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-green-500 transition-colors">Terms</Link>
        </div>
      </div>
    </footer>
  );
}
