// Exploded-view displacement vectors in Three.js world space (x, y, z)
// Moves parts gracefully apart while preserving their mechanical & electrical relationships.

export const EXPLODED_OFFSETS = {
  North_Pole: [-1.45, 0.0, 0.0],
  South_Pole: [1.45, 0.0, 0.0],
  Magnetic_Field: [0.0, 1.35, 0.0],
  Magnetic_Field_Lines: [0.0, 1.65, 0.0],

  // Rotor children (in Rotor_Assembly local space, or applied directly to mesh world-like offsets)
  Armature: [0.0, 0.55, 0.0],
  Copper_Coil: [0.0, 1.25, 0.0],
  Rotating_Shaft: [0.0, 0.0, 0.0],
  Slip_Ring_1: [0.0, 0.0, 0.55],
  Slip_Ring_2: [0.0, 0.0, 0.95],
  Mechanical_Crank: [0.0, 0.0, -1.15],

  // Stationary contacts & bearings
  Carbon_Brush_1: [-1.15, 0.0, 0.55],
  Carbon_Brush_2: [1.15, 0.0, 0.95],
  Bearings: [0.0, -0.35, 0.0],
  Supporting_Frame: [0.0, -0.65, 0.0],

  // Output system
  Output_Terminals: [0.0, 0.0, 1.05],
  Connecting_Wires: [0.0, 0.35, 0.85],
  External_Circuit: [0.0, 0.0, 1.55],
  Switch_Lever: [0.0, 0.0, 1.55],
  Galvanometer_Needle: [0.0, 0.0, 1.55],
  Bulb: [0.0, 0.55, 1.55],
  Bulb_Filament: [0.0, 0.55, 1.55],
  Bulb_Glass: [0.0, 0.95, 1.55],
};

// Names of meshes that become ghosted/translucent during Cutaway View
export const CUTAWAY_TRANSLUCENT = new Set([
  'North_Pole',
  'South_Pole',
  'Armature',
  'Bearings',
  'Magnetic_Field',
]);
