'use client';

import { useState } from 'react';
import Image from 'next/image';
import { X, Sparkles } from 'lucide-react';

export function DemoModeBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-accent-primary/90 to-accent-secondary/90 text-white py-2 px-4 text-center text-sm relative">
      <div className="flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />
        <span className="flex items-center gap-1">
          <strong>Demo Mode</strong> — Exploring
          <Image
            src="/images/eq_long_logo.jpeg"
            alt="Equator"
            width={60}
            height={18}
            className="object-contain mx-1 brightness-0 invert"
          />
          with simulated data.
          <a href="#" className="underline ml-1 hover:text-white/90">Get full access →</a>
        </span>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
