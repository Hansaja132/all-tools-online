'use client';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Gamepad2, Vibrate } from 'lucide-react';

interface GamepadSnapshot {
  index: number;
  id: string;
  mapping: string;
  axes: number[];
  buttons: { pressed: boolean; value: number }[];
  hasVibration: boolean;
}

const STANDARD_BUTTON_NAMES = [
  'A / Cross',
  'B / Circle',
  'X / Square',
  'Y / Triangle',
  'LB / L1',
  'RB / R1',
  'LT / L2',
  'RT / R2',
  'Back / Share',
  'Start / Options',
  'L3 (Left Stick)',
  'R3 (Right Stick)',
  'D-Pad Up',
  'D-Pad Down',
  'D-Pad Left',
  'D-Pad Right',
  'Home / Guide',
];

export const GamepadTester: React.FC = () => {
  const [gamepads, setGamepads] = React.useState<GamepadSnapshot[]>([]);
  const [selectedIndex, setSelectedIndex] = React.useState<number>(0);

  React.useEffect(() => {
    let rafId: number;

    const poll = () => {
      const pads = navigator.getGamepads ? navigator.getGamepads() : [];
      const active: GamepadSnapshot[] = [];

      for (const gp of pads) {
        if (gp && gp.connected) {
          active.push({
            index: gp.index,
            id: gp.id,
            mapping: gp.mapping || 'non-standard',
            axes: Array.from(gp.axes),
            buttons: gp.buttons.map((b) => ({ pressed: b.pressed, value: b.value })),
            hasVibration: Boolean(
              (gp as Gamepad & { vibrationActuator?: { playEffect?: unknown } }).vibrationActuator?.playEffect
            ),
          });
        }
      }

      setGamepads(active);
      rafId = requestAnimationFrame(poll);
    };

    rafId = requestAnimationFrame(poll);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const activePad = gamepads.find((g) => g.index === selectedIndex) ?? gamepads[0] ?? null;

  const triggerRumble = async () => {
    if (!activePad) return;
    const rawPad = navigator.getGamepads()[activePad.index] as
      | (Gamepad & {
          vibrationActuator?: {
            playEffect?: (type: string, params: Record<string, number>) => Promise<void>;
          };
        })
      | null;

    if (rawPad?.vibrationActuator?.playEffect) {
      try {
        await rawPad.vibrationActuator.playEffect('dual-rumble', {
          startDelay: 0,
          duration: 500,
          weakMagnitude: 0.7,
          strongMagnitude: 1.0,
        });
      } catch {
        // Ignore unsupported effect
      }
    }
  };

  if (!activePad) {
    return (
      <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
          <Gamepad2 className="h-8 w-8" />
        </div>
        <div className="space-y-1">
          <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">
            No Gamepad Detected
          </h3>
          <p className="mx-auto max-w-md text-sm text-zinc-500 dark:text-zinc-400">
            Connect an Xbox, PlayStation, or USB controller via cable or Bluetooth, then press any button on the controller to wake it up.
          </p>
        </div>
      </div>
    );
  }

  const leftX = activePad.axes[0] ?? 0;
  const leftY = activePad.axes[1] ?? 0;
  const rightX = activePad.axes[2] ?? 0;
  const rightY = activePad.axes[3] ?? 0;

  return (
    <div className="space-y-6">
      {/* Controller Header */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              {activePad.id}
            </h3>
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Index: {activePad.index} &bull; Mapping: {activePad.mapping} &bull; Buttons: {activePad.buttons.length} &bull; Axes: {activePad.axes.length}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {gamepads.length > 1 && (
            <select
              value={activePad.index}
              onChange={(e) => setSelectedIndex(Number(e.target.value))}
              className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs dark:border-zinc-700 dark:bg-zinc-800"
            >
              {gamepads.map((g) => (
                <option key={g.index} value={g.index}>
                  Controller #{g.index + 1}
                </option>
              ))}
            </select>
          )}
          {activePad.hasVibration && (
            <Button size="sm" onClick={triggerRumble} className="gap-1.5">
              <Vibrate className="h-4 w-4" /> Test Rumble
            </Button>
          )}
        </div>
      </div>

      {/* Analog Sticks & Stick Drift Inspector */}
      <div className="grid gap-6 md:grid-cols-2">
        {[
          { label: 'Left Analog Stick', x: leftX, y: leftY },
          { label: 'Right Analog Stick', x: rightX, y: rightY },
        ].map((stick) => (
          <div
            key={stick.label}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 flex items-center gap-6"
          >
            <div className="relative h-32 w-32 shrink-0 rounded-full border-2 border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950">
              <div className="absolute inset-x-0 top-1/2 h-px bg-zinc-200 dark:bg-zinc-800" />
              <div className="absolute inset-y-0 left-1/2 w-px bg-zinc-200 dark:bg-zinc-800" />
              <div
                className="absolute h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500 shadow-md"
                style={{
                  left: `${50 + stick.x * 42}%`,
                  top: `${50 + stick.y * 42}%`,
                }}
              />
            </div>

            <div className="space-y-2 text-sm flex-1">
              <h4 className="font-bold text-zinc-900 dark:text-zinc-100">{stick.label}</h4>
              <div className="font-mono text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                <div>Axis X: {stick.x.toFixed(4)}</div>
                <div>Axis Y: {stick.y.toFixed(4)}</div>
              </div>
              <div className="text-xs">
                {Math.abs(stick.x) > 0.08 || Math.abs(stick.y) > 0.08 ? (
                  <span className="text-amber-600 dark:text-amber-400 font-medium">
                    Active input / possible drift if untouched
                  </span>
                ) : (
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                    Centered (within deadzone)
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* All Buttons Grid */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-3">
        <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
          Buttons & Analog Triggers
        </h4>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {activePad.buttons.map((btn, idx) => (
            <div
              key={idx}
              className={`rounded-lg border p-2.5 text-xs transition-all ${
                btn.pressed
                  ? 'border-cyan-500 bg-cyan-500 text-white shadow-sm'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/50 dark:text-zinc-300'
              }`}
            >
              <div className="font-semibold truncate">
                {STANDARD_BUTTON_NAMES[idx] ?? `Button ${idx}`}
              </div>
              <div className="mt-1 font-mono text-[11px] opacity-80">
                Value: {btn.value.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
