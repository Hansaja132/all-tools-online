'use client';
import { logger } from '@tools-website/utils';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Volume2, VolumeX, Speaker } from 'lucide-react';

type ChannelMode = 'left' | 'right' | 'both';
type TonePreset = 'tone-440' | 'tone-1000' | 'chime' | 'bass-100';

export const SpeakerTest: React.FC = () => {
  const [activeChannel, setActiveChannel] = React.useState<ChannelMode | null>(null);
  const [volume, setVolume] = React.useState(0.5);
  const [preset, setPreset] = React.useState<TonePreset>('tone-440');

  const audioCtxRef = React.useRef<AudioContext | null>(null);
  const oscRef = React.useRef<OscillatorNode | null>(null);
  const gainRef = React.useRef<GainNode | null>(null);

  const stopSound = React.useCallback(() => {
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch {
        // Ignore already stopped
      }
      oscRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch((err) => logger.debug('Audio context cleanup failed', err));
      audioCtxRef.current = null;
    }
    gainRef.current = null;
    setActiveChannel(null);
  }, []);

  React.useEffect(() => {
    return () => stopSound();
  }, [stopSound]);

  React.useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(volume * 0.4, audioCtxRef.current.currentTime, 0.02);
    }
  }, [volume]);

  const playChannel = (channel: ChannelMode) => {
    if (activeChannel === channel) {
      stopSound();
      return;
    }

    stopSound();

    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const gainNode = ctx.createGain();
    gainNode.gain.value = volume * 0.4;
    gainRef.current = gainNode;

    const panner = ctx.createStereoPanner();
    panner.pan.value = channel === 'left' ? -1 : channel === 'right' ? 1 : 0;

    const osc = ctx.createOscillator();
    oscRef.current = osc;

    if (preset === 'tone-440') {
      osc.type = 'sine';
      osc.frequency.value = 440;
    } else if (preset === 'tone-1000') {
      osc.type = 'sine';
      osc.frequency.value = 1000;
    } else if (preset === 'bass-100') {
      osc.type = 'triangle';
      osc.frequency.value = 100;
    } else {
      // Pleasant dual-step chime sweep
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ctx.currentTime);
      osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.35);
      osc.frequency.setValueAtTime(783.99, ctx.currentTime + 0.7);
      osc.frequency.setValueAtTime(523.25, ctx.currentTime + 1.05);
    }

    osc.connect(gainNode);
    gainNode.connect(panner);
    panner.connect(ctx.destination);

    osc.start();
    setActiveChannel(channel);
  };

  return (
    <div className="space-y-6">
      {/* Settings */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Test Sound Preset
            </label>
            <select
              value={preset}
              onChange={(e) => {
                setPreset(e.target.value as TonePreset);
                stopSound();
              }}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-cyan-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="tone-440">440 Hz Sine Tone (Standard)</option>
              <option value="tone-1000">1000 Hz Sine Tone (Reference)</option>
              <option value="bass-100">100 Hz Bass / Subwoofer Check</option>
              <option value="chime">Musical Triad Chime (C5-E5-G5)</option>
            </select>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <label className="font-medium text-zinc-700 dark:text-zinc-300">Master Volume</label>
              <span className="font-mono text-zinc-600 dark:text-zinc-400">
                {Math.round(volume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>
        </div>
      </div>

      {/* Stereo Speaker Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {(
          [
            { id: 'left', title: 'Left Speaker', desc: 'Sends audio exclusively to the left channel (-1.0 pan).' },
            { id: 'both', title: 'Both Speakers (Stereo)', desc: 'Plays balanced center audio across left and right channels.' },
            { id: 'right', title: 'Right Speaker', desc: 'Sends audio exclusively to the right channel (+1.0 pan).' },
          ] as const
        ).map((item) => {
          const isPlaying = activeChannel === item.id;
          return (
            <div
              key={item.id}
              className={`rounded-xl border p-6 transition-all flex flex-col justify-between space-y-5 ${
                isPlaying
                  ? 'border-cyan-500 bg-cyan-50/50 shadow-sm dark:border-cyan-400 dark:bg-cyan-950/20'
                  : 'border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                      isPlaying
                        ? 'bg-cyan-500 text-white animate-pulse'
                        : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                    }`}
                  >
                    <Speaker className="h-5 w-5" />
                  </div>
                  {isPlaying && (
                    <span className="rounded-full bg-cyan-100 px-2.5 py-0.5 text-xs font-semibold text-cyan-700 dark:bg-cyan-900/60 dark:text-cyan-300">
                      Playing
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{item.desc}</p>
                </div>
              </div>

              <Button
                variant={isPlaying ? 'outline' : 'primary'}
                onClick={() => playChannel(item.id)}
                className="w-full gap-2"
              >
                {isPlaying ? (
                  <>
                    <VolumeX className="h-4 w-4" /> Stop
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4" /> Test {item.id === 'both' ? 'Stereo' : item.id}
                  </>
                )}
              </Button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
