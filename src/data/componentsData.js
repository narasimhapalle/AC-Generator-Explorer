// Complete AC Generator component database for Class 10 AP State Board Physics
// Every entry uses the exact 10-point educational structure requested.

export const COMPONENT_CATEGORIES = [
  'All',
  'Magnetic System',
  'Rotating System',
  'Electrical Contact System',
  'Output System',
  'Supporting Components',
];

export const COMPONENTS_DATA = [
  {
    id: 'north_pole',
    name: 'North Pole (N)',
    blenderObject: 'North_Pole',
    meshNames: ['North_Pole'],
    category: 'Magnetic System',
    color: '#ef4444',
    animationId: 'north_pole',
    shortTag: 'Magnetic Source',
    relatedIds: ['south_pole', 'magnetic_field', 'magnetic_field_lines', 'copper_coil'],
    whatIsIt:
      'The North Pole (marked N in red) is one end of the strong stationary magnet placed on the left side of the generator. Its inner steel face is curved inward toward the spinning coil.',
    mainFunction:
      'It sends out magnetic field lines across the air gap toward the South Pole, creating the steady magnetic field needed for generating electricity.',
    whyUsed:
      'Without a magnetic pole, there is no magnetic field for the copper coil to cut through. A curved (concave) pole face keeps the magnetic field strong and uniform around the coil.',
    howItWorks:
      'Permanent magnets or electromagnets have two opposite poles: North and South. Magnetic field lines always emerge from the North Pole and travel smoothly across the gap to enter the South Pole.',
    duringOperation:
      'The North Pole remains completely fixed while the copper coil spins inside the space next to it. As coil sides pass near the North Pole, they cut across dense magnetic field lines.',
    ifRemovedOrFails:
      'If the North Pole is removed or loses its magnetism, the magnetic field disappears and the coil cannot cut any magnetic flux. Zero EMF and zero electric current will be produced.',
    connection:
      'It is bolted rigidly onto the supporting frame opposite the South Pole. Together with the South Pole, it encloses the magnetic field region where the armature and copper coil rotate.',
    classroomExplanation:
      'Think of the North Pole as a starting gate for invisible magnetic rivers called field lines. They always flow out of N and straight across to S, waiting for the spinning coil to slice through them.',
    examPoints: [
      'Magnetic field lines always start from the North Pole outside a magnet.',
      'Concave (curved) pole pieces provide a radial, nearly uniform magnetic field.',
      'In a simple AC generator, the magnetic poles remain stationary (stator).',
    ],
  },
  {
    id: 'south_pole',
    name: 'South Pole (S)',
    blenderObject: 'South_Pole',
    meshNames: ['South_Pole'],
    category: 'Magnetic System',
    color: '#3b82f6',
    animationId: 'south_pole',
    shortTag: 'Magnetic Receiver',
    relatedIds: ['north_pole', 'magnetic_field', 'magnetic_field_lines', 'copper_coil'],
    whatIsIt:
      'The South Pole (marked S in blue) is the opposite stationary magnetic pole placed on the right side of the generator, directly facing the North Pole.',
    mainFunction:
      'It receives the magnetic field lines emerging from the North Pole and completes the magnetic circuit across the coil gap.',
    whyUsed:
      'A single magnetic pole cannot exist alone. Pairing a South Pole with a North Pole concentrates strong, directional magnetic field lines right where the copper coil rotates.',
    howItWorks:
      'Field lines arriving from the North Pole enter perpendicularly into the curved steel shoe of the South Pole, guiding magnetic flux evenly across the entire armature space.',
    duringOperation:
      'As the coil rotates every half turn, the side that was near the North Pole moves over to pass the South Pole. Because it now cuts field lines in the opposite relative direction, the induced current reverses!',
    ifRemovedOrFails:
      'If the South Pole is weakened or misaligned, the magnetic field between the poles drops sharply, causing the induced EMF to become very weak or stop completely.',
    connection:
      'Mounted firmly on the supporting frame directly across from the North Pole, surrounding the right side of the rotating copper coil and armature.',
    classroomExplanation:
      'The South Pole is the finish line for magnetic field lines outside the magnet. When a side of the coil moves from N to S, it flips its direction of motion relative to the field — that is why AC reverses!',
    examPoints: [
      'Outside a magnet, magnetic field lines enter at the South Pole (N → S).',
      'Opposite poles facing each other create a strong air-gap magnetic field.',
      'Reversal of a coil side between N and S poles causes alternating EMF.',
    ],
  },
  {
    id: 'magnetic_field',
    name: 'Magnetic Field Region',
    blenderObject: 'Magnetic_Field',
    meshNames: ['Magnetic_Field'],
    category: 'Magnetic System',
    color: '#38bdf8',
    animationId: 'magnetic_field',
    shortTag: 'Energy Zone',
    relatedIds: ['north_pole', 'south_pole', 'magnetic_field_lines', 'copper_coil'],
    whatIsIt:
      'The magnetic field is the invisible region of magnetic force filling the space between the North and South poles of the generator.',
    mainFunction:
      'It provides the magnetic flux that passes through the rotating copper coil so that changing flux can induce an EMF (voltage).',
    whyUsed:
      'Electromagnetic induction strictly requires a change in magnetic flux linked with a coil. Placing the coil inside this field region makes that change happen continuously as the coil spins.',
    howItWorks:
      'The field extends from left (N) to right (S). When the coil lies parallel to the field, maximum flux does NOT pass through its face — zero flux passes through! When it stands perpendicular to the field, maximum flux passes through it.',
    duringOperation:
      'As the coil spins steadily, the amount of magnetic field passing through the loop rises from zero to maximum, falls to zero, reverses through the opposite face, and repeats endlessly.',
    ifRemovedOrFails:
      'With no magnetic field present in this gap, spinning the coil only moves copper wire through empty air. No electromagnetic induction occurs and no electricity is generated.',
    connection:
      'Created jointly by the North Pole and South Pole, and occupied at its center by the rotating laminated armature and rectangular copper coil.',
    classroomExplanation:
      'Imagine a wind tunnel blowing sideways from N to S. The rectangular coil spins like a window frame inside it — sometimes blocking lots of wind, sometimes letting all the wind slide right past.',
    examPoints: [
      'A magnetic field is the region around a magnet where magnetic force is felt.',
      'Stronger magnetic fields induce a larger EMF for the same rotation speed.',
      'Magnetic flux (Φ) depends on field strength, coil area, and orientation angle.',
    ],
  },
  {
    id: 'magnetic_field_lines',
    name: 'Magnetic Field Lines',
    blenderObject: 'Magnetic_Field_Lines',
    meshNames: ['Magnetic_Field_Lines'],
    category: 'Magnetic System',
    color: '#22d3ee',
    animationId: 'magnetic_field_lines',
    shortTag: 'Flux Direction (N → S)',
    relatedIds: ['north_pole', 'south_pole', 'magnetic_field', 'copper_coil'],
    whatIsIt:
      'Magnetic field lines are imaginary continuous curved lines drawn to represent the direction and strength of a magnetic field. In this 3D model, glowing cyan arrows show them clearly.',
    mainFunction:
      'They visualize the exact path (N → S) and density of the magnetic flux that the rotating coil cuts during operation.',
    whyUsed:
      'Because magnetism is invisible to human eyes, field lines help students apply Fleming’s Right-Hand Rule accurately to predict induced current direction.',
    howItWorks:
      'Closer lines mean a stronger magnetic field. The tangent at any point gives the field direction. Notice the lines bow slightly outward near the edges of the pole faces.',
    duringOperation:
      'The field lines stay fixed pointing from North to South, while the arms of the copper coil slice upward and downward across them.',
    ifRemovedOrFails:
      'Field lines are a visual model of the real field — they cannot be physically removed independently. If they vanish, it means the actual magnetic field has been lost.',
    connection:
      'They emerge from the curved inner shoe of the North Pole, cross the magnetic field region around the copper coil, and enter the South Pole.',
    classroomExplanation:
      'Think of field lines like invisible strings stretched from N to S. Every time the spinning copper coil cuts across those strings, electricity is pushed around the wire!',
    examPoints: [
      'Magnetic field lines never intersect each other.',
      'Outside the magnet they go from North (N) to South (S).',
      'They are crowded where the magnetic field is strongest (near the poles).',
    ],
  },
  {
    id: 'copper_coil',
    name: 'Rectangular Copper Coil',
    blenderObject: 'Copper_Coil',
    meshNames: ['Copper_Coil'],
    category: 'Rotating System',
    color: '#e67e3e',
    animationId: 'copper_coil',
    shortTag: 'Induced EMF Source',
    relatedIds: ['armature', 'rotating_shaft', 'magnetic_field', 'slip_ring_1', 'slip_ring_2'],
    whatIsIt:
      'The rectangular copper coil (often labeled ABCD in textbooks) is made of multiple neatly wound turns of insulated enameled copper wire wrapped around the armature.',
    mainFunction:
      'It is the heart of the generator where electromagnetic induction actually happens — an alternating EMF is induced across its ends as it rotates.',
    whyUsed:
      'Copper is chosen because it has very low electrical resistance, high conductivity, is ductile (easy to draw into thin wires), and is relatively affordable compared to silver.',
    howItWorks:
      'When the coil rotates inside the magnetic field, the magnetic flux linked with it changes continuously. According to Faraday’s Law, this changing flux induces an EMF in the coil.',
    duringOperation:
      'Side AB moves upward near one pole while side CD moves downward near the other. After half a turn (180°), their roles swap — causing the induced current to reverse direction!',
    ifRemovedOrFails:
      'If the copper coil breaks (open wire) or its insulation short-circuits, no complete induction loop exists and the generator stops delivering usable alternating current.',
    connection:
      'Wrapped around the laminated armature core and mounted on the rotating shaft. Its two ends connect separately: Lead A to Slip Ring 1, and insulated Lead B (passing inside SR1) to Slip Ring 2.',
    classroomExplanation:
      'This copper loop is where motion turns into electricity! More wire turns and faster spinning give a bigger push (EMF) to the electrons inside the copper.',
    examPoints: [
      'Works on Faraday’s Law of Electromagnetic Induction.',
      'Copper is used due to low resistance and high electrical conductivity.',
      'Increasing the number of turns in the coil increases the induced EMF.',
      'Direction of induced current is found using Fleming’s Right-Hand Rule.',
    ],
  },
  {
    id: 'armature',
    name: 'Armature Core',
    blenderObject: 'Armature',
    meshNames: ['Armature'],
    category: 'Rotating System',
    color: '#94a3b8',
    animationId: 'armature',
    shortTag: 'Soft-Iron Core',
    relatedIds: ['copper_coil', 'rotating_shaft', 'magnetic_field'],
    whatIsIt:
      'The armature core is a slotted stack of thin soft-iron (silicon steel) sheets called laminations, clamped firmly onto the rotating shaft.',
    mainFunction:
      'It physically supports the rectangular copper coil and concentrates the magnetic field lines through the center of the coil.',
    whyUsed:
      'Soft iron is strongly attracted to magnetic fields and increases the magnetic flux passing through the coil. Using thin insulated laminations instead of one solid block reduces wasteful eddy currents (heating losses).',
    howItWorks:
      'Magnetic field lines prefer traveling through soft iron rather than air, so the core pulls more flux straight through the copper windings surrounding it.',
    duringOperation:
      'The armature rotates solidly with the shaft and copper coil. It carries the coil smoothly through every rotation angle without bending or vibrating.',
    ifRemovedOrFails:
      'Without the iron core, the copper coil would lose rigid support and much less magnetic flux would pass through it, noticeably lowering the generated output.',
    connection:
      'Fixed onto the steel rotating shaft with brass endplates and tie rods. The rectangular copper coil is wound tightly into the armature’s slots.',
    classroomExplanation:
      'The armature is both the “skeleton” that holds the copper coil tight and a “magnetic magnet-helper” that gathers extra field lines through the coil!',
    examPoints: [
      'Made of laminated soft iron to increase magnetic flux linkage.',
      'Lamination reduces energy loss caused by eddy currents.',
      'In textbooks, the coil + soft-iron core together are often called the armature.',
    ],
  },
  {
    id: 'rotating_shaft',
    name: 'Rotating Shaft / Axle',
    blenderObject: 'Rotating_Shaft',
    meshNames: ['Rotating_Shaft'],
    category: 'Rotating System',
    color: '#cbd5e1',
    animationId: 'rotating_shaft',
    shortTag: 'Mechanical Link',
    relatedIds: ['mechanical_crank', 'armature', 'copper_coil', 'bearings', 'slip_ring_1', 'slip_ring_2'],
    whatIsIt:
      'The shaft (or axle) is the sturdy, straight steel rod running front-to-back right through the center of the generator.',
    mainFunction:
      'It transfers mechanical rotational energy from the hand crank (or turbine) to the armature, copper coil, and slip rings.',
    whyUsed:
      'Steel is strong, rigid, and resists twisting. An insulated dark phenolic sleeve wraps the front part of the shaft so the two slip rings do NOT short-circuit through the metal rod.',
    howItWorks:
      'When an external force turns the rear crank, the shaft twists with it and forces every attached rotating component to spin together at the exact same speed.',
    duringOperation:
      'It rotates smoothly inside the front and rear ball bearings while supporting the armature, copper coil, Slip Ring 1, and Slip Ring 2.',
    ifRemovedOrFails:
      'If the shaft breaks or bends badly, turning the crank will not spin the coil smoothly — it may jam against the magnetic poles and halt electricity generation.',
    connection:
      'Rear end connects to the mechanical crank/flywheel; middle supports the armature and copper coil; front passes through the insulated slip rings and rests inside both bearings.',
    classroomExplanation:
      'The shaft is like the metal axle of a bicycle wheel — when you push the crank at the back, this steel rod carries the spin straight to the coil and slip rings!',
    examPoints: [
      'Transfers mechanical rotational energy to the coil and slip rings.',
      'Both slip rings are mounted on an insulating sleeve around the shaft.',
      'Supported at both ends by low-friction bearings.',
    ],
  },
  {
    id: 'slip_ring_1',
    name: 'Slip Ring 1 (R₁)',
    blenderObject: 'Slip_Ring_1',
    meshNames: ['Slip_Ring_1'],
    category: 'Electrical Contact System',
    color: '#eab308',
    animationId: 'slip_ring_1',
    shortTag: 'Continuous Brass Ring',
    relatedIds: ['copper_coil', 'slip_ring_2', 'carbon_brush_1', 'rotating_shaft'],
    whatIsIt:
      'Slip Ring 1 is the inner continuous 360° brass ring mounted on an insulated hub around the rotating shaft. It is NOT split!',
    mainFunction:
      'It stays permanently connected to one end (Lead A) of the rotating copper coil and carries current out to stationary Carbon Brush 1 without tangling the wires.',
    whyUsed:
      'If you tied a fixed wire directly to a spinning coil, the wire would twist up and snap within a few seconds. A spinning slip ring lets the wire rotate freely while staying electrically connected.',
    howItWorks:
      'Lead A of the coil is soldered directly to Slip Ring 1. As the ring spins smoothly, its outer brass surface constantly glides past stationary Carbon Brush 1.',
    duringOperation:
      'Slip Ring 1 spins at the exact same speed as the coil. During the first half-turn its polarity may be positive (+), and during the second half-turn it switches to negative (−).',
    ifRemovedOrFails:
      'If Slip Ring 1 is missing, cracked, or loses contact with Lead A, the electrical circuit becomes open and no current can flow to the external bulb.',
    connection:
      'Mounted on an insulating phenolic hub on the rotating shaft. Internally wired to coil Lead A; externally rubbed lightly by stationary Carbon Brush 1.',
    classroomExplanation:
      'Think of a slip ring like a smooth gold bangle spinning gently against your fingertip. Your finger never twists, yet it stays touching the bangle the whole time!',
    examPoints: [
      'An AC generator uses TWO full continuous slip rings (not a split-ring commutator).',
      'Slip Ring 1 rotates together with the coil and stays attached to the same coil end.',
      'Prevents twisting and breaking of connecting wires during rotation.',
    ],
  },
  {
    id: 'slip_ring_2',
    name: 'Slip Ring 2 (R₂)',
    blenderObject: 'Slip_Ring_2',
    meshNames: ['Slip_Ring_2'],
    category: 'Electrical Contact System',
    color: '#f59e0b',
    animationId: 'slip_ring_2',
    shortTag: 'Continuous Copper Ring',
    relatedIds: ['copper_coil', 'slip_ring_1', 'carbon_brush_2', 'rotating_shaft'],
    whatIsIt:
      'Slip Ring 2 is the second continuous 360° metallic ring mounted on its own separate insulated hub in front of Slip Ring 1.',
    mainFunction:
      'It connects permanently to the second end (Lead B) of the copper coil and delivers that end to stationary Carbon Brush 2, completing the AC electrical path.',
    whyUsed:
      'An electric circuit needs two separate paths (outgoing and return). The insulated amber Lead B passes cleanly INSIDE Slip Ring 1 without touching it, then joins Slip Ring 2 separately.',
    howItWorks:
      'Because Slip Ring 1 and Slip Ring 2 are insulated from each other and from the steel shaft, the two ends of the coil stay completely separated as they alternate between positive and negative.',
    duringOperation:
      'It rotates with the coil. Whenever Slip Ring 1 is positive, Slip Ring 2 is negative — and after every half rotation (180°), their polarities reverse together!',
    ifRemovedOrFails:
      'If Slip Ring 2 breaks or touches Slip Ring 1 (a short circuit), no voltage difference can reach the external circuit and the bulb will stay dark.',
    connection:
      'Mounted on its own insulating sleeve on the shaft, connected internally to coil Lead B, and rubbed continuously by stationary Carbon Brush 2.',
    classroomExplanation:
      'Why two rings? Just like every battery needs a + and a − end, a generator coil has two ends — one ring for each end, kept safely apart so they never touch!',
    examPoints: [
      'Two separate slip rings keep both coil ends electrically independent.',
      'Unlike a DC generator’s split-ring commutator, slip rings do NOT swap brush contacts.',
      'Because each brush stays on its own ring, the external current alternates direction.',
    ],
  },
  {
    id: 'carbon_brush_1',
    name: 'Carbon Brush 1 (B₁)',
    blenderObject: 'Carbon_Brush_1',
    meshNames: ['Carbon_Brush_1'],
    category: 'Electrical Contact System',
    color: '#64748b',
    animationId: 'carbon_brush_1',
    shortTag: 'Stationary Contact',
    relatedIds: ['slip_ring_1', 'connecting_wires', 'output_terminals'],
    whatIsIt:
      'Carbon Brush 1 is a small, smooth block of graphite (carbon) held inside a spring-loaded brass holder on the left side. Unlike the slip ring, it does NOT rotate.',
    mainFunction:
      'It gently presses against spinning Slip Ring 1 to transfer induced electric current from the rotating coil to the stationary red connecting wire.',
    whyUsed:
      'Graphite conducts electricity well, is naturally slippery (low friction), resists sparking heat, and wears down smoothly instead of scratching the expensive brass slip ring.',
    howItWorks:
      'A tiny coiled metal spring behind the graphite block keeps steady pressure against the rotating slip ring so electrical contact is never interrupted even at high speeds.',
    duringOperation:
      'It stays completely still while Slip Ring 1 glides rapidly past its inner curved face, picking up alternating current continuously.',
    ifRemovedOrFails:
      'If Brush 1 wears away completely or its spring breaks, it loses touch with Slip Ring 1. The circuit opens immediately and the bulb goes out.',
    connection:
      'Rests flush against Slip Ring 1, supported on an insulated stand bolted to the base plate. Its brass terminal post connects to the red wire going to Terminal A.',
    classroomExplanation:
      'Think of a pencil lead (graphite) gently touching a spinning brass ring. Because it is soft and slippery, it picks up electricity without scratching the ring!',
    examPoints: [
      'Carbon brushes remain stationary while pressing gently against rotating slip rings.',
      'Made of graphite/carbon because it conducts electricity and reduces friction.',
      'Transfers alternating current from rotating rings to the external circuit.',
    ],
  },
  {
    id: 'carbon_brush_2',
    name: 'Carbon Brush 2 (B₂)',
    blenderObject: 'Carbon_Brush_2',
    meshNames: ['Carbon_Brush_2'],
    category: 'Electrical Contact System',
    color: '#475569',
    animationId: 'carbon_brush_2',
    shortTag: 'Return Contact',
    relatedIds: ['slip_ring_2', 'connecting_wires', 'output_terminals'],
    whatIsIt:
      'Carbon Brush 2 is the second stationary graphite contact block, mounted on the right side in its own spring-loaded brass holder.',
    mainFunction:
      'It maintains continuous sliding contact with Slip Ring 2 so electricity can return/flow between the external circuit and the second end of the rotating coil.',
    whyUsed:
      'Just as two slip rings are needed, two stationary brushes are required to form a complete closed loop between the moving generator coil and the fixed external load (bulb).',
    howItWorks:
      'Pressed inward by its pressure spring, Carbon Brush 2 slides cleanly over Slip Ring 2. Its fixed brass screw post lets the stationary blue output wire attach securely.',
    duringOperation:
      'In the first half-turn, current may leave through Brush 1 and return via Brush 2. In the second half-turn, current reverses — leaving through Brush 2 and returning via Brush 1!',
    ifRemovedOrFails:
      'Without Brush 2, there is no return path for current. Even if Brush 1 touches Slip Ring 1 perfectly, zero current flows through the external circuit.',
    connection:
      'Touches Slip Ring 2 continuously, insulated from the metal frame, and connects via the blue wire to Output Terminal B and the galvanometer.',
    classroomExplanation:
      'Electricity can only flow in a full circle! Brush 1 and Brush 2 act like two gentle doorways linking the spinning rings to the stationary wires outside.',
    examPoints: [
      'Works together with Brush 1 to connect the generator to the external circuit.',
      'Springs maintain firm contact to minimize sparking and gaps.',
      'Both brushes stay stationary while the slip rings rotate beneath them.',
    ],
  },
  {
    id: 'bearings',
    name: 'Ball Bearings',
    blenderObject: 'Bearings',
    meshNames: ['Bearings'],
    category: 'Supporting Components',
    color: '#94a3b8',
    animationId: 'bearings',
    shortTag: 'Low-Friction Support',
    relatedIds: ['rotating_shaft', 'supporting_frame', 'mechanical_crank'],
    whatIsIt:
      'The two pedestal pillow-block ball bearings (front and rear) hold rings of smooth steel balls around the rotating shaft.',
    mainFunction:
      'They support the weight of the shaft, armature, coil, and flywheel while allowing the shaft to spin effortlessly with very little friction.',
    whyUsed:
      'Rolling friction (steel balls rolling inside races) is much smaller than sliding friction. This wastes far less mechanical input energy as heat and prevents shaft wear.',
    howItWorks:
      'The outer race stays fixed inside the metal housing while the inner race spins with the shaft. Chrome steel balls roll smoothly between them, keeping the shaft centered between the magnet poles.',
    duringOperation:
      'Both bearings hold the rotating assembly steady so the copper coil clears the curved N and S pole shoes evenly without scraping.',
    ifRemovedOrFails:
      'Without bearings, the shaft would rub heavily against metal supports, wobble, waste mechanical effort as heat, and quickly seize or damage the coil.',
    connection:
      'Bolted firmly to the supporting frame at both the front end (in front of Slip Ring 2) and the rear end (in front of the hand crank).',
    classroomExplanation:
      'Ever rolled a heavy book over marbles? Bearings work the same way — tiny steel balls let the heavy spinning coil glide smoothly with almost no rubbing!',
    examPoints: [
      'Bearings convert sliding friction into much smaller rolling friction.',
      'They keep the rotor accurately centered in the air gap between poles.',
      'Reducing friction improves the practical efficiency of the generator.',
    ],
  },
  {
    id: 'supporting_frame',
    name: 'Supporting Frame & Base',
    blenderObject: 'Supporting_Frame',
    meshNames: ['Supporting_Frame'],
    category: 'Supporting Components',
    color: '#64748b',
    animationId: 'supporting_frame',
    shortTag: 'Structural Plinth',
    relatedIds: ['north_pole', 'south_pole', 'bearings', 'external_circuit'],
    whatIsIt:
      'The supporting frame is the heavy machined base plinth, metal bedplate, and vibration-damping rubber feet holding the entire generator assembly together.',
    mainFunction:
      'It provides rigid alignment, mechanical stability, and safe spacing between stationary poles, bearings, brushes, and the external circuit board.',
    whyUsed:
      'A spinning coil creates motion and vibration. A solid insulated base keeps the narrow gap between the rotating coil and magnetic poles exact and protects students during classroom demonstrations.',
    howItWorks:
      'Heavy pedestals bolt directly into the flat bedplate, locking the North Pole, South Pole, bearing housings, brush stands, and circuit panel in precise alignment.',
    duringOperation:
      'It absorbs mechanical vibrations silently through its four rubber feet so the generator stays steady on a laboratory table while the crank is turned.',
    ifRemovedOrFails:
      'Without a rigid base, parts would shift out of alignment, the coil could strike the magnet poles, and the brushes would lose contact with the slip rings.',
    connection:
      'Holds every stationary component: North Pole, South Pole, bearings, brush stands, output terminal strip, and the front external circuit board.',
    classroomExplanation:
      'Just like a house needs a strong foundation so its walls and roof stay straight, a generator needs a sturdy frame so every moving part stays perfectly lined up.',
    examPoints: [
      'Maintains precise alignment between the stationary poles and rotating coil.',
      'Rubber feet damp vibrations and electrically isolate the apparatus from the desk.',
      'Supports safe classroom handling and inspection.',
    ],
  },
  {
    id: 'mechanical_crank',
    name: 'Mechanical Input Crank & Flywheel',
    blenderObject: 'Mechanical_Crank',
    meshNames: ['Mechanical_Crank'],
    category: 'Rotating System',
    color: '#d97706',
    animationId: 'mechanical_crank',
    shortTag: 'Mechanical Energy Input',
    relatedIds: ['rotating_shaft', 'copper_coil', 'bearings'],
    whatIsIt:
      'The rear spoked flywheel with a wooden hand crank represents the external mechanical energy source. In real power stations, water, steam, or wind turbines do this job!',
    mainFunction:
      'It supplies the mechanical rotational energy required to turn the shaft and spin the copper coil inside the magnetic field.',
    whyUsed:
      'Generators do NOT create energy from nothing. This crank demonstrates that physical effort (mechanical energy) must be put in to obtain electrical energy out. The flywheel rim also keeps rotation smooth and steady.',
    howItWorks:
      'Turning the wooden handle applies torque to the spoked wheel. The wheel turns the steel shaft, converting muscular/turbine motion directly into steady rotational motion of the coil.',
    duringOperation:
      'When turned faster, the coil cuts magnetic field lines more rapidly — increasing the frequency and peak EMF of the alternating current produced.',
    ifRemovedOrFails:
      'If no mechanical energy turns the shaft, the coil stays still. Magnetic flux through the coil does not change, so zero electricity is induced.',
    connection:
      'Fixed firmly to the rear end of the rotating steel shaft right behind the rear ball bearing.',
    classroomExplanation:
      'In class, a student turns this crank. In huge power plants (like hydro or thermal stations), rushing water or hot steam pushes giant turbine blades attached to the same shaft!',
    examPoints: [
      'Energy is NOT created — mechanical energy is converted into electrical energy.',
      'In power plants, turbines (hydro, wind, steam) replace the hand crank.',
      'Faster rotation produces higher frequency and greater peak induced EMF.',
    ],
  },
  {
    id: 'output_terminals',
    name: 'Electrical Output Terminals',
    blenderObject: 'Output_Terminals',
    meshNames: ['Output_Terminals'],
    category: 'Output System',
    color: '#ef4444',
    animationId: 'output_terminals',
    shortTag: 'Binding Posts (A & B)',
    relatedIds: ['carbon_brush_1', 'carbon_brush_2', 'connecting_wires', 'external_circuit'],
    whatIsIt:
      'The two insulated knurled binding posts labeled A (red) and B (blue) mounted on the bakelite strip at the front of the generator.',
    mainFunction:
      'They provide safe, easy connection points where external devices — like a bulb, resistor, or galvanometer — can be plugged into the generator.',
    whyUsed:
      'Color-coded insulated knobs make it easy to trace each branch of the circuit and prevent accidental short circuits when students attach or swap test loads.',
    howItWorks:
      'Terminal A connects directly to Carbon Brush 1 (via red wire), and Terminal B connects directly to Carbon Brush 2 (via blue wire). Any closed load attached across A and B receives AC output.',
    duringOperation:
      'Because this is an AC generator, Terminal A and Terminal B are NOT permanently + or −. They swap polarity smoothly every half rotation!',
    ifRemovedOrFails:
      'Loose or disconnected terminals break the external circuit path, causing flickering or completely stopping current flow to the bulb.',
    connection:
      'Mounted on the front supporting strip between the carbon brushes and the external circuit board containing the knife switch, bulb, and galvanometer.',
    classroomExplanation:
      'These two posts act like the wall socket on a mini generator. Just plug any classroom bulb or meter into A and B to test the electricity coming out!',
    examPoints: [
      'Provide safe external connections across the generator’s two brushes.',
      'In AC output, terminal polarity alternates between positive and negative.',
      'Insulated bakelite mounting prevents accidental short circuits.',
    ],
  },
  {
    id: 'connecting_wires',
    name: 'Connecting Wires',
    blenderObject: 'Connecting_Wires',
    meshNames: ['Connecting_Wires'],
    category: 'Output System',
    color: '#22c55e',
    animationId: 'connecting_wires',
    shortTag: 'Insulated Conductors',
    relatedIds: ['carbon_brush_1', 'carbon_brush_2', 'output_terminals', 'external_circuit', 'bulb'],
    whatIsIt:
      'The red and blue insulated copper leads linking Carbon Brushes 1 & 2 to Output Terminals A & B, the knife switch, the bulb, and the center-zero galvanometer.',
    mainFunction:
      'They provide a low-resistance, safe, closed conducting path for alternating current to travel from the brushes through the load and back.',
    whyUsed:
      'Copper inside conducts electricity easily, while the colored outer plastic/rubber insulation prevents electric shocks and stops wires from accidentally shorting against each other or the metal frame.',
    howItWorks:
      'When the knife switch is closed, the induced EMF pushes electrons back and forth along the entire continuous loop of wires, busbars, filament, and meter.',
    duringOperation:
      'Look closely at the green moving pulses in the 3D view! They reverse direction every half turn (180°) in exact sync with the spinning coil and AC waveform.',
    ifRemovedOrFails:
      'If any wire snaps or comes loose, an open circuit is formed. Current immediately stops everywhere in the loop and the bulb turns off.',
    connection:
      'Run from Brush 1 → Terminal A → Knife Switch → Bulb → Galvanometer → Terminal B → Brush 2.',
    classroomExplanation:
      'Connecting wires are like the roads for electric current. If even one tiny bridge is broken (open switch or loose wire), the traffic of charges stops everywhere!',
    examPoints: [
      'Insulated copper wires carry current safely with minimal resistance.',
      'Red and blue colors help students trace both branches of the loop clearly.',
      'AC causes charges to oscillate back and forth through the wires.',
    ],
  },
  {
    id: 'external_circuit',
    name: 'External Circuit & Switch',
    blenderObject: 'External_Circuit',
    meshNames: ['External_Circuit', 'Switch_Lever', 'Galvanometer_Needle'],
    category: 'Output System',
    color: '#22c55e',
    animationId: 'external_circuit',
    shortTag: 'Closed Loop + Meter',
    relatedIds: ['output_terminals', 'connecting_wires', 'bulb'],
    whatIsIt:
      'The front laboratory circuit board containing the copper busbars, an interactive knife switch (ON/OFF), the lamp holder, and a center-zero galvanometer (−  0  +).',
    mainFunction:
      'It connects the generator output through a controllable switch and load, while the galvanometer needle proves visually that the current reverses direction every half turn!',
    whyUsed:
      'Teachers can toggle the knife switch between Open Circuit and Closed Circuit live in front of the class to prove that current only flows in a complete closed loop.',
    howItWorks:
      'Closing the knife switch completes the conducting loop. The center-zero galvanometer needle swings left and right around zero in exact sync with the rotating coil, showing alternating direction without claiming fake voltage numbers.',
    duringOperation:
      'Closed circuit: needle oscillates smoothly (− ← 0 → +), current arrows reverse every 180°, and the bulb glows. Open circuit: needle rests at 0 and the bulb stays off.',
    ifRemovedOrFails:
      'Leaving the switch open breaks the path so zero current flows — even though an EMF may still be induced across the spinning coil terminals!',
    connection:
      'Wired across Output Terminals A and B via the red and blue connecting wires, sitting directly in front of the main generator bedplate.',
    classroomExplanation:
      'Watch that red needle swing left, then right, then left again! That single wiggly needle proves this machine makes ALTERNATING current, not steady one-way current.',
    examPoints: [
      'Current flows ONLY when the external circuit is closed (complete path).',
      'A center-zero galvanometer detects both presence and direction of small currents.',
      'Opening the switch stops current flow even while the coil keeps spinning.',
    ],
  },
  {
    id: 'bulb',
    name: 'Incandescent Bulb',
    blenderObject: 'Bulb',
    meshNames: ['Bulb', 'Bulb_Filament', 'Bulb_Glass'],
    category: 'Output System',
    color: '#facc15',
    animationId: 'bulb',
    shortTag: 'Electrical → Light',
    relatedIds: ['external_circuit', 'connecting_wires', 'output_terminals'],
    whatIsIt:
      'The clear glass incandescent bulb mounted in a white porcelain holder with a brass screw collar and an internal coiled tungsten filament.',
    mainFunction:
      'It acts as the electrical load that visually proves electricity is being generated by converting electrical energy into light (and heat) energy.',
    whyUsed:
      'A filament bulb glows whether current flows forward or backward! That makes it ideal for showing students that alternating current still delivers useful energy in both half-cycles.',
    howItWorks:
      'As alternating current passes back and forth through the very thin, high-resistance tungsten filament, electrical energy heats the filament until it glows bright warm yellow-white.',
    duringOperation:
      'In a real AC generator, actual bulb brightness depends on the electrical output and load characteristics. In this simplified model, brightness smoothly follows the coil output when the circuit is closed, and dims right at zero crossings.',
    ifRemovedOrFails:
      'If the thin tungsten filament snaps (fused bulb) or the bulb is unscrewed, it opens the series circuit and current stops flowing through the entire loop.',
    connection:
      'Seated right between the knife switch and the center-zero galvanometer on the front external circuit board.',
    classroomExplanation:
      'Complete energy chain: Your hand turns the crank (Mechanical) → coil spins in magnetic field (Electrical) → filament heats and shines (Light & Heat)!',
    examPoints: [
      'Energy conversion in the bulb: Electrical Energy → Light + Heat Energy.',
      'An incandescent bulb lights up during BOTH positive and negative half-cycles of AC.',
      'Actual bulb brightness depends on output EMF, resistance, and circuit load.',
    ],
  },
];

// Lookup helper by Blender mesh name
export const MESH_TO_COMPONENT_ID = {};
COMPONENTS_DATA.forEach((comp) => {
  comp.meshNames.forEach((m) => {
    MESH_TO_COMPONENT_ID[m] = comp.id;
  });
});

export function getComponentById(id) {
  return COMPONENTS_DATA.find((c) => c.id === id) || COMPONENTS_DATA[4]; // default Copper Coil
}
