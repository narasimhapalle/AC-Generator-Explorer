// Ultra-simple, crystal-clear bilingual content for AC Generator
// Just: Name, Why is it here?, What does it do? + 6-Step Simple Workflow

export const SIMPLE_UI = {
  te: {
    title: 'AC జనరేటర్ 3D',
    play: 'ప్లే',
    pause: 'పాజ్',
    front: 'ముందు',
    back: 'వెనుక',
    tour: '3D టూర్',
    stopTour: 'టూర్ ఆపు',
    reset: 'రీసెట్',
    switchOn: 'స్విచ్ ON',
    switchOff: 'స్విచ్ OFF',
    autoFlow: 'వీడియో ప్లే',
    stopFlow: 'ఆపు',
    whyLabel: 'ఎందుకు పెట్టారు?',
    whatLabel: 'ఏం చేస్తుంది?',
    hint: 'మౌస్‌తో తిప్పండి • ఏదైనా భాగంపై నొక్కండి',
    flowLabel: 'పనిచేసే విధానం',
    clickPart: 'క్లిక్',
    loading: '3D AC జనరేటర్ లోడ్ అవుతోంది...',
    partsBtn: 'భాగాలు',
    splitParts: 'విడదీయి',
    attachParts: 'కలుపు',
    graphBtn: 'గ్రాఫ్',
  },
  en: {
    title: 'AC Generator 3D',
    play: 'Play',
    pause: 'Pause',
    front: 'Front',
    back: 'Back',
    tour: '3D Tour',
    stopTour: 'Stop Tour',
    reset: 'Reset',
    switchOn: 'Switch ON',
    switchOff: 'Switch OFF',
    autoFlow: 'Auto Play',
    stopFlow: 'Stop',
    whyLabel: 'Why is it here?',
    whatLabel: 'What does it do?',
    hint: 'Drag with mouse to rotate • Click any part',
    flowLabel: 'Workflow',
    clickPart: 'Click',
    loading: 'Loading 3D AC Generator...',
    partsBtn: 'Parts',
    splitParts: 'Split Parts',
    attachParts: 'Attach',
    graphBtn: 'Graph',
  },
};

