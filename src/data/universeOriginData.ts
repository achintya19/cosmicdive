export interface CosmicEpoch {
  id: string;
  step: number;
  title: string;
  ageLabel: string;
  temperature: string;
  scaleNote: string;
  summary: string;
  analogy: string;
  evidence: string;
  visualMode:
    | 'singularity'
    | 'inflation'
    | 'plasma'
    | 'cmb'
    | 'first-stars'
    | 'galaxies'
    | 'accelerating';
  accentColor: string;
}

export type TheoryStatus = 'consensus' | 'active' | 'historical';

export interface OriginTheory {
  id: string;
  name: string;
  shortName: string;
  proposers: string;
  era: string;
  status: TheoryStatus;
  statusLabel: string;
  oneLiner: string;
  howItWorks: string;
  analogy: string;
  strengths: string[];
  challenges: string[];
  diagramType:
    | 'big-bang'
    | 'big-bounce'
    | 'multiverse'
    | 'steady-state'
    | 'quantum-vacuum'
    | 'brane-collision';
  accentHex: string;
}

export interface EvidencePillar {
  id: string;
  title: string;
  discoveredBy: string;
  shortFact: string;
  explanation: string;
  metricLabel: string;
  metricValue: string;
}

export interface CosmicMythCheck {
  id: string;
  statement: string;
  isTrue: boolean;
  verdictLabel: string;
  explanation: string;
}

