// 8-stage "HOW DOES AN AC GENERATOR WORK?" sequence
// and 10-step "START LEARNING" Guided Classroom Mode.

export const WORKING_STAGES = [
  {
    step: 1,
    title: 'Mechanical Energy Input',
    badge: 'Mechanical Energy → Rotational Motion',
    focusComponentId: 'mechanical_crank',
    targetAngleDeg: 0,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'A student turns the rear hand crank (in real power stations, water, wind, or steam turns a turbine). This supplies mechanical energy to spin the steel shaft.',
    keyTakeaway:
      'Energy is never created from nothing — mechanical input starts the entire process.',
  },
  {
    step: 2,
    title: 'Coil Rotation',
    badge: 'Coil Spins Between N & S Poles',
    focusComponentId: 'copper_coil',
    targetAngleDeg: 45,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'The shaft rotates the laminated armature and rectangular copper coil smoothly inside the magnetic field region between the North (N) and South (S) magnetic poles.',
    keyTakeaway:
      'Side AB and side CD always move in opposite directions across the gap.',
  },
  {
    step: 3,
    title: 'Electromagnetic Induction',
    badge: 'Changing Flux → Induced EMF',
    focusComponentId: 'magnetic_field_lines',
    targetAngleDeg: 90,
    circuitClosed: true,
    viewMode: 'cutaway',
    summary:
      'As the coil changes angle relative to the glowing N → S field lines, the magnetic flux linked with it changes continuously. By Faraday’s Law, this changing flux induces an EMF in the coil.',
    keyTakeaway:
      'Rate of change of magnetic flux is fastest when coil sides cut perpendicularly across field lines.',
  },
  {
    step: 4,
    title: 'Electrical Connection',
    badge: 'Two Slip Rings + Two Stationary Brushes',
    focusComponentId: 'slip_ring_1',
    targetAngleDeg: 110,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'Both continuous slip rings spin with the coil, while stationary spring-loaded carbon brushes rub lightly against them. This connects the spinning coil to the fixed wires without twisting!',
    keyTakeaway:
      'Two full slip rings keep each coil end attached to its own brush continuously.',
  },
  {
    step: 5,
    title: 'First Half Rotation (0° → 180°)',
    badge: 'Positive Half-Cycle (+)',
    focusComponentId: 'connecting_wires',
    targetAngleDeg: 90,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'During the first half-turn, side AB moves upward near one pole and side CD moves downward near the other. Induced current flows in one direction through the closed external circuit.',
    keyTakeaway:
      'The galvanometer needle swings smoothly toward the positive (+) side.',
  },
  {
    step: 6,
    title: 'Second Half Rotation (180° → 360°)',
    badge: 'Negative Half-Cycle (−) — Direction Reverses!',
    focusComponentId: 'carbon_brush_2',
    targetAngleDeg: 270,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'After 180°, sides AB and CD swap positions! Now each side cuts the magnetic field lines in the opposite direction, so the induced EMF and current REVERSE direction through the circuit.',
    keyTakeaway:
      'Direction of induced current reverses after every half rotation — that is Alternating Current (AC)!',
  },
  {
    step: 7,
    title: 'AC Sine Waveform',
    badge: 'ε = εₘₐₓ · sin(θ)',
    focusComponentId: 'magnetic_field',
    targetAngleDeg: 180,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'Plotting induced EMF against coil rotation angle θ produces a smooth sine wave with a positive half-cycle, zero crossing (180°), negative half-cycle, and next zero crossing (360°).',
    keyTakeaway:
      'Zero crossings occur when the coil plane is perpendicular to the magnetic field (0°, 180°, 360°).',
  },
  {
    step: 8,
    title: 'Bulb Glowing (Energy Output)',
    badge: 'Mechanical → Electrical → Light Energy',
    focusComponentId: 'bulb',
    targetAngleDeg: 90,
    circuitClosed: true,
    viewMode: 'normal',
    summary:
      'With the knife switch CLOSED, alternating current flows through the tungsten filament during both half-cycles, heating it until it glows! Real bulb brightness depends on the electrical output and load.',
    keyTakeaway:
      'An AC generator converts mechanical energy into electrical energy, which the bulb turns into light and heat.',
  },
];

export const GUIDED_LEARNING_STEPS = [
  {
    step: 1,
    title: 'Introduction to an AC Generator',
    componentId: 'supporting_frame',
    cameraPreset: 'iso',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Welcome! An AC generator (alternator) is a device that converts mechanical energy into alternating electrical energy using electromagnetic induction.',
  },
  {
    step: 2,
    title: 'Parts of an AC Generator',
    componentId: 'copper_coil',
    cameraPreset: 'iso',
    viewMode: 'exploded',
    circuitClosed: true,
    note: 'Here is the exploded view! Notice four main groups: Magnetic System (N/S poles), Rotating System (shaft, armature, coil, crank), Contacts (2 slip rings & 2 carbon brushes), and Output System (wires, switch, meter, bulb).',
  },
  {
    step: 3,
    title: 'Magnetic Field (N → S)',
    componentId: 'magnetic_field_lines',
    cameraPreset: 'front',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Two strong concave magnetic poles face each other. Glowing field lines always run from the North Pole (left, red) to the South Pole (right, blue).',
  },
  {
    step: 4,
    title: 'Rotation of the Coil',
    componentId: 'mechanical_crank',
    cameraPreset: 'back',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Turning the rear mechanical crank (or a turbine in a power station) rotates the shaft, armature core, and rectangular copper coil smoothly inside the magnetic field.',
  },
  {
    step: 5,
    title: 'Electromagnetic Induction',
    componentId: 'copper_coil',
    cameraPreset: 'right',
    viewMode: 'cutaway',
    circuitClosed: true,
    note: 'As the coil rotates, the magnetic flux linked with it changes constantly. Faraday’s Law tells us: changing magnetic flux induces an EMF in the coil!',
  },
  {
    step: 6,
    title: 'Slip Rings & Carbon Brushes',
    componentId: 'slip_ring_1',
    cameraPreset: 'iso',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Two continuous brass/copper slip rings spin with the coil while stationary graphite carbon brushes glide gently on them — carrying current out without twisting any wires!',
  },
  {
    step: 7,
    title: 'Production of Alternating Current',
    componentId: 'carbon_brush_2',
    cameraPreset: 'iso',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Every half rotation (180°), the two sides of the coil swap poles. Therefore the induced current reverses direction after every half turn — creating Alternating Current (AC).',
  },
  {
    step: 8,
    title: 'Understanding the AC Waveform',
    componentId: 'magnetic_field',
    cameraPreset: 'front',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Look at the live sine wave graph below! Induced EMF reaches peaks at 90° and 270°, and crosses zero at 0°, 180°, and 360°.',
  },
  {
    step: 9,
    title: 'Bulb & External Circuit',
    componentId: 'bulb',
    cameraPreset: 'front',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'When the knife switch is CLOSED, current flows through the loop, the center-zero galvanometer needle swings − / 0 / +, and the bulb glows in both half-cycles!',
  },
  {
    step: 10,
    title: 'Complete Working Summary',
    componentId: 'external_circuit',
    cameraPreset: 'iso',
    viewMode: 'normal',
    circuitClosed: true,
    note: 'Mechanical Energy → Coil Rotation → Changing Magnetic Flux → Induced AC EMF → Slip Rings & Brushes → Closed Circuit → Glowing Bulb. Try toggling the switch or clicking any 3D part!',
  },
];
