export type CategoryId =
  | 'missions'
  | 'solar-system'
  | 'deep-universe'
  | 'observatories'
  | 'human-spaceflight';

export interface SubTopicLink {
  id: string;
  label: string;
  summary: string;
}

export interface NavCategory {
  id: CategoryId;
  label: string;
  shortDescription: string;
  featuredImage: string;
  coordinateTag: string;
  subTopics: SubTopicLink[];
}

export interface SpecEntry {
  label: string;
  value: string;
  unit?: string;
}

export interface SpaceTopic {
  id: string;
  categoryId: CategoryId;
  categoryLabel: string;
  subTopicLabel: string;
  title: string;
  subtitle: string;
  date: string;
  readTime: string;
  image?: string;
  imageCaption?: string;
  diagramType?: 'orbit' | 'spectrum' | 'gravity' | 'trajectory' | 'telemetry';
  coordinates: string;
  featured?: boolean;
  leadParagraph: string;
  bodyParagraphs: string[];
  keyFindings: string[];
  specs: SpecEntry[];
  relatedIds: string[];
}

export interface CelestialBody {
  id: string;
  name: string;
  classification: string;
  orbitAu: number;
  orbitalPeriodDays: number;
  orbitalPeriodLabel: string;
  radiusKm: number;
  gravityMs2: number;
  meanTempC: number;
  escapeVelocityKms: number;
  moons: number;
  color: string;
  ringed?: boolean;
  summary: string;
  atmosphere: { gas: string; percent: number }[];
}

export interface SpaceEvent {
  id: string;
  date: string;
  windowUtc: string;
  title: string;
  category: 'Launch' | 'Celestial' | 'Milestone';
  agency: string;
  location: string;
  summary: string;
}

export interface GalleryPlate {
  id: string;
  title: string;
  subject: string;
  instrument: string;
  wavelength: string;
  coordinates: string;
  dateCaptured: string;
  image: string;
  description: string;
}

export const SPACE_IMAGES = {
  heroNebula: '/src/assets/images/hero_deep_nebula_1796457241776.jpg',
  marsRover: '/src/assets/images/mission_mars_rover_1796457242785.jpg',
  saturnRings: '/src/assets/images/solar_saturn_rings_1796457245926.jpg',
  blackHole: '/src/assets/images/universe_black_hole_1796457243957.jpg',
  orbitalStation: '/src/assets/images/human_orbital_station_1796457244489.jpg',
  deepTelescope: '/src/assets/images/observatory_deep_telescope_1796457244956.jpg',
  pillarsNebula: '/src/assets/images/cinema_pillars_nebula_1796458271773.jpg',
  apolloEarthrise: '/src/assets/images/cinema_apollo_earthrise_1796458272693.jpg',
  rocketLaunch: '/src/assets/images/cinema_rocket_launch_1796458273095.jpg',
  spiralGalaxy: '/src/assets/images/cinema_spiral_galaxy_1796458274193.jpg',
  jupiterStorms: '/src/assets/images/cinema_jupiter_storms_1796458274286.jpg',
  galaxyPrimarySpiral: '/src/assets/images/galaxy_primary_spiral_1796461513679.jpg',
  galaxyCompanionSpiral: '/src/assets/images/galaxy_companion_spiral_1796461516407.jpg',
  deepCosmicStarfield: '/src/assets/images/deep_cosmic_starfield_1796461516661.jpg',
  voyagerInterstellar: '/src/assets/images/topic_voyager_interstellar_1796462240642.jpg',
  oceanMoonEuropa: '/src/assets/images/topic_ocean_moon_europa_1796462242731.jpg',
  cometAsteroid: '/src/assets/images/topic_comet_asteroid_1796462243080.jpg',
  exoplanetHorizon: '/src/assets/images/topic_exoplanet_horizon_1796462243796.jpg',
  radioTelescopeArray: '/src/assets/images/topic_radio_telescope_array_1796462245227.jpg',
  astronautSpacewalk: '/src/assets/images/topic_astronaut_spacewalk_1796462245801.jpg',
  apolloLunarLanding: '/src/assets/images/mission_apollo_lunar_landing_1796463308946.jpg',
  parkerSolarProbe: '/src/assets/images/mission_parker_solar_probe_1796463310197.jpg',
  newHorizonsPluto: '/src/assets/images/mission_new_horizons_pluto_1796463310121.jpg',
  dawnOrbitSatellite: '/src/assets/images/chronicle_dawn_orbit_satellite_1796463311034.jpg',
  saturnVLaunch: '/src/assets/images/subtopic_saturn_v_launch_1796464239879.jpg',
  lunarBaseSouthPole: '/src/assets/images/subtopic_lunar_base_southpole_1796464253855.jpg',
  venusClouds: '/src/assets/images/subtopic_venus_mercury_surface_1796464241873.jpg',
  xraySupernovaRemnant: '/src/assets/images/subtopic_xray_supernova_remnant_1796464243218.jpg',
  gravitationalLensing: '/src/assets/images/subtopic_gravitational_lensing_1796464245364.jpg',
} as const;

export const NAV_CATEGORIES: NavCategory[] = [
  {
    id: 'missions',
    label: 'Missions',
    shortDescription: 'Apollo, Artemis, solar probes, planetary explorers, and interstellar spacecraft.',
    featuredImage: SPACE_IMAGES.apolloLunarLanding,
    coordinateTag: 'Sea of Tranquility · 0.67° N 23.47° E',
    subTopics: [
      {
        id: 'apollo-lunar-program',
        label: 'Apollo Program',
        summary: 'Historic Saturn V lunar landings, moonwalks, and 382 kg of lunar samples.',
      },
      {
        id: 'artemis-lunar-program',
        label: 'Artemis Program',
        summary: 'Sustained lunar south-pole exploration and deep-space staging.',
      },
      {
        id: 'voyager-interstellar',
        label: 'Voyager Interstellar',
        summary: 'Direct plasma measurements beyond the solar heliopause.',
      },
      {
        id: 'parker-solar-probe',
        label: 'Parker Solar Probe',
        summary: 'Flying inside the Sun’s outer corona at 692,000 km/h.',
      },
      {
        id: 'mars-sample-return',
        label: 'Mars Sample Return',
        summary: 'Core caching across Jezero delta sediments and orbital retrieval.',
      },
      {
        id: 'europa-clipper',
        label: 'Europa Clipper',
        summary: 'Ice-penetrating radar reconnaissance of Jupiter’s ocean moon.',
      },
    ],
  },
  {
    id: 'solar-system',
    label: 'Solar System',
    shortDescription: 'Terrestrial worlds, gas giants, icy moons, and outer deep-space expeditions.',
    featuredImage: SPACE_IMAGES.saturnRings,
    coordinateTag: 'Saturnian Plane · 9.58 AU',
    subTopics: [
      {
        id: 'cassini-huygens',
        label: 'Cassini–Huygens Mission',
        summary: 'Thirteen years orbiting Saturn and landing on Titan’s hazy plains.',
      },
      {
        id: 'new-horizons-kuiper',
        label: 'New Horizons & Pluto',
        summary: 'First close reconnaissance of Pluto’s nitrogen glaciers and the Kuiper Belt.',
      },
      {
        id: 'saturn-ring-dynamics',
        label: 'Gas & Ice Giants',
        summary: 'Ring resonance physics and deep atmospheric jet streams.',
      },
      {
        id: 'inner-rocky-worlds',
        label: 'Inner Rocky Worlds',
        summary: 'Volcanic resurfacing on Venus, Mercury’s core, and Martian history.',
      },
      {
        id: 'ocean-worlds',
        label: 'Moons & Ocean Worlds',
        summary: 'Subsurface liquid oceans on Europa, Enceladus, and Titan.',
      },
      {
        id: 'asteroids-comets',
        label: 'Asteroids & Comets',
        summary: 'Carbonaceous remnants and planetary defense deflection science.',
      },
    ],
  },
  {
    id: 'deep-universe',
    label: 'Deep Universe',
    shortDescription: 'Relativistic black holes, star-forming nebulae, exoplanets, and dark cosmos.',
    featuredImage: SPACE_IMAGES.blackHole,
    coordinateTag: 'M87* · RA 12h 30m 49s',
    subTopics: [
      {
        id: 'black-holes-relativity',
        label: 'Black Holes & Relativity',
        summary: 'Photon rings, event horizon shadows, and gravitational waves.',
      },
      {
        id: 'nebulae-star-formation',
        label: 'Nebulae & Star Nurseries',
        summary: 'Molecular dust pillars sculpted by ultraviolet stellar winds.',
      },
      {
        id: 'exoplanets-habitability',
        label: 'Exoplanets & Atmospheres',
        summary: 'Transmission spectroscopy of temperate rocky worlds.',
      },
      {
        id: 'cosmology-dark-matter',
        label: 'Cosmology & Dark Matter',
        summary: 'Large-scale filament structure and early-universe inflation.',
      },
      {
        id: 'euclid-dark-universe',
        label: 'Euclid Deep-Space Survey',
        summary: 'L2 wide-field mission mapping ten billion years of cosmic expansion.',
      },
    ],
  },
  {
    id: 'observatories',
    label: 'Observatories',
    shortDescription: 'Spaceborne mirrors at L2, stellar mappers, radio arrays, and X-ray eyes.',
    featuredImage: SPACE_IMAGES.deepTelescope,
    coordinateTag: 'Sun–Earth L2 · 1.5M km',
    subTopics: [
      {
        id: 'webb-infrared-observatory',
        label: 'Webb Infrared Telescope',
        summary: 'Cryogenic segmented optics peering into redshifted galaxies.',
      },
      {
        id: 'hubble-ultraviolet-archive',
        label: 'Hubble Legacy Archive',
        summary: 'Three decades of visible and ultraviolet deep-field surveys.',
      },
      {
        id: 'gaia-astrometry-mission',
        label: 'Gaia Star Cartographer',
        summary: 'Precision 3D astrometry of 1.8 billion Milky Way stars at L2.',
      },
      {
        id: 'event-horizon-array',
        label: 'Very Long Baseline Arrays',
        summary: 'Earth-sized millimeter interferometry resolving galactic nuclei.',
      },
      {
        id: 'chandra-xray-universe',
        label: 'Chandra X-Ray Observatory',
        summary: 'Mapping superheated cluster gas and neutron star mergers.',
      },
    ],
  },
  {
    id: 'human-spaceflight',
    label: 'Human Spaceflight',
    shortDescription: 'Apollo & Artemis crewed expeditions, orbital stations, EVA suits, and heavy lift.',
    featuredImage: SPACE_IMAGES.orbitalStation,
    coordinateTag: 'LEO · 408 km · 51.6° Incl.',
    subTopics: [
      {
        id: 'apollo-crewed-moonwalks',
        label: 'Apollo Moonwalks & Saturn V',
        summary: 'Twelve astronauts traversing lunar highlands in three-stage heavy rockets.',
      },
      {
        id: 'artemis-crewed-landers',
        label: 'Artemis Crewed Landings',
        summary: 'Orion deep-space capsules and human landing systems for the lunar south pole.',
      },
      {
        id: 'international-space-station',
        label: 'Orbital Laboratories',
        summary: 'Microgravity life science and continuous orbital habitation.',
      },
      {
        id: 'lunar-gateway-habitat',
        label: 'Lunar Gateway Habitat',
        summary: 'Near-rectilinear halo orbit staging for crewed surface sorties.',
      },
      {
        id: 'spacesuits-life-support',
        label: 'Life Support & EVA Suits',
        summary: 'Closed-loop oxygen recovery and lunar regolith dust mitigation.',
      },
      {
        id: 'orbital-launch-vehicles',
        label: 'Heavy Launch Vehicles',
        summary: 'Reusable methane-oxygen propulsion and orbital propellant transfer.',
      },
    ],
  },
];