export const COSMIC_EPOCHS: CosmicEpoch[] = [
  {
    id: 'epoch-quantum',
    step: 1,
    title: 'The Quantum Spark',
    ageLabel: 't = 0 to 10⁻⁴³ s',
    temperature: '> 10³² K',
    scaleNote: 'Smaller than a subatomic particle',
    summary:
      'All energy, matter, and space itself begin in an extraordinarily hot, dense state. At this tiny scale, gravity and quantum mechanics merge in ways physics is still working to unify.',
    analogy:
      'Rather than an explosion inside an empty room, imagine the room itself starting microscopically tiny and intensely glowing.',
    evidence:
      'Rewinding today’s expanding universe using Einstein’s general relativity leads back to this ultra-dense beginning 13.8 billion years ago.',
    visualMode: 'singularity',
    accentColor: '#FDE68A',
  },
  {
    id: 'epoch-inflation',
    step: 2,
    title: 'Cosmic Inflation',
    ageLabel: '10⁻³⁶ to 10⁻³² s',
    temperature: '~10²⁷ K',
    scaleNote: 'Expanded by 10²⁶× in a tiny fraction of a second',
    summary:
      'Space undergoes a brief, astonishing burst of exponential stretching, smoothing out wrinkles and magnifying microscopic quantum ripples into the future seeds of galaxies.',
    analogy:
      'Like blowing up a crinkled balloon to the size of Earth in a blink—any small patch of its surface suddenly looks flat and uniform.',
    evidence:
      'Explains why opposite sides of the observable sky share almost the exact same temperature and why space is geometrically flat.',
    visualMode: 'inflation',
    accentColor: '#38BDF8',
  },
  {
    id: 'epoch-plasma',
    step: 3,
    title: 'Primordial Soup & First Nuclei',
    ageLabel: '1 second to 3 minutes',
    temperature: '10⁹ K',
    scaleNote: 'Hot glowing fog of particles & light',
    summary:
      'As space cools, quarks lock together to form protons and neutrons. Within the first three minutes, nuclear fusion forges the first hydrogen, helium, and trace lithium nuclei.',
    analogy:
      'Like steam cooling into water droplets—free-flying subatomic energy condenses into the basic building blocks of matter.',
    evidence:
      'Measured cosmic ratios of roughly 75% hydrogen and 25% helium match Big Bang nucleosynthesis predictions with remarkable precision.',
    visualMode: 'plasma',
    accentColor: '#FB923C',
  },
  {
    id: 'epoch-cmb',
    step: 4,
    title: 'First Light Breaks Free (CMB)',
    ageLabel: '380,000 years',
    temperature: '3,000 K (now 2.7 K)',
    scaleNote: '1/1,100th of today’s size',
    summary:
      'Electrons finally join nuclei to form neutral atoms. The blinding plasma fog clears instantly, allowing light to travel freely across space for the very first time.',
    analogy:
      'Like stepping out of a thick white cloud on a mountain peak and suddenly seeing miles in every direction.',
    evidence:
      'We still detect this ancient light today from every direction as the Cosmic Microwave Background, mapped in crisp detail by COBE, WMAP, and Planck.',
    visualMode: 'cmb',
    accentColor: '#F59E0B',
  },
  {
    id: 'epoch-dawn',
    step: 5,
    title: 'Cosmic Dawn & First Stars',
    ageLabel: '150–400 million years',
    temperature: '~60 K (background)',
    scaleNote: 'First giant blue stars ignite',
    summary:
      'Gravity pulls dark matter and hydrogen gas into dense knots. Massive, short-lived first-generation stars ignite, forging carbon, oxygen, and iron in their cores before exploding as supernovae.',
    analogy:
      'Think of dark fireflies flickering on across a pitch-black meadow, lighting up the cosmos and scattering the elements needed for future planets.',
    evidence:
      'The James Webb Space Telescope has observed luminous infant galaxies shining less than 300 million years after the Big Bang.',
    visualMode: 'first-stars',
    accentColor: '#60A5FA',
  },
  {
    id: 'epoch-galaxies',
    step: 6,
    title: 'Galaxies, Planets & Our Sun',
    ageLabel: '1 to 9.2 billion years',
    temperature: '~4 K (background)',
    scaleNote: 'Spiral galaxies & rocky worlds assemble',
    summary:
      'Small protogalaxies merge into majestic spirals and ellipticals arranged along vast cosmic filaments. Around 4.6 billion years ago, a dust cloud in the Milky Way collapses to form our Sun and Earth.',
    analogy:
      'A recycling cosmic kitchen—ashes from earlier star generations gather into new solar systems with water, rock, and life.',
    evidence:
      'Deep-field galaxy surveys trace billions of years of galaxy mergers, and radiometric dating of meteorites pinpoints Earth’s birth at 4.54 billion years ago.',
    visualMode: 'galaxies',
    accentColor: '#A78BFA',
  },
  {
    id: 'epoch-today',
    step: 7,
    title: 'The Accelerating Universe',
    ageLabel: '13.8 billion years (Today)',
    temperature: '2.725 K (deep space)',
    scaleNote: '93 billion light-years across (observable)',
    summary:
      'Roughly 5 billion years ago, mysterious dark energy began pushing cosmic expansion faster and faster. Galaxies drift apart across an immense, shimmering web of stars and voids.',
    analogy:
      'Like raisins baked inside rising dough—no single raisin is the center, yet every raisin sees all the others moving farther away.',
    evidence:
      'Distant Type Ia supernovae appear dimmer than expected, proving space is expanding at an accelerating rate (2011 Nobel Prize in Physics).',
    visualMode: 'accelerating',
    accentColor: '#34D399',
  },
];

