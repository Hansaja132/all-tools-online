'use client';

import * as React from 'react';

interface AdSlotProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
  minHeight?: number;
}

/**
 * Shared advertisement container that visually separates ads from tool UI,
 * displays an "Advertisement" label, and reserves vertical space to prevent CLS.
 */
export function AdSlot({
  children,
  className = '',
  label = 'Advertisement',
  minHeight,
}: AdSlotProps) {
  return (
    <aside
      aria-label={label}
      className={`my-8 flex w-full flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <div className="flex w-full max-w-full flex-col items-center rounded-xl border border-zinc-200/80 bg-zinc-100/60 px-3 py-3 dark:border-zinc-800/80 dark:bg-zinc-900/40">
        <span className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500 select-none">
          {label}
        </span>
        <div
          className="flex w-full max-w-full items-center justify-center overflow-hidden"
          style={minHeight ? { minHeight: `${minHeight}px` } : undefined}
        >
          {children}
        </div>
      </div>
    </aside>
  );
}

