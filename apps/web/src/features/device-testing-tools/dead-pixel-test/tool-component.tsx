'use client';
import { logger } from '@tools-website/utils';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Maximize, ChevronLeft, ChevronRight, X } from 'lucide-react';

const DIAGNOSTIC_COLORS = [
  { name: 'Pure Black', hex: '#000000', textClass: 'text-white', note: 'Best for spotting bright/hot stuck pixels and backlight bleed.' },
  { name: 'Pure White', hex: '#FFFFFF', textClass: 'text-zinc-900', note: 'Best for spotting dark dead pixels and dust under the panel.' },
  { name: 'Pure Red', hex: '#FF0000', textClass: 'text-white', note: 'Checks red sub-pixels across the entire display.' },
  { name: 'Pure Green', hex: '#00FF00', textClass: 'text-zinc-900', note: 'Checks green sub-pixels across the entire display.' },
  { name: 'Pure Blue', hex: '#0000FF', textClass: 'text-white', note: 'Checks blue sub-pixels across the entire display.' },
  { name: 'Cyan', hex: '#00FFFF', textClass: 'text-zinc-900', note: 'Tests green + blue sub-pixel pairs.' },
  { name: 'Magenta', hex: '#FF00FF', textClass: 'text-white', note: 'Tests red + blue sub-pixel pairs.' },
  { name: 'Yellow', hex: '#FFFF00', textClass: 'text-zinc-900', note: 'Tests red + green sub-pixel pairs.' },
  { name: '50% Gray', hex: '#808080', textClass: 'text-white', note: 'Reveals panel uniformity issues and vertical banding.' },
];

export const DeadPixelTest: React.FC = () => {
  const [colorIndex, setColorIndex] = React.useState(0);
  const [isFullscreen, setIsFullscreen] = React.useState(false);
  const [showHud, setShowHud] = React.useState(true);
  const stageRef = React.useRef<HTMLDivElement | null>(null);

  const currentColor = DIAGNOSTIC_COLORS[colorIndex];

  const nextColor = React.useCallback(() => {
    setColorIndex((i) => (i + 1) % DIAGNOSTIC_COLORS.length);
  }, []);

  const prevColor = React.useCallback(() => {
    setColorIndex((i) => (i - 1 + DIAGNOSTIC_COLORS.length) % DIAGNOSTIC_COLORS.length);
  }, []);

  React.useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  React.useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        nextColor();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prevColor();
      } else if (e.key === 'h' || e.key === 'H') {
        setShowHud((s) => !s);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen, nextColor, prevColor]);

  const enterFullscreen = async () => {
    if (!stageRef.current?.requestFullscreen) return;
    try {
      await stageRef.current.requestFullscreen();
      setShowHud(true);
    } catch {
      // Ignore fullscreen rejection
    }
  };

  const exitFullscreen = async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen().catch((err) => logger.debug('Fullscreen exit unavailable', err));
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls & Swatches */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
              Display Diagnostic Colors
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Launch fullscreen mode, then click or press Space / Arrow keys to cycle colors. Press ESC to exit.
            </p>
          </div>
          <Button onClick={enterFullscreen} className="gap-2">
            <Maximize className="h-4 w-4" />
            Start Fullscreen Test
          </Button>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-9">
          {DIAGNOSTIC_COLORS.map((c, idx) => (
            <button
              key={c.name}
              onClick={() => setColorIndex(idx)}
              className={`group flex flex-col items-center rounded-lg border p-2 transition-all ${
                colorIndex === idx
                  ? 'border-cyan-500 ring-2 ring-cyan-500/30'
                  : 'border-zinc-200 hover:border-zinc-400 dark:border-zinc-800'
              }`}
            >
              <span
                className="h-8 w-full rounded border border-zinc-300 dark:border-zinc-700"
                style={{ backgroundColor: c.hex }}
              />
              <span className="mt-1.5 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 truncate w-full text-center">
                {c.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Preview / Fullscreen Stage */}
      <div
        ref={stageRef}
        onClick={nextColor}
        style={{ backgroundColor: currentColor.hex }}
        className={`relative flex cursor-pointer select-none items-center justify-center overflow-hidden transition-colors ${
          isFullscreen
            ? 'h-screen w-screen'
            : 'h-72 rounded-xl border border-zinc-200 dark:border-zinc-800'
        }`}
      >
        {(!isFullscreen || showHud) && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="rounded-xl bg-zinc-950/75 px-5 py-3.5 text-center text-white backdrop-blur-md shadow-xl space-y-2 max-w-md mx-4"
          >
            <div className="text-sm font-bold">
              {currentColor.name} ({currentColor.hex})
            </div>
            <p className="text-xs text-zinc-300">{currentColor.note}</p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <Button
                size="sm"
                variant="outline"
                onClick={prevColor}
                className="border-zinc-700 text-white hover:bg-zinc-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={nextColor}
                className="border-zinc-700 text-white hover:bg-zinc-800"
              >
                Next Color <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
              {isFullscreen && (
                <>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowHud(false)}
                    className="border-zinc-700 text-white hover:bg-zinc-800 text-xs"
                  >
                    Hide HUD (H)
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={exitFullscreen}
                    className="border-rose-500/60 text-rose-300 hover:bg-rose-950/60"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
