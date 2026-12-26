import * as React from 'react';
import type { ToolRegistryItem } from '../registry';

import { MicrophoneTest } from './microphone-test/tool-component';
import { CameraTest } from './camera-test/tool-component';
import { SpeakerTest } from './speaker-test/tool-component';
import { HeadphoneTest } from './headphone-test/tool-component';
import { KeyboardTester } from './keyboard-tester/tool-component';
import { MouseTester } from './mouse-tester/tool-component';
import { GamepadTester } from './gamepad-tester/tool-component';
import { DeadPixelTest } from './dead-pixel-test/tool-component';
import { TouchscreenTest } from './touchscreen-test/tool-component';

export const deviceTestingToolsRegistry: Record<string, ToolRegistryItem> = {
  'microphone-test': {
    component: MicrophoneTest,
    faqs: [
      {
        question: 'Is my microphone audio recorded or uploaded?',
        answer:
          'No. All audio processing, waveform rendering, and optional sample recording happen 100% locally in your browser. Nothing leaves your device.',
      },
      {
        question: 'Why is my microphone not showing up?',
        answer:
          'Make sure you granted microphone permission in your browser address bar, and check that your mic is not muted at the hardware or OS level.',
      },
    ],
    guide: {
      title: 'How to test your microphone',
      steps: [
        { name: 'Select device', text: 'Choose your built-in or external USB microphone from the dropdown.' },
        { name: 'Start Mic Test', text: 'Click "Start Mic Test" and allow browser microphone permission.' },
        { name: 'Speak & verify', text: 'Speak normally and watch the live waveform, volume meter, or record a quick playback sample.' },
      ],
    },
  },
  'camera-test': {
    component: CameraTest,
    faqs: [
      {
        question: 'Is my webcam feed private?',
        answer:
          'Yes. The live video preview and any snapshots you take are processed strictly inside your browser without any server uploads.',
      },
      {
        question: 'How do I check my webcam resolution?',
        answer:
          'Start the camera and view the Stream Details panel to see the active width, height, and frame rate reported by your webcam.',
      },
    ],
    guide: {
      title: 'How to test your webcam',
      steps: [
        { name: 'Pick camera & resolution', text: 'Select your camera and desired resolution preset (e.g. 720p or 1080p).' },
        { name: 'Start Camera', text: 'Click "Start Camera" and approve the browser camera prompt.' },
        { name: 'Inspect or snapshot', text: 'Check video clarity, toggle mirroring, or click "Take Snapshot" to download a PNG.' },
      ],
    },
  },
  'speaker-test': {
    component: SpeakerTest,
    faqs: [
      {
        question: 'How do I know if my left and right speakers are swapped?',
        answer:
          'Click "Test left" and confirm sound comes only from your left speaker, then click "Test right" to confirm the right speaker.',
      },
      {
        question: 'Why do I hear no sound?',
        answer:
          'Verify your system volume is unmuted, the correct output device is selected in your OS, and the browser tab is not muted.',
      },
    ],
    guide: {
      title: 'How to test your speakers',
      steps: [
        { name: 'Choose a preset', text: 'Select a sine tone, bass check, or musical triad chime.' },
        { name: 'Adjust volume', text: 'Set a comfortable Master Volume level.' },
        { name: 'Test channels', text: 'Click Left Speaker, Right Speaker, or Both Speakers to verify stereo output.' },
      ],
    },
  },
  'headphone-test': {
    component: HeadphoneTest,
    faqs: [
      {
        question: 'What does the Polarity / Phase check do?',
        answer:
          'In-phase stereo audio sounds centered between your ears, while out-of-phase audio sounds hollow or wide. This helps spot reversed wiring.',
      },
      {
        question: 'Can I test bass and treble response?',
        answer:
          'Yes! Use the frequency presets from 50 Hz Sub-Bass up to 12 kHz Treble to check how evenly your headphones reproduce different ranges.',
      },
    ],
    guide: {
      title: 'How to test your headphones',
      steps: [
        { name: 'Test L/R balance', text: 'Click Left Ear, Center, and Right Ear or drag the stereo pan slider.' },
        { name: 'Check frequencies', text: 'Cycle through Sub-Bass, Bass, Midrange, Presence, and Treble tones.' },
        { name: 'Verify phase', text: 'Toggle Polarity to confirm your drivers are wired in-phase.' },
      ],
    },
  },
  'keyboard-tester': {
    component: KeyboardTester,
    faqs: [
      {
        question: 'How does key rollover testing work?',
        answer:
          'Hold down multiple keys simultaneously to see the Max Rollover counter update in real time and verify anti-ghosting.',
      },
      {
        question: 'Why is the Lock browser shortcuts option useful?',
        answer:
          'It prevents keys like Tab, Space, or F-keys from scrolling the page or triggering browser menus while you test.',
      },
    ],
    guide: {
      title: 'How to test your keyboard',
      steps: [
        { name: 'Press keys', text: 'Tap each key on your keyboard; active keys highlight cyan and tested keys turn green.' },
        { name: 'Inspect key events', text: 'Check the live Key, Code, and KeyCode readouts for chatter or missed presses.' },
        { name: 'Reset', text: 'Click Reset at any time to clear tested keys and start a fresh check.' },
      ],
    },
  },
  'mouse-tester': {
    component: MouseTester,
    faqs: [
      {
        question: 'How do I detect a double-click hardware fault?',
        answer:
          'Click the left mouse button normally inside the test pad. If a single physical click registers two events under 80 ms apart, the Double-Click Faults counter increments.',
      },
      {
        question: 'Does this test side buttons and scroll wheel?',
        answer:
          'Yes. Left, Middle, Right, Side Back, Side Forward buttons, and Scroll Up/Down events are all tracked.',
      },
    ],
    guide: {
      title: 'How to test your mouse',
      steps: [
        { name: 'Click inside pad', text: 'Test Left, Middle, Right, and Side buttons in the dashed test area.' },
        { name: 'Scroll wheel', text: 'Scroll up and down to verify wheel direction counters.' },
        { name: 'Check faults', text: 'Monitor the Double-Click Faults counter for switch bouncing.' },
      ],
    },
  },
  'gamepad-tester': {
    component: GamepadTester,
    faqs: [
      {
        question: 'Why is my controller not appearing?',
        answer:
          'Browsers require you to press any button on a connected controller before exposing it to the Gamepad API for privacy.',
      },
      {
        question: 'How do I check for analog stick drift?',
        answer:
          'Leave both analog sticks untouched and inspect the X/Y axis values. Values consistently outside ±0.08 indicate stick drift.',
      },
    ],
    guide: {
      title: 'How to test your gamepad',
      steps: [
        { name: 'Connect controller', text: 'Plug in via USB or pair via Bluetooth, then press any button.' },
        { name: 'Test sticks & triggers', text: 'Move both analog sticks in full circles and press all buttons and triggers.' },
        { name: 'Test rumble', text: 'If supported by your controller, click "Test Rumble" to verify vibration motors.' },
      ],
    },
  },
  'dead-pixel-test': {
    component: DeadPixelTest,
    faqs: [
      {
        question: 'What is the difference between a dead pixel and a stuck pixel?',
        answer:
          'A dead pixel stays permanently black on all colors, while a stuck pixel remains lit in red, green, blue, or white.',
      },
      {
        question: 'How do I exit fullscreen mode?',
        answer:
          'Press the Escape (ESC) key on your keyboard or click the close button in the on-screen HUD.',
      },
    ],
    guide: {
      title: 'How to check for dead pixels',
      steps: [
        { name: 'Clean your screen', text: 'Gently wipe dust off your monitor so specks are not mistaken for dead pixels.' },
        { name: 'Enter fullscreen', text: 'Click "Start Fullscreen Test" to fill the entire display.' },
        { name: 'Cycle colors', text: 'Click or press Space/Arrow keys to inspect Black, White, Red, Green, Blue, and Gray.' },
      ],
    },
  },
  'touchscreen-test': {
    component: TouchscreenTest,
    faqs: [
      {
        question: 'How do I find dead zones on my touchscreen?',
        answer:
          'Enable Grid Mode and swipe your finger across every cell on the screen. Any cell that fails to light up green may indicate a touch digitizer dead zone.',
      },
      {
        question: 'Can I test multi-touch support?',
        answer:
          'Yes! Place multiple fingers on the screen at once to see the Active Touches and Max Simultaneous touch counters update.',
      },
    ],
    guide: {
      title: 'How to test your touchscreen',
      steps: [
        { name: 'Open Grid Mode', text: 'Keep Grid Mode enabled to track screen coverage across all zones.' },
        { name: 'Swipe & multi-touch', text: 'Draw across the screen with one or multiple fingers.' },
        { name: 'Inspect coverage', text: 'Use Fullscreen mode on phones or tablets to test edge-to-edge responsiveness.' },
      ],
    },
  },
};
