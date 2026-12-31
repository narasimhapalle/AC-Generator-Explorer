// Camera presets and Front-to-Back 3D Tour waypoints (Three.js Y-up coordinates)
// Blender (x, y, z) -> Three.js (x, z, -y)
// +Z = Front (Bulb / Circuit / Slip Rings), -Z = Back (Crank / Flywheel)

export const DEFAULT_TARGET = [0, 1.05, 0.35];

export const CAMERA_PRESETS = {
  iso: {
    label: 'Isometric',
    position: [5.4, 4.15, 7.6],
    target: [0, 0.95, 0.35],
  },
  exploded: {
    label: 'Exploded',
    position: [7.2, 5.2, 10.6],
    target: [0, 1.0, 0.4],
  },
  front: {
    label: 'Front',
    position: [0, 2.05, 9.2],
    target: [0, 1.05, 0.5],
  },
  back: {
    label: 'Back',
    position: [0, 2.35, -8.8],
    target: [0, 1.15, -0.2],
  },
  left: {
    label: 'Left',
    position: [-9.2, 2.4, 0.25],
    target: [0, 1.05, 0.25],
  },
  right: {
    label: 'Right',
    position: [9.2, 2.4, 0.25],
    target: [0, 1.05, 0.25],
  },
  top: {
    label: 'Top',
    position: [0, 10.6, 0.8],
    target: [0, 0.9, 0.25],
  },
  bottom: {
    label: 'Bottom',
    position: [1.2, -5.8, 6.2],
    target: [0, 0.6, 0.3],
  },
};

// Cinematic front-to-back walkthrough so students see the entire machine in 3D
export const FRONT_TO_BACK_TOUR = [
  {
    name: 'Front Circuit & Bulb',
    position: [1.3, 2.35, 6.6],
    target: [0, 0.65, 2.75],
  },
  {
    name: 'Slip Rings & Brushes',
    position: [3.2, 2.55, 3.85],
    target: [0, 1.45, 1.3],
  },
  {
    name: 'Coil & Magnetic Field',
    position: [4.2, 2.9, 1.9],
    target: [0, 1.45, -0.15],
  },
  {
    name: 'Side Cross View',
    position: [4.6, 2.35, -1.6],
    target: [0, 1.45, -0.35],
  },
  {
    name: 'Rear Flywheel & Crank',
    position: [-3.4, 2.6, -5.8],
    target: [0, 1.45, -1.65],
  },
  {
    name: 'Rear Full Overview',
    position: [-5.2, 4.1, -6.5],
    target: [0, 1.05, -0.15],
  },
  {
    name: 'Left Pole View',
    position: [-6.4, 3.2, 1.2],
    target: [0, 1.1, 0.15],
  },
  {
    name: 'Return to Isometric',
    position: [5.4, 4.15, 7.6],
    target: [0, 0.95, 0.35],
  },
];

// Tailored focus framing for each clickable component
export const COMPONENT_FOCUS_VIEWS = {
  north_pole: { position: [-4.4, 2.9, 3.5], target: [-1.45, 1.35, -0.15] },
  south_pole: { position: [4.4, 2.9, 3.5], target: [1.45, 1.35, -0.15] },
  magnetic_field: { position: [2.8, 3.05, 3.8], target: [0, 1.45, -0.15] },
  magnetic_field_lines: { position: [1.9, 2.65, 3.85], target: [0, 1.45, -0.15] },
  copper_coil: { position: [2.1, 2.9, 2.8], target: [0, 1.45, -0.15] },
  armature: { position: [2.4, 2.65, 2.6], target: [0, 1.45, -0.15] },
  rotating_shaft: { position: [3.8, 2.75, 4.2], target: [0, 1.45, 0.25] },
  slip_ring_1: { position: [-2.4, 2.25, 3.1], target: [0, 1.45, 1.04] },
  slip_ring_2: { position: [2.4, 2.25, 3.45], target: [0, 1.45, 1.54] },
  carbon_brush_1: { position: [-2.65, 2.2, 2.75], target: [-0.65, 1.42, 1.04] },
  carbon_brush_2: { position: [2.65, 2.2, 3.2], target: [0.65, 1.42, 1.54] },
  bearings: { position: [2.65, 2.2, 4.25], target: [0, 1.25, 1.9] },
  supporting_frame: { position: [6.0, 3.4, 7.6], target: [0, 0.45, 0.35] },
  mechanical_crank: { position: [-3.2, 2.75, -5.2], target: [0, 1.45, -2.04] },
  output_terminals: { position: [2.2, 1.95, 4.9], target: [0, 0.25, 2.38] },
  connecting_wires: { position: [3.6, 2.85, 5.4], target: [0, 0.65, 1.85] },
  external_circuit: { position: [2.2, 2.55, 6.2], target: [0, 0.42, 2.88] },
  bulb: { position: [1.35, 1.85, 4.85], target: [0, 0.65, 2.88] },
};