export const SIMPLE_PARTS = {
  north_pole: {
    color: '#ef4444',
    te: {
      name: 'ఉత్తర ధ్రువం (North Pole - N)',
      why: 'అయస్కాంత శక్తిని (క్షేత్ర రేఖలను) మొదలుపెట్టడానికి.',
      what: 'ఇక్కడి నుండి అయస్కాంత రేఖలు దక్షిణ ధ్రువం (S) వైపు వెళ్తాయి. కాయిల్‌లో విద్యుత్ పుట్టడానికి ఇదే ముఖ్య కారణం.',
    },
    en: {
      name: 'North Pole (N)',
      why: 'To start the magnetic field.',
      what: 'Sends magnetic field lines across to the South Pole (S). The coil cuts these lines to produce electricity.',
    },
  },
  south_pole: {
    color: '#3b82f6',
    te: {
      name: 'దక్షిణ ధ్రువం (South Pole - S)',
      why: 'అయస్కాంత క్షేత్రాన్ని పూర్తి చేయడానికి (ఒకే ధ్రువం పనిచేయదు).',
      what: 'N నుండి వచ్చిన అయస్కాంత రేఖలను తనలోకి తీసుకుంటుంది. N, S మధ్యలోనే బలమైన ఫీల్డ్ ఏర్పడుతుంది.',
    },
    en: {
      name: 'South Pole (S)',
      why: 'To complete the magnetic field with the North Pole.',
      what: 'Receives magnetic field lines coming from N, creating a strong field right around the spinning coil.',
    },
  },
  magnetic_field: {
    color: '#38bdf8',
    te: {
      name: 'అయస్కాంత క్షేత్రం (Magnetic Field)',
      why: 'విద్యుత్ పుట్టడానికి కాయిల్ తిరిగే ఖాళీ ప్రాంతం.',
      what: 'N నుండి S వైపు ఉండే ఈ అయస్కాంత బలాన్ని రాగి కాయిల్ తిరుగుతూ కట్ చేస్తుంది.',
    },
    en: {
      name: 'Magnetic Field',
      why: 'Provides the magnetic space where the coil rotates.',
      what: 'As the coil spins through this N → S field, changing magnetic flux creates voltage.',
    },
  },
  magnetic_field_lines: {
    color: '#22d3ee',
    te: {
      name: 'అయస్కాంత రేఖలు (Field Lines)',
      why: 'కంటికి కనిపించని అయస్కాంత దిశను చూపించడానికి.',
      what: 'ఇవి ఎప్పుడూ N నుండి S వైపు వెళ్తాయి. కాయిల్ వీటిని కట్ చేస్తేనే విద్యుత్ పుడుతుంది.',
    },
    en: {
      name: 'Magnetic Field Lines',
      why: 'To show the invisible magnetic direction.',
      what: 'They always flow from N → S. Cutting these lines induces current in the copper coil.',
    },
  },
  copper_coil: {
    color: '#e67e3e',
    te: {
      name: 'రాగి కాయిల్ (Copper Coil)',
      why: 'విద్యుత్ సులభంగా ప్రవహించడానికి రాగిని వాడతారు.',
      what: 'ఇది N, S మధ్య తిరుగుతుంది. ప్రతి సగం తిరుగుడుకు దీనిలో విద్యుత్ దిశ మారుతుంది (AC).',
    },
    en: {
      name: 'Copper Coil',
      why: 'Copper lets electricity flow easily with very low resistance.',
      what: 'Spins between N and S poles. Voltage (EMF) is generated directly inside this coil.',
    },
  },
  armature: {
    color: '#94a3b8',
    te: {
      name: 'ఆర్మేచర్ (Armature Core)',
      why: 'రాగి కాయిల్‌ను గట్టిగా పట్టుకోవడానికి.',
      what: 'ఇనుప కోర్ అయస్కాంత బలాన్ని పెంచి కాయిల్‌లో ఎక్కువ విద్యుత్ పుట్టేలా చేస్తుంది.',
    },
    en: {
      name: 'Armature Core',
      why: 'To hold the copper coil tightly in shape.',
      what: 'Concentrates more magnetic field through the coil and keeps it steady while spinning.',
    },
  },
  rotating_shaft: {
    color: '#cbd5e1',
    te: {
      name: 'షాఫ్ట్ / రాడ్ (Rotating Shaft)',
      why: 'వెనుక హ్యాండిల్‌ను, కాయిల్‌ను కలపడానికి.',
      what: 'హ్యాండిల్ తిప్పితే ఆ తిరుగుడును కాయిల్ మరియు స్లిప్ రింగులకు అందిస్తుంది.',
    },
    en: {
      name: 'Rotating Shaft',
      why: 'To link the back crank to the front coil.',
      what: 'Transfers the spinning motion directly to the coil, armature, and slip rings.',
    },
  },
  mechanical_crank: {
    color: '#f59e0b',
    te: {
      name: 'హ్యాండ్ క్రాంక్ / వీల్ (Crank)',
      why: 'కాయిల్‌ను తిప్పే శక్తిని ఇవ్వడానికి.',
      what: 'దీన్ని తిప్పడం వల్లే జనరేటర్ పనిచేస్తుంది. పెద్ద పవర్ ప్లాంట్లలో దీని బదులు నీరు/గాలి టర్బైన్ ఉంటుంది.',
    },
    en: {
      name: 'Hand Crank & Wheel',
      why: 'To supply mechanical turning energy.',
      what: 'Spins the shaft and coil. In power plants, water, steam, or wind turbines do this job.',
    },
  },
  slip_ring_1: {
    color: '#eab308',
    te: {
      name: 'స్లిప్ రింగ్ 1 (Slip Ring 1)',
      why: 'కాయిల్ తిరిగినా వైర్లు మెలికలు పడకుండా ఉండటానికి.',
      what: 'కాయిల్ ఒక చివరతో కలిసి తిరుగుతూ, విద్యుత్తును బ్రష్ 1 కు పంపుతుంది.',
    },
    en: {
      name: 'Slip Ring 1',
      why: 'So wires do not twist and snap when the coil spins.',
      what: 'Rotates with one end of the coil and passes current to stationary Brush 1.',
    },
  },
  slip_ring_2: {
    color: '#f59e0b',
    te: {
      name: 'స్లిప్ రింగ్ 2 (Slip Ring 2)',
      why: 'కాయిల్ రెండో చివరను విడిగా ఉంచడానికి.',
      what: 'రింగ్ 1 కు తాకకుండా విడిగా తిరుగుతూ, విద్యుత్తును బ్రష్ 2 కు పంపుతుంది.',
    },
    en: {
      name: 'Slip Ring 2',
      why: 'To keep the second coil end separate from Ring 1.',
      what: 'Rotates with the other end of the coil and connects it to stationary Brush 2.',
    },
  },
  carbon_brush_1: {
    color: '#64748b',
    te: {
      name: 'కార్బన్ బ్రష్ 1 (Brush 1)',
      why: 'తిరిగే రింగ్ నుండి బయటి స్థిరమైన వైరుకు విద్యుత్ తీసుకోవడానికి.',
      what: 'ఇది కదలకుండా రింగ్ 1 ను మెల్లగా తాకి ఎరుపు వైరుకు కరెంట్ ఇస్తుంది.',
    },
    en: {
      name: 'Carbon Brush 1',
      why: 'To collect electricity from spinning Ring 1 without scratching it.',
      what: 'Stays fixed and gently touches Ring 1 to send current to the red wire.',
    },
  },
  carbon_brush_2: {
    color: '#475569',
    te: {
      name: 'కార్బన్ బ్రష్ 2 (Brush 2)',
      why: 'సర్క్యూట్ పూర్తి చేయడానికి రెండో కనెక్షన్.',
      what: 'ఇది కదలకుండా రింగ్ 2 ను తాకి నీలం వైరుకు కరెంట్ ఇస్తుంది.',
    },
    en: {
      name: 'Carbon Brush 2',
      why: 'To complete the two-wire electric loop.',
      what: 'Stays fixed against Ring 2 and connects to the blue return wire.',
    },
  },
  bearings: {
    color: '#94a3b8',
    te: {
      name: 'బాల్ బేరింగ్స్ (Bearings)',
      why: 'షాఫ్ట్ అడ్డంకి లేకుండా సులభంగా తిరగడానికి.',
      what: 'చిన్న స్టీల్ గోళీలు రాపిడిని తగ్గించి, కాయిల్ మధ్యలో సరిగ్గా తిరిగేలా చూస్తాయి.',
    },
    en: {
      name: 'Ball Bearings',
      why: 'To reduce friction so the shaft turns easily.',
      what: 'Rolling steel balls keep the spinning shaft centered between the magnet poles.',
    },
  },
  supporting_frame: {
    color: '#64748b',
    te: {
      name: 'బేస్ / ఫ్రేమ్ (Base Frame)',
      why: 'అన్ని భాగాలను ఒకే చోట గట్టిగా ఉంచడానికి.',
      what: 'తిరిగేటప్పుడు జనరేటర్ కదలకుండా నిలబెడుతుంది.',
    },
    en: {
      name: 'Supporting Base',
      why: 'To hold every part firmly in place.',
      what: 'Keeps the poles, bearings, brushes, and front circuit steady and aligned.',
    },
  },
  output_terminals: {
    color: '#ef4444',
    te: {
      name: 'టెర్మినల్స్ A & B (Terminals)',
      why: 'బల్బ్ లేదా ఇతర పరికరాలను సులభంగా కనెక్ట్ చేయడానికి.',
      what: 'జనరేటర్ నుండి బయటకు వచ్చే AC కరెంట్ పాయింట్లు.',
    },
    en: {
      name: 'Output Terminals (A & B)',
      why: 'Easy plug-in points for connecting a bulb or load.',
      what: 'Deliver the alternating current out to the external circuit.',
    },
  },
  connecting_wires: {
    color: '#22c55e',
    te: {
      name: 'కనెక్టింగ్ వైర్లు (Wires)',
      why: 'బ్రష్‌ల నుండి బల్బ్ వరకు కరెంట్ వెళ్ళడానికి.',
      what: 'ఎరుపు, నీలం వైర్లు విద్యుత్ ప్రయాణానికి పూర్తి మార్గం ఇస్తాయి. ఆకుపచ్చ పల్స్‌లు కరెంట్ దిశను చూపుతాయి!',
    },
    en: {
      name: 'Connecting Wires',
      why: 'To carry current safely from the brushes to the bulb.',
      what: 'Red and blue insulated wires form the loop; glowing pulses reverse direction every half turn!',
    },
  },
  external_circuit: {
    color: '#22c55e',
    te: {
      name: 'స్విచ్ & మీటర్ (Switch & Meter)',
      why: 'కరెంట్ ఆన్/ఆఫ్ చేయడానికి మరియు దిశ చూడటానికి.',
      what: 'స్విచ్ ఆన్ చేస్తేనే కరెంట్ వెళ్తుంది. మీటర్ సూది ఎడమ-కుడి ఊగడం AC దిశ మారుతోందని చూపుతుంది!',
    },
    en: {
      name: 'Switch & Meter',
      why: 'To turn current ON/OFF and see its changing direction.',
      what: 'Closing the switch completes the loop; the needle swings − and + proving it is AC!',
    },
  },
  bulb: {
    color: '#facc15',
    te: {
      name: 'బల్బ్ (Bulb)',
      why: 'విద్యుత్ వస్తోందో లేదో కళ్ళారా చూడటానికి.',
      what: 'వచ్చిన విద్యుత్ శక్తిని వెలుగుగా (కాంతిగా) మారుస్తుంది!',
    },
    en: {
      name: 'Light Bulb',
      why: 'To prove visually that electricity is being generated.',
      what: 'Converts the electrical energy into bright light and heat!',
    },
  },
};

