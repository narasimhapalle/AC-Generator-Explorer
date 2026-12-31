// 12 Class 10 AP State Board Physics Quiz Questions on AC Generator
// Answers are NEVER revealed before the student selects an option.

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    question: 'What is the main function of an AC generator?',
    options: [
      'Convert electrical energy into mechanical energy',
      'Convert mechanical energy into alternating electrical energy',
      'Store electrical energy like a battery',
      'Convert chemical energy into light energy',
    ],
    correctIndex: 1,
    explanation:
      'An AC generator takes mechanical rotational input (from a hand crank or turbine) and converts it into alternating electrical energy using electromagnetic induction.',
  },
  {
    id: 2,
    question: 'Which energy conversion sequence takes place when an AC generator lights a bulb?',
    options: [
      'Light Energy → Mechanical Energy → Electrical Energy',
      'Chemical Energy → Electrical Energy → Sound Energy',
      'Mechanical Energy → Electrical Energy → Light & Heat Energy',
      'Magnetic Energy → Nuclear Energy → Light Energy',
    ],
    correctIndex: 2,
    explanation:
      'Energy is never created from nothing. Mechanical energy spins the coil → electromagnetic induction produces electrical energy → the bulb filament turns it into light and heat.',
  },
  {
    id: 3,
    question: 'Why is copper wire used to make the rotating coil?',
    options: [
      'Because copper is a very strong magnet',
      'Because copper is an electrical insulator',
      'Because copper has very low resistance and high conductivity',
      'Because copper prevents the coil from rotating',
    ],
    correctIndex: 2,
    explanation:
      'Copper conducts electricity with very little resistance, can be drawn easily into thin insulated wires, and keeps energy lost as heat low.',
  },
  {
    id: 4,
    question: 'What is electromagnetic induction?',
    options: [
      'Heating a wire by passing direct current through it',
      'Producing an induced EMF when the magnetic flux linked with a coil changes',
      'Using a permanent magnet to lift iron nails',
      'Charging a glass rod by rubbing it with silk',
    ],
    correctIndex: 1,
    explanation:
      'According to Faraday’s Law, whenever the magnetic flux linked with a coil changes continuously, an electromotive force (EMF) is induced in the coil.',
  },
  {
    id: 5,
    question: 'What is the main function of the two slip rings in an AC generator?',
    options: [
      'To reverse the brush connections after every half turn',
      'To rotate with the coil and keep continuous electrical contact without twisting wires',
      'To produce the magnetic field between N and S poles',
      'To increase friction on the rotating shaft',
    ],
    correctIndex: 1,
    explanation:
      'Each coil end stays permanently attached to its own continuous slip ring. The rings spin with the coil while rubbing smoothly against stationary brushes.',
  },
  {
    id: 6,
    question: 'Why are carbon (graphite) brushes used instead of solid steel blocks?',
    options: [
      'Graphite conducts electricity, has low friction, and wears gently instead of damaging the brass rings',
      'Graphite is a complete insulator that stops current flow',
      'Graphite spins faster than the slip rings',
      'Graphite generates its own magnetic field',
    ],
    correctIndex: 0,
    explanation:
      'Carbon brushes remain stationary, conduct current cleanly, reduce sparking, and gently lubricate the sliding contact with the spinning slip rings.',
  },
  {
    id: 7,
    question: 'What happens to the direction of induced current after every half rotation (180°) of the coil?',
    options: [
      'It stays in the exact same direction forever',
      'It drops to zero and stays zero permanently',
      'It reverses its direction',
      'It turns into static electricity',
    ],
    correctIndex: 2,
    explanation:
      'After 180°, the two sides of the coil swap positions near the N and S poles, so each arm cuts field lines in the opposite direction — reversing the induced current.',
  },
  {
    id: 8,
    question: 'What is the role of the magnetic field between the North and South poles?',
    options: [
      'It acts as a brake to stop the shaft',
      'It provides the magnetic flux cut by the spinning coil to induce EMF',
      'It insulates the external bulb socket',
      'It keeps the connecting wires cool',
    ],
    correctIndex: 1,
    explanation:
      'Without a magnetic field, rotating a copper coil changes zero magnetic flux and produces no electricity.',
  },
  {
    id: 9,
    question: 'Why must the external circuit (including the knife switch) be closed for the bulb to glow?',
    options: [
      'Because magnets only work when a switch is closed',
      'Because electric current can only flow continuously around a complete closed path',
      'Because an open circuit increases the voltage too much',
      'Because slip rings stop spinning when the switch opens',
    ],
    correctIndex: 1,
    explanation:
      'An open switch creates an air gap with very high resistance, breaking the loop. Even if an EMF is induced in the coil, zero current flows until the circuit is closed.',
  },
  {
    id: 10,
    question: 'What is the key structural difference between a simple AC generator and a basic DC generator?',
    options: [
      'AC generator uses two full slip rings; basic DC generator uses a split-ring commutator',
      'AC generator has no coil; DC generator has two coils',
      'AC generator uses no magnets; DC generator uses three magnets',
      'AC generator has no brushes; DC generator uses four brushes',
    ],
    correctIndex: 0,
    explanation:
      'A simple AC generator uses two continuous slip rings so output reverses every half turn. A basic DC generator uses a split-ring commutator to keep external current flowing in one direction.',
  },
  {
    id: 11,
    question: 'In a simplified sine-wave model of an AC generator, at which angles is the induced EMF zero?',
    options: [
      '90° and 270°',
      '45° and 135°',
      '0°, 180°, and 360°',
      '60° and 300°',
    ],
    correctIndex: 2,
    explanation:
      'When the coil plane is perpendicular to the magnetic field (0°, 180°, 360°), its sides move momentarily parallel to the field lines — so rate of flux change (and induced EMF) is zero.',
  },
  {
    id: 12,
    question: 'Which rule helps predict the direction of induced current in the moving arms of the coil?',
    options: [
      'Fleming’s Right-Hand Rule',
      'Newton’s Third Law',
      'Archimedes’ Principle',
      'Law of Reflection',
    ],
    correctIndex: 0,
    explanation:
      'Fleming’s Right-Hand Rule relates Thumb (Motion of conductor), Forefinger (Magnetic field N → S), and Middle finger (Induced current direction).',
  },
];
