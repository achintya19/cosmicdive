export type CelestialBodyId =
  | 'sun'
  | 'mercury'
  | 'venus'
  | 'earth'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune';

export interface MoonSpec3D {
  id: string;
  name: string;
  radius: number;
  orbitRadius: number;
  orbitSpeed: number; // rad/sec at 1x
  inclinationDeg: number;
  initialAngle: number;
  color: string;
}

export interface CelestialBody3D {
  id: CelestialBodyId;
  name: string;
  classification: string;
  accentHex: string;
  /** Visual radius in 3D scene units (logarithmically compressed for clarity) */
  radius: number;
  /** Semi-major axis in 3D scene units */
  orbitRadius: number;
  /** Orbital eccentricity (subtle realistic ellipses) */
  eccentricity: number;
  /** Orbital inclination to ecliptic plane (degrees) */
  inclinationDeg: number;
  /** Axial obliquity (degrees) */
  axialTiltDeg: number;
  /** Base orbital angular velocity (rad/sec at 1x speed) */
  orbitSpeed: number;
  /** Base sidereal spin speed (rad/sec at 1x speed; negative = retrograde) */
  rotationSpeed: number;
  /** Starting orbital anomaly (radians) */
  initialAngle: number;
  /** Optional atmosphere Fresnel tint */
  atmosphereColor?: string;
  atmosphereOpacity?: number;
  /** Optional ring system radii (multipliers of planet radius) */
  rings?: {
    innerScale: number;
    outerScale: number;
    style: 'saturn' | 'uranus';
  };
  /** Major orbiting moons rendered in 3D */
  moons: MoonSpec3D[];
  /** Physical metrics for the inspector HUD */
  metrics: {
    distanceAu: string;
    orbitalPeriod: string;
    meanRadius: string;
    surfaceTemp: string;
    gravity: string;
    knownMoons: string;
  };
  summary: string;
  /** Optional link to an existing CosmicDive topic page */
  topicId?: string;
}