// 6-step clean video-like workflow
export const WORKFLOW_STEPS = [
  {
    step: 1,
    componentId: 'mechanical_crank',
    cameraPreset: 'back',
    viewMode: 'normal',
    circuitClosed: true,
    te: {
      short: '1. హ్యాండిల్ తిప్పండి',
      caption: 'వెనుక హ్యాండిల్ తిప్పడం వల్ల యాంత్రిక శక్తి షాఫ్ట్‌కు అందుతుంది.',
    },
    en: {
      short: '1. Turn Crank',
      caption: 'Turning the rear crank supplies mechanical energy to the shaft.',
    },
  },
  {
    step: 2,
    componentId: 'north_pole',
    cameraPreset: 'front',
    viewMode: 'normal',
    circuitClosed: true,
    te: {
      short: '2. N → S అయస్కాంతం',
      caption: 'ఎడమ North (N) నుండి కుడి South (S) వైపు అయస్కాంత రేఖలు వెళ్తాయి.',
    },
    en: {
      short: '2. N → S Field',
      caption: 'Magnetic field lines travel from the North (N) pole to the South (S) pole.',
    },
  },
  {
    step: 3,
    componentId: 'copper_coil',
    cameraPreset: 'right',
    viewMode: 'cutaway',
    circuitClosed: true,
    te: {
      short: '3. కాయిల్ తిరుగుతుంది',
      caption: 'రాగి కాయిల్ N, S మధ్య తిరుగుతూ రేఖలను కట్ చేస్తే విద్యుత్ పుడుతుంది!',
    },
    en: {
      short: '3. Coil Spins',
      caption: 'The copper coil spins inside the field, inducing electricity!',
    },
  },
  {
    step: 4,
    componentId: 'slip_ring_1',
    cameraPreset: 'iso',
    viewMode: 'normal',
    circuitClosed: true,
    te: {
      short: '4. రింగులు & బ్రష్‌లు',
      caption: 'స్లిప్ రింగులు తిరుగుతాయి, బ్రష్‌లు స్థిరంగా తాకి కరెంట్‌ను బయటకు పంపుతాయి.',
    },
    en: {
      short: '4. Rings & Brushes',
      caption: 'Slip rings spin while fixed carbon brushes pass current out smoothly.',
    },
  },
  {
    step: 5,
    componentId: 'connecting_wires',
    cameraPreset: 'front',
    viewMode: 'normal',
    circuitClosed: true,
    te: {
      short: '5. దిశ మారుతుంది (AC)',
      caption: 'ప్రతి సగం తిరుగుడుకు కరెంట్ దిశ మారుతుంది (మీటర్ సూది − 0 + ఊగుతుంది).',
    },
    en: {
      short: '5. Direction Reverses',
      caption: 'Every half turn current reverses — watch the meter swing − 0 +!',
    },
  },
  {
    step: 6,
    componentId: 'bulb',
    cameraPreset: 'iso',
    viewMode: 'normal',
    circuitClosed: true,
    te: {
      short: '6. బల్బ్ వెలుగుతుంది',
      caption: 'యాంత్రిక శక్తి → విద్యుత్ శక్తి → వెలుగు! బల్బ్ వెలుగుతుంది.',
    },
    en: {
      short: '6. Bulb Glows',
      caption: 'Mechanical energy → AC electricity → Light! The bulb glows.',
    },
  },
];