export const ORIGIN_THEORIES: OriginTheory[] = [
  {
    id: 'big-bang',
    name: 'Big Bang & Cosmic Inflation',
    shortName: 'Big Bang',
    proposers: 'Georges Lemaître, George Gamow, Alan Guth',
    era: '1927 – Present',
    status: 'consensus',
    statusLabel: '● Leading Consensus',
    oneLiner:
      'Space, time, and energy expanded rapidly from an extremely hot, dense state 13.8 billion years ago.',
    howItWorks:
      'In this standard model of cosmology, the universe began in a compact, high-energy state and underwent a split-second burst of rapid expansion called inflation. As it cooled over billions of years, particles formed atoms, stars, galaxies, and planets.',
    analogy:
      'Like watching a film of a blooming cosmos in reverse—every distant galaxy converges toward a hot, dense starting moment.',
    strengths: [
      'Accurately predicts the Cosmic Microwave Background glow measured across the entire sky.',
      'Matches the observed cosmic abundance of hydrogen (~75%) and helium (~25%).',
      'Explains why distant galaxies recede faster the farther away they are (Hubble–Lemaître law).',
    ],
    challenges: [
      'Does not yet explain what triggered the very first instant (t = 0) or what dark energy truly is.',
      'Requires a unified theory of quantum gravity to describe conditions before the Planck time.',
    ],
    diagramType: 'big-bang',
    accentHex: '#34D399',
  },
  {
    id: 'big-bounce',
    name: 'Big Bounce (Cyclic Universe)',
    shortName: 'Big Bounce',
    proposers: 'Martin Bojowald, Paul Steinhardt, Roger Penrose (variants)',
    era: '1930s – Modern Loop Quantum Gravity',
    status: 'active',
    statusLabel: '◆ Active Hypothesis',
    oneLiner:
      'Our Big Bang was not the absolute beginning, but a rebound from the collapse of a previous universe.',
    howItWorks:
      'In loop quantum cosmology and cyclic models, space cannot be crushed to infinite density. When a prior universe contracts to a maximum quantum density, repulsive quantum pressure forces it to bounce outward into a fresh phase of expansion.',
    analogy:
      'Like a super-elastic cosmic trampoline—instead of hitting a dead stop, a collapsing cosmos springs back into a brand-new expansion.',
    strengths: [
      'Avoids the mathematical infinity ("singularity") at t = 0.',
      'Naturally answers the question "What happened before the Big Bang?" with an earlier cosmic cycle.',
    ],
    challenges: [
      'No definitive observational imprint from a pre-bounce universe has been confirmed in CMB data yet.',
      'Must explain how entropy (disorder) resets or stays manageable across repeated cycles.',
    ],
    diagramType: 'big-bounce',
    accentHex: '#38BDF8',
  },
  {
    id: 'multiverse',
    name: 'Eternal Inflation & Multiverse',
    shortName: 'Multiverse',
    proposers: 'Andrei Linde, Alexander Vilenkin, Alan Guth',
    era: '1983 – Present',
    status: 'active',
    statusLabel: '◆ Active Hypothesis',
    oneLiner:
      'Inflation never completely stops everywhere—it continually spawns countless pocket universes like ours.',
    howItWorks:
      'Quantum fluctuations keep cosmic inflation running eternally across a vast background space. Locally, inflation ends in isolated "bubbles"—each becoming a separate universe with its own Big Bang and possibly its own physical constants.',
    analogy:
      'Like bubbles endlessly forming inside a giant pot of boiling water—our entire observable universe is just one bubble.',
    strengths: [
      'Emerges naturally from the mathematics of most successful cosmic inflation models.',
      'Offers an explanation for why physical constants in our universe appear finely tuned for stars and life.',
    ],
    challenges: [
      'Other bubble universes lie beyond our light horizon, making direct experimental testing extremely difficult.',
      'Some physicists debate whether unobservable universes count as testable science.',
    ],
    diagramType: 'multiverse',
    accentHex: '#A78BFA',
  },
  {
    id: 'quantum-vacuum',
    name: 'Quantum Vacuum Fluctuation',
    shortName: 'Quantum Origin',
    proposers: 'Edward Tryon, Stephen Hawking, James Hartle',
    era: '1973 – Present',
    status: 'active',
    statusLabel: '◆ Active Hypothesis',
    oneLiner:
      'The universe emerged spontaneously from a quantum vacuum where positive matter energy balances negative gravity.',
    howItWorks:
      'In quantum mechanics, "empty" space is never truly empty—energy constantly fluctuates. Because gravitational energy is negative, the total net energy of the universe could be zero, allowing a tiny universe to tunnel into existence and inflate.',
    analogy:
      'Like digging a hole and piling the dirt next to it—a mountain (+1) and a pit (-1) appear together even though the total amount of dirt never changed (0).',
    strengths: [
      'Consistent with measurements showing our universe is spatially flat (a signature of near-zero total energy).',
      'Uses well-tested principles of quantum tunneling without needing an external spark.',
    ],
    challenges: [
      'Still presupposes pre-existing laws of quantum physics before spacetime existed.',
      'Requires a complete theory of quantum gravity to test mathematically.',
    ],
    diagramType: 'quantum-vacuum',
    accentHex: '#60A5FA',
  },
  {
    id: 'brane-collision',
    name: 'Ekpyrotic / Brane Collision',
    shortName: 'Brane Collision',
    proposers: 'Paul Steinhardt, Neil Turok, Justin Khoury',
    era: '2001 – Present',
    status: 'active',
    statusLabel: '◆ Active Hypothesis',
    oneLiner:
      'Inspired by string theory, our 3D universe began when two higher-dimensional membranes collided.',
    howItWorks:
      'String theory proposes extra unseen dimensions containing membrane-like worlds ("branes"). In the Ekpyrotic scenario, two parallel branes drift together through an extra dimension and collide—releasing immense energy that looks like a hot Big Bang.',
    analogy:
      'Like clapping two sheets of paper together in a 3D room—the entire flat surface lights up everywhere at once upon contact.',
    strengths: [
      'Produces a smooth, flat universe without needing ultra-fast cosmic inflation.',
      'Makes a testable prediction: almost no primordial gravitational waves compared to standard inflation.',
    ],
    challenges: [
      'Depends on string theory and extra spatial dimensions that have not yet been experimentally observed.',
      'Transitioning smoothly through the moment of collision remains mathematically complex.',
    ],
    diagramType: 'brane-collision',
    accentHex: '#F59E0B',
  },
  {
    id: 'steady-state',
    name: 'Steady State Theory',
    shortName: 'Steady State',
    proposers: 'Fred Hoyle, Hermann Bondi, Thomas Gold',
    era: '1948 – 1965 (Historical)',
    status: 'historical',
    statusLabel: '○ Historical Model',
    oneLiner:
      'Proposed an eternal, unchanging universe where new matter continuously forms as space expands.',
    howItWorks:
      'Before the Cosmic Microwave Background was discovered, Steady State was the leading rival to the Big Bang. It argued that the universe had no beginning and no end, maintaining constant density by slowly generating new hydrogen atoms in expanding gaps.',
    analogy:
      'Like a river that looks the same every day even though new water is constantly flowing through it.',
    strengths: [
      'Elegant philosophical appeal—treated all moments in cosmic time equally (Perfect Cosmological Principle).',
      'Ironically, Fred Hoyle coined the name "Big Bang" during a 1949 BBC radio broadcast while arguing for Steady State.',
    ],
    challenges: [
      'Disproven by the 1964 discovery of the Cosmic Microwave Background—remnant heat from a hot early era.',
      'Observations show distant (younger) galaxies and quasars look very different from nearby (older) galaxies, proving the cosmos evolves.',
    ],
    diagramType: 'steady-state',
    accentHex: '#94A3B8',
  },
];