export const SPACE_TOPICS: SpaceTopic[] = [
  {
    id: 'apollo-lunar-program',
    categoryId: 'missions',
    categoryLabel: 'Missions',
    subTopicLabel: 'Apollo Program',
    title: 'Apollo: Six crewed lunar landings and the dawn of planetary geology',
    subtitle: 'From Apollo 8’s Earthrise to Apollo 17’s Taurus-Littrow valley, humanity crossed 384,000 kilometers of space.',
    date: '1961 – 1972 Archive',
    readTime: '6 min read',
    image: SPACE_IMAGES.apolloLunarLanding,
    imageCaption: 'Apollo lunar excursion module resting on dusty cratered regolith beneath Earth in a pitch-black sky.',
    diagramType: 'trajectory',
    coordinates: '0.67° N · 23.47° E · Mare Tranquillitatis',
    featured: true,
    leadParagraph:
      'Between 1968 and 1972, the Apollo program sent twenty-four astronauts to lunar distance and landed twelve explorers across six contrasting maria and highland sites. Powered by the 111-meter Saturn V heavy-lift rocket and guided by real-time digital flight computers, Apollo proved lunar orbit rendezvous and returned 382 kilograms of pristine lunar rock and core samples.',
    bodyParagraphs: [
      'Beyond the engineering triumph of Apollo 11 at Sea of Tranquility, the later J-missions—Apollo 15, 16, and 17—transformed the Moon into an active field geology laboratory. Astronauts drove electric Lunar Roving Vehicles up to 35 kilometers across rilles and craters, deployed passive seismic networks, and placed laser retroreflectors still pinged from Earth today.',
      'Radiometric dating of Apollo samples anchored the impact crater chronology used across the entire Solar System, revealing the Moon’s violent giant-impact origin and ancient global magma ocean.',
    ],
    keyFindings: [
      'Returned 382 kg of lunar basalt, anorthosite highlands, and deep drill cores across six landing sites.',
      'Apollo laser retroreflectors confirmed the Moon recedes from Earth by 3.8 centimeters per year.',
      'Pioneered integrated-circuit guidance computers, fuel cells, and closed-loop telemetry now standard in aerospace.',
    ],
    specs: [
      { label: 'Crewed Landings', value: '6', unit: 'Apollo 11–17' },
      { label: 'Saturn V Thrust', value: '34.5', unit: 'MN liftoff' },
      { label: 'Samples Returned', value: '382', unit: 'kg regolith' },
      { label: 'Max Surface Stay', value: '75.0', unit: 'hours (A-17)' },
    ],
    relatedIds: ['artemis-lunar-program', 'apollo-crewed-moonwalks', 'lunar-gateway-habitat'],
  },
  {
    id: 'parker-solar-probe',
    categoryId: 'missions',
    categoryLabel: 'Missions',
    subTopicLabel: 'Parker Solar Probe',
    title: 'Touching the Sun: Flying through the million-degree solar corona',
    subtitle: 'Repeated Venus gravity assists plunge an armored spacecraft closer to our star than any vessel in history.',
    date: 'Deep Space Active',
    readTime: '5 min read',
    image: SPACE_IMAGES.parkerSolarProbe,
    imageCaption: 'Thermal-shielded solar spacecraft sweeping past incandescent coronal plasma loops near perihelion.',
    diagramType: 'orbit',
    coordinates: '0.046 AU · 6.1M km Perihelion',
    leadParagraph:
      'Launched in 2018 to solve two sixty-year mysteries of solar physics—why the Sun’s outer corona burns hundreds of times hotter than its visible surface and what accelerates the supersonic solar wind—Parker Solar Probe dives directly inside the Alfvén critical surface where solar plasma breaks free of the Sun’s magnetic field.',
    bodyParagraphs: [
      'A 11.4-centimeter-thick carbon-composite Thermal Protection System withstands 1,400 °C of direct solar radiance while keeping the scientific payload behind it at comfortable room temperature. Using seven precision flybys of Venus to shed orbital energy, the probe reaches peak perihelion speeds exceeding 692,000 kilometers per hour.',
      'In-situ magnetic field and particle instruments have already discovered sudden S-shaped magnetic reversals—dubbed switchbacks—that channel vast kinetic energy directly into the fast solar wind.',
    ],
    keyFindings: [
      'Became the first spacecraft to cross the Alfvén critical boundary and sample coronal plasma directly.',
      'Discovered magnetic switchbacks originating near supergranulation funnels on the solar photosphere.',
      'Achieved 692,000 km/h (0.064% the speed of light), the fastest human-engineered object ever built.',
    ],
    specs: [
      { label: 'Closest Approach', value: '6.1', unit: 'million km' },
      { label: 'Peak Velocity', value: '692,000', unit: 'km/h' },
      { label: 'Shield Temp.', value: '1,370', unit: '°C face' },
      { label: 'Venus Assists', value: '7', unit: 'gravity passes' },
    ],
    relatedIds: ['voyager-interstellar', 'inner-rocky-worlds', 'europa-clipper'],
  },
  {
    id: 'cassini-huygens',
    categoryId: 'solar-system',
    categoryLabel: 'Solar System',
    subTopicLabel: 'Cassini–Huygens Mission',
    title: 'Cassini–Huygens: Thirteen years unveiling Saturn, Titan, and Enceladus',
    subtitle: 'A flagship deep-space orbiter and atmospheric lander that rewrote outer Solar System ocean science.',
    date: '1997 – 2017 Deep Space',
    readTime: '6 min read',
    image: SPACE_IMAGES.saturnRings,
    imageCaption: 'Crescent Saturn illuminated from behind showing icy ring divisions studied across 294 Cassini orbits.',
    diagramType: 'orbit',
    coordinates: '9.58 AU · Saturnian System',
    leadParagraph:
      'A landmark joint mission of NASA, ESA, and the Italian Space Agency, Cassini–Huygens journeyed seven years across the Solar System to spend thirteen transformative years studying Saturn’s rings, magnetosphere, and retinue of icy moons before concluding with a deliberate plunge between the planet and its innermost rings.',
    bodyParagraphs: [
      'In January 2005, the European Huygens probe parachuted through Titan’s dense orange nitrogen haze to perform the most distant landing in human history, photographing rounded water-ice cobbles sculpted by liquid methane rivers and seas.',
      'Months later, Cassini detected towering water-ice and organic plumes erupting from Enceladus’s south pole, revealing a global subsurface ocean warmed by hydrothermal vents.',
    ],
    keyFindings: [
      'Huygens executed the first outer-Solar-System surface landing on Saturn’s moon Titan.',
      'Discovered Enceladus’s south-polar cryovolcanic geysers containing molecular hydrogen and organics.',
      'Mapped Saturn’s persistent hexagonal north-polar jet stream and ring-moon propeller wakes.',
    ],
    specs: [
      { label: 'Saturn Orbits', value: '294', unit: 'revolutions' },
      { label: 'Titan Landing', value: '1.2', unit: 'billion km away' },
      { label: 'Images Returned', value: '453,048', unit: 'frames' },
      { label: 'Mission Span', value: '20', unit: 'years total' },
    ],
    relatedIds: ['saturn-ring-dynamics', 'ocean-worlds', 'new-horizons-kuiper'],
  },
  {
    id: 'new-horizons-kuiper',
    categoryId: 'solar-system',
    categoryLabel: 'Solar System',
    subTopicLabel: 'New Horizons & Pluto',
    title: 'New Horizons: Completing humanity’s reconnaissance to Pluto and the Kuiper Belt',
    subtitle: 'A high-speed flyby uncovered convecting nitrogen glaciers, water-ice mountains, and ancient planetesimals.',
    date: 'Deep Space Active',
    readTime: '5 min read',
    image: SPACE_IMAGES.newHorizonsPluto,
    imageCaption: 'Pluto’s heart-shaped Sputnik Planitia nitrogen glacier basin rimmed by tenuous blue atmospheric haze.',
    diagramType: 'trajectory',
    coordinates: '60+ AU · Kuiper Belt',
    leadParagraph:
      'Departing Earth at 58,500 kilometers per hour in 2006, New Horizons crossed the orbit of the Moon in nine hours and raced nearly five billion kilometers to reach the Pluto–Charon system in July 2015—revealing a geologically alive ice world far richer than anyone predicted.',
    bodyParagraphs: [
      'Instead of an inert, heavily cratered snowball, New Horizons photographed Sputnik Planitia: a 1,000-kilometer-wide basin of actively convecting solid nitrogen glaciers bordered by 3,500-meter jagged water-ice mountains and wrapped in multi-layered blue hydrocarbon haze.',
      'On New Year’s Day 2019, the spacecraft executed the farthest planetary flyby ever attempted past contact-binary Kuiper Belt object Arrokoth (486958), preserving an untouched building block from the dawn of the Solar System.',
    ],
    keyFindings: [
      'Revealed active glacial convection and possible cryovolcanism across Pluto’s young surface.',
      'Imaged Arrokoth at 6.6 billion km, proving gentle pebble-cloud accretion built early planetesimals.',
      'Continues measuring outer heliospheric dust and cosmic optical background beyond 60 AU.',
    ],
    specs: [
      { label: 'Pluto Flyby Dist.', value: '12,500', unit: 'km altitude' },
      { label: 'Current Distance', value: '60+', unit: 'AU from Sun' },
      { label: 'Launch Speed', value: '16.26', unit: 'km/s C3 record' },
      { label: 'Arrokoth Flyby', value: '43.4', unit: 'AU' },
    ],
    relatedIds: ['voyager-interstellar', 'cassini-huygens', 'asteroids-comets'],
  },
  {
    id: 'euclid-dark-universe',
    categoryId: 'deep-universe',
    categoryLabel: 'Deep Universe',
    subTopicLabel: 'Euclid Deep-Space Survey',
    title: 'Euclid: Charting the invisible architecture of dark matter and dark energy',
    subtitle: 'An L2 space telescope imaging a third of the extragalactic sky in sharp visible and near-infrared light.',
    date: 'Deep Space Active',
    readTime: '5 min read',
    image: SPACE_IMAGES.galaxyCompanionSpiral,
    imageCaption: 'High-resolution extragalactic spiral survey showcasing gravitational lensing targets across deep space.',
    diagramType: 'gravity',
    coordinates: 'Sun–Earth L2 · 1.5M km',
    leadParagraph:
      'Stationed 1.5 million kilometers from Earth at the Sun–Earth L2 point, ESA’s Euclid space telescope complements narrow-field observatories like Webb by surveying 14,000 square degrees of sky—capturing crisp shapes and redshifts for over 1.5 billion galaxies spanning ten billion years of cosmic history.',
    bodyParagraphs: [
      'By measuring subtle weak gravitational lensing distortions imposed on distant galaxy shapes by intervening invisible mass, Euclid constructs a precision 3D tomographic atlas of the dark matter cosmic web.',
      'Combined with baryon acoustic oscillation clustering measurements, the dataset directly tests whether dark energy is a rigid cosmological constant or a dynamically evolving field.',
    ],
    keyFindings: [
      'Delivers space-grade sharpness across a field of view more than 100 times larger than Hubble.',
      'Maps dark matter halos and galaxy cluster mergers across 10 billion light-years of lookback time.',
      'Simultaneously uncovers free-floating rogue planets and ultra-faint dwarf galaxies in the local cosmos.',
    ],
    specs: [
      { label: 'Sky Coverage', value: '14,000', unit: 'sq. degrees' },
      { label: 'Galaxies Mapped', value: '1.5', unit: 'billion+' },
      { label: 'Mirror Diameter', value: '1.2', unit: 'm SiC' },
      { label: 'Orbit Station', value: 'L2', unit: '1.5M km' },
    ],
    relatedIds: ['cosmology-dark-matter', 'webb-infrared-observatory', 'gaia-astrometry-mission'],
  },
  {
    id: 'gaia-astrometry-mission',
    categoryId: 'observatories',
    categoryLabel: 'Observatories',
    subTopicLabel: 'Gaia Star Cartographer',
    title: 'Gaia: Building the most precise 3D dynamic map of our Milky Way',
    subtitle: 'Micro-arcsecond astrometry tracks positions, velocities, and chemistry of nearly two billion stars.',
    date: 'Observatory Archive',
    readTime: '5 min read',
    image: SPACE_IMAGES.deepCosmicStarfield,
    imageCaption: 'Deep stellar field illustrating pinpoint astrometric targets measured to micro-arcsecond precision.',
    diagramType: 'telemetry',
    coordinates: 'Sun–Earth L2 · All-Sky Scan',
    leadParagraph:
      'Spinning slowly at Sun–Earth L2 with twin telescopes feeding a billion-pixel focal plane, ESA’s Gaia mission measured the positions, distances, proper motions, and radial velocities of over 1.8 billion stars—transforming our static view of the Milky Way into a living four-dimensional dynamical movie.',
    bodyParagraphs: [
      'Gaia’s precision astrometry uncovered ancient galactic archaeology: streams of stars torn from smaller galaxies like Gaia-Enceladus that collided and merged with our infant Milky Way ten billion years ago.',
      'The catalog also pinpointed dormant stellar-mass black holes (including Gaia BH3), tens of thousands of binary stars, and precision orbits for over 150,000 Solar System asteroids.',
    ],
    keyFindings: [
      'Catalogued 1.8+ billion stars with parallax accuracy down to 20 micro-arcseconds.',
      'Revealed phase-space ripples in the Milky Way disk triggered by past dwarf galaxy encounters.',
      'Identified the most massive known stellar-origin black hole in the Milky Way (Gaia BH3, 33 solar masses).',
    ],
    specs: [
      { label: 'Stars Catalogued', value: '1.8', unit: 'billion' },
      { label: 'Focal Plane', value: '1.0', unit: 'gigapixel' },
      { label: 'Astrometric Prec.', value: '20', unit: 'μas' },
      { label: 'Asteroids Tracked', value: '156k', unit: 'orbits' },
    ],
    relatedIds: ['euclid-dark-universe', 'webb-infrared-observatory', 'hubble-ultraviolet-archive'],
  },
  {
    id: 'apollo-crewed-moonwalks',
    categoryId: 'human-spaceflight',
    categoryLabel: 'Human Spaceflight',
    subTopicLabel: 'Apollo Moonwalks & Saturn V',
    title: 'Humanity’s first footsteps on another world: Apollo EVA & Saturn V',
    subtitle: 'How three-stage cryogenic rocketry and portable life-support packs enabled 80 hours of lunar exploration.',
    date: '1969 – 1972 Milestone',
    readTime: '5 min read',
    image: SPACE_IMAGES.saturnVLaunch,
    imageCaption: 'Super-heavy three-stage Saturn V lunar rocket lifting off in sunlit morning exhaust plumes.',
    diagramType: 'telemetry',
    coordinates: 'Six Lunar Landing Sites',
    leadParagraph:
      'Sending crews safely to the Moon and returning them through a 40,000 km/h atmospheric reentry demanded unprecedented systems engineering across propulsion, life support, and human factors. Every Apollo Saturn V burned 2,500 metric tons of propellant in eleven minutes to inject the Command, Service, and Lunar Modules onto a translunar trajectory.',
    bodyParagraphs: [
      'Inside custom-tailored A7L pressure suits with liquid-cooled undergarments, twelve moonwalkers conducted 14 surface extravehicular excursions totaling over 80 hours—testing human biomechanics in 1/6th gravity and demonstrating that human judgment on another world dramatically amplifies scientific return.',
      'Every operational lesson learned during Apollo directly informs modern Artemis crew procedures, thermal protection, and deep-space medical resilience.',
    ],
    keyFindings: [
      'Twelve astronauts walked on the Moon across Apollo 11, 12, 14, 15, 16, and 17.',
      'Over 80 hours of lunar surface EVAs and 90+ km driven on electric Lunar Roving Vehicles.',
      'Zero loss of crew during flight across all nine crewed translunar missions.',
    ],
    specs: [
      { label: 'Moonwalkers', value: '12', unit: 'astronauts' },
      { label: 'Total Lunar EVA', value: '80.6', unit: 'hours' },
      { label: 'Reentry Speed', value: '39,897', unit: 'km/h' },
      { label: 'Rover Distance', value: '90.8', unit: 'km driven' },
    ],
    relatedIds: ['apollo-lunar-program', 'artemis-crewed-landers', 'spacesuits-life-support'],
  },
  {
    id: 'artemis-crewed-landers',
    categoryId: 'human-spaceflight',
    categoryLabel: 'Human Spaceflight',
    subTopicLabel: 'Artemis Crewed Landings',
    title: 'Artemis crewed architecture: Orion, Gateway, and sustainable lunar bases',
    subtitle: 'Returning diverse international crews to the Moon’s sunlit south-polar ridges as a proving ground for Mars.',
    date: '2022 – 2030s Program',
    readTime: '5 min read',
    image: SPACE_IMAGES.apolloEarthrise,
    imageCaption: 'Cislunar perspective of Earth rising above the heavily cratered lunar horizon.',
    diagramType: 'orbit',
    coordinates: 'Lunar South Pole · 84°–90° S',
    leadParagraph:
      'Whereas Apollo proved humanity could reach the Moon for brief equatorial sorties, Artemis builds permanent cislunar infrastructure. Combining the Space Launch System, the deep-space Orion crew capsule, commercial Human Landing Systems, and the international Lunar Gateway, Artemis targets permanently shadowed craters near the lunar south pole.',
    bodyParagraphs: [
      'Following Artemis I’s 25.5-day uncrewed distant retrograde test flight, Artemis II carries four astronauts around the Moon—traveling farther from Earth than any crew in history—before Artemis III returns humans to the lunar surface for week-long polar expeditions.',
      'Harvesting water ice trapped in polar craters for breathing oxygen, drinking water, and cryogenic rocket propellant establishes the operational blueprint for crewed expeditions to Mars.',
    ],
    keyFindings: [
      'Artemis I validated Orion’s high-energy skip-entry heat shield at 40,000 km/h return velocity.',
      'Targets south-pole ridges with near-continuous solar illumination adjacent to water-ice cold traps.',
      'Integrates pressurized lunar terrain vehicles and international surface habitation modules.',
    ],
    specs: [
      { label: 'Crew Capacity', value: '4', unit: 'astronauts' },
      { label: 'Target Region', value: 'South Pole', unit: '84°–90° S' },
      { label: 'SLS Liftoff', value: '39.1', unit: 'MN thrust' },
      { label: 'Mission Goal', value: 'Sustained', unit: 'Base Camp' },
    ],
    relatedIds: ['artemis-lunar-program', 'lunar-gateway-habitat', 'apollo-crewed-moonwalks'],
  },
  {
    id: 'nebulae-star-formation',
    categoryId: 'deep-universe',
    categoryLabel: 'Deep Universe',
    subTopicLabel: 'Nebulae & Star Nurseries',
    title: 'Mapping the first billion years of star-forming nebulae',
    subtitle: 'Infrared spectroscopy reveals protostellar outflows carved inside dense molecular dust cliffs.',
    date: 'December 2026',
    readTime: '6 min read',
    image: SPACE_IMAGES.heroNebula,
    imageCaption: 'Near-infrared mosaic revealing ionized hydrogen ridges and embedded protostars behind dense interstellar dust.',
    coordinates: 'RA 10h 45m 08s · Dec -59° 52′',
    featured: true,
    leadParagraph:
      'Giant molecular clouds serve as the primary cradles of stellar birth across spiral galaxies. Using mid- and near-infrared cameras operating below 40 Kelvin, astronomers now penetrate opaque silicate dust curtains that completely blocked visible-light telescopes for a century.',
    bodyParagraphs: [
      'Inside star-forming cliffs like NGC 3324 and the Carina complex, intense ultraviolet radiation from newborn O-type stars erodes the surrounding molecular wall. This photoionization front compresses pockets of cold hydrogen gas just ahead of the shock boundary, triggering secondary generations of lower-mass stars and protoplanetary disks.',
      'High-resolution spectral slices trace polycyclic aromatic hydrocarbons, carbon monoxide ice, and water vapor settling into fledgling planetary zones within two million years of stellar ignition. Measuring the ratios of heavy elements in these disks anchors our models of how rocky terrestrial planets assemble around Sun-like stars.',
    ],
    keyFindings: [
      'Infrared imaging resolves protostellar jets spanning 1.4 light-years within previously opaque dust pillars.',
      'Crystalline water ice detected inside protoplanetary midplanes as close as 3.2 AU from nascent stars.',
      'Stellar feedback winds clear surrounding natal envelopes within 4 to 6 million years.',
    ],
    specs: [
      { label: 'Distance', value: '7,600', unit: 'light-years' },
      { label: 'Wavelength Band', value: '0.9 – 4.7', unit: 'μm' },
      { label: 'Cloud Mass', value: '1.2 × 10⁵', unit: 'M☉' },
      { label: 'Dust Temperature', value: '28', unit: 'K' },
    ],
    relatedIds: ['webb-infrared-observatory', 'black-holes-relativity', 'exoplanets-habitability'],
  },
  {
    id: 'mars-sample-return',
    categoryId: 'missions',
    categoryLabel: 'Missions',
    subTopicLabel: 'Mars Sample Return',
    title: 'Traversing ancient river deltas in Jezero Crater',
    subtitle: 'Six-wheeled planetary rovers core layered mudstones deposited when liquid water flowed across Mars.',
    date: 'November 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.marsRover,
    imageCaption: 'Autonomous geological traverse across iron-oxide canyon strata near the western Jezero delta rim.',
    coordinates: '18.38° N · 77.58° E',
    featured: true,
    leadParagraph:
      'More than 3.5 billion years ago, a branching river channel breached the western rim of Jezero Crater and emptied into a standing lake 45 kilometers wide. Fine-grained carbonate and clay sediments settled at the lakebed—minerals renowned on Earth for preserving microscopic biosignatures over geological timescales.',
    bodyParagraphs: [
      'Equipped with an articulated coring drill, ultraviolet Raman spectrometers, and ground-penetrating radar, surface rovers have sealed titanium tubes containing both igneous basalts—which provide absolute radiometric clock dates—and organic-bearing sedimentary mudstones.',
      'Retrieving those hermetically sealed cores to terrestrial laboratories enables isotopic analyses at parts-per-billion precision, far exceeding the mass and power limits of any instrument package capable of landing on the Martian surface.',
    ],
    keyFindings: [
      '26 hermetically sealed rock, regolith, and atmospheric cores archived for orbital retrieval.',
      'Subsurface radar confirms inclined deltaic foreset beds extending 18 meters below the crater floor.',
      'Hydrated sulfates and magnesium carbonates point to multiple neutral-pH aqueous episodes.',
    ],
    specs: [
      { label: 'Rover Mass', value: '1,025', unit: 'kg' },
      { label: 'Power Output', value: '110', unit: 'W MMRTG' },
      { label: 'Signal Delay', value: '4.3 – 22.4', unit: 'min' },
      { label: 'Core Diameter', value: '13.0', unit: 'mm' },
    ],
    relatedIds: ['inner-rocky-worlds', 'europa-clipper', 'artemis-lunar-program'],
  },
  {
    id: 'saturn-ring-dynamics',
    categoryId: 'solar-system',
    categoryLabel: 'Solar System',
    subTopicLabel: 'Gas & Ice Giants',
    title: 'Orbital resonance and the crystalline geometry of Saturn’s rings',
    subtitle: 'How shepherd moons sculpt a 282,000-kilometer sheet of water ice barely ten meters thick.',
    date: 'October 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.saturnRings,
    imageCaption: 'Three-quarter crescent geometry highlighting the Cassini Division and razor-sharp shadow bands across Saturn’s troposphere.',
    coordinates: '9.58 AU · 26.7° Axial Tilt',
    featured: true,
    leadParagraph:
      'Saturn’s main ring system spans nearly three-quarters the distance between Earth and the Moon, yet its vertical thickness averages just ten meters across most of the A, B, and C rings. Composed of over 99 percent pure crystalline water ice, the rings behave as a miniature astrophysical disk governed by the same density waves that shape spiral galaxies.',
    bodyParagraphs: [
      'Gravitational resonances with exterior moons such as Mimas clear sweeping voids like the 4,800-kilometer Cassini Division, where ring particles complete exactly two orbits for every single orbit of Mimas. Embedded moonlets like Daphnis and Pan carve narrower gaps while exciting vertical ripples along the edges.',
      'Precision gravity measurements taken during final proximal orbits established that the rings are surprisingly young—likely formed between 100 and 200 million years ago from the tidal disruption of an icy progenitor moon—and are slowly raining water molecules down onto Saturn’s upper atmosphere.',
    ],
    keyFindings: [
      'Total ring mass equals roughly 41% of the mass of Saturn’s icy moon Mimas.',
      'Spiral density waves provide an internal seismograph measuring Saturn’s diffuse core boundary.',
      'Ring rain depletes equatorial water ice at an estimated 430 to 2,800 kg per second.',
    ],
    specs: [
      { label: 'Main Ring Span', value: '282,000', unit: 'km' },
      { label: 'Mean Thickness', value: '10', unit: 'm' },
      { label: 'Orbital Period', value: '29.45', unit: 'years' },
      { label: 'Confirmed Moons', value: '146', unit: 'bodies' },
    ],
    relatedIds: ['ocean-worlds', 'europa-clipper', 'voyager-interstellar'],
  },
  {
    id: 'black-holes-relativity',
    categoryId: 'deep-universe',
    categoryLabel: 'Deep Universe',
    subTopicLabel: 'Black Holes & Relativity',
    title: 'Inside the photon ring of supermassive black holes',
    subtitle: 'Gravitational lensing bends magnetized plasma light around the event horizon shadow.',
    date: 'November 2026',
    readTime: '7 min read',
    image: SPACE_IMAGES.blackHole,
    imageCaption: 'Relativistic accretion flow showing Doppler-beamed asymmetry and the thin secondary lensed photon ring.',
    coordinates: 'Sagittarius A* · 26,670 ly',
    featured: true,
    leadParagraph:
      'Near the event horizon of a supermassive black hole, spacetime curvature grows so steep that photons themselves can orbit the singularity before escaping toward Earth. This unstable photon sphere creates a razor-thin luminous ring whose diameter depends purely on the black hole’s mass and spin rather than the messy astrophysics of the surrounding gas.',
    bodyParagraphs: [
      'Matter spiraling inward forms a magnetized accretion disk heated to billions of Kelvin. Because gas on the approaching side moves at a substantial fraction of the speed of light toward the observer, relativistic Doppler beaming makes one limb appear dramatically brighter than the receding half.',
      'By correlating atomic-clock-stamped millimeter waves from radio dishes across four continents, astronomers directly test Einstein’s general relativity in the strongest gravitational fields accessible in nature, while also probing how spinning black holes launch relativistic jets spanning thousands of light-years.',
    ],
    keyFindings: [
      'Shadow diameter of M87* matches Kerr metric predictions to within 6% uncertainty.',
      'Polarized synchrotron emission maps helical magnetic fields threading the inner accretion boundary.',
      'Sagittarius A* completes an inner-disk orbital cycle in roughly 4 to 30 minutes.',
    ],
    specs: [
      { label: 'M87* Mass', value: '6.5 × 10⁹', unit: 'M☉' },
      { label: 'Sgr A* Mass', value: '4.15 × 10⁶', unit: 'M☉' },
      { label: 'Schwarzschild R.', value: '12.3M', unit: 'km (Sgr A*)' },
      { label: 'Observing Band', value: '230 / 345', unit: 'GHz' },
    ],
    relatedIds: ['event-horizon-array', 'cosmology-dark-matter', 'chandra-xray-universe'],
  },
  {
    id: 'webb-infrared-observatory',
    categoryId: 'observatories',
    categoryLabel: 'Observatories',
    subTopicLabel: 'Infrared Space Telescopes',
    title: 'Segmented gold optics operating in deep cryogenic shadow',
    subtitle: 'Eighteen beryllium mirror panels aligned to nanometers at the Sun–Earth L2 Lagrange point.',
    date: 'December 2026',
    readTime: '6 min read',
    image: SPACE_IMAGES.deepTelescope,
    imageCaption: 'Hexagonal gold-coated beryllium primary mirror shielded from solar radiation by a five-layer Kapton membrane.',
    coordinates: 'Sun–Earth L2 · 1,500,000 km',
    featured: true,
    leadParagraph:
      'Observing galaxies whose light has stretched across 13.4 billion years of cosmic expansion requires a telescope cold enough not to blind itself with its own thermal glow. Stationed 1.5 million kilometers beyond Earth’s night side, a five-layer tennis-court-sized sunshield drops the optical assembly from 383 K on the sunward face down to 39 K in permanent shadow.',
    bodyParagraphs: [
      'Each of the 18 hexagonal primary mirror segments is milled from lightweight beryllium and coated with a 100-nanometer layer of vapor-deposited gold optimized for infrared reflectivity. Seven micro-actuators behind every segment adjust tip, tilt, piston, and radius of curvature to a fraction of a wavelength.',
      'This diffraction-limited optical stability enables direct atmospheric spectroscopy of transiting exoplanets and uncovers unexpectedly mature, luminous galaxies assembling less than 300 million years after the Big Bang.',
    ],
    keyFindings: [
      'Optical wavefront error routinely maintained better than 60 nanometers RMS.',
      'Spectroscopically confirmed galaxies beyond redshift z = 14.',
      'Propellant reserves from precision launch injection support over 20 years of operations.',
    ],
    specs: [
      { label: 'Primary Aperture', value: '6.5', unit: 'm' },
      { label: 'Mirror Segments', value: '18', unit: 'hex panels' },
      { label: 'Cold Side Temp', value: '39', unit: 'K (-234 °C)' },
      { label: 'Halo Orbit Period', value: '180', unit: 'days' },
    ],
    relatedIds: ['nebulae-star-formation', 'hubble-ultraviolet-archive', 'exoplanets-habitability'],
  },
  {
    id: 'international-space-station',
    categoryId: 'human-spaceflight',
    categoryLabel: 'Human Spaceflight',
    subTopicLabel: 'Orbital Laboratories',
    title: 'Continuous human research in low-Earth microgravity',
    subtitle: 'Pressurized modular habitats orbiting Earth every 92.6 minutes serve as a testbed for deep-space life support.',
    date: 'December 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.orbitalStation,
    imageCaption: 'Modular pressurized laboratories and photovoltaic arrays passing above Earth’s sunlit tropospheric cloud deck.',
    coordinates: 'LEO · 408 km Altitude · 51.6°',
    featured: true,
    leadParagraph:
      'Sweeping around Earth at 7.66 kilometers per second, orbital research stations remain humanity’s only permanently crewed laboratories in true free-fall. Every day, crews experience 16 orbital sunrises while running investigations in protein crystal growth, cold-atom quantum physics, fluid combustion, and human cardiovascular adaptation.',
    bodyParagraphs: [
      'Equally vital is closed-loop environmental engineering. Modern water recovery systems reclaim over 98 percent of humidity condensate and wastewater, directly validating the life-support reliability required for multi-year transit missions to Mars where emergency resupply is impossible.',
      'As commercial free-flying stations prepare to succeed legacy modules over the coming decade, international standards for docking adapters, power buses, and radiation dosimetry ensure uninterrupted orbital science.',
    ],
    keyFindings: [
      'Water recovery efficiency exceeded 98% across sustained multi-crew expeditions.',
      'Over 3,700 peer-reviewed microgravity investigations conducted by researchers from 108 countries.',
      'Roll-out solar array upgrades boosted available research bus power by more than 30%.',
    ],
    specs: [
      { label: 'Pressurized Volume', value: '916', unit: 'm³' },
      { label: 'Truss Span', value: '109', unit: 'm' },
      { label: 'Orbital Speed', value: '27,576', unit: 'km/h' },
      { label: 'Orbital Period', value: '92.68', unit: 'min' },
    ],
    relatedIds: ['lunar-gateway-habitat', 'spacesuits-life-support', 'orbital-launch-vehicles'],
  },
  {
    id: 'artemis-lunar-program',
    categoryId: 'missions',
    categoryLabel: 'Missions',
    subTopicLabel: 'Artemis Lunar Program',
    title: 'Establishing a scientific foothold at the lunar south pole',
    subtitle: 'Permanently shadowed polar craters hold ancient water-ice deposits and sunlit ridge peaks.',
    date: 'November 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.lunarBaseSouthPole,
    imageCaption: 'Artemis lunar south-pole research outpost with pressurized modules, vertical solar towers, and Earth above crater rims.',
    diagramType: 'trajectory',
    coordinates: 'Shackleton Rim · 89.5° S',
    leadParagraph:
      'Unlike the equatorial Apollo landing sites, the lunar south pole offers a rare combination of ridges bathed in sunlight for over 80 percent of the lunar year alongside deep crater floors that have never seen direct sunlight for billions of years.',
    bodyParagraphs: [
      'Orbital neutron spectrometers and impact plume observations confirm water ice mixed within the frigid polar regolith. Harvesting local ice could eventually supply breathable oxygen, drinking water, and cryogenic hydrogen-oxygen rocket propellant without hauling every kilogram from Earth’s deep gravity well.',
      'Crewed Artemis flights pair deep-space capsules, orbital staging habitats, and pressurized surface mobility rovers to build repeatable geological campaigns across the South Pole–Aitken Basin—the oldest and largest impact structure in the inner Solar System.',
    ],
    keyFindings: [
      'Permanent shadow floors maintain temperatures near 40 K, acting as cryogenic volatile traps.',
      'South Pole–Aitken ejecta provides direct access to ancient lunar mantle material.',
      'Free-return cislunar trajectories reduce crew transit duration to approximately 4 days.',
    ],
    specs: [
      { label: 'Mean Distance', value: '384,400', unit: 'km' },
      { label: 'Surface Gravity', value: '1.62', unit: 'm/s²' },
      { label: 'Transit Δv', value: '3.12', unit: 'km/s TLI' },
      { label: 'Shadow Temp', value: '-233', unit: '°C' },
    ],
    relatedIds: ['lunar-gateway-habitat', 'spacesuits-life-support', 'mars-sample-return'],
  },
  {
    id: 'europa-clipper',
    categoryId: 'missions',
    categoryLabel: 'Missions',
    subTopicLabel: 'Europa Clipper',
    title: 'Probing the global saltwater ocean beneath Europa’s ice shell',
    subtitle: 'Nearly fifty close Jovian flybys map ice thickness, tidal flexing, and chemical habitability.',
    date: 'October 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.jupiterStorms,
    imageCaption: 'Close spacecraft perspective across Jupiter’s turbulent northern cloud belts and anticyclonic vortices.',
    diagramType: 'orbit',
    coordinates: 'Jovian System · 5.20 AU',
    leadParagraph:
      'Beneath Europa’s fractured, radiation-swept crust of water ice lies a global liquid ocean estimated to hold twice the volume of all Earth’s oceans combined. Tidal flexing driven by Europa’s eccentric orbit around Jupiter continuously kneads its rocky interior, potentially fueling hydrothermal vents on the seafloor.',
    bodyParagraphs: [
      'Rather than orbiting Europa directly—where Jupiter’s intense trapped radiation belts would rapidly degrade electronics—the spacecraft loops around Jupiter in elongated elliptical orbits, dipping down to 25 kilometers above Europa’s surface before retreating to transmit high-volume radar and spectral datasets.',
      'Ice-penetrating radar searches for perched meltwater lakes inside the shell, while mass spectrometers sample sputtered surface grains and potential water plumes for organic compounds and salts.',
    ],
    keyFindings: [
      'Induced magnetic field signatures strongly confirm a conductive global subsurface brine layer.',
      'Estimated ice shell thickness ranges between 15 and 25 kilometers above a 100-kilometer-deep ocean.',
      'Surface chaos terrain shows active geological recycling on timescales under 90 million years.',
    ],
    specs: [
      { label: 'Closest Flyby', value: '25', unit: 'km' },
      { label: 'Solar Array Span', value: '30.5', unit: 'm' },
      { label: 'Science Suite', value: '9', unit: 'instruments' },
      { label: 'Planned Flybys', value: '49', unit: 'passes' },
    ],
    relatedIds: ['ocean-worlds', 'saturn-ring-dynamics', 'voyager-interstellar'],
  },
  {
    id: 'voyager-interstellar',
    categoryId: 'missions',
    categoryLabel: 'Missions',
    subTopicLabel: 'Voyager Interstellar',
    title: 'Operating humanity’s farthest spacecraft in interstellar plasma',
    subtitle: 'Nearly five decades after launch, twin deep-space probes still return magnetic field telemetry.',
    date: 'September 2026',
    readTime: '4 min read',
    image: SPACE_IMAGES.voyagerInterstellar,
    imageCaption: 'Deep-space probe gliding past the heliopause amid ionized interstellar gas and distant starlight.',
    diagramType: 'telemetry',
    coordinates: '165.4 AU · Heliopause +43 AU',
    leadParagraph:
      'Launched in 1977 during a once-in-176-year outer planetary alignment, Voyager 1 and Voyager 2 completed the Grand Tour of the giant planets before crossing the heliopause—the magnetic bubble inflated by the Sun’s solar wind—to enter local interstellar space.',
    bodyParagraphs: [
      'Both spacecraft now operate on diminishing plutonium-238 radioisotope generators losing roughly 4 watts of electrical output each year. Flight engineers carefully shed heater loads and rewrite 1970s-era flight memory routines across a nearly two-day round-trip light delay.',
      'Their cosmic ray and plasma wave instruments remain the only direct in-situ measurements of interstellar plasma density and galactic cosmic-ray flux outside the Sun’s protective magnetic shield.',
    ],
    keyFindings: [
      'Interstellar plasma density rises roughly 40-fold immediately outside the heliopause.',
      'Solar coronal mass ejections still drive pressure ripples detectable past 160 AU.',
      'Deep Space Network 70-meter dishes lock onto 22-watt S/X-band downlinks.',
    ],
    specs: [
      { label: 'Voyager 1 Dist.', value: '24.74', unit: 'billion km' },
      { label: 'Heliocentric Speed', value: '16.99', unit: 'km/s' },
      { label: 'One-Way Light Time', value: '22h 55m', unit: 'UTC' },
      { label: 'Transmitter Power', value: '22.4', unit: 'W' },
    ],
    relatedIds: ['saturn-ring-dynamics', 'europa-clipper', 'cosmology-dark-matter'],
  },
  {
    id: 'inner-rocky-worlds',
    categoryId: 'solar-system',
    categoryLabel: 'Solar System',
    subTopicLabel: 'Inner Rocky Worlds',
    title: 'Divergent climates of the four terrestrial planets',
    subtitle: 'Why Venus entered a runaway greenhouse while Mars lost its magnetosphere and surface oceans.',
    date: 'October 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.venusClouds,
    imageCaption: 'Orbital view of Venus highlighting thick super-rotating golden sulfuric-acid clouds across the sunlit terminator.',
    diagramType: 'spectrum',
    coordinates: '0.39 – 1.52 AU',
    leadParagraph:
      'Mercury, Venus, Earth, and Mars assembled from the same inner protoplanetary disk of silicates and iron-nickel alloys, yet evolved into radically contrasting environments. Comparing their tectonic styles, magnetic dynamos, and volatile inventories reveals the delicate thresholds governing planetary habitability.',
    bodyParagraphs: [
      'Venus retains nearly Earth’s mass and bulk density, yet a 92-bar carbon dioxide atmosphere traps surface heat at 465 °C—hot enough to melt lead. Upcoming radar interferometry missions aim to determine whether Venus experiences episodic global volcanic resurfacing or active localized plate flexure.',
      'Meanwhile, Mercury’s oversized metallic core accounts for roughly 85 percent of the planet’s radius, pointing to either early mantle stripping during a giant impact or magnetic sorting in the innermost solar nebula.',
    ],
    keyFindings: [
      'Venusian synthetic aperture radar reveals fresh volcanic vents that changed shape over eight months.',
      'Mercury’s crust is actively contracting, forming lobate thrust scarps up to 3 km tall.',
      'Atmospheric escape on Mars accelerated rapidly after its core dynamo shut down ~4 billion years ago.',
    ],
    specs: [
      { label: 'Venus Pressure', value: '92.0', unit: 'bar' },
      { label: 'Mercury Core', value: '85', unit: '% radius' },
      { label: 'Mars Pressure', value: '0.006', unit: 'bar' },
      { label: 'Earth Albedo', value: '0.306', unit: 'Bond' },
    ],
    relatedIds: ['mars-sample-return', 'exoplanets-habitability', 'asteroids-comets'],
  },
  {
    id: 'ocean-worlds',
    categoryId: 'solar-system',
    categoryLabel: 'Solar System',
    subTopicLabel: 'Moons & Ocean Worlds',
    title: 'Hydrothermal chemistry inside outer Solar System ocean moons',
    subtitle: 'Plumes erupting from Enceladus and methane lakes on Titan broaden the definition of habitable zones.',
    date: 'September 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.oceanMoonEuropa,
    imageCaption: 'Fractured water-ice crust of Europa venting cryovolcanic plumes beneath a crescent Jupiter.',
    diagramType: 'orbit',
    coordinates: '5.2 – 9.6 AU · Outer System',
    leadParagraph:
      'Planetary habitability is no longer restricted to the narrow sunlit band where water remains liquid on a planet’s surface. Gravitational tidal heating inside icy satellites orbiting Jupiter and Saturn sustains vast liquid oceans shielded beneath kilometers of solid ice.',
    bodyParagraphs: [
      'At Saturn’s small moon Enceladus, cryovolcanic geysers vent directly from warm south-polar fractures into space. Spacecraft flythroughs detected molecular hydrogen, silica nanoparticles, phosphates, and complex macromolecular organics—all hallmark signatures of alkaline hydrothermal vents interacting with a rocky ocean floor.',
      'Titan adds a second layer of astrobiological intrigue: a dense nitrogen atmosphere with active methane rainfall, river valleys, polar seas, and a separate liquid water ocean deeper beneath its icy crust.',
    ],
    keyFindings: [
      'Enceladus plumes contain all six primary bio-essential elements (CHNOPS), including dissolved phosphorus.',
      'Titan’s surface pressure of 1.45 bar and low gravity make rotorcraft exploration aerodynamically efficient.',
      'Ganymede hosts both a subsurface ocean and the only intrinsic magnetosphere of any moon.',
    ],
    specs: [
      { label: 'Enceladus Plume', value: '300', unit: 'kg/s H₂O' },
      { label: 'Titan Pressure', value: '1.45', unit: 'bar N₂' },
      { label: 'Titan Surface T.', value: '-179', unit: '°C' },
      { label: 'Ocean Depth', value: '40 – 100', unit: 'km' },
    ],
    relatedIds: ['europa-clipper', 'saturn-ring-dynamics', 'exoplanets-habitability'],
  },
  {
    id: 'asteroids-comets',
    categoryId: 'solar-system',
    categoryLabel: 'Solar System',
    subTopicLabel: 'Asteroids & Comets',
    title: 'Primitive carbonaceous rubble piles and planetary defense',
    subtitle: 'Sample return from near-Earth asteroids unlocks prebiotic chemistry and kinetic deflection physics.',
    date: 'August 2026',
    readTime: '4 min read',
    image: SPACE_IMAGES.cometAsteroid,
    imageCaption: 'Bilobed cometary nucleus venting ionized cyan gas and golden dust jets from sunlit fissures.',
    diagramType: 'trajectory',
    coordinates: 'Main Belt & NEA Population',
    leadParagraph:
      'Unlike planets whose early histories were erased by melting and tectonic recycling, carbonaceous asteroids preserve unaltered dust grains, hydrated clays, and organic molecules formed 4.56 billion years ago in the infant solar nebula.',
    bodyParagraphs: [
      'Returned regolith from Bennu and Ryugu revealed amino acids, nucleobase precursors, and magnesium-sodium phosphates formed inside an ancient water-rich parent body. Simultaneously, kinetic impactor tests proved that deflecting a hazardous asteroid requires modeling both direct spacecraft momentum and the recoil force of ejected rocky debris.',
      'Next-generation infrared space surveys are cataloguing over 90 percent of remaining near-Earth objects larger than 140 meters to provide decades of advance orbital warning.',
    ],
    keyFindings: [
      'Kinetic deflection shortened Dimorphos’s binary orbital period by 33 minutes—over 4× the minimum threshold.',
      'Rubble-pile asteroids exhibit remarkably low bulk cohesive strength, behaving like fluid beds on impact.',
      'Over 36,000 near-Earth asteroids are now continuously tracked across precision ephemerides.',
    ],
    specs: [
      { label: 'Catalogued NEAs', value: '36,400+', unit: 'objects' },
      { label: 'Bennu Sample', value: '121.6', unit: 'g returned' },
      { label: 'Deflection ΔT', value: '-33.0', unit: 'min' },
      { label: 'Belt Region', value: '2.2 – 3.2', unit: 'AU' },
    ],
    relatedIds: ['inner-rocky-worlds', 'mars-sample-return', 'webb-infrared-observatory'],
  },
  {
    id: 'exoplanets-habitability',
    categoryId: 'deep-universe',
    categoryLabel: 'Deep Universe',
    subTopicLabel: 'Exoplanets & Atmospheres',
    title: 'Atmospheric spectroscopy of temperate rocky exoplanets',
    subtitle: 'Decoding starlight filtered through distant planetary skies to detect carbon dioxide, methane, and water.',
    date: 'November 2026',
    readTime: '6 min read',
    image: SPACE_IMAGES.exoplanetHorizon,
    imageCaption: 'Temperate ocean exoplanet limb backlit by a warm M-dwarf star with swirling cloud bands.',
    diagramType: 'spectrum',
    coordinates: 'TRAPPIST-1 · 40.66 ly',
    leadParagraph:
      'Having proven that planets outnumber stars in the Milky Way, exoplanet science has shifted from demographic discovery to atmospheric characterization. When an orbiting planet transits its host star, a tiny fraction of starlight passes through its upper atmosphere, imprinting molecular absorption lines onto the spectrum.',
    bodyParagraphs: [
      'Compact red-dwarf systems such as TRAPPIST-1 provide favorable planet-to-star size ratios for infrared transmission spectroscopy, yet fierce stellar flares raise critical questions about whether closely orbiting rocky worlds retain their atmospheres against ultraviolet stripping.',
      'Meanwhile, sub-Neptunes and temperate Hycean candidates have yielded unambiguous detections of methane and carbon dioxide, refining models of interior volatile budgets and cloud-deck photochemistry.',
    ],
    keyFindings: [
      'Transmission spectra resolved water vapor, CO₂, SO₂, and methane across dozens of giant and sub-Neptune worlds.',
      'Secondary eclipse thermal emission directly measures dayside temperatures of rocky worlds around M-dwarfs.',
      'Coronagraphic direct imaging prepares the path toward Earth-analog spectroscopy around Sun-like stars.',
    ],
    specs: [
      { label: 'Confirmed Worlds', value: '5,812', unit: 'planets' },
      { label: 'Multi-Planet Sys.', value: '968', unit: 'systems' },
      { label: 'Nearest World', value: '4.24', unit: 'ly (Proxima b)' },
      { label: 'Transit Depth', value: '84', unit: 'ppm (Earth analog)' },
    ],
    relatedIds: ['webb-infrared-observatory', 'nebulae-star-formation', 'inner-rocky-worlds'],
  },
  {
    id: 'cosmology-dark-matter',
    categoryId: 'deep-universe',
    categoryLabel: 'Deep Universe',
    subTopicLabel: 'Cosmology & Dark Matter',
    title: 'Mapping the cosmic web and resolving the Hubble tension',
    subtitle: 'Wide-field weak gravitational lensing surveys trace invisible dark matter filaments across billions of light-years.',
    date: 'October 2026',
    readTime: '6 min read',
    image: SPACE_IMAGES.gravitationalLensing,
    imageCaption: 'Massive golden galaxy cluster warping background galaxies into sapphire-blue Einstein ring gravitational arcs.',
    diagramType: 'gravity',
    coordinates: 'All-Sky Deep Extragalactic Survey',
    leadParagraph:
      'Ordinary atomic matter—every star, planet, and gas cloud we observe—accounts for less than five percent of the universe’s total energy density. Roughly 27 percent consists of non-luminous dark matter whose gravitational scaffolding drew galaxies into vast cosmic filaments, while 68 percent drives accelerating cosmic expansion as dark energy.',
    bodyParagraphs: [
      'Spaceborne wide-field optical and near-infrared surveys measure minute gravitational lensing distortions across over a billion distant galaxies, reconstructing three-dimensional maps of dark matter mass distribution spanning ten billion years of cosmic history.',
      'Simultaneously, cross-checking Cepheid variable stars, tip-of-the-red-giant-branch calibrations, and gravitational time delays tests whether the persistent discrepancy between early- and late-universe expansion rates signals subtle new physics beyond the standard Lambda-CDM model.',
    ],
    keyFindings: [
      'Baryon acoustic oscillation measurements tighten constraints on whether dark energy evolves over cosmic time.',
      'Weak lensing shear maps confirm cold dark matter halos surrounding every observed galaxy cluster.',
      'Cosmic microwave background temperature uniformity holds to 1 part in 100,000.',
    ],
    specs: [
      { label: 'Age of Universe', value: '13.79', unit: 'Gyr' },
      { label: 'Dark Energy', value: '68.5', unit: '% density' },
      { label: 'Dark Matter', value: '26.5', unit: '% density' },
      { label: 'Baryonic Matter', value: '4.9', unit: '% density' },
    ],
    relatedIds: ['black-holes-relativity', 'webb-infrared-observatory', 'chandra-xray-universe'],
  },
  {
    id: 'hubble-ultraviolet-archive',
    categoryId: 'observatories',
    categoryLabel: 'Observatories',
    subTopicLabel: 'Hubble Legacy Archive',
    title: 'Three decades of ultraviolet and visible deep-field astronomy',
    subtitle: 'Still unmatched in ultraviolet sensitivity, Hubble anchors modern multi-wavelength astrophysics.',
    date: 'September 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.pillarsNebula,
    imageCaption: 'Ultraviolet-illuminated star-forming dust pillars revealing newborn hot stars inside dense molecular gas.',
    diagramType: 'spectrum',
    coordinates: 'LEO · 535 km · 28.5° Incl.',
    leadParagraph:
      'Orbiting above Earth’s turbulent, ultraviolet-absorbing atmosphere since 1990, the Hubble Space Telescope transformed astronomy from a ground-bound science into a continuous deep-field chronicle—pinpointing the cosmic expansion rate, imaging protoplanetary disks, and proving supermassive black holes reside in nearly every major galaxy.',
    bodyParagraphs: [
      'Even alongside newer infrared space observatories, Hubble remains uniquely capable at ultraviolet wavelengths where hot young stars, planetary aurorae, and energetic accretion winds radiate most strongly.',
      'Its public archive—exceeding 1.6 million observations—enables time-domain studies spanning thirty years, tracking planetary storm evolution on Jupiter and Neptune as well as the expanding shock rings of Supernova 1987A.',
    ],
    keyFindings: [
      'Over 21,000 peer-reviewed scientific papers cite Hubble archive datasets.',
      'Single-gyroscope fine-guidance mode extends scientific observations into the late 2020s.',
      'Paired UV-to-IR observations with L2 infrared observatories provide full spectral energy distributions.',
    ],
    specs: [
      { label: 'Primary Mirror', value: '2.4', unit: 'm' },
      { label: 'Spectral Range', value: '115 – 2,500', unit: 'nm' },
      { label: 'Pointing Stability', value: '0.007', unit: 'arcsec' },
      { label: 'Archive Volume', value: '1.6M+', unit: 'exposures' },
    ],
    relatedIds: ['webb-infrared-observatory', 'nebulae-star-formation', 'cosmology-dark-matter'],
  },
  {
    id: 'event-horizon-array',
    categoryId: 'observatories',
    categoryLabel: 'Observatories',
    subTopicLabel: 'Very Long Baseline Arrays',
    title: 'Turning Earth into a single planet-scale radio interferometer',
    subtitle: 'Hydrogen maser atomic clocks synchronize high-altitude dishes to achieve micro-arcsecond resolution.',
    date: 'October 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.radioTelescopeArray,
    imageCaption: 'High-altitude millimeter radio interferometer dishes synchronized beneath the Milky Way galactic core.',
    diagramType: 'gravity',
    coordinates: 'Global Baseline · 10,700 km',
    leadParagraph:
      'Resolving the shadow of a black hole 55 million light-years away requires angular sharpness equivalent to reading the date on a coin from across the globe. Because no single dish could ever span thousands of kilometers, very long baseline interferometry links high-altitude radio observatories from Chile’s Atacama Desert to the South Pole into one virtual aperture.',
    bodyParagraphs: [
      'Every station records petabytes of raw millimeter-wave voltage streams stamped with hydrogen-maser atomic clocks accurate to one second in 100 million years. Supercomputer correlators then combine the signals offline to reconstruct intensity and magnetic polarization maps.',
      'Upgrading the global array to 345 GHz observing frequencies sharpens angular resolution by an additional 50 percent, enabling time-lapse movies of plasma orbiting galactic centers.',
    ],
    keyFindings: [
      'Angular resolution reaches 19 micro-arcseconds at 345 GHz millimeter wavelengths.',
      'Direct polarization imaging traced magnetic field lines spiraling into M87* and Sagittarius A*.',
      'Future orbital VLBI nodes will extend baselines beyond Earth’s diameter to resolve sharp photon sub-rings.',
    ],
    specs: [
      { label: 'Max Baseline', value: '10,700', unit: 'km' },
      { label: 'Resolution', value: '19', unit: 'μas' },
      { label: 'Clock Precision', value: '10⁻¹⁵', unit: 'Allan dev.' },
      { label: 'Campaign Data', value: '5.0', unit: 'PB / run' },
    ],
    relatedIds: ['black-holes-relativity', 'chandra-xray-universe', 'cosmology-dark-matter'],
  },
  {
    id: 'chandra-xray-universe',
    categoryId: 'observatories',
    categoryLabel: 'Observatories',
    subTopicLabel: 'X-Ray & Gamma Observatories',
    title: 'Observing the violent, multi-million-degree X-ray universe',
    subtitle: 'Nested grazing-incidence mirrors capture superheated galaxy clusters, pulsars, and supernova remnants.',
    date: 'August 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.xraySupernovaRemnant,
    imageCaption: 'Multi-wavelength X-ray and optical composite showing an expanding supernova shock shell and luminous central pulsar.',
    diagramType: 'spectrum',
    coordinates: 'High Elliptical Orbit · 139,000 km',
    leadParagraph:
      'Because high-energy X-ray photons pass straight through conventional telescope mirrors, X-ray observatories rely on nested cylindrical barrels of iridium-coated glass polished to atomic smoothness. Photons skim these curved surfaces at shallow grazing angles, focusing onto cryogenic imaging spectrometers.',
    bodyParagraphs: [
      'This high-energy window exposes phenomena invisible to optical telescopes: 100-million-degree plasma trapped inside colliding galaxy clusters, shockwaves expanding from exploded stars, and matter heated to incandescent X-ray brilliance seconds before crossing a black hole horizon.',
      'X-ray observations of the Bullet Cluster provided one of the cleanest direct empirical demonstrations that dark matter passes through cluster collisions without slowing down like ordinary hot gas.',
    ],
    keyFindings: [
      'Sub-arcsecond X-ray imaging resolves relativistic pulsar wind nebulae like the Crab Nebula.',
      'Cluster gas spectroscopy traces how supernovae dispersed oxygen, silicon, and iron across intergalactic space.',
      'Apogee reaches more than one-third of the distance to the Moon for uninterrupted 55-hour exposures.',
    ],
    specs: [
      { label: 'Angular Res.', value: '0.5', unit: 'arcsec' },
      { label: 'Energy Band', value: '0.1 – 10.0', unit: 'keV' },
      { label: 'Orbit Apogee', value: '139,000', unit: 'km' },
      { label: 'Mirror Pairs', value: '4', unit: 'nested shells' },
    ],
    relatedIds: ['black-holes-relativity', 'cosmology-dark-matter', 'hubble-ultraviolet-archive'],
  },
  {
    id: 'lunar-gateway-habitat',
    categoryId: 'human-spaceflight',
    categoryLabel: 'Human Spaceflight',
    subTopicLabel: 'Lunar Gateway Habitat',
    title: 'Cislunar staging in a near-rectilinear halo orbit',
    subtitle: 'An international solar-electric outpost orbiting the Moon to anchor sustained surface expeditions.',
    date: 'November 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.apolloEarthrise,
    imageCaption: 'Cislunar orbital vantage looking across the cratered lunar limb toward sunlit Earth.',
    diagramType: 'orbit',
    coordinates: 'Moon NRHO · 3,000 × 70,000 km',
    leadParagraph:
      'Rather than circling closely above the lunar equator, the Lunar Gateway flies a seven-day near-rectilinear halo orbit balanced between Earth and lunar gravity. This highly elliptical trajectory dips within 3,000 kilometers of the lunar north pole before swinging 70,000 kilometers over the south pole.',
    bodyParagraphs: [
      'The orbit minimizes propellant needed for arriving crew vehicles and landing systems while maintaining near-continuous line-of-sight communications with Earth and avoiding prolonged thermal eclipses inside the Moon’s shadow.',
      'High-power 60-kilowatt solar-electric Hall thrusters maintain station-keeping using xenon propellant, proving deep-space propulsion technology scalable to future crewed Mars transfer habitats.',
    ],
    keyFindings: [
      'Continuous solar illumination avoids long battery-draining lunar shadow eclipses.',
      'External radiation instruments monitor solar particle events outside Earth’s protective magnetosphere.',
      'Modular international docking ports support multiple commercial lunar landers.',
    ],
    specs: [
      { label: 'Orbit Period', value: '6.5', unit: 'days' },
      { label: 'Perilune', value: '3,000', unit: 'km' },
      { label: 'Apolune', value: '70,000', unit: 'km' },
      { label: 'SEP Power', value: '60', unit: 'kW' },
    ],
    relatedIds: ['artemis-lunar-program', 'international-space-station', 'spacesuits-life-support'],
  },
  {
    id: 'spacesuits-life-support',
    categoryId: 'human-spaceflight',
    categoryLabel: 'Human Spaceflight',
    subTopicLabel: 'Life Support & EVA Suits',
    title: 'Engineering next-generation planetary spacesuits and dust seals',
    subtitle: 'Mobility joints, rear-entry hatches, and electrostatic dust shields built for razor-sharp lunar regolith.',
    date: 'October 2026',
    readTime: '4 min read',
    image: SPACE_IMAGES.astronautSpacewalk,
    imageCaption: 'Extravehicular spacesuit life-support operations conducted above Earth’s bright blue orbital horizon.',
    diagramType: 'telemetry',
    coordinates: 'EVA Suit Operating Envelope',
    leadParagraph:
      'Every extravehicular spacesuit is a miniature one-person spacecraft. For lunar south-pole exploration, engineers must solve a hazard far harsher than low-Earth vacuum: electrostatically charged, microscopically jagged basaltic glass dust pulverized by billions of micrometeoroid impacts.',
    bodyParagraphs: [
      'Modern planetary suits incorporate bearing-mounted hip, knee, and ankle joints that allow geologists to kneel, bend, and hike crater rims naturally, paired with rear-entry hatches that dock directly to pressurized rovers so dust remains outside crew cabins.',
      'Inside the portable life-support backpack, rapid-cycle amine scrubbers regenerate carbon dioxide absorbers continuously into vacuum, eliminating heavy disposable lithium hydroxide canisters.',
    ],
    keyFindings: [
      'Variable operating pressures up to 8.2 psi dramatically cut pre-breathe nitrogen purge times.',
      'Multi-layer thermal insulation handles 280 °C swings between sunlit ridges and shadowed craters.',
      'High-definition helmet visors integrate heads-up navigation telemetry and dust-shedding coatings.',
    ],
    specs: [
      { label: 'Suit Pressure', value: '4.3 – 8.2', unit: 'psi' },
      { label: 'EVA Endurance', value: '8.0', unit: 'hours' },
      { label: 'Thermal Range', value: '-210 to +120', unit: '°C' },
      { label: 'CO₂ Scrubber', value: 'Regen', unit: 'Amine bed' },
    ],
    relatedIds: ['artemis-lunar-program', 'international-space-station', 'lunar-gateway-habitat'],
  },
  {
    id: 'orbital-launch-vehicles',
    categoryId: 'human-spaceflight',
    categoryLabel: 'Human Spaceflight',
    subTopicLabel: 'Heavy Launch Vehicles',
    title: 'Full-flow methane propulsion and orbital propellant transfer',
    subtitle: 'Rapidly reusable super-heavy lift rockets slash launch mass costs to low-Earth orbit and beyond.',
    date: 'December 2026',
    readTime: '5 min read',
    image: SPACE_IMAGES.rocketLaunch,
    imageCaption: 'Night heavy-lift orbital launch illuminating coastal steam clouds beneath the Milky Way.',
    diagramType: 'trajectory',
    coordinates: 'LEO & Trans-Lunar Injection',
    leadParagraph:
      'Historically, launching a single kilogram to low-Earth orbit required discarding intricate multi-stage aerospace hardware into the ocean on every flight. Propulsive booster recovery and stainless-steel thermal protection architectures have fundamentally reshaped launch cadence and payload mass margins.',
    bodyParagraphs: [
      'Full-flow staged combustion engines running liquid methane and liquid oxygen burn cleaner than kerosene, simplifying rapid inspection between flights while matching propellants that could eventually be synthesized from water ice and atmospheric CO₂ on Mars.',
      'Mastering cryogenic propellant transfer in orbit unlocks the ability to refuel high-capacity upper stages in low-Earth orbit, delivering more than 100 metric tons directly to the lunar surface or trans-Martian trajectories.',
    ],
    keyFindings: [
      'Reusable first-stage boosters routinely exceed 20 orbital flight cycles per airframe.',
      'Liquid methane fuel prevents turbine coking and simplifies deep-space long-duration boil-off storage.',
      'Orbital refueling multiplies payload capacity to cislunar space by more than 4× per architecture.',
    ],
    specs: [
      { label: 'Liftoff Thrust', value: '74.4', unit: 'MN' },
      { label: 'LEO Payload', value: '100 – 150', unit: 'metric tons' },
      { label: 'Chamber Press.', value: '300+', unit: 'bar' },
      { label: 'Specific Impulse', value: '380', unit: 's (vac)' },
    ],
    relatedIds: ['artemis-lunar-program', 'international-space-station', 'lunar-gateway-habitat'],
  },
];

