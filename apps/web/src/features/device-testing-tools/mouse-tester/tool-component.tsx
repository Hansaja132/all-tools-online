'use client';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Mouse, RotateCcw, AlertTriangle } from 'lucide-react';

interface ButtonCounts {
  left: number;
  middle: number;
  right: number;
  back: number;
  forward: number;
}

export const MouseTester: React.FC = () => {
  const [pressedButtons, setPressedButtons] = React.useState<Set<number>>(new Set());
  const [counts, setCounts] = React.useState<ButtonCounts>({
    left: 0,
    middle: 0,
    right: 0,
    back: 0,
    forward: 0,
  });
  const [scrollStats, setScrollStats] = React.useState({ up: 0, down: 0, lastDir: 'None' });
  const [coords, setCoords] = React.useState({ x: 0, y: 0 });
  const [doubleClickFaults, setDoubleClickFaults] = React.useState(0);
  const [lastClickDelta, setLastClickDelta] = React.useState<number | null>(null);

  const lastLeftClickRef = React.useRef<number>(0);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setPressedButtons((prev) => new Set(prev).add(e.button));

    if (e.button === 0) {
      const now = performance.now();
      if (lastLeftClickRef.current > 0) {
        const delta = Math.round(now - lastLeftClickRef.current);
        setLastClickDelta(delta);
        if (delta < 80) {
          setDoubleClickFaults((f) => f + 1);
        }
      }
      lastLeftClickRef.current = now;
      setCounts((c) => ({ ...c, left: c.left + 1 }));
    } else if (e.button === 1) {
      setCounts((c) => ({ ...c, middle: c.middle + 1 }));
    } else if (e.button === 2) {
      setCounts((c) => ({ ...c, right: c.right + 1 }));
    } else if (e.button === 3) {
      setCounts((c) => ({ ...c, back: c.back + 1 }));
    } else if (e.button === 4) {
      setCounts((c) => ({ ...c, forward: c.forward + 1 }));
    }
  };

  const handleMouseUp = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setPressedButtons((prev) => {
      const next = new Set(prev);
      next.delete(e.button);
      return next;
    });
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY < 0) {
      setScrollStats((s) => ({ ...s, up: s.up + 1, lastDir: 'Scroll Up' }));
    } else if (e.deltaY > 0) {
      setScrollStats((s) => ({ ...s, down: s.down + 1, lastDir: 'Scroll Down' }));
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  const resetAll = () => {
    setPressedButtons(new Set());
    setCounts({ left: 0, middle: 0, right: 0, back: 0, forward: 0 });
    setScrollStats({ up: 0, down: 0, lastDir: 'None' });
    setDoubleClickFaults(0);
    setLastClickDelta(null);
    lastLeftClickRef.current = 0;
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Interactive Test Pad */}
        <div
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onWheel={handleWheel}
          onMouseMove={handleMouseMove}
          onContextMenu={(e) => e.preventDefault()}
          className="lg:col-span-2 flex min-h-[320px] select-none flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-6 text-center transition-colors hover:border-cyan-500/60 dark:border-zinc-700 dark:bg-zinc-900/60 cursor-crosshair"
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-zinc-800">
            <Mouse className="h-8 w-8 text-cyan-500" />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            Mouse Test Area
          </h3>
          <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
            Click Left, Middle, Right, or Side buttons and scroll your wheel inside this box. Right-click context menu is disabled here.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[
              { btn: 0, label: 'Left Click' },
              { btn: 1, label: 'Middle' },
              { btn: 2, label: 'Right Click' },
              { btn: 3, label: 'Side Back' },
              { btn: 4, label: 'Side Forward' },
            ].map((item) => (
              <span
                key={item.btn}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                  pressedButtons.has(item.btn)
                    ? 'scale-95 border-cyan-500 bg-cyan-500 text-white'
                    : 'border-zinc-200 bg-white text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                }`}
              >
                {item.label}
              </span>
            ))}
          </div>

          <div className="mt-5 font-mono text-xs text-zinc-500 dark:text-zinc-400">
            Pointer X: {coords.x}px &bull; Y: {coords.y}px
          </div>
        </div>

        {/* Counters & Double-Click Fault Detector */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Click & Scroll Diagnostics
            </h3>
            <Button variant="outline" size="sm" onClick={resetAll} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>

          <div className="space-y-2 text-sm">
            {[
              { label: 'Left Clicks', val: counts.left },
              { label: 'Middle Clicks', val: counts.middle },
              { label: 'Right Clicks', val: counts.right },
              { label: 'Side Back / Forward', val: `${counts.back} / ${counts.forward}` },
              { label: 'Scroll Up / Down', val: `${scrollStats.up} / ${scrollStats.down}` },
              { label: 'Last Click Interval', val: lastClickDelta !== null ? `${lastClickDelta} ms` : '—' },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60"
              >
                <span className="text-zinc-500 dark:text-zinc-400">{row.label}</span>
                <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                  {row.val}
                </span>
              </div>
            ))}
          </div>

          <div
            className={`rounded-lg p-3 text-xs flex items-start gap-2 ${
              doubleClickFaults > 0
                ? 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                : 'bg-zinc-50 text-zinc-600 dark:bg-zinc-800/50 dark:text-zinc-400'
            }`}
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <div className="font-semibold">
                Double-Click Faults (&lt;80ms): {doubleClickFaults}
              </div>
              <p className="mt-0.5">
                Rapidly click left button normally; if faults increment, your mouse switch may be bouncing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