export const EVIDENCE_PILLARS: EvidencePillar[] = [
  {
    id: 'ev-redshift',
    title: 'Expanding Space & Galaxy Redshift',
    discoveredBy: 'Edwin Hubble & Georges Lemaître (1927–1929)',
    shortFact: 'Distant galaxies stretch light toward red wavelengths as space expands.',
    explanation:
      'When astronomers split light from distant galaxies into a rainbow spectrum, the patterns are shifted toward red. The farther a galaxy is, the faster it moves away—proving space itself is stretching.',
    metricLabel: 'Expansion Rate (H₀)',
    metricValue: '~70 km/s/Mpc',
  },
  {
    id: 'ev-cmb',
    title: 'Cosmic Microwave Background (CMB)',
    discoveredBy: 'Arno Penzias & Robert Wilson (1964)',
    shortFact: 'A faint 2.7 K microwave afterglow fills the entire sky in every direction.',
    explanation:
      'Leftover thermal radiation from when the universe was just 380,000 years old has cooled over 13.8 billion years into microwaves. Tiny temperature ripples (1 part in 100,000) reveal the exact seeds of today’s galaxies.',
    metricLabel: 'Afterglow Temp',
    metricValue: '2.725 K',
  },
  {
    id: 'ev-elements',
    title: 'Primordial Hydrogen & Helium Ratios',
    discoveredBy: 'Ralph Alpher, Hans Bethe & George Gamow (1948)',
    shortFact: 'Ancient gas clouds contain ~75% hydrogen and ~25% helium by mass.',
    explanation:
      'Stars alone could not have produced this much helium in 13.8 billion years. Only a brief, scorching 3-minute fusion window right after the Big Bang produces these exact element proportions.',
    metricLabel: 'Primordial Mix',
    metricValue: '75% H · 25% He',
  },
  {
    id: 'ev-web',
    title: 'Evolution of Galaxies & Cosmic Web',
    discoveredBy: 'Hubble, JWST & Sloan Digital Sky Survey',
    shortFact: 'Looking deeper into space lets us literally watch the universe grow up.',
    explanation:
      'Because light takes billions of years to travel, telescopes act like time machines. Very distant galaxies are smaller, bluer, and more chaotic than mature spiral galaxies nearby—confirming a cosmic history with a beginning.',
    metricLabel: 'Earliest Galaxies Seen',
    metricValue: '~290 Myr after t=0',
  },
];