export const CELESTIAL_BODIES: CelestialBody[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    classification: 'Terrestrial Planet',
    orbitAu: 0.39,
    orbitalPeriodDays: 87.97,
    orbitalPeriodLabel: '88.0 days',
    radiusKm: 2439.7,
    gravityMs2: 3.7,
    meanTempC: 167,
    escapeVelocityKms: 4.25,
    moons: 0,
    color: '#94A3B8',
    summary: 'Innermost rocky world with an oversized metallic core and permanent polar crater ice.',
    atmosphere: [
      { gas: 'O₂ (Exosphere)', percent: 42 },
      { gas: 'Na', percent: 29 },
      { gas: 'H₂', percent: 22 },
      { gas: 'He', percent: 7 },
    ],
  },
  {
    id: 'venus',
    name: 'Venus',
    classification: 'Terrestrial Planet',
    orbitAu: 0.72,
    orbitalPeriodDays: 224.7,
    orbitalPeriodLabel: '224.7 days',
    radiusKm: 6051.8,
    gravityMs2: 8.87,
    meanTempC: 464,
    escapeVelocityKms: 10.36,
    moons: 0,
    color: '#E2B86B',
    summary: 'Earth-sized volcanic world locked under a crushing 92-bar carbon dioxide greenhouse.',
    atmosphere: [
      { gas: 'CO₂', percent: 96.5 },
      { gas: 'N₂', percent: 3.4 },
      { gas: 'SO₂ & Trace', percent: 0.1 },
    ],
  },
  {
    id: 'earth',
    name: 'Earth',
    classification: 'Terrestrial Planet',
    orbitAu: 1.0,
    orbitalPeriodDays: 365.25,
    orbitalPeriodLabel: '365.25 days',
    radiusKm: 6371.0,
    gravityMs2: 9.81,
    meanTempC: 15,
    escapeVelocityKms: 11.19,
    moons: 1,
    color: '#3B82F6',
    summary: 'Active plate-tectonic ocean world shielded by a dipolar liquid-iron magnetic field.',
    atmosphere: [
      { gas: 'N₂', percent: 78.1 },
      { gas: 'O₂', percent: 20.9 },
      { gas: 'Ar & CO₂', percent: 1.0 },
    ],
  },
  {
    id: 'mars',
    name: 'Mars',
    classification: 'Terrestrial Planet',
    orbitAu: 1.52,
    orbitalPeriodDays: 686.98,
    orbitalPeriodLabel: '1.88 years',
    radiusKm: 3389.5,
    gravityMs2: 3.72,
    meanTempC: -63,
    escapeVelocityKms: 5.03,
    moons: 2,
    color: '#D97757',
    summary: 'Cold desert world preserving ancient river deltas, polar water ice, and towering shield volcanoes.',
    atmosphere: [
      { gas: 'CO₂', percent: 95.3 },
      { gas: 'N₂', percent: 2.6 },
      { gas: 'Ar', percent: 1.9 },
      { gas: 'O₂ & Trace', percent: 0.2 },
    ],
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    classification: 'Gas Giant',
    orbitAu: 5.2,
    orbitalPeriodDays: 4332.59,
    orbitalPeriodLabel: '11.86 years',
    radiusKm: 69911,
    gravityMs2: 24.79,
    meanTempC: -110,
    escapeVelocityKms: 59.5,
    moons: 95,
    color: '#D4A373',
    summary: 'Largest Solar System planet with metallic hydrogen interior and a vast magnetosphere.',
    atmosphere: [
      { gas: 'H₂', percent: 89.8 },
      { gas: 'He', percent: 10.0 },
      { gas: 'CH₄ & NH₃', percent: 0.2 },
    ],
  },
  {
    id: 'saturn',
    name: 'Saturn',
    classification: 'Gas Giant',
    orbitAu: 9.58,
    orbitalPeriodDays: 10759.22,
    orbitalPeriodLabel: '29.45 years',
    radiusKm: 58232,
    gravityMs2: 10.44,
    meanTempC: -140,
    escapeVelocityKms: 35.5,
    moons: 146,
    color: '#E5D3A1',
    ringed: true,
    summary: 'Low-density ringed giant orbited by ocean worlds Enceladus and haze-shrouded Titan.',
    atmosphere: [
      { gas: 'H₂', percent: 96.3 },
      { gas: 'He', percent: 3.25 },
      { gas: 'CH₄ & Trace', percent: 0.45 },
    ],
  },
  {
    id: 'uranus',
    name: 'Uranus',
    classification: 'Ice Giant',
    orbitAu: 19.2,
    orbitalPeriodDays: 30688.5,
    orbitalPeriodLabel: '84.02 years',
    radiusKm: 25362,
    gravityMs2: 8.69,
    meanTempC: -195,
    escapeVelocityKms: 21.3,
    moons: 28,
    color: '#7DD3FC',
    ringed: true,
    summary: 'Sideways-tilted (97.8°) ice giant with superionic water-ammonia mantle dynamics.',
    atmosphere: [
      { gas: 'H₂', percent: 82.5 },
      { gas: 'He', percent: 15.2 },
      { gas: 'CH₄', percent: 2.3 },
    ],
  },
  {
    id: 'neptune',
    name: 'Neptune',
    classification: 'Ice Giant',
    orbitAu: 30.05,
    orbitalPeriodDays: 60195,
    orbitalPeriodLabel: '164.8 years',
    radiusKm: 24622,
    gravityMs2: 11.15,
    meanTempC: -201,
    escapeVelocityKms: 23.5,
    moons: 16,
    color: '#3B82F6',
    summary: 'Outermost major planet driving supersonic 2,100 km/h atmospheric winds.',
    atmosphere: [
      { gas: 'H₂', percent: 80.0 },
      { gas: 'He', percent: 19.0 },
      { gas: 'CH₄', percent: 1.0 },
    ],
  },
];

