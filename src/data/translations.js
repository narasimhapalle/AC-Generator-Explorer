// Bilingual UI strings and simple Class 10 explanations: English (en) & Telugu (te)

export const UI_TEXT = {
  en: {
    brandTitle: 'AC Generator Explorer',
    brandSub: 'Class 10 · 3D Physics Lab',
    nav: {
      home: 'Home',
      explore: '3D Lab',
      components: 'Parts',
      working: 'How It Works',
      waveform: 'AC Wave',
      quiz: 'Quiz',
      about: 'About',
    },
    startLearning: 'Start Learning',
    classroomActive: 'Guided Active',

    // Simple Overview Questions
    overviewTab: 'Overview & Parts',
    partTab: 'This Part',
    qWhatDoesItDo: 'What does an AC Generator do?',
    aWhatDoesItDo:
      'An AC Generator converts mechanical energy (turning a crank or turbine) into alternating electrical energy (AC) that lights up a bulb and powers homes.',
    qConcept: 'What is the Concept?',
    aConcept:
      'Electromagnetic Induction (Faraday’s Law): When a copper coil rotates inside a magnetic field (N → S), the magnetic flux linked with it changes continuously. This induces an EMF (voltage). Because the coil sides swap poles every half turn (180°), the current reverses direction again and again — creating Alternating Current (AC).',
    qPartsList: 'Which parts does it have? (18 Parts)',
    energyChain: 'Mechanical Energy → Rotation → AC Electricity → Light & Heat',

    // Right Panel (Simple Part View)
    rightEyebrow: 'Simple Explanation',
    qWhatIsPart: 'What is this part?',
    qPartExplanation: 'Simple Explanation',
    qPartFunction: 'What does it do?',
    qExamTip: 'Key Exam Point',
    moreDetailsBtn: 'Show Full 10-Point Notes',
    lessDetailsBtn: 'Hide Extra Notes',
    relatedParts: 'Connected to:',

    // Left Panel
    leftEyebrow: 'Live Part Animation',
    play: 'Play',
    pause: 'Pause',
    replay: 'Replay',
    slow: 'Slow',
    normalSpeed: 'Normal',
    selectPartHead: 'Tap Any Part (18)',

    // Viewport Controls
    normalView: 'Normal',
    explodedView: 'Exploded',
    cutawayView: 'Cutaway',
    tourStart: 'Front → Back Tour',
    tourStop: 'Stop Tour',
    circuitClosed: 'Closed Circuit',
    circuitOpen: 'Open Circuit',
    currentFlow: '● Current Flow',
    noCurrent: '○ No Current Flow',
    viewsLabel: 'Views',
    clickLabel: 'Click',
    loadingTitle: 'Loading 3D AC Generator...',
    presets: {
      iso: 'Isometric',
      front: 'Front',
      back: 'Back',
      left: 'Left',
      right: 'Right',
      top: 'Top',
      bottom: 'Bottom',
    },

    // Waveform
    wfTitle: 'Induced EMF vs. Coil Angle (θ)',
    wfSub: 'Simplified model: ε = εₘₐₓ · sin(θ)',
    wfOpen: 'Open Circuit (No Current)',
    wfCurrent: 'Current',
    wfPosHalf: 'First Half-Cycle (0°–180°)',
    wfNegHalf: 'Second Half-Cycle (180°–360°)',
    wfZero: 'Zero Crossing',
    wfDirPos: 'A → Bulb → B (+)',
    wfDirNeg: 'B → Bulb → A (−)',
    wfDirZero: 'Momentarily Zero',
    wfNote:
      'Shows normalized induced EMF (no invented voltage numbers). Current reverses every half turn (180°) when the circuit is closed.',

    // Home
    homeBadge: 'Simple Interactive 3D Physics Lab',
    homeDesc:
      'Easily understand what an AC generator does, the concept behind it, and what every single part does — in both English and Telugu. Rotate the 3D model from front to back and click any part.',
    homeBtnExplore: 'Open 3D Generator',
    homeBtnGuide: 'Start Learning',
    homeBtnWorking: 'How It Works (8 Steps)',

    // Guided bar
    stepLabel: 'Step',
    ofLabel: 'of',
    prev: 'Previous',
    next: 'Next',

    // Explorer
    explorerEyebrow: 'All Generator Parts',
    explorerTitle: 'Parts Explorer',
    explorerSub: 'Tap any part to highlight it in 3D and read its simple explanation.',
    searchPlaceholder: 'Search parts (e.g., Coil, Slip Ring, Bulb)...',
    showAll: 'Show All',
    inspect3d: 'View in 3D →',

    // Quiz
    quizTitle: 'AC Generator Quiz',
    quizSub: 'Pick an option to check your answer and read a simple explanation.',
    retake: 'Retake Quiz',
    answered: 'answered',
    correct: 'Correct!',
    wrong: 'Not quite right.',

    // Categories
    categories: {
      All: 'All',
      'Magnetic System': 'Magnetic System',
      'Rotating System': 'Rotating System',
      'Electrical Contact System': 'Electrical Contacts',
      'Output System': 'Output System',
      'Supporting Components': 'Support Parts',
    },
  },

  te: {
    brandTitle: 'AC జనరేటర్ ఎక్స్‌ప్లోరర్',
    brandSub: '10వ తరగతి · 3D ఫిజిక్స్ ల్యాబ్',
    nav: {
      home: 'హోమ్',
      explore: '3D ల్యాబ్',
      components: 'భాగాలు',
      working: 'పని చేసే విధానం',
      waveform: 'AC తరంగం',
      quiz: 'క్విజ్',
      about: 'గురించి',
    },
    startLearning: 'నేర్చుకోవడం ప్రారంభించు',
    classroomActive: 'గైడెడ్ మోడ్ ఆన్',

    // Simple Overview Questions
    overviewTab: 'సారాంశం & భాగాలు',
    partTab: 'ఈ భాగం',
    qWhatDoesItDo: 'AC జనరేటర్ ఏమి చేస్తుంది?',
    aWhatDoesItDo:
      'AC జనరేటర్ యాంత్రిక శక్తిని (హ్యాండిల్ లేదా టర్బైన్ తిప్పడం ద్వారా) ఏకాంతర విద్యుత్ శక్తిగా (AC) మారుస్తుంది. ఈ విద్యుత్తు బల్బును వెలిగించి, ఇళ్లకు పవర్ ఇస్తుంది.',
    qConcept: 'దీని కాన్సెప్ట్ (సిద్ధాంతం) ఏమిటి?',
    aConcept:
      'విద్యుదయస్కాంత ప్రేరణ (ఫారడే నియమం): అయస్కాంత క్షేత్రంలో (N → S) రాగి కాయిల్ తిరిగినప్పుడు, దానికి అనుసంధానమైన అయస్కాంత ఫ్లక్స్ నిరంతరం మారుతుంది. దీని వల్ల కాయిల్‌లో EMF (వోల్టేజ్) పుడుతుంది. ప్రతి అర భ్రమణానికి (180°) కాయిల్ భుజాలు స్థానం మార్చుకుంటాయి కాబట్టి, విద్యుత్ ప్రవాహ దిశ మారుతూ ఉంటుంది — దీనినే ఏకాంతర విద్యుత్ (AC) అంటారు.',
    qPartsList: 'దీనిలో ఏ ఏ భాగాలు ఉంటాయి? (18 భాగాలు)',
    energyChain: 'యాంత్రిక శక్తి → భ్రమణం → AC విద్యుత్తు → కాంతి & ఉష్ణం',

    // Right Panel (Simple Part View)
    rightEyebrow: 'సులభమైన వివరణ',
    qWhatIsPart: 'ఈ భాగం ఏమిటి?',
    qPartExplanation: 'సులభమైన వివరణ',
    qPartFunction: 'ఇది ఏమి చేస్తుంది?',
    qExamTip: 'పరీక్షకు ముఖ్యమైన పాయింట్',
    moreDetailsBtn: 'పూర్తి 10-పాయింట్ వివరాలు చూడు',
    lessDetailsBtn: 'అదనపు వివరాలు దాచు',
    relatedParts: 'కనెక్ట్ అయిన భాగాలు:',

    // Left Panel
    leftEyebrow: 'లైవ్ భాగపు యానిమేషన్',
    play: 'ప్లే',
    pause: 'పాజ్',
    replay: 'రీప్లే',
    slow: 'నెమ్మదిగా',
    normalSpeed: 'సాధారణం',
    selectPartHead: 'ఏదైనా భాగాన్ని ఎంచుకోండి (18)',

    // Viewport Controls
    normalView: 'సాధారణ',
    explodedView: 'విడిగా చూడు',
    cutawayView: 'లోపల చూడు',
    tourStart: 'ముందు → వెనుక టూర్',
    tourStop: 'టూర్ ఆపు',
    circuitClosed: 'క్లోజ్డ్ సర్క్యూట్',
    circuitOpen: 'ఓపెన్ సర్క్యూట్',
    currentFlow: '● విద్యుత్ ప్రవాహం ఉంది',
    noCurrent: '○ విద్యుత్ ప్రవాహం లేదు',
    viewsLabel: 'వ్యూలు',
    clickLabel: 'క్లిక్',
    loadingTitle: '3D AC జనరేటర్ లోడ్ అవుతోంది...',
    presets: {
      iso: 'ఐసోమెట్రిక్',
      front: 'ముందు',
      back: 'వెనుక',
      left: 'ఎడమ',
      right: 'కుడి',
      top: 'పైనుంచి',
      bottom: 'కిందినుంచి',
    },

    // Waveform
    wfTitle: 'ప్రేరిత EMF vs కాయిల్ కోణం (θ)',
    wfSub: 'సరళ నమూనా: ε = εₘₐₓ · sin(θ)',
    wfOpen: 'ఓపెన్ సర్క్యూట్ (ప్రవాహం లేదు)',
    wfCurrent: 'ప్రవాహం',
    wfPosHalf: 'మొదటి అర్ధ చక్రం (0°–180°)',
    wfNegHalf: 'రెండవ అర్ధ చక్రం (180°–360°)',
    wfZero: 'సున్నా క్రాసింగ్',
    wfDirPos: 'A → బల్బ్ → B (+)',
    wfDirNeg: 'B → బల్బ్ → A (−)',
    wfDirZero: 'తాత్కాలికంగా సున్నా',
    wfNote:
      'ఇది సరళమైన ప్రేరిత EMF గ్రాఫ్ మాత్రమే. సర్క్యూట్ మూసి ఉన్నప్పుడు ప్రతి అర భ్రమణానికి (180°) విద్యుత్ ప్రవాహ దిశ మారుతుంది.',

    // Home
    homeBadge: 'సులభమైన 3D ఫిజిక్స్ ల్యాబ్',
    homeDesc:
      'AC జనరేటర్ ఏమి చేస్తుంది, దీని సిద్ధాంతం ఏమిటి, ప్రతి భాగం ఎలా పనిచేస్తుంది అనేది తెలుగు మరియు ఇంగ్లీష్‌లో చాలా సులభంగా తెలుసుకోండి. 3D మోడల్‌ను ముందు నుంచి వెనుక వరకు తిప్పి చూడండి.',
    homeBtnExplore: '3D జనరేటర్ తెరవండి',
    homeBtnGuide: 'నేర్చుకోవడం ప్రారంభించు',
    homeBtnWorking: 'పని విధానం (8 దశలు)',

    // Guided bar
    stepLabel: 'దశ',
    ofLabel: '/',
    prev: 'వెనుకకు',
    next: 'తరువాత',

    // Explorer
    explorerEyebrow: 'అన్ని జనరేటర్ భాగాలు',
    explorerTitle: 'భాగాల అన్వేషణ',
    explorerSub: 'ఏదైనా భాగాన్ని క్లిక్ చేసి 3Dలో హైలైట్ చేసి, దాని సులభమైన వివరణను చదవండి.',
    searchPlaceholder: 'భాగం పేరు వెతకండి (ఉదా: కాయిల్, రింగ్, బల్బ్)...',
    showAll: 'అన్నీ చూపు',
    inspect3d: '3Dలో చూడు →',

    // Quiz
    quizTitle: 'AC జనరేటర్ క్విజ్',
    quizSub: 'సమాధానం ఎంచుకున్న తర్వాతే సరైన జవాబు మరియు సులభమైన వివరణ కనిపిస్తాయి.',
    retake: 'మళ్ళీ రాసుకో',
    answered: 'సమాధానాలు',
    correct: 'సరైన సమాధానం!',
    wrong: 'సరైనది కాదు.',

    // Categories
    categories: {
      All: 'అన్నీ',
      'Magnetic System': 'అయస్కాంత వ్యవస్థ',
      'Rotating System': 'తిరిగే వ్యవస్థ',
      'Electrical Contact System': 'విద్యుత్ సంపర్కాలు',
      'Output System': 'అవుట్‌పుట్ వ్యవస్థ',
      'Supporting Components': 'ఆధార భాగాలు',
    },
  },
};