export const COSMIC_MYTH_CHECKS: CosmicMythCheck[] = [
  {
    id: 'myth-explosion',
    statement: 'The Big Bang was an explosion of debris flying outward into pre-existing empty space.',
    isTrue: false,
    verdictLabel: 'Myth — Space itself expanded',
    explanation:
      'There was no empty room waiting around it. Space itself stretched everywhere at once, carrying energy and matter apart like dots painted on an inflating balloon.',
  },
  {
    id: 'myth-center',
    statement: 'Every point in the universe has an equal claim to being where the Big Bang happened.',
    isTrue: true,
    verdictLabel: 'Fact — There is no single center',
    explanation:
      'Because the entire universe was packed into that hot dense state, the Big Bang happened everywhere—including right where you are sitting today.',
  },
  {
    id: 'myth-light',
    statement: 'We can still detect leftover light from the early universe today.',
    isTrue: true,
    verdictLabel: 'Fact — That is the Cosmic Microwave Background',
    explanation:
      'Roughly 1% of the static snow on an old analog TV antenna actually came from ancient microwaves emitted 380,000 years after the Big Bang.',
  },
  {
    id: 'myth-steady',
    statement: 'Astronomers still consider Steady State Theory equally supported alongside the Big Bang.',
    isTrue: false,
    verdictLabel: 'Myth — Disproven by observations',
    explanation:
      'Steady State was a brilliant rival in the 1950s, but the discovery of the Cosmic Microwave Background and evolving distant galaxies ruled it out in favor of an evolving cosmos.',
  },
  {
    id: 'myth-before',
    statement: 'Science has completely proven what happened before the first instant (t = 0).',
    isTrue: false,
    verdictLabel: 'Myth — Still an active frontier',
    explanation:
      'While the evolution after the first tiny fraction of a second is backed by strong evidence, what preceded t = 0 remains open—inspiring ideas like Big Bounce, Quantum Fluctuations, and the Multiverse.',
  },
];