export const SOLAR_BODIES_3D: CelestialBody3D[] = [
  {
    id: 'sun',
    name: 'Sun',
    classification: 'G2V Main-Sequence Star',
    accentHex: '#FDB813',
    radius: 6.2,
    orbitRadius: 0,
    eccentricity: 0,
    inclinationDeg: 0,
    axialTiltDeg: 7.25,
    orbitSpeed: 0,
    rotationSpeed: 0.08,
    initialAngle: 0,
    moons: [],
    metrics: {
      distanceAu: '0.00 AU',
      orbitalPeriod: '230 Myr (Galactic)',
      meanRadius: '696,340 km',
      surfaceTemp: '5,778 K',
      gravity: '274.0 m/s²',
      knownMoons: '8 Major Planets',
    },
    summary:
      'Containing 99.86% of the Solar System’s mass, the Sun fuses 600 million tonnes of hydrogen per second inside a 15-million-kelvin core.',
    topicId: 'parker-solar-probe',
  },
  {
    id: 'mercury',
    name: 'Mercury',
    classification: 'Terrestrial Planet',
    accentHex: '#B6B0A6',
    radius: 0.72,
    orbitRadius: 12.2,
    eccentricity: 0.11,
    inclinationDeg: 7.0,
    axialTiltDeg: 0.03,
    orbitSpeed: 0.56,
    rotationSpeed: 0.12,
    initialAngle: 0.6,
    moons: [],
    metrics: {
      distanceAu: '0.39 AU',
      orbitalPeriod: '87.97 d',
      meanRadius: '2,439.7 km',
      surfaceTemp: '167 °C avg',
      gravity: '3.70 m/s²',
      knownMoons: '0',
    },
    summary:
      'The smallest and swiftest planet, locked in a 3:2 spin–orbit resonance with an oversized metallic iron core spanning 85% of its radius.',
    topicId: 'inner-rocky-worlds',
  },
  {
    id: 'venus',
    name: 'Venus',
    classification: 'Terrestrial Planet',
    accentHex: '#E7C88B',
    radius: 1.18,
    orbitRadius: 17.0,
    eccentricity: 0.007,
    inclinationDeg: 3.39,
    axialTiltDeg: 177.36,
    orbitSpeed: 0.38,
    rotationSpeed: -0.05,
    initialAngle: 2.35,
    atmosphereColor: '#F3C77B',
    atmosphereOpacity: 0.34,
    moons: [],
    metrics: {
      distanceAu: '0.72 AU',
      orbitalPeriod: '224.70 d',
      meanRadius: '6,051.8 km',
      surfaceTemp: '464 °C',
      gravity: '8.87 m/s²',
      knownMoons: '0',
    },
    summary:
      'Shrouded beneath super-rotating sulfuric-acid cloud decks and a 92-bar carbon dioxide greenhouse atmosphere, spinning slowly in retrograde.',
    topicId: 'inner-rocky-worlds',
  },
  {
    id: 'earth',
    name: 'Earth',
    classification: 'Oceanic Terrestrial Planet',
    accentHex: '#5EA8FF',
    radius: 1.28,
    orbitRadius: 23.0,
    eccentricity: 0.017,
    inclinationDeg: 0.0,
    axialTiltDeg: 23.44,
    orbitSpeed: 0.275,
    rotationSpeed: 0.62,
    initialAngle: 4.15,
    atmosphereColor: '#4BA3FF',
    atmosphereOpacity: 0.44,
    moons: [
      {
        id: 'moon',
        name: 'Moon',
        radius: 0.34,
        orbitRadius: 2.75,
        orbitSpeed: 1.45,
        inclinationDeg: 5.14,
        initialAngle: 0.9,
        color: '#CFCBC4',
      },
    ],
    metrics: {
      distanceAu: '1.00 AU',
      orbitalPeriod: '365.25 d',
      meanRadius: '6,371.0 km',
      surfaceTemp: '15 °C avg',
      gravity: '9.81 m/s²',
      knownMoons: '1',
    },
    summary:
      'A geodynamically active ocean world protected by a dipole magnetosphere, stabilizing liquid water across 71% of its silicate crust.',
    topicId: 'international-space-station',
  },
  {
    id: 'mars',
    name: 'Mars',
    classification: 'Terrestrial Planet',
    accentHex: '#D9724B',
    radius: 0.96,
    orbitRadius: 29.5,
    eccentricity: 0.06,
    inclinationDeg: 1.85,
    axialTiltDeg: 25.19,
    orbitSpeed: 0.195,
    rotationSpeed: 0.58,
    initialAngle: 5.4,
    atmosphereColor: '#E88F62',
    atmosphereOpacity: 0.24,
    moons: [
      {
        id: 'phobos',
        name: 'Phobos',
        radius: 0.13,
        orbitRadius: 1.65,
        orbitSpeed: 2.4,
        inclinationDeg: 1.1,
        initialAngle: 1.2,
        color: '#A99C8E',
      },
      {
        id: 'deimos',
        name: 'Deimos',
        radius: 0.1,
        orbitRadius: 2.25,
        orbitSpeed: 1.35,
        inclinationDeg: 1.8,
        initialAngle: 4.2,
        color: '#BDB0A2',
      },
    ],
    metrics: {
      distanceAu: '1.52 AU',
      orbitalPeriod: '686.98 d',
      meanRadius: '3,389.5 km',
      surfaceTemp: '-65 °C avg',
      gravity: '3.72 m/s²',
      knownMoons: '2',
    },
    summary:
      'Home to Olympus Mons and Valles Marineris, preserving ancient lacustrine deltas and seasonal polar carbon-dioxide ice caps.',
    topicId: 'mars-sample-return',
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    classification: 'Gas Giant',
    accentHex: '#E0AF7C',
    radius: 3.35,
    orbitRadius: 44.0,
    eccentricity: 0.048,
    inclinationDeg: 1.3,
    axialTiltDeg: 3.13,
    orbitSpeed: 0.115,
    rotationSpeed: 1.25,
    initialAngle: 1.15,
    atmosphereColor: '#E8BE8E',
    atmosphereOpacity: 0.22,
    moons: [
      {
        id: 'io',
        name: 'Io',
        radius: 0.26,
        orbitRadius: 4.7,
        orbitSpeed: 2.2,
        inclinationDeg: 0.05,
        initialAngle: 0.3,
        color: '#EBD36B',
      },
      {
        id: 'europa',
        name: 'Europa',
        radius: 0.24,
        orbitRadius: 5.55,
        orbitSpeed: 1.6,
        inclinationDeg: 0.47,
        initialAngle: 2.1,
        color: '#D9CFC0',
      },
      {
        id: 'ganymede',
        name: 'Ganymede',
        radius: 0.35,
        orbitRadius: 6.55,
        orbitSpeed: 1.1,
        inclinationDeg: 0.2,
        initialAngle: 4.0,
        color: '#B6AB9E',
      },
      {
        id: 'callisto',
        name: 'Callisto',
        radius: 0.31,
        orbitRadius: 7.7,
        orbitSpeed: 0.72,
        inclinationDeg: 0.19,
        initialAngle: 5.5,
        color: '#8D847A',
      },
    ],
    metrics: {
      distanceAu: '5.20 AU',
      orbitalPeriod: '11.86 yr',
      meanRadius: '69,911 km',
      surfaceTemp: '-110 °C (1 bar)',
      gravity: '24.79 m/s²',
      knownMoons: '95',
    },
    summary:
      'The largest planet in the Solar System, rotating every 9.9 hours with counter-flowing ammonia cloud belts, the Great Red Spot, and four Galilean worlds.',
    topicId: 'europa-clipper',
  },
  {
    id: 'saturn',
    name: 'Saturn',
    classification: 'Ringed Gas Giant',
    accentHex: '#E5CE9A',
    radius: 2.85,
    orbitRadius: 60.5,
    eccentricity: 0.054,
    inclinationDeg: 2.49,
    axialTiltDeg: 26.73,
    orbitSpeed: 0.076,
    rotationSpeed: 1.12,
    initialAngle: 3.35,
    atmosphereColor: '#ECD6A7',
    atmosphereOpacity: 0.2,
    rings: {
      innerScale: 1.32,
      outerScale: 2.45,
      style: 'saturn',
    },
    moons: [
      {
        id: 'enceladus',
        name: 'Enceladus',
        radius: 0.18,
        orbitRadius: 7.6,
        orbitSpeed: 1.45,
        inclinationDeg: 0.02,
        initialAngle: 1.4,
        color: '#EEF4FA',
      },
      {
        id: 'titan',
        name: 'Titan',
        radius: 0.38,
        orbitRadius: 9.2,
        orbitSpeed: 0.76,
        inclinationDeg: 0.35,
        initialAngle: 4.5,
        color: '#E0A95B',
      },
    ],
    metrics: {
      distanceAu: '9.58 AU',
      orbitalPeriod: '29.45 yr',
      meanRadius: '58,232 km',
      surfaceTemp: '-140 °C (1 bar)',
      gravity: '10.44 m/s²',
      knownMoons: '146',
    },
    summary:
      'Crowned by a 282,000 km expanse of 99.9% water-ice rings sculpted by orbital resonances and shepherding moons like Enceladus and Titan.',
    topicId: 'saturn-ring-dynamics',
  },
  {
    id: 'uranus',
    name: 'Uranus',
    classification: 'Ice Giant',
    accentHex: '#8BE0E8',
    radius: 1.98,
    orbitRadius: 76.0,
    eccentricity: 0.047,
    inclinationDeg: 0.77,
    axialTiltDeg: 97.77,
    orbitSpeed: 0.05,
    rotationSpeed: -0.78,
    initialAngle: 5.05,
    atmosphereColor: '#90E5EC',
    atmosphereOpacity: 0.28,
    rings: {
      innerScale: 1.42,
      outerScale: 1.88,
      style: 'uranus',
    },
    moons: [
      {
        id: 'titania',
        name: 'Titania',
        radius: 0.2,
        orbitRadius: 4.3,
        orbitSpeed: 1.15,
        inclinationDeg: 0.34,
        initialAngle: 2.2,
        color: '#C5C3BE',
      },
    ],
    metrics: {
      distanceAu: '19.20 AU',
      orbitalPeriod: '84.02 yr',
      meanRadius: '25,362 km',
      surfaceTemp: '-195 °C (1 bar)',
      gravity: '8.69 m/s²',
      knownMoons: '28',
    },
    summary:
      'Tilted 97.8° onto its orbital side, rolling around the Sun with a methane-tinted hydrogen-helium envelope and 13 narrow vertical rings.',
    topicId: 'saturn-ring-dynamics',
  },
  {
    id: 'neptune',
    name: 'Neptune',
    classification: 'Ice Giant',
    accentHex: '#4F7CFF',
    radius: 1.92,
    orbitRadius: 90.0,
    eccentricity: 0.009,
    inclinationDeg: 1.77,
    axialTiltDeg: 28.32,
    orbitSpeed: 0.036,
    rotationSpeed: 0.84,
    initialAngle: 0.25,
    atmosphereColor: '#5B8BFF',
    atmosphereOpacity: 0.34,
    moons: [
      {
        id: 'triton',
        name: 'Triton',
        radius: 0.25,
        orbitRadius: 4.2,
        orbitSpeed: -1.1,
        inclinationDeg: 23.0,
        initialAngle: 3.1,
        color: '#D8C7BC',
      },
    ],
    metrics: {
      distanceAu: '30.05 AU',
      orbitalPeriod: '164.79 yr',
      meanRadius: '24,622 km',
      surfaceTemp: '-200 °C (1 bar)',
      gravity: '11.15 m/s²',
      knownMoons: '16',
    },
    summary:
      'The outermost major planet, swept by supersonic 2,100 km/h methane winds and orbited by Triton—a captured retrograde Kuiper Belt world.',
    topicId: 'new-horizons-kuiper',
  },
];

export const SOLAR_BODY_MAP = new Map<CelestialBodyId, CelestialBody3D>(
  SOLAR_BODIES_3D.map((b) => [b.id, b])
);
