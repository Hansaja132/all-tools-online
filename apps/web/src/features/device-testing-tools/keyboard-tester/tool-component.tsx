'use client';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Keyboard, RotateCcw } from 'lucide-react';

interface KeyDef {
  code: string;
  label: string;
  width?: string;
}

const KEY_ROWS: KeyDef[][] = [
  [
    { code: 'Escape', label: 'Esc' },
    { code: 'F1', label: 'F1' },
    { code: 'F2', label: 'F2' },
    { code: 'F3', label: 'F3' },
    { code: 'F4', label: 'F4' },
    { code: 'F5', label: 'F5' },
    { code: 'F6', label: 'F6' },
    { code: 'F7', label: 'F7' },
    { code: 'F8', label: 'F8' },
    { code: 'F9', label: 'F9' },
    { code: 'F10', label: 'F10' },
    { code: 'F11', label: 'F11' },
    { code: 'F12', label: 'F12' },
    { code: 'Delete', label: 'Del' },
  ],
  [
    { code: 'Backquote', label: '`' },
    { code: 'Digit1', label: '1' },
    { code: 'Digit2', label: '2' },
    { code: 'Digit3', label: '3' },
    { code: 'Digit4', label: '4' },
    { code: 'Digit5', label: '5' },
    { code: 'Digit6', label: '6' },
    { code: 'Digit7', label: '7' },
    { code: 'Digit8', label: '8' },
    { code: 'Digit9', label: '9' },
    { code: 'Digit0', label: '0' },
    { code: 'Minus', label: '-' },
    { code: 'Equal', label: '=' },
    { code: 'Backspace', label: 'Backspace', width: 'flex-[2]' },
  ],
  [
    { code: 'Tab', label: 'Tab', width: 'flex-[1.5]' },
    { code: 'KeyQ', label: 'Q' },
    { code: 'KeyW', label: 'W' },
    { code: 'KeyE', label: 'E' },
    { code: 'KeyR', label: 'R' },
    { code: 'KeyT', label: 'T' },
    { code: 'KeyY', label: 'Y' },
    { code: 'KeyU', label: 'U' },
    { code: 'KeyI', label: 'I' },
    { code: 'KeyO', label: 'O' },
    { code: 'KeyP', label: 'P' },
    { code: 'BracketLeft', label: '[' },
    { code: 'BracketRight', label: ']' },
    { code: 'Backslash', label: '\\', width: 'flex-[1.5]' },
  ],
  [
    { code: 'CapsLock', label: 'Caps', width: 'flex-[1.75]' },
    { code: 'KeyA', label: 'A' },
    { code: 'KeyS', label: 'S' },
    { code: 'KeyD', label: 'D' },
    { code: 'KeyF', label: 'F' },
    { code: 'KeyG', label: 'G' },
    { code: 'KeyH', label: 'H' },
    { code: 'KeyJ', label: 'J' },
    { code: 'KeyK', label: 'K' },
    { code: 'KeyL', label: 'L' },
    { code: 'Semicolon', label: ';' },
    { code: 'Quote', label: "'" },
    { code: 'Enter', label: 'Enter', width: 'flex-[2.25]' },
  ],
  [
    { code: 'ShiftLeft', label: 'Shift', width: 'flex-[2.25]' },
    { code: 'KeyZ', label: 'Z' },
    { code: 'KeyX', label: 'X' },
    { code: 'KeyC', label: 'C' },
    { code: 'KeyV', label: 'V' },
    { code: 'KeyB', label: 'B' },
    { code: 'KeyN', label: 'N' },
    { code: 'KeyM', label: 'M' },
    { code: 'Comma', label: ',' },
    { code: 'Period', label: '.' },
    { code: 'Slash', label: '/' },
    { code: 'ShiftRight', label: 'Shift', width: 'flex-[2.25]' },
  ],
  [
    { code: 'ControlLeft', label: 'Ctrl', width: 'flex-[1.25]' },
    { code: 'MetaLeft', label: 'Win', width: 'flex-[1.25]' },
    { code: 'AltLeft', label: 'Alt', width: 'flex-[1.25]' },
    { code: 'Space', label: 'Space', width: 'flex-[5.5]' },
    { code: 'AltRight', label: 'Alt', width: 'flex-[1.25]' },
    { code: 'ContextMenu', label: 'Menu', width: 'flex-[1.25]' },
    { code: 'ControlRight', label: 'Ctrl', width: 'flex-[1.25]' },
    { code: 'ArrowLeft', label: '←' },
    { code: 'ArrowUp', label: '↑' },
    { code: 'ArrowDown', label: '↓' },
    { code: 'ArrowRight', label: '→' },
  ],
];

