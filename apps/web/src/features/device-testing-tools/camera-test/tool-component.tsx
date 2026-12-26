'use client';

import * as React from 'react';
import { Button } from '@tools-website/ui';
import { Camera, VideoOff, Download, FlipHorizontal, AlertCircle, CheckCircle2 } from 'lucide-react';
import { logClientError } from '../../../lib/errors/messages';

interface VideoDevice {
  deviceId: string;
  label: string;
}

type ResolutionPreset = 'default' | '480p' | '720p' | '1080p';

const RESOLUTION_CONSTRAINTS: Record<ResolutionPreset, MediaTrackConstraints | boolean> = {
  default: true,
  '480p': { width: { ideal: 640 }, height: { ideal: 480 } },
  '720p': { width: { ideal: 1280 }, height: { ideal: 720 } },
  '1080p': { width: { ideal: 1920 }, height: { ideal: 1080 } },
};

export const CameraTest: React.FC = () => {
  const [devices, setDevices] = React.useState<VideoDevice[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = React.useState<string>('');
  const [resolution, setResolution] = React.useState<ResolutionPreset>('720p');
  const [isActive, setIsActive] = React.useState(false);
  const [mirrored, setMirrored] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [streamInfo, setStreamInfo] = React.useState<{
    width: number;
    height: number;
    frameRate?: number;
    label: string;
  } | null>(null);
  const [snapshotUrl, setSnapshotUrl] = React.useState<string | null>(null);

  const videoRef = React.useRef<HTMLVideoElement | null>(null);
  const streamRef = React.useRef<MediaStream | null>(null);

  const loadDevices = React.useCallback(async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const list = await navigator.mediaDevices.enumerateDevices();
      const cams = list
        .filter((d) => d.kind === 'videoinput')
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Camera ${idx + 1}`,
        }));
      setDevices(cams);
      if (cams.length > 0 && !selectedDeviceId) {
        setSelectedDeviceId(cams[0].deviceId);
      }
    } catch {
      // Ignore before permissions
    }
  }, [selectedDeviceId]);

  const stopCamera = React.useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsActive(false);
    setStreamInfo(null);
  }, []);

  React.useEffect(() => {
    loadDevices();
    return () => {
      stopCamera();
    };
  }, [loadDevices, stopCamera]);

  const startCamera = async (deviceOverride?: string, resOverride?: ResolutionPreset) => {
    setError(null);
    stopCamera();

    if (!navigator.mediaDevices?.getUserMedia) {
      setError('Your browser does not support camera access via WebRTC.');
      return;
    }

    try {
      const targetId = deviceOverride ?? selectedDeviceId;
      const targetRes = resOverride ?? resolution;
      const baseConstraint = RESOLUTION_CONSTRAINTS[targetRes];
      const videoConstraint: MediaTrackConstraints | boolean =
        typeof baseConstraint === 'object'
          ? { ...baseConstraint, ...(targetId ? { deviceId: { exact: targetId } } : {}) }
          : targetId
          ? { deviceId: { exact: targetId } }
          : true;

      const stream = await navigator.mediaDevices.getUserMedia({ video: videoConstraint });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      const track = stream.getVideoTracks()[0];
      const settings = track.getSettings();
      setStreamInfo({
        width: settings.width || 0,
        height: settings.height || 0,
        frameRate: settings.frameRate ? Math.round(settings.frameRate) : undefined,
        label: track.label || 'Active Webcam',
      });

      setIsActive(true);
      await loadDevices();
    } catch (err) {
      logClientError('Camera access failed', err);
      setError("We couldn't access your camera. Please allow camera access in your browser and make sure no other app is using it.");
    }
  };

  const takeSnapshot = () => {
    const video = videoRef.current;
    if (!video || !isActive) return;

    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth || 1280;
    canvas.height = video.videoHeight || 720;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (mirrored) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setSnapshotUrl(canvas.toDataURL('image/png'));
  };

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <div className="grid gap-4 sm:grid-cols-3 sm:items-end">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Camera Device
            </label>
            <select
              value={selectedDeviceId}
              onChange={(e) => {
                setSelectedDeviceId(e.target.value);
                if (isActive) startCamera(e.target.value, resolution);
              }}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-cyan-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              {devices.length === 0 ? (
                <option value="">Default Camera</option>
              ) : (
                devices.map((d) => (
                  <option key={d.deviceId} value={d.deviceId}>
                    {d.label}
                  </option>
                ))
              )}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Target Resolution
            </label>
            <select
              value={resolution}
              onChange={(e) => {
                const next = e.target.value as ResolutionPreset;
                setResolution(next);
                if (isActive) startCamera(selectedDeviceId, next);
              }}
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-cyan-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100"
            >
              <option value="default">Browser Default</option>
              <option value="480p">SD (640×480)</option>
              <option value="720p">HD (1280×720)</option>
              <option value="1080p">Full HD (1920×1080)</option>
            </select>
          </div>

          <div className="flex flex-wrap gap-2">
            {!isActive ? (
              <Button onClick={() => startCamera()} className="gap-2">
                <Camera className="h-4 w-4" />
                Start Camera
              </Button>
            ) : (
              <Button variant="outline" onClick={stopCamera} className="gap-2 border-rose-500/40 text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30">
                <VideoOff className="h-4 w-4" />
                Stop
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => setMirrored((m) => !m)}
              className="gap-2"
              title="Toggle horizontal mirror"
            >
              <FlipHorizontal className="h-4 w-4" />
              Mirror
            </Button>
          </div>
        </div>

        {error && (
          <div className="mt-4 flex items-start gap-2 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Video Preview + Specs */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-xl border border-zinc-200 bg-zinc-950 overflow-hidden relative aspect-video flex items-center justify-center dark:border-zinc-800">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-contain ${mirrored ? '-scale-x-100' : ''} ${
              isActive ? 'block' : 'hidden'
            }`}
          />
          {!isActive && (
            <div className="text-center p-6 space-y-3">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-zinc-900 text-zinc-400">
                <Camera className="h-7 w-7" />
              </div>
              <p className="text-sm text-zinc-400">
                Click &ldquo;Start Camera&rdquo; to preview your webcam feed locally.
              </p>
            </div>
          )}

          {isActive && (
            <div className="absolute bottom-3 right-3 flex gap-2">
              <Button onClick={takeSnapshot} size="sm" className="gap-1.5 shadow-lg">
                <Camera className="h-4 w-4" />
                Take Snapshot
              </Button>
            </div>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50 space-y-4">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Stream Details
          </h3>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
              <span className="text-zinc-500 dark:text-zinc-400">Resolution</span>
              <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                {streamInfo ? `${streamInfo.width} × ${streamInfo.height}` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
              <span className="text-zinc-500 dark:text-zinc-400">Frame Rate</span>
              <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                {streamInfo?.frameRate ? `${streamInfo.frameRate} FPS` : '—'}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2 dark:bg-zinc-800/60">
              <span className="text-zinc-500 dark:text-zinc-400">Mirroring</span>
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {mirrored ? 'On' : 'Off'}
              </span>
            </div>
          </div>

          {isActive && (
            <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-2.5 text-xs text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>Webcam active. All video stays strictly on your device.</span>
            </div>
          )}

          {snapshotUrl && (
            <div className="space-y-2 border-t border-zinc-200 pt-3 dark:border-zinc-800">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Snapshot</span>
                <a
                  href={snapshotUrl}
                  download="webcam-snapshot.png"
                  className="inline-flex items-center gap-1 text-xs font-medium text-cyan-600 hover:underline dark:text-cyan-400"
                >
                  <Download className="h-3.5 w-3.5" /> Download PNG
                </a>
              </div>
              <img
                src={snapshotUrl}
                alt="Webcam snapshot preview"
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
