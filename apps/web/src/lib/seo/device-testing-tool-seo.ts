import type { ToolSeoData } from './tool-seo';

export const deviceTestingToolSeo: Record<string, ToolSeoData> = {
  'microphone-test': {
    slug: 'microphone-test',
    name: 'Microphone Test',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Microphone Test – Free Mic Check & Waveform Visualizer',
    metaDescription:
      'Test your microphone online for free. Check mic volume levels, view a live audio waveform, and record a local playback sample in your browser.',
    primaryKeywords: ['microphone test', 'mic test', 'online mic test'],
    secondaryKeywords: ['test my mic', 'microphone check', 'mic volume test', 'browser mic test'],
    h1: 'Online Microphone Test',
    intro:
      'Quickly verify whether your built-in, headset, or external USB microphone is working properly before a call or recording. View live waveform activity, peak input levels, and record a private playback sample directly in your browser.',
    whatIs: {
      heading: 'How Does the Online Microphone Test Work?',
      paragraphs: [
        'Using the browser Web Audio API and WebRTC media permissions, this tool reads your selected audio input stream locally to render a real-time oscilloscope waveform and RMS volume meter.',
        'All audio processing and optional sample recording stay strictly on your device—no audio is ever transmitted or stored on external servers.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Real-Time Waveform & Volume Meter', description: 'See instant visual feedback and peak input percentages as you speak.' },
      { title: 'Device Switching', description: 'Easily switch between laptop, webcam, Bluetooth, and USB microphones.' },
      { title: 'Local Playback Recording', description: 'Record a short clip and play it back immediately to judge clarity and background noise.' },
    ],
    howTo: {
      heading: 'How to Test Your Microphone',
      steps: [
        { name: 'Select your mic', text: 'Pick the desired audio input from the microphone dropdown.' },
        { name: 'Grant permission', text: 'Click Start Mic Test and allow microphone access in your browser.' },
        { name: 'Speak and verify', text: 'Watch the waveform respond or record a short sample to hear yourself.' },
      ],
    },
    faqs: [
      { question: 'Is my voice recorded on a server?', answer: 'No. Everything runs locally in your browser memory.' },
      { question: 'Why is the mic meter not moving?', answer: 'Check that your mic is not muted physically or in your OS sound settings.' },
    ],
    relatedToolSlugs: ['speaker-test', 'headphone-test', 'camera-test'],
    applicationCategory: 'UtilitiesApplication',
  },

  'camera-test': {
    slug: 'camera-test',
    name: 'Camera Test',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Webcam & Camera Test – Preview Video & Take Snapshots',
    metaDescription:
      'Test your webcam online for free. Preview your camera feed, check resolution and FPS, mirror video, and take instant PNG snapshots locally.',
    primaryKeywords: ['camera test', 'webcam test', 'online webcam test'],
    secondaryKeywords: ['test my webcam', 'webcam checker', 'camera resolution test', 'webcam snapshot'],
    h1: 'Online Camera & Webcam Test',
    intro:
      'Preview your laptop or external USB webcam right in your browser. Inspect active resolution and frame rate, toggle horizontal mirroring, and capture downloadable PNG snapshots with complete privacy.',
    whatIs: {
      heading: 'Why Test Your Webcam Online?',
      paragraphs: [
        'Testing your webcam before a video meeting, interview, or stream ensures your framing, lighting, and camera selection are working without surprises.',
        'Your video stream never leaves your computer—the preview and snapshot capture run 100% locally via HTML5 MediaDevices.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Resolution & FPS Readout', description: 'Verify whether your webcam outputs 480p, 720p HD, or 1080p Full HD.' },
      { title: 'Mirror Toggle', description: 'Flip the preview horizontally to match natural mirror view or true orientation.' },
      { title: 'Instant PNG Snapshot', description: 'Capture and download a frame directly from your camera feed.' },
    ],
    howTo: {
      heading: 'How to Test Your Camera',
      steps: [
        { name: 'Choose camera & quality', text: 'Select your webcam and target resolution preset.' },
        { name: 'Start Camera', text: 'Click Start Camera and allow browser camera access.' },
        { name: 'Check & capture', text: 'Inspect the live feed and take a snapshot if needed.' },
      ],
    },
    faqs: [
      { question: 'Does anyone else see my webcam feed?', answer: 'No. The feed stays strictly inside your local browser tab.' },
      { question: 'What if another app is using my camera?', answer: 'Close apps like Zoom, Teams, or OBS and restart the camera test.' },
    ],
    relatedToolSlugs: ['microphone-test', 'dead-pixel-test', 'speaker-test'],
    applicationCategory: 'UtilitiesApplication',
  },

  'speaker-test': {
    slug: 'speaker-test',
    name: 'Speaker Test',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Speaker Test – Left & Right Stereo Sound Check',
    metaDescription:
      'Test your computer or phone speakers online. Play left channel, right channel, and stereo tones or chimes directly in your browser.',
    primaryKeywords: ['speaker test', 'left right speaker test', 'stereo sound test'],
    secondaryKeywords: ['test speakers online', 'audio channel test', 'sound check', 'subwoofer test'],
    h1: 'Online Speaker Test (Left / Right / Stereo)',
    intro:
      'Verify your desktop speakers, laptop audio, or external soundbar with dedicated Left, Right, and Stereo test tones. Switch between reference sine waves, bass checks, and musical chimes.',
    whatIs: {
      heading: 'How to Check Stereo Speaker Channels',
      paragraphs: [
        'Incorrectly wired speakers or loose audio cables can swap or mute one stereo channel. Using Web Audio API stereo panning, this tool isolates the left (-1.0) and right (+1.0) channels cleanly.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Isolated Left & Right Channels', description: 'Confirm each speaker plays on the correct side.' },
      { title: 'Multiple Tone Presets', description: 'Test with 440 Hz, 1000 Hz, 100 Hz bass, or a musical triad chime.' },
      { title: 'Live Volume Slider', description: 'Safely adjust output gain before and during playback.' },
    ],
    howTo: {
      heading: 'How to Test Your Speakers',
      steps: [
        { name: 'Pick a sound preset', text: 'Choose a tone or chime from the dropdown.' },
        { name: 'Set volume', text: 'Adjust the Master Volume slider to a safe level.' },
        { name: 'Test channels', text: 'Click Test left, Test right, and Test Stereo to verify output.' },
      ],
    },
    faqs: [
      { question: 'Why do both speakers play when testing Left?', answer: 'Check if Mono Audio is enabled in your OS accessibility settings.' },
    ],
    relatedToolSlugs: ['headphone-test', 'microphone-test'],
    applicationCategory: 'UtilitiesApplication',
  },

  'headphone-test': {
    slug: 'headphone-test',
    name: 'Headphone Test',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Headphone Test – Stereo Balance, Bass & Phase Check',
    metaDescription:
      'Test your headphones or earbuds online. Check left/right stereo panning, 50 Hz to 12 kHz frequency response, and audio phase polarity.',
    primaryKeywords: ['headphone test', 'earphone test', 'stereo balance test'],
    secondaryKeywords: ['headphone frequency test', 'bass test headphones', 'audio phase test', 'left right earphone test'],
    h1: 'Online Headphone & Earphone Test',
    intro:
      'Test your headphones, earbuds, or IEMs for left/right channel accuracy, smooth stereo panning, bass-to-treble frequency response, and driver phase polarity directly in your browser.',
    whatIs: {
      heading: 'What Can You Check with a Headphone Test?',
      paragraphs: [
        'A thorough headphone check verifies more than just volume: it ensures both drivers match in loudness, reproduce sub-bass and high treble cleanly, and are wired in-phase so center vocals sound focused.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Smooth Stereo Balance Slider', description: 'Pan continuously from 100% Left to 100% Right.' },
      { title: '5-Band Frequency Presets', description: 'Test 50 Hz Sub-Bass, 120 Hz Bass, 1 kHz Mid, 4 kHz Presence, and 12 kHz Treble.' },
      { title: 'Polarity / Phase Check', description: 'Toggle right-channel phase inversion to spot wiring issues.' },
    ],
    howTo: {
      heading: 'How to Test Your Headphones',
      steps: [
        { name: 'Verify L/R ears', text: 'Click Left Ear, Center, and Right Ear buttons.' },
        { name: 'Test frequency bands', text: 'Click each frequency band from 50 Hz to 12 kHz.' },
        { name: 'Check phase', text: 'Toggle Polarity to hear the difference between In-Phase and Out-of-Phase.' },
      ],
    },
    faqs: [
      { question: 'What should In-Phase audio sound like?', answer: 'It should sound centered inside your head rather than hollow or diffused.' },
    ],
    relatedToolSlugs: ['speaker-test', 'microphone-test'],
    applicationCategory: 'UtilitiesApplication',
  },

  'keyboard-tester': {
    slug: 'keyboard-tester',
    name: 'Keyboard Tester',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Keyboard Tester – Check Keys, Rollover & Key Codes',
    metaDescription:
      'Test every key on your mechanical or laptop keyboard online. Spot unresponsive keys, inspect JS key codes, and check N-key rollover.',
    primaryKeywords: ['keyboard tester', 'keyboard test online', 'key test'],
    secondaryKeywords: ['mechanical keyboard test', 'n-key rollover test', 'stuck key checker', 'key code viewer'],
    h1: 'Online Keyboard Tester',
    intro:
      'Check every key on your laptop or mechanical keyboard with an interactive visual layout. Highlight pressed and tested keys, inspect real-time key codes, and measure simultaneous key rollover.',
    whatIs: {
      heading: 'Why Use an Online Keyboard Tester?',
      paragraphs: [
        'Whether you just cleaned your keyboard, swapped mechanical switches, or suspect a spilled drink damaged a row, a visual keyboard tester immediately reveals dead, chattering, or ghosting keys.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Interactive Key Map', description: 'Keys light up cyan while held and stay green once tested.' },
      { title: 'Live Event Inspector', description: 'Displays exact event.key, event.code, and keyCode values.' },
      { title: 'Max Rollover Counter', description: 'See how many simultaneous keys your keyboard registers at once.' },
    ],
    howTo: {
      heading: 'How to Test Your Keyboard',
      steps: [
        { name: 'Press keys', text: 'Press each key one by one to turn it green on the map.' },
        { name: 'Test combinations', text: 'Hold multiple keys together to verify N-key rollover.' },
        { name: 'Reset', text: 'Click Reset to clear tested keys.' },
      ],
    },
    faqs: [
      { question: 'Why does PrintScreen not highlight?', answer: 'Some operating systems intercept PrintScreen before the browser receives the keydown event.' },
    ],
    relatedToolSlugs: ['mouse-tester', 'gamepad-tester'],
    applicationCategory: 'UtilitiesApplication',
  },

  'mouse-tester': {
    slug: 'mouse-tester',
    name: 'Mouse Tester',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Mouse Tester – Click, Scroll Wheel & Double-Click Fault Test',
    metaDescription:
      'Test your mouse buttons, scroll wheel, pointer coordinates, and check for accidental double-click switch faults online.',
    primaryKeywords: ['mouse tester', 'mouse click test', 'double click test'],
    secondaryKeywords: ['scroll wheel test', 'mouse button checker', 'mouse switch test', 'side button test'],
    h1: 'Online Mouse Tester & Double-Click Checker',
    intro:
      'Verify Left, Middle, Right, and Side mouse buttons, test scroll wheel up/down responsiveness, track pointer coordinates, and detect worn-out mouse switches causing accidental double-clicks.',
    whatIs: {
      heading: 'How Does Double-Click Fault Detection Work?',
      paragraphs: [
        'Aging mechanical mouse switches often "bounce," registering two clicks within milliseconds from a single press. This tool measures the interval between consecutive left clicks and flags intervals under 80 ms.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: '5-Button Detection', description: 'Tests Left, Middle, Right, Side Back, and Side Forward buttons.' },
      { title: 'Scroll Wheel Counter', description: 'Counts scroll up and scroll down ticks accurately.' },
      { title: 'Double-Click Fault Monitor', description: 'Detects switch bounce intervals under 80 ms.' },
    ],
    howTo: {
      heading: 'How to Test Your Mouse',
      steps: [
        { name: 'Click inside the pad', text: 'Test each mouse button inside the dashed test area.' },
        { name: 'Scroll up and down', text: 'Spin your scroll wheel to verify consistent direction counts.' },
        { name: 'Check for faults', text: 'Click normally 10–20 times and watch the Double-Click Faults counter.' },
      ],
    },
    faqs: [
      { question: 'Why is right-click menu disabled in the box?', answer: 'We prevent the browser context menu inside the test pad so you can test right-clicks smoothly.' },
    ],
    relatedToolSlugs: ['keyboard-tester', 'gamepad-tester', 'touchscreen-test'],
    applicationCategory: 'UtilitiesApplication',
  },

  'gamepad-tester': {
    slug: 'gamepad-tester',
    name: 'Gamepad Tester',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Gamepad & Controller Tester – Stick Drift & Button Check',
    metaDescription:
      'Test Xbox, PlayStation, and USB gamepads in your browser. Check button inputs, analog stick drift, trigger pressure, and controller rumble.',
    primaryKeywords: ['gamepad tester', 'controller test', 'stick drift test'],
    secondaryKeywords: ['xbox controller test', 'ps5 controller test', 'joystick tester', 'gamepad vibration test'],
    h1: 'Online Gamepad & Controller Tester',
    intro:
      'Plug in or pair your Xbox, PlayStation, Switch, or generic USB controller to inspect every button, analog trigger, joystick axis, stick drift, and vibration motor right in your browser.',
    whatIs: {
      heading: 'How to Check for Controller Stick Drift',
      paragraphs: [
        'Using the HTML5 Gamepad API, this tool polls your controller at 60 FPS and plots both Left and Right analog sticks with 4-decimal axis precision so you can spot drift immediately.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Live Analog Stick Visualizer', description: 'See real-time X/Y coordinates and deadzone status.' },
      { title: 'All Buttons & Analog Triggers', description: 'Inspect digital presses and analog trigger values from 0.00 to 1.00.' },
      { title: 'Rumble / Vibration Test', description: 'Trigger dual-rumble motors on supported controllers.' },
    ],
    howTo: {
      heading: 'How to Test Your Controller',
      steps: [
        { name: 'Connect & wake', text: 'Connect your controller and press any button to activate it.' },
        { name: 'Check sticks', text: 'Leave sticks centered to check for drift, then rotate them full circle.' },
        { name: 'Test buttons & rumble', text: 'Press face buttons, D-pad, and triggers, then click Test Rumble.' },
      ],
    },
    faqs: [
      { question: 'Which controllers are supported?', answer: 'Most Xbox, PlayStation (DualShock/DualSense), and standard USB/Bluetooth HID gamepads work.' },
    ],
    relatedToolSlugs: ['keyboard-tester', 'mouse-tester'],
    applicationCategory: 'UtilitiesApplication',
  },

  'dead-pixel-test': {
    slug: 'dead-pixel-test',
    name: 'Dead Pixel Test',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Dead Pixel Test – Fullscreen Monitor & LCD Screen Checker',
    metaDescription:
      'Check your monitor, laptop, or phone display for dead, stuck, or hot pixels using fullscreen solid colors (Black, White, RGB, CMY, Gray).',
    primaryKeywords: ['dead pixel test', 'stuck pixel test', 'monitor test'],
    secondaryKeywords: ['screen pixel check', 'lcd dead pixel', 'backlight bleed test', 'display test'],
    h1: 'Online Dead Pixel & Screen Test',
    intro:
      'Inspect any monitor, laptop, TV, or mobile display for dead pixels, stuck RGB sub-pixels, and backlight bleed using clean fullscreen diagnostic colors.',
    whatIs: {
      heading: 'How to Spot Dead vs. Stuck Pixels',
      paragraphs: [
        'A dead pixel fails to light up and appears as a tiny black dot on white or bright backgrounds. A stuck pixel stays locked on Red, Green, Blue, or White even on a pure black screen.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: '9 Diagnostic Colors', description: 'Cycle through Black, White, Red, Green, Blue, Cyan, Magenta, Yellow, and 50% Gray.' },
      { title: 'True Fullscreen Mode', description: 'Covers the entire screen and lets you hide the HUD with the H key.' },
      { title: 'Keyboard & Click Navigation', description: 'Click anywhere or use Space / Arrow keys to switch colors.' },
    ],
    howTo: {
      heading: 'How to Run a Dead Pixel Check',
      steps: [
        { name: 'Wipe your screen', text: 'Remove dust specks so you do not mistake them for dead pixels.' },
        { name: 'Start Fullscreen', text: 'Click Start Fullscreen Test and optionally press H to hide the HUD.' },
        { name: 'Inspect every color', text: 'Click or press Space to cycle through all 9 solid backgrounds.' },
      ],
    },
    faqs: [
      { question: 'How do I exit fullscreen?', answer: 'Press ESC on your keyboard or click the X button in the HUD.' },
    ],
    relatedToolSlugs: ['touchscreen-test', 'camera-test'],
    applicationCategory: 'UtilitiesApplication',
  },

  'touchscreen-test': {
    slug: 'touchscreen-test',
    name: 'Touchscreen Test',
    category: 'device-testing-tools',
    categoryName: 'Device Testing Tools',
    seoTitle: 'Online Touchscreen Test – Multi-Touch & Dead Zone Checker',
    metaDescription:
      'Test your phone, tablet, or touchscreen laptop online. Draw multi-touch finger trails and check grid coverage to find dead touch zones.',
    primaryKeywords: ['touchscreen test', 'multi touch test', 'touch screen check'],
    secondaryKeywords: ['dead zone touch test', 'mobile screen test', 'digitizer test', 'finger touch test'],
    h1: 'Online Touchscreen & Multi-Touch Test',
    intro:
      'Verify touch responsiveness, multi-finger tracking, and digitizer accuracy on smartphones, tablets, and touchscreen laptops. Use Grid Mode to spot any dead or unresponsive screen zones.',
    whatIs: {
      heading: 'Why Test Your Touchscreen Digitizer?',
      paragraphs: [
        'After a screen replacement, drop, or under a thick screen protector, parts of a touch digitizer can lose sensitivity. Grid coverage mode makes it easy to confirm every region responds.',
      ],
    },
    featuresHeading: 'Key Features',
    features: [
      { title: 'Multi-Touch Tracking', description: 'Tracks simultaneous fingers with color-coded trails and max-touch count.' },
      { title: 'Grid Dead-Zone Mode', description: 'Highlights each screen cell green as you swipe across it.' },
      { title: 'Fullscreen Support', description: 'Test edge-to-edge touch areas without accidental page scrolling.' },
    ],
    howTo: {
      heading: 'How to Test Your Touchscreen',
      steps: [
        { name: 'Enable Grid Mode', text: 'Keep Grid Mode active to measure screen coverage.' },
        { name: 'Swipe across the screen', text: 'Drag your finger across every cell and test multi-finger pinches.' },
        { name: 'Check results', text: 'Verify 100% grid coverage and your expected simultaneous touch count.' },
      ],
    },
    faqs: [
      { question: 'Can I test this with a mouse or stylus too?', answer: 'Yes. It uses Pointer Events so touch, stylus, and mouse inputs all work.' },
    ],
    relatedToolSlugs: ['dead-pixel-test', 'mouse-tester'],
    applicationCategory: 'UtilitiesApplication',
  },
};