export const KeyboardTester: React.FC = () => {
  const [activeKeys, setActiveKeys] = React.useState<Set<string>>(new Set());
  const [testedKeys, setTestedKeys] = React.useState<Set<string>>(new Set());
  const [maxRollover, setMaxRollover] = React.useState(0);
  const [lastEvent, setLastEvent] = React.useState<{
    key: string;
    code: string;
    keyCode: number;
    location: number;
  } | null>(null);
  const [preventDefaults, setPreventDefaults] = React.useState(true);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (preventDefaults) {
        e.preventDefault();
      }
      setLastEvent({
        key: e.key === ' ' ? 'Space' : e.key,
        code: e.code,
        keyCode: e.keyCode,
        location: e.location,
      });

      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.add(e.code);
        setMaxRollover((m) => (next.size > m ? next.size : m));
        return next;
      });

      setTestedKeys((prev) => {
        if (prev.has(e.code)) return prev;
        const next = new Set(prev);
        next.add(e.code);
        return next;
      });
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (preventDefaults) {
        e.preventDefault();
      }
      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.delete(e.code);
        return next;
      });
    };

    const handleBlur = () => {
      setActiveKeys(new Set());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [preventDefaults]);

  const resetTest = () => {
    setActiveKeys(new Set());
    setTestedKeys(new Set());
    setMaxRollover(0);
    setLastEvent(null);
  };

  return (
    <div className="space-y-6">
      {/* Live Key Inspector */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-50 text-cyan-600 dark:bg-cyan-950/50 dark:text-cyan-400">
              <Keyboard className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                Press any key on your keyboard
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Cyan = currently pressed &bull; Green = tested
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400 cursor-pointer">
              <input
                type="checkbox"
                checked={preventDefaults}
                onChange={(e) => setPreventDefaults(e.target.checked)}
                className="rounded border-zinc-300 accent-cyan-500"
              />
              Lock browser shortcuts (Tab/F-keys/Space)
            </label>
            <Button variant="outline" size="sm" onClick={resetTest} className="gap-1.5">
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Key</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {lastEvent?.key ?? '—'}
            </div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Code</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
              {lastEvent?.code ?? '—'}
            </div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">KeyCode</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-zinc-900 dark:text-zinc-100">
              {lastEvent?.keyCode ?? '—'}
            </div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Tested Keys</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">
              {testedKeys.size}
            </div>
          </div>
          <div className="rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800/60">
            <div className="text-[11px] uppercase tracking-wider text-zinc-500">Max Rollover</div>
            <div className="mt-0.5 font-mono text-sm font-bold text-cyan-600 dark:text-cyan-400">
              {maxRollover} keys
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Keyboard Map */}
      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-100 p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="min-w-[680px] space-y-1.5 select-none">
          {KEY_ROWS.map((row, rowIdx) => (
            <div key={rowIdx} className="flex gap-1.5">
              {row.map((k) => {
                const isActive = activeKeys.has(k.code);
                const isTested = testedKeys.has(k.code);

                return (
                  <div
                    key={k.code}
                    className={`${k.width ?? 'flex-1'} flex h-11 items-center justify-center rounded-lg border text-xs font-semibold transition-all ${
                      isActive
                        ? 'scale-[0.97] border-cyan-500 bg-cyan-500 text-white shadow-sm'
                        : isTested
                        ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-zinc-300 bg-white text-zinc-700 shadow-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
                    }`}
                  >
                    {k.label}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