export const GALLERY_PLATES: GalleryPlate[] = [
  {
    id: 'plate-nebula',
    title: 'Cosmic Cliffs of NGC 3324',
    subject: 'Star-Forming Molecular Ridge',
    instrument: 'NIRCam / Mid-Infrared Imager',
    wavelength: '0.9 – 4.7 μm',
    coordinates: 'RA 10h 45m · Dec -59° 52′',
    dateCaptured: '2026-11-14',
    image: SPACE_IMAGES.heroNebula,
    description:
      'Infrared imaging strips away obscuring dust grains to expose newly ignited protostars and sculpted ionized hydrogen walls 7,600 light-years away.',
  },
  {
    id: 'plate-mars',
    title: 'Western Delta Rim Traverse',
    subject: 'Jezero Crater Bedrock',
    instrument: 'Mastcam-Z Stereoscopic Imager',
    wavelength: 'Visible 440 – 800 nm',
    coordinates: '18.38° N · 77.58° E',
    dateCaptured: '2026-10-29',
    image: SPACE_IMAGES.marsRover,
    description:
      'Late-afternoon solar elevation accentuates wind-scoured sedimentary layers deposited by an ancient Martian river delta over 3.5 billion years ago.',
  },
  {
    id: 'plate-saturn',
    title: 'Crescent Saturn & Cassini Gap',
    subject: 'Saturnian Ring System',
    instrument: 'Narrow-Angle Orbital Camera',
    wavelength: 'Visible Broadband',
    coordinates: '9.58 AU · Phase 112°',
    dateCaptured: '2026-09-18',
    image: SPACE_IMAGES.saturnRings,
    description:
      'Three-quarter solar illumination reveals shadow arcs cast by crystalline water-ice ring bands across Saturn’s upper ammonia cloud decks.',
  },
  {
    id: 'plate-blackhole',
    title: 'Relativistic Accretion & Photon Ring',
    subject: 'Supermassive Galactic Nucleus',
    instrument: 'Millimeter VLBI / Relativistic Model',
    wavelength: '1.3 mm (230 GHz)',
    coordinates: 'RA 12h 30m 49s · Dec +12° 23′',
    dateCaptured: '2026-11-02',
    image: SPACE_IMAGES.blackHole,
    description:
      'Extreme spacetime curvature bends emission from the far side of the accretion disk over the event horizon shadow, forming an asymmetric lensed ring.',
  },
  {
    id: 'plate-iss',
    title: 'Orbital Sunrise Over Pacific Limb',
    subject: 'Low-Earth Pressurized Habitat',
    instrument: 'Medium-Format Orbital Optics',
    wavelength: 'Visible Natural Light',
    coordinates: '408 km LEO · 51.6° Incl.',
    dateCaptured: '2026-11-26',
    image: SPACE_IMAGES.orbitalStation,
    description:
      'Solar arrays oriented toward orbital noon reflect warm copper sunlight above Earth’s thin Rayleigh-scattered blue stratosphere.',
  },
  {
    id: 'plate-telescope',
    title: 'L2 Cryogenic Segmented Mirror',
    subject: 'Deep-Space Infrared Observatory',
    instrument: 'Aerospace Optical Engineering Survey',
    wavelength: 'Visible Calibration',
    coordinates: 'Sun–Earth L2 · 1.5M km',
    dateCaptured: '2026-10-08',
    image: SPACE_IMAGES.deepTelescope,
    description:
      'Eighteen gold-coated hexagonal beryllium segments operate behind a taut five-layer thermal sunshield to observe the earliest galaxies.',
  },
  {
    id: 'plate-earthrise',
    title: 'Earthrise Over Cratered Lunar Limb',
    subject: 'Cislunar Orbital Horizon',
    instrument: 'Medium-Format Lunar Reconnaissance Optics',
    wavelength: 'Visible Natural Light',
    coordinates: 'Lunar Orbit · 110 km Altitude',
    dateCaptured: '2026-11-21',
    image: SPACE_IMAGES.apolloEarthrise,
    description:
      'Stark unfiltered solar illumination reveals deep impact crater shadows across the lunar surface as sunlit Earth rises against pitch-black space.',
  },
  {
    id: 'plate-spiral-galaxy',
    title: 'Grand-Design Spiral Arm Kinematics',
    subject: 'Face-On Spiral Galaxy',
    instrument: 'Wide-Field Optical & Infrared Mosaic',
    wavelength: '435 – 1,600 nm',
    coordinates: 'RA 13h 29m · Dec +47° 11′',
    dateCaptured: '2026-10-16',
    image: SPACE_IMAGES.spiralGalaxy,
    description:
      'Dense dark dust filaments spiral inward toward an ancient golden stellar core while ionized sapphire star nurseries outline the outer disk.',
  },
  {
    id: 'plate-jupiter',
    title: 'Jovian Anticyclonic Cloud Belts',
    subject: 'Jupiter Northern Hemisphere',
    instrument: 'Perijove Close-Pass Imager',
    wavelength: 'Visible Multispectral',
    coordinates: '5.20 AU · Perijove Pass 64',
    dateCaptured: '2026-11-09',
    image: SPACE_IMAGES.jupiterStorms,
    description:
      'Turbulent ammonia and ammonium hydrosulfide jet streams weave marble vortices and ochre storm cells curving into the night terminator.',
  },
  {
    id: 'plate-voyager',
    title: 'Heliopause Interstellar Crossing',
    subject: 'Deep-Space Robotic Probe',
    instrument: 'Outer Heliosphere Telemetry Survey',
    wavelength: 'Visible Orbital Illustration',
    coordinates: '165.4 AU · Local Interstellar Medium',
    dateCaptured: '2026-10-12',
    image: SPACE_IMAGES.voyagerInterstellar,
    description:
      'High-gain parabolic antenna and magnetometer boom sweeping through ionized interstellar plasma beyond the solar wind boundary.',
  },
  {
    id: 'plate-europa',
    title: 'Europa Cryovolcanic Lineae & Plumes',
    subject: 'Jovian Ocean Moon',
    instrument: 'Low-Altitude Ice-Penetrating Imager',
    wavelength: 'Visible & Near-IR Broadband',
    coordinates: '5.20 AU · Europa Equator',
    dateCaptured: '2026-11-18',
    image: SPACE_IMAGES.oceanMoonEuropa,
    description:
      'Tectonically fractured water-ice crust crisscrossed by hydrated salt ridges while backlit vapor plumes rise toward crescent Jupiter.',
  },
  {
    id: 'plate-comet',
    title: 'Active Cometary Outgassing Jets',
    subject: 'Bilobed Comet Nucleus',
    instrument: 'Close-Approach Narrow-Angle Camera',
    wavelength: 'Visible Solar Scatter',
    coordinates: '2.14 AU · Perihelion Approach',
    dateCaptured: '2026-09-30',
    image: SPACE_IMAGES.cometAsteroid,
    description:
      'Sublimating carbon monoxide and water-ice fissures vent cyan ionized plasma streams and warm silicate dust grains into vacuum.',
  },
  {
    id: 'plate-exoplanet',
    title: 'Temperate Ocean Exoplanet Limb',
    subject: 'Habitable-Zone Rocky World',
    instrument: 'Coronagraphic Exoplanet Simulation',
    wavelength: 'Visible / Atmospheric Scatter',
    coordinates: '40.66 ly · Red Dwarf System',
    dateCaptured: '2026-11-24',
    image: SPACE_IMAGES.exoplanetHorizon,
    description:
      'Rayleigh-scattered azure atmosphere and cyclonic cloud decks illuminated by an amber M-dwarf star rising past the horizon.',
  },
  {
    id: 'plate-radio-array',
    title: 'Atacama Millimeter Interferometer',
    subject: 'High-Altitude Radio Observatory',
    instrument: 'Full-Frame Observatory Astrophotography',
    wavelength: 'Visible Night Sky Survey',
    coordinates: '23.02° S · 67.75° W · 5,058 m',
    dateCaptured: '2026-10-04',
    image: SPACE_IMAGES.radioTelescopeArray,
    description:
      'Synchronized 12-meter millimeter dishes pointed toward the galactic core beneath dry high-desert starlight.',
  },
  {
    id: 'plate-spacewalk',
    title: 'Extravehicular Orbital Maintenance',
    subject: 'Human Spaceflight EVA',
    instrument: 'Medium-Format Orbital Film Camera',
    wavelength: 'Visible Natural Sunlight',
    coordinates: '412 km LEO · Descending Node',
    dateCaptured: '2026-11-28',
    image: SPACE_IMAGES.astronautSpacewalk,
    description:
      'Gold-coated thermal helmet visor reflects exterior truss arrays while Earth’s curved cloud-draped limb glows below.',
  },
  {
    id: 'plate-pillars',
    title: 'Sculpted Molecular Dust Pillars',
    subject: 'Active Star-Forming Nursery',
    instrument: 'Near-Infrared Deep Imager',
    wavelength: '0.9 – 4.4 μm',
    coordinates: 'RA 18h 18m · Dec -13° 49′',
    dateCaptured: '2026-11-05',
    image: SPACE_IMAGES.pillarsNebula,
    description:
      'Towering pillars of cool interstellar hydrogen and dust eroded by intense ultraviolet winds from newly born O-type stars.',
  },
];

