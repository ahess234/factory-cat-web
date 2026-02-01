'use client';

import Link from 'next/link';
import { useState } from 'react';
import TopBar from '@/components/TopBar';
import GalleryGrid, { ExampleMeme } from '@/components/GalleryGrid';

const CONTRACT_ADDRESS = 'EXGn9QebbGwPxzwmTbuibNpXntEoSqHZr5yc9Zbapump';
const X_URL = 'https://x.com/factorycatsol';

// Pre-seeded example memes - images stored in public/examples/
const EXAMPLE_MEMES: ExampleMeme[] = [
  {
    id: 'example-1',
    thumbnail: '/examples/denial.jpg',
    fullImage: '/examples/denial.jpg',
    caption: 'Denial Factory',
  },
  {
    id: 'example-2',
    thumbnail: '/examples/liquidation.jpg',
    fullImage: '/examples/liquidation.jpg',
    caption: 'Liquidation Factory',
  },
  {
    id: 'example-3',
    thumbnail: '/examples/this-time.jpg',
    fullImage: '/examples/this-time.jpg',
    caption: 'This Time Is Different',
  },
  {
    id: 'example-4',
    thumbnail: '/examples/zoo.jpg',
    fullImage: '/examples/zoo.jpg',
    caption: 'Zoo Factory',
  },
  {
    id: 'example-6',
    thumbnail: '/examples/rug.jpg',
    fullImage: '/examples/rug.jpg',
    caption: 'Rug Factory',
  },
  {
    id: 'example-7',
    thumbnail: '/examples/long-day.jpg',
    fullImage: '/examples/long-day.jpg',
    caption: 'Long Day Factory',
  },
  {
    id: 'example-8',
    thumbnail: '/examples/casino.jpg',
    fullImage: '/examples/casino.jpg',
    caption: 'Casino Factory',
  },
  {
    id: 'example-9',
    thumbnail: '/examples/fired.jpg',
    fullImage: '/examples/fired.jpg',
    caption: 'Fired Factory',
  },
  {
    id: 'example-10',
    thumbnail: '/examples/scam.jpg',
    fullImage: '/examples/scam.jpg',
    caption: 'Scam Factory',
  },
  {
    id: 'example-11',
    thumbnail: '/examples/over.jpg',
    fullImage: '/examples/over.jpg',
    caption: 'Over Factory',
  },
  {
    id: 'example-12',
    thumbnail: '/examples/clown.jpg',
    fullImage: '/examples/clown.jpg',
    caption: 'Clown Factory',
  },
  {
    id: 'example-13',
    thumbnail: '/examples/farming.jpg',
    fullImage: '/examples/farming.jpg',
    caption: 'Farming Factory',
  },
  {
    id: 'example-14',
    thumbnail: '/examples/100x-gem.jpg',
    fullImage: '/examples/100x-gem.jpg',
    caption: '100x Gem Factory',
  },
  {
    id: 'example-15',
    thumbnail: '/examples/scary.jpg',
    fullImage: '/examples/scary.jpg',
    caption: 'Scary Factory',
  },
];

export default function Home() {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    await navigator.clipboard.writeText(CONTRACT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-industrial overflow-hidden">
      {/* Photorealistic Factory Background */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Noise texture for realism */}
        <div className="absolute inset-0 noise-texture" />
        
        {/* Atmospheric haze - like dust in the air */}
        <div className="absolute inset-0 atmospheric-haze" />
        
        {/* Warm light sources */}
        <div className="absolute top-[10%] left-[20%] w-96 h-96 warm-glow opacity-60" />
        <div className="absolute top-[30%] right-[10%] w-64 h-64 warm-glow opacity-40" />
        
        {/* Floor darkness gradient */}
        <div className="absolute inset-0 concrete-floor" />
        
        {/* Vignette for depth */}
        <div className="absolute inset-0 vignette" />
        
        {/* Subtle side shadows */}
        <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-black/50 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-48 bg-gradient-to-l from-black/50 to-transparent" />
        
        {/* Top shadow - ceiling */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/60 to-transparent" />
      </div>
      
      <TopBar />
      
      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              {/* Left: Text Content */}
              <div className="flex-1 text-center lg:text-left">
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                  Factory Cat
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500">
                    Meme Generator
                  </span>
                </h1>
                
                <p className="text-xl text-neutral-400 mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                  Create iconic Factory Cat memes. Download and share instantly.
                </p>
                
                {/* Contract Address */}
                <div className="mb-8">
                  <p className="text-xs text-white/40 uppercase tracking-wider mb-2 font-medium">Contract Address</p>
                  <button
                    onClick={copyAddress}
                    className="group inline-flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all duration-300"
                    title="Click to copy"
                  >
                    <span className="font-mono text-sm text-white/80 hidden sm:inline">{CONTRACT_ADDRESS}</span>
                    <span className="font-mono text-sm text-white/80 sm:hidden">{CONTRACT_ADDRESS.slice(0, 6)}...{CONTRACT_ADDRESS.slice(-6)}</span>
                    <span className={`flex-shrink-0 text-xs px-3 py-1.5 rounded-lg font-semibold transition-all duration-300 ${
                      copied 
                        ? 'bg-green-500 text-white' 
                        : 'bg-orange-500 text-white group-hover:bg-orange-400'
                    }`}>
                      {copied ? '✓ Copied!' : 'Copy'}
                    </span>
                  </button>
                </div>
                
                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                  <Link href="/create" className="btn-primary text-base">
                    <span>🎨</span>
                    Create Meme
                  </Link>
                  <a
                    href={X_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary text-base"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    Follow Us
                  </a>
                </div>
              </div>
              
              {/* Right: Hero Image */}
              <div className="flex-1 relative">
                <div className="relative w-full max-w-lg mx-auto">
                  {/* Subtle warm glow behind */}
                  <div className="absolute -inset-8 bg-gradient-to-tr from-orange-500/20 via-amber-500/10 to-transparent blur-3xl" />
                  
                  {/* Main image */}
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-black/50 ring-1 ring-white/10">
                    <img 
                      src="/templates/template.jpg" 
                      alt="Factory Cat" 
                      className="w-full h-auto"
                    />
                    {/* Subtle overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-6xl mx-auto px-6">
          <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>
        
        {/* Gallery Section */}
        <section className="px-6 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Gallery</h2>
                <p className="text-neutral-500">Your saved memes</p>
              </div>
              <Link href="/create" className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white font-medium transition-all border border-white/10 hover:border-white/20 text-sm">
                Create New
              </Link>
            </div>
            
            <GalleryGrid exampleMemes={EXAMPLE_MEMES} showCreateButton={true} />
          </div>
        </section>
      </main>
      
      {/* Footer */}
      <footer className="relative z-20 border-t border-white/5 py-8 px-6 bg-black/30">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-neutral-500">
          <p>© 2026 Factory Cat</p>
          <a
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            @factorycatsol
          </a>
        </div>
      </footer>
    </div>
  );
}
