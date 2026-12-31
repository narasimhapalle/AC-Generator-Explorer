// Component-specific animation metadata & physics calculations

export function getNormalizedEmf(angleRad) {
  return Math.sin(angleRad);
}

export function getHalfCycleInfo(angleRad) {
  const deg = (((angleRad * 180) / Math.PI) % 360 + 360) % 360;
  if (deg < 5 || deg > 355 || (deg > 175 && deg < 185)) {
    return {
      deg,
      phase: 'Zero Crossing',
      direction: 'Momentarily Zero',
      polarity: 'neutral',
      color: '#94a3b8',
      arrowDir: 0,
    };
  }
  if (deg < 180) {
    return {
      deg,
      phase: 'First Half-Cycle (0°–180°)',
      direction: 'A → Bulb → B (+)',
      polarity: 'positive',
      color: '#22c55e',
      arrowDir: 1,
    };
  }
  return {
    deg,
    phase: 'Second Half-Cycle (180°–360°)',
    direction: 'B → Bulb → A (−)',
    polarity: 'negative',
    color: '#38bdf8',
    arrowDir: -1,
  };
}

export const ANIMATION_TITLES = {
  north_pole: 'Field Lines Emerging from N',
  south_pole: 'Field Lines Entering S',
  magnetic_field: 'Magnetic Flux Across Air Gap',
  magnetic_field_lines: 'Uniform N → S Field Lines',
  copper_coil: 'Rotating Coil & Changing Flux',
  armature: 'Laminated Soft-Iron Core Support',
  rotating_shaft: 'Torque Transfer Along Axle',
  slip_ring_1: 'Continuous Ring R₁ Rotation',
  slip_ring_2: 'Insulated Ring R₂ & Lead B Path',
  carbon_brush_1: 'Stationary Brush B₁ Sliding Contact',
  carbon_brush_2: 'Stationary Brush B₂ Return Contact',
  bearings: 'Rolling Steel Balls Reducing Friction',
  supporting_frame: 'Rigid Base Alignment & Damping',
  mechanical_crank: 'Mechanical Input → Rotation',
  output_terminals: 'Alternating Polarity at A & B',
  connecting_wires: 'AC Current Pulsing Both Ways',
  external_circuit: 'Switch & Center-Zero Galvanometer',
  bulb: 'Electrical → Light & Heat Energy',
};
