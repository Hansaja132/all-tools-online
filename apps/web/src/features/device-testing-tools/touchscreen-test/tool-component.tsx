'use client';
import { logger } from '@tools-website/utils';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Smartphone, Maximize, RotateCcw, Grid3X3 } from 'lucide-react';

interface ActivePointer {
  id: number;
  x: number;
  y: number;
  color: string;
}

const POINTER_COLORS = [
  '#06b6d4',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#8b5cf6',
  '#ef4444',
  '#3b82f6',
  '#84cc16',
  '#f97316',
  '#14b8a6',
];

const GRID_COLS = 8;
const GRID_ROWS = 5;

export const TouchscreenTest: React.FC = () => {
  const [activePointers, setActivePointers] = React.useState<ActivePointer[]>([]);
  const [maxTouches, setMaxTouches] = React.useState(0);
  const [gridMode, setGridMode] = React.useState(true);
  const [touchedCells, setTouchedCells] = React.useState<Set<number>>(new Set());
  const [isFullscreen, setIsFullscreen] = React.useState(false);

  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const pointersMapRef = React.useRef<Map<number, ActivePointer>>(new Map());
  const prevPosRef = React.useRef<Map<number, { x: number; y: number }>>(new Map());

  React.useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const syncCanvasSize = React.useCallback(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
  }, []);

  React.useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, [syncCanvasSize, isFullscreen]);

  const markCell = (x: number, y: number, width: number, height: number) => {
    if (!gridMode || width <= 0 || height <= 0) return;
    const col = Math.min(GRID_COLS - 1, Math.max(0, Math.floor((x / width) * GRID_COLS)));
    const row = Math.min(GRID_ROWS - 1, Math.max(0, Math.floor((y / height) * GRID_ROWS)));
    const idx = row * GRID_COLS + col;
    setTouchedCells((prev) => {
      if (prev.has(idx)) return prev;
      const next = new Set(prev);
      next.add(idx);
      return next;
    });
  };

  const getLocalCoords = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0, w: 1, h: 1 };
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
      w: rect.width,
      h: rect.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const { x, y, w, h } = getLocalCoords(e.clientX, e.clientY);
    const color = POINTER_COLORS[Math.abs(e.pointerId) % POINTER_COLORS.length];

    pointersMapRef.current.set(e.pointerId, { id: e.pointerId, x, y, color });
    prevPosRef.current.set(e.pointerId, { x, y });

    const list = Array.from(pointersMapRef.current.values());
    setActivePointers(list);
    setMaxTouches((m) => (list.length > m ? list.length : m));
    markCell(x, y, w, h);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersMapRef.current.has(e.pointerId)) return;
    const { x, y, w, h } = getLocalCoords(e.clientX, e.clientY);
    const existing = pointersMapRef.current.get(e.pointerId)!;
    const prev = prevPosRef.current.get(e.pointerId) ?? { x, y };

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) {
      ctx.strokeStyle = existing.color;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }

    pointersMapRef.current.set(e.pointerId, { ...existing, x, y });
    prevPosRef.current.set(e.pointerId, { x, y });
    setActivePointers(Array.from(pointersMapRef.current.values()));
    markCell(x, y, w, h);
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersMapRef.current.delete(e.pointerId);
    prevPosRef.current.delete(e.pointerId);
    setActivePointers(Array.from(pointersMapRef.current.values()));
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    setTouchedCells(new Set());
    setMaxTouches(0);
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement && stageRef.current?.requestFullscreen) {
      await stageRef.current.requestFullscreen().catch((err) => logger.debug('Fullscreen request unavailable', err));
    } else if (document.fullscreenElement) {
      await document.exitFullscreen().catch((err) => logger.debug('Fullscreen exit unavailable', err));
    }
  };

  const totalCells = GRID_COLS * GRID_ROWS;
  const coveragePct = Math.round((touchedCells.size / totalCells) * 100);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-950/50 dark:text-cyan-400">
            <Smartphone className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Active Touches: {activePointers.length} &bull; Max Simultaneous: {maxTouches}
            </div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              {gridMode
                ? `Grid Coverage: ${touchedCells.size}/${totalCells} zones (${coveragePct}%)`
                : 'Swipe with one or multiple fingers to draw touch trails.'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={gridMode ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setGridMode((g) => !g)}
            className="gap-1.5"
          >
            <Grid3X3 className="h-4 w-4" />
            Grid Mode
          </Button>
          <Button variant="outline" size="sm" onClick={clearCanvas} className="gap-1.5">
            <RotateCcw className="h-4 w-4" />
            Clear
          </Button>
          <Button variant="outline" size="sm" onClick={toggleFullscreen} className="gap-1.5">
            <Maximize className="h-4 w-4" />
            Fullscreen
          </Button>
        </div>
      </div>

      {/* Multi-Touch Canvas Area */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUpOrCancel}
        onPointerCancel={handlePointerUpOrCancel}
        style={{ touchAction: 'none' }}
        className={`relative select-none overflow-hidden bg-zinc-950 ${
          isFullscreen
            ? 'h-screen w-screen'
            : 'h-[420px] rounded-xl border border-zinc-200 dark:border-zinc-800'
        }`}
      >
        {/* Optional Dead-Zone Grid */}
        {gridMode && (
          <div
            className="pointer-events-none absolute inset-0 grid"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => (
              <div
                key={idx}
                className={`border border-zinc-800/70 transition-colors ${
                  touchedCells.has(idx) ? 'bg-emerald-500/20' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        )}

        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Live Finger Reticles */}
        {activePointers.map((p) => (
          <div
            key={p.id}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: p.x, top: p.y }}
          >
            <div
              className="h-14 w-14 rounded-full border-2 flex items-center justify-center text-[10px] font-mono font-bold text-white"
              style={{ borderColor: p.color, backgroundColor: `${p.color}33` }}
            >
              #{p.id}
            </div>
          </div>
        ))}

        {activePointers.length === 0 && touchedCells.size === 0 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
            <p className="text-sm text-zinc-400">
              Touch, drag, or multi-finger swipe anywhere here to test touchscreen responsiveness.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
