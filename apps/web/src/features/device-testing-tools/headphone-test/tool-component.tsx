'use client';
import { logger } from '@tools-website/utils';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Headphones, Volume2, VolumeX } from 'lucide-react';

const FREQUENCY_BANDS = [
  { label: 'Sub-Bass (50 Hz)', freq: 50, desc: 'Deep rumble & low-end driver response' },
  { label: 'Bass (120 Hz)', freq: 120, desc: 'Warmth & punchy low frequencies' },
  { label: 'Midrange (1 kHz)', freq: 1000, desc: 'Vocals, clarity & reference balance' },
  { label: 'Presence (4 kHz)', freq: 4000, desc: 'Detail, crispness & upper-mid clarity' },
  { label: 'Treble (12 kHz)', freq: 12000, desc: 'Air, shimmer & high-frequency extension' },
];

export const HeadphoneTest: React.FC = () => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [pan, setPan] = React.useState(0); // -1 Left to +1 Right
  const [frequency, setFrequency] = React.useState(1000);
  const [volume, setVolume] = React.useState(0.45);
  const [invertRightPhase, setInvertRightPhase] = React.useState(false);

  const audioCtxRef = React.useRef<AudioContext | null>(null);
  const oscRef = React.useRef<OscillatorNode | null>(null);
  const gainRef = React.useRef<GainNode | null>(null);
  const pannerRef = React.useRef<StereoPannerNode | null>(null);

  const stopAudio = React.useCallback(() => {
    if (oscRef.current) {
      try {
        oscRef.current.stop();
        oscRef.current.disconnect();
      } catch {
        // Ignore
      }
      oscRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch((err) => logger.debug('Audio context cleanup failed', err));
      audioCtxRef.current = null;
    }
    gainRef.current = null;
    pannerRef.current = null;
    setIsPlaying(false);
  }, []);

  React.useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  React.useEffect(() => {
    if (oscRef.current && audioCtxRef.current) {
      oscRef.current.frequency.setTargetAtTime(frequency, audioCtxRef.current.currentTime, 0.02);
    }
  }, [frequency]);

  React.useEffect(() => {
    if (gainRef.current && audioCtxRef.current) {
      gainRef.current.gain.setTargetAtTime(volume * 0.35, audioCtxRef.current.currentTime, 0.02);
    }
  }, [volume]);

  React.useEffect(() => {
    if (pannerRef.current && audioCtxRef.current) {
      pannerRef.current.pan.setTargetAtTime(pan, audioCtxRef.current.currentTime, 0.02);
    }
  }, [pan]);

  const startTone = (customPan?: number, customFreq?: number, phaseInverted?: boolean) => {
    stopAudio();

    const targetPan = customPan ?? pan;
    const targetFreq = customFreq ?? frequency;
    const useInvert = phaseInverted ?? invertRightPhase;

    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = targetFreq;
    oscRef.current = osc;

    const gain = ctx.createGain();
    gain.gain.value = volume * 0.35;
    gainRef.current = gain;

    const panner = ctx.createStereoPanner();
    panner.pan.value = targetPan;
    pannerRef.current = panner;

    if (useInvert) {
      // Split to L/R and invert R polarity for phase check
      const splitter = ctx.createChannelSplitter(2);
      const merger = ctx.createChannelMerger(2);
      const invertGain = ctx.createGain();
      invertGain.gain.value = -1;

      osc.connect(gain);
      gain.connect(panner);
      panner.connect(splitter);
      splitter.connect(merger, 0, 0);
      splitter.connect(invertGain, 1);
      invertGain.connect(merger, 0, 1);
      merger.connect(ctx.destination);
    } else {
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(ctx.destination);
    }

    osc.start();
    setIsPlaying(true);
  };

  return (
    <div className="space-y-6">
      {/* Main Channel & Balance Control */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Headphones className="h-5 w-5 text-cyan-500" />
              Channel & Stereo Balance
            </h3>
            <Button
              variant={isPlaying ? 'outline' : 'primary'}
              size="sm"
              onClick={() => (isPlaying ? stopAudio() : startTone())}
              className="gap-1.5"
            >
              {isPlaying ? (
                <>
                  <VolumeX className="h-4 w-4" /> Stop Audio
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" /> Play Tone
                </>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={pan === -1 ? 'primary' : 'outline'}
              onClick={() => {
                setPan(-1);
                startTone(-1);
              }}
            >
              Left Ear
            </Button>
            <Button
              variant={pan === 0 ? 'primary' : 'outline'}
              onClick={() => {
                setPan(0);
                startTone(0);
              }}
            >
              Center
            </Button>
            <Button
              variant={pan === 1 ? 'primary' : 'outline'}
              onClick={() => {
                setPan(1);
                startTone(1);
              }}
            >
              Right Ear
            </Button>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>Left (-100%)</span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                Pan: {pan === 0 ? 'Center' : pan < 0 ? `L ${Math.abs(Math.round(pan * 100))}%` : `R ${Math.round(pan * 100)}%`}
              </span>
              <span>Right (+100%)</span>
            </div>
            <input
              type="range"
              min={-1}
              max={1}
              step={0.05}
              value={pan}
              onChange={(e) => setPan(parseFloat(e.target.value))}
              className="w-full accent-cyan-500"
            />
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span>Volume</span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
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

        {/* Frequency & Phase Check */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
          <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
            Frequency Response & Phase Check
          </h3>

          <div className="space-y-2">
            {FREQUENCY_BANDS.map((band) => (
              <button
                key={band.freq}
                onClick={() => {
                  setFrequency(band.freq);
                  if (!isPlaying) startTone(pan, band.freq);
                }}
                className={`w-full flex items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition-colors ${
                  frequency === band.freq
                    ? 'border-cyan-500 bg-cyan-50/70 dark:border-cyan-400 dark:bg-cyan-950/30'
                    : 'border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-800/50'
                }`}
              >
                <div>
                  <div className="font-medium text-zinc-900 dark:text-zinc-100">{band.label}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">{band.desc}</div>
                </div>
                <span className="font-mono text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                  {band.freq} Hz
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-lg border border-zinc-200 p-3 dark:border-zinc-800">
            <div>
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                Polarity / Phase Inversion
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                In-phase sounds centered; out-of-phase sounds wide/hollow.
              </div>
            </div>
            <Button
              size="sm"
              variant={invertRightPhase ? 'primary' : 'outline'}
              onClick={() => {
                const next = !invertRightPhase;
                setInvertRightPhase(next);
                if (isPlaying) startTone(pan, frequency, next);
              }}
            >
              {invertRightPhase ? 'Out-of-Phase' : 'In-Phase'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
