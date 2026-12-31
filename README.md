# AC Generator Explorer – Interactive 3D Physics Learning Website

**Live Demo (Vercel):** https://ac-generator-explorer.vercel.app

An interactive, full-screen 3D physics learning experience built with **Blender 5.3 (Python procedural modeling)**, **glTF/GLB export**, **React 18**, **Vite**, and **Three.js**.

### Highlights
- **Clean 3D Interactive Video View** — Drag freely 360° (front, back, left, right) with mouse or touch.
- **Split / Attach Toggle (`విడదీయి / కలుపు`)** — Explode all 3D parts apart to inspect inside, then re-attach smoothly with one click.
- **Click Any Part (N, S, Coil, Slip Rings, Brushes, Bulb, Switch, Crank)** — Shows a minimal card with **Why is it here? (`ఎందుకు పెట్టారు?`)** and **What does it do? (`ఏం చేస్తుంది?`)**.
- **6-Step Auto Play Workflow (`వీడియో ప్లే`)** — Moves the camera smoothly from front circuit to rear crank with a clean 1-line subtitle.
- **Bilingual Switcher (`తెలుగు | EN`)** — Instant switching between simple Telugu and English.
- **Interactive Open / Closed Circuit** — Knife switch opens/closes in 3D, current pulses reverse every 180°, center-zero galvanometer needle swings `− 0 +`, and bulb glows/turns off.

---

## Project Structure

```
AC-Generator-Explorer/
├── blender/
│   ├── ac_generator.blend          # Complete Blender source scene
│   └── scripts/
│       ├── create_generator.py     # Procedural 3D model builder & GLB exporter
│       └── animate_generator.py    # Synchronized Blender keyframe animation script
├── public/
│   ├── models/
│   │   └── ac_generator.glb        # Exported 3D model loaded by Three.js
│   ├── textures/
│   └── animations/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HomeView.jsx
│   │   ├── GeneratorViewport.jsx   # Three.js interactive 3D scene & Front→Back tour
│   │   ├── LeftAnimationPanel.jsx  # 18 component-specific animated SVG diagrams
│   │   ├── RightInfoPanel.jsx      # Exact 10-point Class 10 educational guide
│   │   ├── WaveformChart.jsx       # Live synchronized ε = ε_max · sin(θ) wave
│   │   ├── ComponentExplorer.jsx   # Searchable & categorized component directory
│   │   ├── WorkingAnimationView.jsx# 8-stage synchronized working sequence
│   │   ├── GuidedLearningBar.jsx   # 10-step classroom teaching mode
│   │   ├── QuizView.jsx            # 12-question MCQ quiz with explanations
│   │   └── AboutView.jsx
│   ├── animations/
│   │   └── componentAnimations.js
│   ├── data/
│   │   ├── componentsData.js
│   │   ├── stagesData.js
│   │   └── quizData.js
│   ├── styles/
│   │   └── app.css
│   ├── utils/
│   │   ├── cameraPresets.js
│   │   └── explodedOffsets.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Key Features

- **Authentic 3D AC Generator Model (18 Selectable Components)**
  - Curved concave North (`N`) and South (`S`) magnetic poles with brushed steel shoes
  - Translucent magnetic field region & directional `N → S` flux line arrows
  - Laminated soft-iron slotted armature core
  - Multi-turn rectangular copper coil with **Lead A → Slip Ring 1** and **insulated Lead B passing inside Slip Ring 1 → Slip Ring 2**
  - **Two continuous slip rings** (explicitly contrasted with DC split-ring commutators)
  - Two stationary spring-loaded **graphite carbon brushes**
  - Front & rear pillow-block **ball bearings** with visible steel balls
  - Rear spoked flywheel with mahogany **mechanical input crank**
  - Front external circuit board with **red/blue output terminals (A & B)**, animated **knife switch**, **center-zero galvanometer (`− 0 +`)**, braided **connecting wires**, and clear **incandescent bulb** with glowing tungsten filament
- **360° Interactive Camera + Front-to-Back 3D Tour**
  - Full OrbitControls (rotate, zoom, pan)
  - 7 Camera Presets: Front, Back, Left, Right, Top, Bottom, Isometric
  - Smooth **Front → Back 3D Tour** gliding from the front circuit past the slip rings & coil to the rear crank
  - **Normal**, **Exploded**, and **Cutaway** modes
- **Three-Panel Synchronized Classroom Interface**
  - **Left Panel**: Unique live animated SVG scientific diagram for every component + Play / Pause / Replay / Slow / Normal controls
  - **Center Panel**: Interactive 3D generator + live synchronized AC sine waveform
  - **Right Panel**: Exact 10-point Class 10 explanation structure
- **Open / Closed Circuit Demonstration**: Knife switch physically opens/closes in 3D, current pulses stop/reverse every 180°, galvanometer needle swings left/right or settles at `0`, bulb turns ON/OFF
- **8-Stage "HOW DOES AN AC GENERATOR WORK?" View**
- **10-Step Guided Classroom Mode ("Start Learning")**
- **Searchable Component Explorer** (5 categories + Show All)
- **12-Question Interactive Quiz** with delayed feedback, explanations, score, and retake

---

## Setup & Run Locally

```bash
cd D:\eclipsworkspace\AC-Generator-Explorer
npm install
npm run dev
```

Open the local URL shown in the terminal (default: `http://localhost:5174/`).

To build for production:

```bash
npm run build
npm run preview
```

To rebuild the Blender `.blend` and `.glb` from scratch inside Blender:

1. Open Blender and run `blender/scripts/create_generator.py`.
2. Optionally run `blender/scripts/animate_generator.py` to add Blender timeline keyframes.
