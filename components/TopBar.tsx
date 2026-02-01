'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const X_URL = 'https://x.com/factorycatsol';

export default function TopBar() {
  const pathname = usePathname();

  return (
    <header className="h-16 border-b border-white/5 bg-black/60 backdrop-blur-xl px-4 sticky top-0 z-50">
      <div className="h-full max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center group">
          <span className="font-bold text-white group-hover:text-amber-400 transition-colors">
            Factory Cat
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Link
            href="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              pathname === '/'
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Gallery
          </Link>
          <Link
            href="/create"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              pathname === '/create'
                ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Create
          </Link>
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-1 p-2.5 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-all duration-200"
            title="Follow @factorycatsol on X"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </nav>
      </div>
    </header>
  );
}
