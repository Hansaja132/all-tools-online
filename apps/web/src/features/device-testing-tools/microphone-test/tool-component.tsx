'use client';
import { logger } from '@tools-website/utils';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Mic, MicOff, Square, Play, RotateCcw, Volume2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { logClientError } from '../../../lib/errors/messages';

interface AudioDevice {
  deviceId: string;
  label: string;
}

export const MicrophoneTest: React.FC = () => {
  const [devices, setDevices] = React.useState<AudioDevice[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = React.useState<string>('');
  const [isActive, setIsActive] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [volume, setVolume] = React.useState(0);
  const [peakVolume, setPeakVolume] = React.useState(0);
  const [sampleRate, setSampleRate] = React.useState<number | null>(null);

  // Optional recording playback
  const [isRecording, setIsRecording] = React.useState(false);
  const [recordedUrl, setRecordedUrl] = React.useState<string | null>(null);

  const canvasRef = React.useRef<HTMLCanvasElement | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);
  const audioCtxRef = React.useRef<AudioContext | null>(null);
  const analyserRef = React.useRef<AnalyserNode | null>(null);
  const rafRef = React.useRef<number | null>(null);
  const mediaRecorderRef = React.useRef<MediaRecorder | null>(null);
  const chunksRef = React.useRef<Blob[]>([]);

  const loadDevices = React.useCallback(async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      const mics = list
        .filter((d) => d.kind === 'audioinput')
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Microphone ${idx + 1}`,
        }));
      setDevices(mics);
      if (mics.length > 0 && !selectedDeviceId) {
        setSelectedDeviceId(mics[0].deviceId);
      }
    } catch {
      // Ignore enumeration errors before permission grant
    }
  }, [selectedDeviceId]);

  const stopMic = React.useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch((err) => logger.debug('Audio context cleanup failed', err));
      audioCtxRef.current = null;
    }
    analyserRef.current = null;
    setIsActive(false);
    setVolume(0);
  }, []);

  React.useEffect(() => {
    loadDevices();
    return () => {
      stopMic();
      if (recordedUrl) URL.revokeObjectURL(recordedUrl);
    };
  }, [loadDevices, stopMic, recordedUrl]);

  const drawVisualizer = React.useCallback(() => {
    const analyser = analyserRef.current;
    const canvas = canvasRef.current;
    if (!analyser || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyser.fftSize;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      analyser.getByteTimeDomainData(dataArray);

      // Compute RMS volume 0-100
      let sumSquares = 0;
      for (let i = 0; i < bufferLength; i++) {
        const normalized = (dataArray[i] - 128) / 128;
        sumSquares += normalized * normalized;
      }
      const rms = Math.sqrt(sumSquares / bufferLength);
      const pct = Math.min(100, Math.round(rms * 280));
      setVolume(pct);
      setPeakVolume((prev) => (pct > prev ? pct : prev));

      // Draw waveform
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(24, 24, 27, 0.04)';
      ctx.fillRect(0, 0, width, height);

      ctx.lineWidth = 2.5;
      ctx.strokeStyle = pct > 75 ? '#f43f5e' : pct > 35 ? '#10b981' : '#06b6d4';
      ctx.beginPath();

      const sliceWidth = width / bufferLength;
      let x = 0;
      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = (v * height) / 2;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
        x += sliceWidth;
      }
      ctx.lineTo(width, height / 2);
      ctx.stroke();

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);
  }, []);

  const startMic = async (deviceIdOverride?: string) => {
    setError(null);
    stopMic();

    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Your browser does not support microphone access via WebRTC.');
      return;
    }

    try {
      const targetId = deviceIdOverride ?? selectedDeviceId;
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: targetId ? { deviceId: { exact: targetId } } : true,
      });
      streamRef.current = stream;

      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioContextClass();
      audioCtxRef.current = audioCtx;
      setSampleRate(audioCtx.sampleRate);

      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 1024;
      source.connect(analyser);
      analyserRef.current = analyser;

      setPeakVolume(0);
      setIsActive(true);
      await loadDevices();
      drawVisualizer();
    } catch (err) {
      logClientError('Microphone access failed', err);
      setError("We couldn't access your microphone. Please allow microphone access in your browser and try again.");
    }
  };

  const toggleRecording = () => {
    if (!streamRef.current) return;

    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }

    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }

    chunksRef.current = [];
    const recorder = new MediaRecorder(streamRef.current);
    mediaRecorderRef.current = recorder;

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunksRef.current.push(e.data);
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
      const url = URL.createObjectURL(blob);
      setRecordedUrl(url);
    };

    recorder.start();
    setIsRecording(true);
  };

  return (
    <div className="space-y-6">
      {/* Controls & Device Selection */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex-1 space-y-1.5">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Select Microphone
            </label>
            <select
              value={selectedDeviceId}
              onChange={(e) => {
                setSelectedDeviceId(e.target.value);
                if (isActive) startMic(e.target.value);
              }}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-cyan-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              {devices.length === 0 ? (
                <option value="">Default Microphone</option>
              ) : (
                devices.map((d) => (
                  <option key={d.deviceId} value={d.deviceId}>
                    {d.label}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {!isActive ? (
              <Button onClick={() => startMic()} className="gap-2">
                <Mic className="h-4 w-4" />
                Start Mic Test
              </Button>
            ) : (
              <Button variant="outline" onClick={stopMic} className="gap-2 border-rose-500/40 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30">
                <MicOff className="h-4 w-4" />
                Stop Test
              </Button>
            )}

            {isActive && (
              <Button
                variant={isRecording ? 'primary' : 'outline'}
                onClick={toggleRecording}
                className="gap-2"
              >
                {isRecording ? (
                  <>
                    <Square className="h-4 w-4 fill-current" />
                    Stop Recording
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Record Sample
                  </>
                )}
              </Button>
            )}
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Live Waveform & Volume Meter */}
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Live Audio Waveform
            </h3>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                isActive
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                  : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isActive ? 'bg-emerald-500 animate-pulse' : 'bg-zinc-400'}`} />
              {isActive ? 'Listening' : 'Idle'}
            </span>
          </div>

          <canvas
            ref={canvasRef}
            width={640}
            height={180}
            className="h-44 w-full rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950"
          />

          {/* Volume Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400">
              <span className="flex items-center gap-1">
                <Volume2 className="h-3.5 w-3.5" /> Input Level
              </span>
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{volume}%</span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
              <div
                className={`h-full transition-all duration-75 ${
                  volume > 75 ? 'bg-rose-500' : volume > 35 ? 'bg-emerald-500' : 'bg-cyan-500'
                }`}
                style={{ width: `${volume}%` }}
              />
            </div>
          </div>
        </div>

        {/* Diagnostics & Playback */}
        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Mic Diagnostics
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
              <span className="text-zinc-500 dark:text-zinc-400">Status</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {isActive ? (peakVolume > 2 ? 'Working' : 'Speak to test') : 'Not started'}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
              <span className="text-zinc-500 dark:text-zinc-400">Peak Level</span>
              <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">{peakVolume}%</span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
              <span className="text-zinc-500 dark:text-zinc-400">Sample Rate</span>
              <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                {sampleRate ? `${sampleRate} Hz` : '—'}
              </span>
            </div>
          </div>

          {peakVolume > 5 && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Audio signal detected! Your microphone is picking up sound.</span>
            </div>
          )}

          {recordedUrl && (
            <div className="space-y-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  Recorded Playback
                </span>
                <button
                  onClick={() => {
                    URL.revokeObjectURL(recordedUrl);
                    setRecordedUrl(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
                >
                  <RotateCcw className="h-3 w-3" /> Clear
                </button>
              </div>
              <audio controls src={recordedUrl} className="w-full h-9" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