// Simple, accurate Class 10 AP State Board Telugu translations for all 18 components
export const PARTS_TE = {
  north_pole: {
    name: 'ఉత్తర ధ్రువం (N)',
    shortTag: 'అయస్కాంత మూలం',
    whatIsIt:
      'జనరేటర్ ఎడమ వైపున ఎరుపు రంగులో N అని గుర్తించబడిన స్థిరమైన బలమైన అయస్కాంతపు ఉత్తర ధ్రువం. దీని లోపలి భాగం కాయిల్ వైపు వంపుగా (concave) ఉంటుంది.',
    explanation:
      'అయస్కాంత రేఖలు ఎల్లప్పుడూ ఉత్తర ధ్రువం (N) నుండి బయటకు వచ్చి దక్షిణ ధ్రువం (S) వైపు వెళ్తాయి. ఇక్కడ అయస్కాంతపు వంపు ఆకారం వల్ల కాయిల్ చుట్టూ బలమైన, సమానమైన అయస్కాంత క్షేత్రం ఏర్పడుతుంది.',
    function:
      'దక్షిణ ధ్రువం వైపు అయస్కాంత క్షేత్ర రేఖలను పంపి, విద్యుత్తు ఉత్పత్తికి అవసరమైన అయస్కాంత క్షేత్రాన్ని ఏర్పరుస్తుంది.',
    examTip: 'అయస్కాంతం వెలుపల క్షేత్ర రేఖలు ఎప్పుడూ N నుండి S వైపే ప్రయాణిస్తాయి.',
  },
  south_pole: {
    name: 'దక్షిణ ధ్రువం (S)',
    shortTag: 'అయస్కాంత గ్రహీత',
    whatIsIt:
      'ఉత్తర ధ్రువానికి ఎదురుగా కుడి వైపున నీలం రంగులో S అని గుర్తించబడిన స్థిరమైన అయస్కాంతపు దక్షిణ ధ్రువం.',
    explanation:
      'ఉత్తర ధ్రువం నుండి వచ్చిన అయస్కాంత క్షేత్ర రేఖలు ఈ దక్షిణ ధ్రువంలోకి ప్రవేశిస్తాయి. కాయిల్ ప్రతి అర భ్రమణానికి N దగ్గర నుండి S దగ్గరకు వస్తుంది కాబట్టి, విద్యుత్ దిశ మారుతుంది!',
    function:
      'ఉత్తర ధ్రువంతో కలిసి కాయిల్ మధ్యలో బలమైన అయస్కాంత క్షేత్రాన్ని పూర్తి చేస్తుంది.',
    examTip: 'ఒంటరి అయస్కాంత ధ్రువం ఉండదు; N మరియు S రెండూ కలిసే అయస్కాంత క్షేత్రాన్ని ఇస్తాయి.',
  },
  magnetic_field: {
    name: 'అయస్కాంత క్షేత్రం',
    shortTag: 'శక్తి ప్రాంతం',
    whatIsIt:
      'ఉత్తర (N) మరియు దక్షిణ (S) ధ్రువాల మధ్య ఉన్న అదృశ్య అయస్కాంత బల ప్రాంతం.',
    explanation:
      'ఈ ప్రాంతాన్ని గాలి వీచే సొరంగంలా ఊహించుకోండి. రాగి కాయిల్ దీనిలో తిరిగేటప్పుడు, దాని గుండా వెళ్లే అయస్కాంత బల రేఖల సంఖ్య (ఫ్లక్స్) మారుతూ ఉంటుంది. ఆ మార్పు వల్లే EMF పుడుతుంది.',
    function:
      'తిరిగే రాగి కాయిల్‌కు అయస్కాంత ఫ్లక్స్‌ను అందించి విద్యుదయస్కాంత ప్రేరణ జరగడానికి సహాయపడుతుంది.',
    examTip: 'అయస్కాంత క్షేత్రం ఎంత బలంగా ఉంటే, అంత ఎక్కువ EMF ప్రేరితమవుతుంది.',
  },
  magnetic_field_lines: {
    name: 'అయస్కాంత క్షేత్ర రేఖలు',
    shortTag: 'ఫ్లక్స్ దిశ (N → S)',
    whatIsIt:
      'అయస్కాంత క్షేత్ర దిశను మరియు బలాన్ని చూపడానికి గీసే ఊహాత్మక రేఖలు. 3D మోడల్‌లో ఇవి నీలి-ఆకుపచ్చ బాణాలుగా కనిపిస్తాయి.',
    explanation:
      'అయస్కాంత బలం కంటికి కనిపించదు కాబట్టి ఈ రేఖలు చాలా ఉపయోగపడతాయి. ఈ రేఖలను తిరిగే కాయిల్ కత్తిరిస్తూ వెళ్ళినప్పుడు విద్యుత్తు ప్రేరితమవుతుంది.',
    function:
      'అయస్కాంత క్షేత్ర దిశను (N → S) మరియు కాయిల్ కత్తిరించే ఫ్లక్స్ మార్గాన్ని స్పష్టంగా చూపుతాయి.',
    examTip: 'అయస్కాంత క్షేత్ర రేఖలు ఎప్పుడూ ఒకదానికొకటి ఖండించుకోవు.',
  },
  copper_coil: {
    name: 'దీర్ఘచతురస్రాకార రాగి కాయిల్',
    shortTag: 'EMF పుట్టే కేంద్రం',
    whatIsIt:
      'ఆర్మేచర్ చుట్టూ పలు చుట్లు చుట్టిన ఇన్సులేటెడ్ రాగి తీగ (ABCD కాయిల్).',
    explanation:
      'ఇది జనరేటర్ యొక్క గుండె లాంటిది! రాగికి నిరోధం చాలా తక్కువ కాబట్టి విద్యుత్తు సులభంగా ప్రవహిస్తుంది. కాయిల్ అయస్కాంత క్షేత్రంలో తిరిగేటప్పుడు దాని భుజాలు AB మరియు CD ప్రతి అర భ్రమణానికి స్థానం మార్చుకుంటాయి, అందుకే AC విద్యుత్తు పుడుతుంది.',
    function:
      'తిరుగుతూ మారే అయస్కాంత ఫ్లక్స్ వల్ల విద్యుదయస్కాంత ప్రేరణ ద్వారా EMF ను ఉత్పత్తి చేస్తుంది.',
    examTip: 'కాయిల్ చుట్ల సంఖ్య పెరిగితే లేదా వేగంగా తిప్పితే ప్రేరిత EMF పెరుగుతుంది.',
  },
  armature: {
    name: 'ఆర్మేచర్ కోర్',
    shortTag: 'మృదు ఇనుప కోర్',
    whatIsIt:
      'రాగి కాయిల్‌ను గట్టిగా పట్టుకుని ఉండే పలుచని మృదు ఇనుప పలకల (laminated soft iron) సమూహం.',
    explanation:
      'ఇది కాయిల్‌కు బలమైన ఆధారాన్ని ఇస్తుంది మరియు అయస్కాంత క్షేత్ర రేఖలను కాయిల్ మధ్యలోకి ఎక్కువగా కేంద్రీకరిస్తుంది. పలుచని పలకలు వాడటం వల్ల వేడి రూపంలో జరిగే శక్తి నష్టం (ఎడ్డీ కరెంట్ నష్టం) తగ్గుతుంది.',
    function:
      'రాగి కాయిల్‌ను గట్టిగా నిలబెట్టి, దాని గుండా వెళ్లే అయస్కాంత ఫ్లక్స్‌ను పెంచుతుంది.',
    examTip: 'ఎడ్డీ కరెంట్ నష్టాలను తగ్గించడానికి ఆర్మేచర్‌ను లామినేటెడ్ మృదు ఇనుముతో చేస్తారు.',
  },
  rotating_shaft: {
    name: 'తిరిగే షాఫ్ట్ / యాక్సిల్',
    shortTag: 'యాంత్రిక అనుసంధానం',
    whatIsIt:
      'జనరేటర్ మధ్య గుండా ముందు నుండి వెనుక వరకు ఉండే బలమైన స్టీల్ రాడ్.',
    explanation:
      'సైకిల్ చక్రపు యాక్సిల్ లాగే ఇది పనిచేస్తుంది. వెనుక ఉన్న హ్యాండిల్‌ను తిప్పితే, ఈ షాఫ్ట్ ఆ తిరుగుడును ఆర్మేచర్, రాగి కాయిల్ మరియు రెండు జారే ఉంగరాలకు (slip rings) అందిస్తుంది.',
    function:
      'యాంత్రిక భ్రమణ శక్తిని హ్యాండిల్ నుండి కాయిల్ మరియు స్లిప్ రింగులకు చేరవేస్తుంది.',
    examTip: 'స్లిప్ రింగులు షాఫ్ట్‌తో షార్ట్ సర్క్యూట్ కాకుండా ఇన్సులేటింగ్ స్లీవ్ మీద ఉంటాయి.',
  },
  slip_ring_1: {
    name: 'జారే ఉంగరం 1 (Slip Ring R₁)',
    shortTag: 'పూర్తి ఇత్తడి ఉంగరం',
    whatIsIt:
      'షాఫ్ట్‌పై ఇన్సులేటింగ్ హబ్‌తో అమర్చబడిన పూర్తి 360° ఇత్తడి ఉంగరం. ఇది చీలిన రింగ్ (split ring) కాదు!',
    explanation:
      'కాయిల్‌కు నేరుగా తీగ కట్టి తిప్పితే అది మెలికలు పడి తెగిపోతుంది. ఈ స్లిప్ రింగ్ కాయిల్‌తో పాటే తిరుగుతూ, ఒక చివర (Lead A) ను స్థిరమైన కార్బన్ బ్రష్ B₁ కి మెలికలు లేకుండా కలుపుతుంది.',
    function:
      'కాయిల్ మొదటి చివర (Lead A) ను తిరుగుతున్నప్పటికీ బ్రష్ B₁ తో నిరంతరం కలుపుతుంది.',
    examTip: 'AC జనరేటర్‌లో స్ప్లిట్-రింగ్ కమ్యుటేటర్ కాదు, రెండు పూర్తి స్లిప్ రింగులు వాడతారు.',
  },
  slip_ring_2: {
    name: 'జారే ఉంగరం 2 (Slip Ring R₂)',
    shortTag: 'ఇన్సులేటెడ్ రాగి ఉంగరం',
    whatIsIt:
      'స్లిప్ రింగ్ 1 ముందు భాగంలో విడిగా ఉన్న రెండవ పూర్తి 360° లోహపు ఉంగరం.',
    explanation:
      'కాయిల్ రెండవ చివర (పసుపు రంగు ఇన్సులేటెడ్ Lead B) స్లిప్ రింగ్ 1 లోపలి నుండి తాకకుండా వెళ్లి ఈ రెండవ రింగ్‌కు కనెక్ట్ అవుతుంది. దీనివల్ల రెండు కాయిల్ చివరలు ఎప్పుడూ విడిగా ఉండి, AC సర్క్యూట్‌ను పూర్తి చేస్తాయి.',
    function:
      'కాయిల్ రెండవ చివర (Lead B) ను కార్బన్ బ్రష్ B₂ తో విడిగా కలుపుతుంది.',
    examTip: 'రెండు వేర్వేరు స్లిప్ రింగులు ఉండటం వల్లే బాహ్య సర్క్యూట్‌లో AC విద్యుత్తు లభిస్తుంది.',
  },
  carbon_brush_1: {
    name: 'కార్బన్ బ్రష్ 1 (B₁)',
    shortTag: 'స్థిర సంపర్కం',
    whatIsIt:
      'స్ప్రింగ్ ఉన్న ఇత్తడి హోల్డర్‌లో ఉంచబడిన గ్రాఫైట్ (కార్బన్) దిమ్మె. ఇది తిరగదు, స్థిరంగా ఉంటుంది.',
    explanation:
      'పెన్సిల్ లెడ్ (గ్రాఫైట్) లాగే ఇది మృదువుగా ఉండి విద్యుత్తును బాగా ప్రవహింపజేస్తుంది. తిరుగుతున్న స్లిప్ రింగ్ 1 ను మెల్లగా తాకి, గీతలు పడకుండా విద్యుత్తును బయటి ఎరుపు వైరుకు అందిస్తుంది.',
    function:
      'తిరుగుతున్న స్లిప్ రింగ్ 1 నుండి స్థిరమైన బయటి వైరుకు విద్యుత్తును చేరవేస్తుంది.',
    examTip: 'బ్రష్‌లు స్థిరంగా ఉంటాయి; గ్రాఫైట్ వల్ల ఘర్షణ మరియు స్పార్కింగ్ తక్కువగా ఉంటాయి.',
  },
  carbon_brush_2: {
    name: 'కార్బన్ బ్రష్ 2 (B₂)',
    shortTag: 'తిరుగు ప్రవాహ సంపర్కం',
    whatIsIt:
      'కుడి వైపున స్లిప్ రింగ్ 2 ను మెల్లగా తాకే రెండవ స్థిర గ్రాఫైట్ బ్రష్.',
    explanation:
      'విద్యుత్ పూర్తి వలయంలోనే ప్రవహించగలదు. మొదటి అర్ధ చక్రంలో బ్రష్ 1 నుండి విద్యుత్ బయటకు వెళ్లి బ్రష్ 2 ద్వారా తిరిగి వస్తే, రెండవ అర్ధ చక్రంలో వ్యతిరేక దిశలో బ్రష్ 2 నుండి బయటకు వెళ్తుంది!',
    function:
      'స్లిప్ రింగ్ 2 తో స్థిర సంపర్కం ఏర్పరచి పూర్తి విద్యుత్ సర్క్యూట్‌ను అనుసంధానిస్తుంది.',
    examTip: 'బ్రష్ 1 మరియు బ్రష్ 2 కలిసి జనరేటర్‌ను బాహ్య బల్బ్/సర్క్యూట్‌కు కలుపుతాయి.',
  },
  bearings: {
    name: 'బాల్ బేరింగ్స్',
    shortTag: 'తక్కువ ఘర్షణ ఆధారం',
    whatIsIt:
      'ముందు మరియు వెనుక వైపున షాఫ్ట్‌ను పట్టుకునే స్టీల్ గోళీలతో ఉన్న బేరింగ్ హౌసింగ్‌లు.',
    explanation:
      'భారీ పుస్తకాన్ని గోళీలపై దొర్లిస్తే సులభంగా కదులుతుంది కదా — అదే విధంగా ఈ 10 స్టీల్ గోళీలు షాఫ్ట్ బరువును మోస్తూ, దాదాపు ఘర్షణ లేకుండా కాయిల్ సాఫీగా తిరగడానికి సహాయపడతాయి.',
    function:
      'ఘర్షణను తగ్గించి, షాఫ్ట్ అయస్కాంత ధ్రువాల మధ్య సరిగ్గా తిరిగేలా చూస్తాయి.',
    examTip: 'బేరింగ్‌లు జారుడు ఘర్షణను తక్కువ దొర్లుడు ఘర్షణగా మారుస్తాయి.',
  },
  supporting_frame: {
    name: 'సపోర్టింగ్ ఫ్రేమ్ & బేస్',
    shortTag: 'బలమైన ఆధార పీఠం',
    whatIsIt:
      'మొత్తం జనరేటర్ భాగాలన్నింటినీ గట్టిగా పట్టుకునే బలమైన బేస్ ప్లేట్ మరియు రబ్బరు పాదాలు.',
    explanation:
      'ఇంటికి బలమైన పునాది ఎలా అవసరమో, జనరేటర్‌కు ఈ ఫ్రేమ్ అలాంటిది. కాయిల్ తిరిగేటప్పుడు కదలికలు రాకుండా అన్ని భాగాలను సరైన దూరంలో ఉంచుతుంది.',
    function:
      'ధ్రువాలు, బేరింగ్స్, బ్రష్‌లు మరియు సర్క్యూట్ బోర్డ్‌ను స్థిరంగా నిలబెడుతుంది.',
    examTip: 'రబ్బరు పాదాలు కంపనాలను (vibrations) తగ్గించి, టేబుల్ నుండి విద్యుత్ రక్షణ ఇస్తాయి.',
  },
  mechanical_crank: {
    name: 'హ్యాండ్ క్రాంక్ & ఫ్లైవీల్',
    shortTag: 'యాంత్రిక శక్తి ఇన్‌పుట్',
    whatIsIt:
      'వెనుక వైపు ఉన్న చెక్క హ్యాండిల్‌తో కూడిన చక్రం (ఫ్లైవీల్).',
    explanation:
      'శక్తి ఏమీ లేకుండా పుట్టదు! తరగతిలో మనం ఈ హ్యాండిల్‌ను తిప్పితే యాంత్రిక శక్తి షాఫ్ట్‌కు అందుతుంది. పెద్ద విద్యుత్ కేంద్రాలలో ఈ హ్యాండిల్ స్థానంలో నీరు, ఆవిరి లేదా గాలి టర్బైన్లు ఉంటాయి.',
    function:
      'కాయిల్‌ను తిప్పడానికి అవసరమైన యాంత్రిక భ్రమణ శక్తిని అందిస్తుంది.',
    examTip: 'పవర్ స్టేషన్లలో హ్యాండ్ క్రాంక్ స్థానంలో టర్బైన్లు వాడతారు.',
  },
  output_terminals: {
    name: 'అవుట్‌పుట్ టెర్మినల్స్ (A & B)',
    shortTag: 'కనెక్షన్ పోస్ట్‌లు',
    whatIsIt:
      'ముందు వైపున ఎరుపు (A) మరియు నీలం (B) రంగు నాబ్‌లతో ఉన్న రెండు కనెక్షన్ పోస్ట్‌లు.',
    explanation:
      'ఇవి జనరేటర్ నుండి విద్యుత్తును బయటకు తీసుకునే సాకెట్ లాంటివి. ఇది AC జనరేటర్ కాబట్టి A మరియు B శాశ్వతంగా + లేదా − కావు — ప్రతి అర భ్రమణానికి మారుతూ ఉంటాయి.',
    function:
      'బల్బు, గాల్వనోమీటర్ వంటి బాహ్య పరికరాలను సురక్షితంగా కనెక్ట్ చేయడానికి ఉపయోగపడతాయి.',
    examTip: 'AC అవుట్‌పుట్‌లో టెర్మినల్స్ ధ్రువత్వం (+/−) నిరంతరం మారుతుంది.',
  },
  connecting_wires: {
    name: 'కనెక్టింగ్ వైర్లు',
    shortTag: 'ఇన్సులేటెడ్ వాహకాలు',
    whatIsIt:
      'బ్రష్‌ల నుండి టెర్మినల్స్, స్విచ్, బల్బ్ మరియు గాల్వనోమీటర్‌ను కలిపే ఎరుపు, నీలం రాగి వైర్లు.',
    explanation:
      'ఇవి విద్యుత్తు ప్రయాణించే రహదారుల లాంటివి. పైన ఉన్న ప్లాస్టిక్ ఇన్సులేషన్ షాక్ రాకుండా కాపాడుతుంది. స్విచ్ మూసి ఉన్నప్పుడు ఈ వైర్లలో ఆకుపచ్చ పల్స్‌లు ముందుకు, వెనక్కి కదలడం చూడవచ్చు!',
    function:
      'ఏకాంతర విద్యుత్తు ప్రవహించడానికి సురక్షితమైన పూర్తి మార్గాన్ని కల్పిస్తాయి.',
    examTip: 'ఏ ఒక్క వైరు తెగినా సర్క్యూట్ ఓపెన్ అయి విద్యుత్ ప్రవాహం ఆగిపోతుంది.',
  },
  external_circuit: {
    name: 'బాహ్య సర్క్యూట్ & స్విచ్',
    shortTag: 'స్విచ్ + గాల్వనోమీటర్',
    whatIsIt:
      'ముందు ఉన్న బోర్డుపై నైఫ్ స్విచ్ (ON/OFF), బల్బ్ హోల్డర్ మరియు సెంటర్-జీరో గాల్వనోమీటర్ (− 0 +).',
    explanation:
      'నైఫ్ స్విచ్‌ను మూసినప్పుడు (Closed) గాల్వనోమీటర్ సూది − మరియు + వైపులకు ఊగడం చూడండి — ఇది AC విద్యుత్ దిశ మారుతోందని నిరూపిస్తుంది! స్విచ్ తెరిస్తే (Open) సూది 0 వద్ద ఆగిపోతుంది.',
    function:
      'విద్యుత్ ప్రవాహాన్ని నియంత్రిస్తూ, దాని దిశను ప్రత్యక్షంగా చూపిస్తుంది.',
    examTip: 'పూర్తి మూసిన సర్క్యూట్‌లోనే (Closed Circuit) విద్యుత్ ప్రవహిస్తుంది.',
  },
  bulb: {
    name: 'బల్బ్ (Incandescent Bulb)',
    shortTag: 'విద్యుత్తు → కాంతి',
    whatIsIt:
      'లోపల టంగ్‌స్టన్ ఫిలమెంట్ ఉన్న స్పష్టమైన గాజు బల్బ్.',
    explanation:
      'విద్యుత్తు ముందుకు వెళ్ళినా లేదా వెనక్కి వచ్చినా సన్నని టంగ్‌స్టన్ ఫిలమెంట్ వేడెక్కి వెలుగుతుంది! శక్తి మార్పిడి: యాంత్రిక శక్తి (చేయి) → విద్యుత్ శక్తి (కాయిల్) → కాంతి & ఉష్ణ శక్తి (బల్బ్).',
    function:
      'జనరేటర్ ఉత్పత్తి చేసిన విద్యుత్ శక్తిని కాంతి మరియు ఉష్ణ శక్తిగా మారుస్తుంది.',
    examTip: 'AC యొక్క రెండు అర్ధ చక్రాలలోనూ (పాజిటివ్ & నెగటివ్) బల్బ్ వెలుగుతుంది.',
  },
};

export function getLocalizedPart(comp, lang) {
  if (lang === 'te' && PARTS_TE[comp.id]) {
    const t = PARTS_TE[comp.id];
    return {
      name: t.name,
      shortTag: t.shortTag,
      whatIsIt: t.whatIsIt,
      explanation: t.explanation,
      functionText: t.function,
      examTip: t.examTip,
      category: UI_TEXT.te.categories[comp.category] || comp.category,
    };
  }
  return {
    name: comp.name,
    shortTag: comp.shortTag,
    whatIsIt: comp.whatIsIt,
    explanation: comp.classroomExplanation + ' ' + comp.howItWorks,
    functionText: comp.mainFunction,
    examTip: comp.examPoints[0],
    category: UI_TEXT.en.categories[comp.category] || comp.category,
  };
}