export const UPCOMING_EVENTS: SpaceEvent[] = [
  {
    id: 'evt-1',
    date: 'Dec 14, 2026',
    windowUtc: '02:30 UTC',
    title: 'Geminid Meteor Shower Peak',
    category: 'Celestial',
    agency: 'Global Night Sky',
    location: 'Northern & Southern Hemispheres',
    summary: 'Debris stream from asteroid 3200 Phaethon producing up to 120 meteors per hour under dark skies.',
  },
  {
    id: 'evt-2',
    date: 'Dec 19, 2026',
    windowUtc: '14:15 UTC',
    title: 'Lunar Polar Rover Commercial Delivery',
    category: 'Launch',
    agency: 'CLPS / Commercial Partner',
    location: 'Kennedy Space Center, LC-39A',
    summary: 'Heavy-lift launch carrying volatile-drilling spectrometers bound for the lunar south pole.',
  },
  {
    id: 'evt-3',
    date: 'Jan 03, 2027',
    windowUtc: '16:40 UTC',
    title: 'Earth Perihelion Passage',
    category: 'Celestial',
    agency: 'Solar Ephemeris',
    location: '0.9833 AU from Sun',
    summary: 'Earth reaches its closest annual orbital approach to the Sun, moving at peak velocity of 30.29 km/s.',
  },
  {
    id: 'evt-4',
    date: 'Jan 18, 2027',
    windowUtc: '21:05 UTC',
    title: 'Crew Rotation Expedition 76',
    category: 'Launch',
    agency: 'International Partner Crew',
    location: 'Cape Canaveral, SLC-40',
    summary: 'Four-astronaut orbital laboratory rotation carrying microgravity crystal and closed-loop water experiments.',
  },
  {
    id: 'evt-5',
    date: 'Feb 06, 2027',
    windowUtc: '08:50 UTC',
    title: 'Annular Solar Eclipse',
    category: 'Celestial',
    agency: 'Global Ephemeris',
    location: 'South Atlantic & Southern South America',
    summary: 'The Moon passes centrally across the solar disk near apogee, leaving a crisp ring of photospheric light.',
  },
  {
    id: 'evt-6',
    date: 'Feb 24, 2027',
    windowUtc: '11:20 UTC',
    title: 'Europa Clipper Mars Gravity Assist Verification',
    category: 'Milestone',
    agency: 'Deep Space Network',
    location: 'Heliocentric Cruise · 1.62 AU',
    summary: 'Trajectory refinement and thermal radar calibration check ahead of outer Solar System cruise.',
  },
  {
    id: 'evt-7',
    date: 'Mar 12, 2027',
    windowUtc: '18:00 UTC',
    title: 'Wide-Field Infrared Cosmology Survey Launch',
    category: 'Launch',
    agency: 'Deep-Space Astrophysics',
    location: 'Kennedy Space Center, LC-39A',
    summary: '2.4-meter wide-field telescope heading to Sun–Earth L2 to map dark energy and direct exoplanet coronagraphy.',
  },
  {
    id: 'evt-8',
    date: 'Apr 04, 2027',
    windowUtc: '05:10 UTC',
    title: 'Gateway Power & Propulsion Integration Test',
    category: 'Milestone',
    agency: 'Cislunar Program',
    location: 'Vacuum Thermal Chamber',
    summary: 'Full-power 60 kW solar-electric Hall thruster firing validation prior to cislunar launch integration.',
  },
];
