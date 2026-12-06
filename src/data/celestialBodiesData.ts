import { ROUTES } from '../lib/routes';

export type CelestialGroupId = 'planets' | 'small-bodies' | 'stars' | 'cosmic-giants';

export interface CelestialBodyType {
  id: string;
  name: string;
  group: CelestialGroupId;
  groupLabel: string;
  brief: string;
  examples: string;
  typicalScale: string;
  standoutFact: string;
  image: string;
  imageCaption: string;
  learnMoreHref: string;
  learnMoreLabel: string;
}

export const CELESTIAL_GROUPS: { id: 'all' | CelestialGroupId; label: string }[] = [
  { id: 'all', label: 'All Types (12)' },
  { id: 'planets', label: 'Planets & Moons' },
  { id: 'small-bodies', label: 'Small Worlds' },
  { id: 'stars', label: 'Stars & Remnants' },
  { id: 'cosmic-giants', label: 'Cosmic Giants' },
];

export const CELESTIAL_BODY_TYPES: CelestialBodyType[] = [
  {
    id: 'stars',
    name: 'Stars',
    group: 'stars',
    groupLabel: 'Stars & Remnants',
    brief:
      'Massive glowing spheres of superheated hydrogen and helium plasma powered by nuclear fusion in their cores. They generate the light, heat, and heavy chemical elements that make planets and life possible.',
    examples: 'Sun, Sirius, Betelgeuse, Proxima Centauri',
    typicalScale: '200,000 km – 2 billion km wide',
    standoutFact: 'Surface temperatures range from cool red dwarfs (3,000 K) to blazing blue supergiants (40,000+ K).',
    image: '/src/assets/images/celestial_star_sun_1796480661926.jpg',
    imageCaption: 'Main-sequence star showing boiling plasma granules and magnetic solar prominences.',
    learnMoreHref: ROUTES.topic('parker-solar-probe'),
    learnMoreLabel: 'Solar Physics',
  },
  {
    id: 'planets',
    name: 'Planets (Rocky & Giant)',
    group: 'planets',
    groupLabel: 'Planets & Moons',
    brief:
      'Large worlds that orbit a star, possess enough gravity to pull themselves into a round shape, and have cleared smaller debris from their orbital path. They range from rocky terrestrial worlds to towering gas and ice giants.',
    examples: 'Earth, Mars, Jupiter, Saturn, Neptune',
    typicalScale: '4,880 km – 143,000 km wide',
    standoutFact: 'Gas giants like Jupiter and Saturn have no solid ground—just deepening layers of pressurized gas and liquid.',
    image: '/src/assets/images/solar_saturn_rings_1796457245926.jpg',
    imageCaption: 'Ringed gas giant Saturn orbiting in the outer Solar System.',
    learnMoreHref: ROUTES.solarSystem3D,
    learnMoreLabel: '3D Solar System',
  },
  {
    id: 'moons',
    name: 'Moons (Natural Satellites)',
    group: 'planets',
    groupLabel: 'Planets & Moons',
    brief:
      'Rocky or icy worlds that orbit planets, dwarf planets, or even asteroids instead of orbiting a star directly. Several icy moons hide warm liquid oceans beneath their frozen crusts.',
    examples: 'Earth’s Moon, Europa, Titan, Ganymede, Enceladus',
    typicalScale: '10 km – 5,268 km wide',
    standoutFact: 'Jupiter’s moon Ganymede and Saturn’s Titan are both larger than the planet Mercury.',
    image: '/src/assets/images/topic_ocean_moon_europa_1796462242731.jpg',
    imageCaption: 'Fractured icy crust of Europa concealing a global salty subsurface ocean.',
    learnMoreHref: ROUTES.topic('ocean-worlds'),
    learnMoreLabel: 'Ocean Moons',
  },
  {
    id: 'exoplanets',
    name: 'Exoplanets',
    group: 'planets',
    groupLabel: 'Planets & Moons',
    brief:
      'Planets orbiting stars beyond our own Solar System. Astronomers have confirmed thousands—including lava worlds, puffy hot Jupiters, water worlds, and Earth-sized planets in temperate habitable zones.',
    examples: 'TRAPPIST-1e, Proxima b, 51 Pegasi b, Kepler-186f',
    typicalScale: 'Sub-Earths to Super-Jupiters',
    standoutFact: 'Over 5,700 exoplanets have been confirmed so far, suggesting planets outnumber stars in the Milky Way.',
    image: '/src/assets/images/topic_exoplanet_horizon_1796462243796.jpg',
    imageCaption: 'Temperate rocky exoplanet illuminated by a distant red dwarf host star.',
    learnMoreHref: ROUTES.topic('exoplanets-habitability'),
    learnMoreLabel: 'Exoplanet Science',
  },
  {
    id: 'dwarf-planets',
    name: 'Dwarf Planets',
    group: 'small-bodies',
    groupLabel: 'Small Worlds',
    brief:
      'Round worlds that orbit the Sun like full planets, but share their crowded orbital neighborhood with many other icy or rocky bodies rather than clearing their lane.',
    examples: 'Pluto, Ceres, Eris, Haumea, Makemake',
    typicalScale: '940 km – 2,377 km wide',
    standoutFact: 'Pluto features towering mountains of solid water ice and a vast heart-shaped glacier of frozen nitrogen.',
    image: '/src/assets/images/mission_new_horizons_pluto_1796463310121.jpg',
    imageCaption: 'Dwarf planet Pluto revealing nitrogen ice plains and tenuous blue atmospheric haze.',
    learnMoreHref: ROUTES.topic('new-horizons-kuiper'),
    learnMoreLabel: 'Pluto & Kuiper Belt',
  },
  {
    id: 'asteroids-comets',
    name: 'Asteroids, Comets & Meteoroids',
    group: 'small-bodies',
    groupLabel: 'Small Worlds',
    brief:
      'Leftover rocky, metallic, and icy building blocks from the birth of solar systems. Asteroids are mostly rock and metal, comets are icy travelers that sprout glowing tails near a star, and smaller fragments are meteoroids.',
    examples: 'Halley’s Comet, Vesta, Bennu, 67P/Churyumov–Gerasimenko',
    typicalScale: 'Millimeters – 530 km wide',
    standoutFact: 'A comet’s glowing gas and dust tail can stretch tens of millions of kilometers—and always points away from the Sun.',
    image: '/src/assets/images/topic_comet_asteroid_1796462243080.jpg',
    imageCaption: 'Icy comet releasing a glowing dust and ion tail as solar heat warms its nucleus.',
    learnMoreHref: ROUTES.topic('asteroids-comets'),
    learnMoreLabel: 'Small Bodies',
  },
  {
    id: 'nebulae',
    name: 'Nebulae',
    group: 'stars',
    groupLabel: 'Stars & Remnants',
    brief:
      'Enormous clouds of cosmic gas and interstellar dust spanning tens to hundreds of light-years. Star-forming nebulae act as nurseries where new stars ignite, while other nebulae are glowing shells left behind by dying stars.',
    examples: 'Orion Nebula, Pillars of Creation, Crab Nebula, Ring Nebula',
    typicalScale: '1 – 1,000+ light-years across',
    standoutFact: 'Even the densest nebula is still a cleaner vacuum than any laboratory chamber on Earth—just spread across trillions of kilometers.',
    image: '/src/assets/images/cinema_pillars_nebula_1796458271773.jpg',
    imageCaption: 'Towering pillars of cool molecular gas and dust sculpted by newborn stars.',
    learnMoreHref: ROUTES.topic('nebulae-star-formation'),
    learnMoreLabel: 'Star Nurseries',
  },
  {
    id: 'white-dwarfs',
    name: 'White Dwarfs',
    group: 'stars',
    groupLabel: 'Stars & Remnants',
    brief:
      'The dense, glowing carbon-oxygen ember left behind after a Sun-like star runs out of nuclear fuel and sheds its outer gas layers as a luminous planetary nebula.',
    examples: 'Sirius B, Procyon B, Ring Nebula Central Star',
    typicalScale: '~12,000 km wide (Earth-sized)',
    standoutFact: 'Packs nearly the full mass of our Sun into a sphere the size of Earth—one teaspoon would weigh around 5 tons.',
    image: '/src/assets/images/celestial_white_dwarf_1796480665243.jpg',
    imageCaption: 'Diamond-bright white dwarf illuminating its expanding turquoise and amber gas shell.',
    learnMoreHref: ROUTES.category('deep-universe'),
    learnMoreLabel: 'Deep Universe',
  },
  {
    id: 'neutron-stars',
    name: 'Neutron Stars & Pulsars',
    group: 'stars',
    groupLabel: 'Stars & Remnants',
    brief:
      'Ultra-compact cores crushed down during a massive star’s supernova explosion until protons and electrons merge into pure neutrons. Rapidly spinning ones that sweep radio or X-ray beams like cosmic lighthouses are called pulsars.',
    examples: 'Crab Pulsar, Vela Pulsar, PSR J1748-2446ad',
    typicalScale: '~20 km wide (city-sized)',
    standoutFact: 'Millisecond pulsars can spin over 700 times every single second while packing more mass than our entire Sun.',
    image: '/src/assets/images/celestial_pulsar_neutron_1796480661411.jpg',
    imageCaption: 'Magnetized neutron star pulsar sweeping twin luminous beams through deep space.',
    learnMoreHref: ROUTES.topic('chandra-xray-universe'),
    learnMoreLabel: 'X-Ray Astrophysics',
  },
  {
    id: 'black-holes',
    name: 'Black Holes',
    group: 'cosmic-giants',
    groupLabel: 'Cosmic Giants',
    brief:
      'Regions of spacetime where gravity is so extreme that nothing—not even light—can escape once it crosses the event horizon. They range from stellar-mass black holes to supermassive giants anchoring galaxy centers.',
    examples: 'Sagittarius A*, M87*, Cygnus X-1, TON 618',
    typicalScale: '30 km – 100+ billion km across',
    standoutFact: 'Time actually ticks slower near a black hole’s edge due to extreme gravitational warping of spacetime.',
    image: '/src/assets/images/universe_black_hole_1796457243957.jpg',
    imageCaption: 'Glowing magnetized plasma swirling around a supermassive black hole’s dark shadow.',
    learnMoreHref: ROUTES.topic('black-holes-relativity'),
    learnMoreLabel: 'Black Holes',
  },
  {
    id: 'galaxies',
    name: 'Galaxies & Galaxy Clusters',
    group: 'cosmic-giants',
    groupLabel: 'Cosmic Giants',
    brief:
      'Immense gravitationally bound islands containing millions to trillions of stars, gas, dust, and dark matter—shaped as spirals, ellipticals, or irregulars, and grouped together in giant clusters along the cosmic web.',
    examples: 'Milky Way, Andromeda (M31), Sombrero Galaxy, Virgo Cluster',
    typicalScale: '10,000 – 1,000,000+ light-years wide',
    standoutFact: 'Astronomers estimate there are roughly 2 trillion galaxies across the observable universe.',
    image: '/src/assets/images/cinema_spiral_galaxy_1796458274193.jpg',
    imageCaption: 'Grand-design spiral galaxy composed of hundreds of billions of stars and dust lanes.',
    learnMoreHref: ROUTES.topic('cosmology-dark-matter'),
    learnMoreLabel: 'Cosmic Structure',
  },
  {
    id: 'quasars',
    name: 'Quasars',
    group: 'cosmic-giants',
    groupLabel: 'Cosmic Giants',
    brief:
      'The brilliantly blazing cores of distant young galaxies powered by supermassive black holes actively devouring vast swirling disks of gas and firing twin relativistic energy jets across intergalactic space.',
    examples: '3C 273, J0529-4351, Markarian 231',
    typicalScale: 'Solar-system engine outshining 1,000 galaxies',
    standoutFact: 'A single quasar can shine trillions of times brighter than our Sun, making it visible from over 12 billion light-years away.',
    image: '/src/assets/images/celestial_quasar_jet_1796480664255.jpg',
    imageCaption: 'Active galactic nucleus launching twin blue-white relativistic jets from its glowing disk.',
    learnMoreHref: ROUTES.topic('event-horizon-array'),
    learnMoreLabel: 'Active Galactic Nuclei',
  },
];
