import { SPACE_IMAGES, type CategoryId } from './spaceData';

export interface DeepDiveSection {
  heading: string;
  content: string;
}

export interface StudyConcept {
  term: string;
  formulaOrTag?: string;
  explanation: string;
}

export interface SubTopicGalleryPlate {
  id: string;
  title: string;
  tag: string;
  image: string;
  caption: string;
}

export interface TopicEnrichment {
  academicTrack: string;
  deepDiveSections: DeepDiveSection[];
  studyConcepts: StudyConcept[];
  galleryImages: SubTopicGalleryPlate[];
}

export const TOPIC_ENRICHMENTS: Record<string, TopicEnrichment> = {
  'apollo-lunar-program': {
    academicTrack: 'Astrodynamics & Planetary Geology',
    deepDiveSections: [
      {
        heading: 'Lunar Orbit Rendezvous & Energy Efficiency',
        content:
          'Rather than launching one colossal rocket capable of descending directly to the lunar surface and lifting off again, Apollo engineers adopted Lunar Orbit Rendezvous (LOR). A lightweight, dedicated Lunar Module undocked in lunar orbit while the Command and Service Module remained aloft, slashing total required launch mass at Earth by more than half and making a single Saturn V launch feasible.',
      },
      {
        heading: 'Radiometric Chronology of the Inner Solar System',
        content:
          'Before Apollo, planetary scientists could count impact craters on the Moon, Mercury, and Mars to judge relative age, but had no absolute calendar. Uranium-lead and argon-argon dating of Apollo 11–17 basalts and highland anorthosites calibrated the cratering clock across 4.5 billion years, revealing an intense early bombardment phase and confirming the Giant Impact hypothesis of lunar formation.',
      },
    ],
    studyConcepts: [
      {
        term: 'Lunar Orbit Rendezvous (LOR)',
        formulaOrTag: 'Δv ≈ 15.9 km/s total',
        explanation:
          'Mission profile separating the deep-space return capsule from a specialized lunar lander, minimizing propellant hauled down into the Moon’s gravity well.',
      },
      {
        term: 'Free-Return Trajectory',
        formulaOrTag: '384,400 km cislunar loop',
        explanation:
          'A figure-eight gravitational path around the Moon that naturally slingshots a spacecraft back toward Earth’s atmosphere if the main engine fails.',
      },
      {
        term: 'Lunar Magma Ocean',
        formulaOrTag: '~4.45 Gyr ago',
        explanation:
          'Early molten global layer whose cooling floated buoyant white plagioclase feldspar upward to form the bright lunar highlands.',
      },
    ],
    galleryImages: [
      {
        id: 'apollo-plate-1',
        title: 'Saturn V Heavy-Lift Liftoff',
        tag: '34.5 MN Liftoff Thrust',
        image: SPACE_IMAGES.saturnVLaunch,
        caption:
          'Five F-1 kerosene-oxygen engines generated 7.6 million pounds of thrust, accelerating 2,970 metric tons off Pad 39A.',
      },
      {
        id: 'apollo-plate-2',
        title: 'Earthrise From Lunar Orbit',
        tag: '110 km Lunar Altitude',
        image: SPACE_IMAGES.apolloEarthrise,
        caption:
          'Seen over the stark lunar horizon during translunar orbital passes, Earth’s fragile blue biosphere reshaped planetary science.',
      },
      {
        id: 'apollo-plate-3',
        title: 'Mare Tranquillitatis Lander Site',
        tag: '0.67° N · 23.47° E',
        image: SPACE_IMAGES.apolloLunarLanding,
        caption:
          'High-contrast unfiltered sunlight illuminates surface regolith, crater ejecta, and the delicate foil-wrapped descent stage.',
      },
    ],
  },

  'artemis-lunar-program': {
    academicTrack: 'Cislunar Architecture & In-Situ Resource Utilization',
    deepDiveSections: [
      {
        heading: 'Why the Lunar South Pole Changes Everything',
        content:
          'Because the Moon’s axial tilt is only 1.54 degrees, sunlight grazes the south pole nearly horizontally year-round. High crater rims like Shackleton Peak receive continuous solar power for over 80% of the year, while adjacent crater floors remain in permanent shadow at 40 Kelvin—preserving billions of years of trapped water ice and volatile compounds.',
      },
      {
        heading: 'In-Situ Resource Utilization (ISRU)',
        content:
          'Electrolyzing excavated lunar polar water ice separates it into breathable oxygen (O₂) and cryogenic hydrogen fuel (H₂). Producing propellant on the Moon—where escape velocity is just 2.38 km/s compared to Earth’s 11.19 km/s—reduces the launch cost of deep-space transport toward Mars by an order of magnitude.',
      },
    ],
    studyConcepts: [
      {
        term: 'Permanently Shadowed Regions (PSRs)',
        formulaOrTag: 'T ≈ 35 – 50 K',
        explanation:
          'Deep polar crater interiors shielded from sunlight for billions of years, acting as cryogenic cold traps for water, CO₂, and ammonia ice.',
      },
      {
        term: 'Skip-Entry Aerobraking',
        formulaOrTag: '11.0 km/s return speed',
        explanation:
          'Orion dips into Earth’s upper atmosphere, skips briefly upward to dissipate thermal energy, then re-enters for precision splashdown.',
      },
      {
        term: 'South Pole–Aitken Basin',
        formulaOrTag: '2,500 km diameter',
        explanation:
          'The oldest and largest impact basin on the Moon, exposing deep ancient lunar mantle rocks inaccessible during equatorial Apollo flights.',
      },
    ],
    galleryImages: [
      {
        id: 'artemis-plate-1',
        title: 'South Pole Base Camp Architecture',
        tag: '89.5° S · Shackleton Rim',
        image: SPACE_IMAGES.lunarBaseSouthPole,
        caption:
          'Vertical solar arrays capture low-angle polar sunlight while pressurized rovers traverse shadowed crater margins.',
      },
      {
        id: 'artemis-plate-2',
        title: 'Cislunar Horizon & Earth View',
        tag: '384,400 km Mean Distance',
        image: SPACE_IMAGES.apolloEarthrise,
        caption:
          'Continuous direct Earth line-of-sight from the south-polar highlands streamlines high-bandwidth optical communications.',
      },
      {
        id: 'artemis-plate-3',
        title: 'Heavy-Lift Deep-Space Departure',
        tag: 'Trans-Lunar Injection',
        image: SPACE_IMAGES.rocketLaunch,
        caption:
          'Super-heavy cryogenic stages deliver crew capsules, logistics modules, and commercial landers into cislunar staging orbits.',
      },
    ],
  },

  'voyager-interstellar': {
    academicTrack: 'Heliospheric Physics & Deep-Space Telemetry',
    deepDiveSections: [
      {
        heading: 'The Planetary Grand Tour Gravity Assist',
        content:
          'Every 176 years, Jupiter, Saturn, Uranus, and Neptune align along a sweeping geometric arc. By flying closely behind each giant planet in its orbit, Voyager 1 and 2 stole a microscopic fraction of planetary orbital momentum—boosting their heliocentric speeds past solar escape velocity without burning massive onboard propellant reserves.',
      },
      {
        heading: 'Crossing the Heliopause into Interstellar Medium',
        content:
          'The Sun inflates a giant magnetic cavity called the heliosphere with supersonic solar wind. At roughly 121 AU, Voyager 1 crossed the heliopause boundary where solar wind pressure gives way to cooler, 40-times-denser interstellar plasma flowing between neighboring stars, giving astrophysicists their first direct measurements outside the Sun’s magnetic shield.',
      },
    ],
    studyConcepts: [
      {
        term: 'Gravity Assist (Slingshot)',
        formulaOrTag: 'v_out = v_in + 2·v_planet',
        explanation:
          'An elastic gravitational interaction that redirects and accelerates a spacecraft using a planet’s orbital kinetic energy.',
      },
      {
        term: 'Heliopause Boundary',
        formulaOrTag: '~121 AU from Sun',
        explanation:
          'The pressure equilibrium frontier where outgoing solar wind plasma stops and the local interstellar medium begins.',
      },
      {
        term: 'Radioisotope Thermoelectric Generator',
        formulaOrTag: 'Pu-238 · 87.7 yr half-life',
        explanation:
          'Solid-state nuclear battery converting heat from radioactive decay directly into electricity where sunlight is 27,000 times weaker than at Earth.',
      },
    ],
    galleryImages: [
      {
        id: 'voyager-plate-1',
        title: 'Interstellar Medium Probe',
        tag: '165.4 AU · Local ISM',
        image: SPACE_IMAGES.voyagerInterstellar,
        caption:
          'Voyager’s 3.7-meter high-gain parabolic dish stays locked onto Earth across nearly 23 light-hours of space.',
      },
      {
        id: 'voyager-plate-2',
        title: 'Saturnian Grand Tour Encounter',
        tag: '9.58 AU · Flyby Target',
        image: SPACE_IMAGES.saturnRings,
        caption:
          'Voyager’s close passes uncovered spoke waves in Saturn’s rings and Titan’s thick orange hydrocarbon haze.',
      },
      {
        id: 'voyager-plate-3',
        title: 'Jovian Atmospheric Reconnaissance',
        tag: '5.20 AU · Gravity Slingshot',
        image: SPACE_IMAGES.jupiterStorms,
        caption:
          'First high-resolution views of Jupiter’s turbulent belts and active volcanism on its innermost moon Io.',
      },
    ],
  },

  'parker-solar-probe': {
    academicTrack: 'Solar Magnetohydrodynamics & Thermal Engineering',
    deepDiveSections: [
      {
        heading: 'Solving the Coronal Heating Paradox',
        content:
          'Earth-based physics suggests moving away from a heat source should cool you down, yet the Sun’s visible photosphere sits at 5,500 °C while its wispy outer corona blazes past 1,000,000 °C. By flying directly inside the corona, Parker Solar Probe measures magnetic reconnection waves and Alfvénic switchbacks that pump electromagnetic energy straight into coronal ions.',
      },
      {
        heading: 'Surviving 475× Earth Solar Intensity',
        content:
          'At 6.1 million kilometers from the solar surface, sunlight is 475 times more intense than in Earth orbit. Parker’s 11.4 cm carbon-carbon composite foam shield—painted bright white with alumina ceramic—reflects incoming photons while autonomous limb sensors pivot the craft within fractions of a second so sensitive instruments stay inside a 29 °C shadow cone.',
      },
    ],
    studyConcepts: [
      {
        term: 'Alfvén Critical Surface',
        formulaOrTag: '~10 – 20 Solar Radii',
        explanation:
          'The magnetic point of no return where the solar wind speed surpasses the local Alfvén wave speed and plasma can no longer flow back to the Sun.',
      },
      {
        term: 'Magnetic Switchbacks',
        formulaOrTag: '180° B-field zigzags',
        explanation:
          'Sudden S-shaped kinks in the Sun’s magnetic field lines that whip plasma outward and accelerate the fast solar wind.',
      },
      {
        term: 'Oberth & Venus Energy Shedding',
        formulaOrTag: 'v_max = 192 km/s',
        explanation:
          'Falling close to the Sun requires shedding Earth’s 30 km/s orbital speed; seven Venus flybys gradually shrink Parker’s perihelion.',
      },
    ],
    galleryImages: [
      {
        id: 'parker-plate-1',
        title: 'Perihelion Coronal Passage',
        tag: '0.046 AU · 692,000 km/h',
        image: SPACE_IMAGES.parkerSolarProbe,
        caption:
          'Carbon-composite heat shield facing incandescent solar coronal loops during record-breaking perihelion dives.',
      },
      {
        id: 'parker-plate-2',
        title: 'Venus Gravity-Assist World',
        tag: '7 Braking Flybys',
        image: SPACE_IMAGES.venusClouds,
        caption:
          'Repeated close passes past Venus’s upper cloud deck strip orbital angular momentum to lower perihelion safely.',
      },
      {
        id: 'parker-plate-3',
        title: 'Outer Heliosphere Comparison',
        tag: 'Solar Wind Propagation',
        image: SPACE_IMAGES.voyagerInterstellar,
        caption:
          'Pairing Parker’s coronal birth measurements with Voyager’s heliopause sensors maps the entire life cycle of solar wind.',
      },
    ],
  },

  'mars-sample-return': {
    academicTrack: 'Astrobiology & Planetary Sedimentology',
    deepDiveSections: [
      {
        heading: 'Reading Ancient Water History in Jezero Delta',
        content:
          'Satellite orbital spectrometers identified Jezero Crater because its fan-shaped delta preserves magnesium carbonates and smectite clays—minerals that form in standing neutral-pH water and entomb organic carbon on Earth. Coring across both the crater floor’s volcanic bedrock and stacked deltaic mudstones brackets the exact era when Mars shifted from wet to hyper-arid.',
      },
      {
        heading: 'Why Samples Must Come Back to Earth Labs',
        content:
          'Even the most advanced planetary rover must fit inside a 1-ton landing budget and 110 watts of electrical power. Returning sealed titanium cores to Earth lets generations of scientists examine samples with room-sized synchrotron X-ray beamlines, nano-scale mass spectrometers, and future instruments not yet invented.',
      },
    ],
    studyConcepts: [
      {
        term: 'Raman & Luminescence Spectroscopy',
        formulaOrTag: '248.6 nm Deep-UV laser',
        explanation:
          'Non-destructive laser technique that measures vibrational shifts in scattered light to pinpoint aromatic organics and hydrated minerals.',
      },
      {
        term: 'Deltaic Foreset Beds',
        formulaOrTag: '3.5 – 3.8 Gyr strata',
        explanation:
          'Inclined sedimentary layers deposited where flowing river water decelerated upon entering an ancient crater lake.',
      },
      {
        term: 'Planetary Protection (Cat. V)',
        formulaOrTag: 'Restricted Earth Return',
        explanation:
          'Strict sterilization and triple-containment protocols preventing terrestrial microbes from contaminating Mars or unverified Martian material escaping containment.',
      },
    ],
    galleryImages: [
      {
        id: 'mars-plate-1',
        title: 'Jezero Western Delta Traverse',
        tag: '18.38° N · 77.58° E',
        image: SPACE_IMAGES.marsRover,
        caption:
          'Autonomous robotic geologist navigating wind-carved sedimentary cliffs to drill hermetically sealed rock cores.',
      },
      {
        id: 'mars-plate-2',
        title: 'Terrestrial Planet Comparison',
        tag: 'Venus vs. Mars Climates',
        image: SPACE_IMAGES.venusClouds,
        caption:
          'Contrasting Martian atmospheric loss with Venus’s dense greenhouse reveals how magnetic fields protect planetary climates.',
      },
      {
        id: 'mars-plate-3',
        title: 'Primitive Building Blocks',
        tag: 'Volatile Delivery',
        image: SPACE_IMAGES.cometAsteroid,
        caption:
          'Ancient cometary and carbonaceous impacts delivered organic molecules and water across early Mars and Earth.',
      },
    ],
  },

  'europa-clipper': {
    academicTrack: 'Ocean-World Geophysics & Astrobiology',
    deepDiveSections: [
      {
        heading: 'Tidal Heating Inside the Laplace Resonance',
        content:
          'Europa is locked in a 1:2:4 orbital resonance with neighboring moons Io and Ganymede. Periodic gravitational tugs force Europa’s orbit to stay slightly elliptical, continuously flexing the moon’s icy shell and rocky mantle every 3.55 days. That internal frictional heat maintains a liquid saltwater ocean 100 kilometers deep despite surface temperatures of -160 °C.',
      },
      {
        heading: 'Ice-Penetrating Radar & Magnetometry',
        content:
          'Europa Clipper carries dual-frequency ice-penetrating radar (9 MHz and 60 MHz) capable of seeing up to 30 kilometers through solid ice to spot perched lakes and the ice-ocean interface. Simultaneously, its magnetometer measures induced electrical currents generated as Jupiter’s tilted magnetic field sweeps past Europa’s salty, electrically conductive ocean.',
      },
    ],
    studyConcepts: [
      {
        term: 'Laplace Orbital Resonance',
        formulaOrTag: 'Io 4 : Europa 2 : Ganymede 1',
        explanation:
          'Integer ratio of orbital periods that pumps orbital eccentricity and powers sustained tidal heating across the Galilean moons.',
      },
      {
        term: 'Magnetic Induction Signature',
        formulaOrTag: 'Saline Brine Conductivity',
        explanation:
          'Jupiter’s rotating magnetic field induces a secondary dipole field inside Europa, directly measuring ocean depth and salinity.',
      },
      {
        term: 'Radiolysis Oxidant Flux',
        formulaOrTag: 'O₂ & H₂O₂ surface production',
        explanation:
          'High-energy Jovian radiation splits surface water ice into oxygen and hydrogen peroxide, which tectonic cycling can carry down to ocean microbes.',
      },
    ],
    galleryImages: [
      {
        id: 'europa-plate-1',
        title: 'Fractured Ice Shell & Vapor Plumes',
        tag: '25 km Closest Flyby',
        image: SPACE_IMAGES.oceanMoonEuropa,
        caption:
          'Reddish hydrated salts stain tectonic ridges across Europa’s young ice crust while faint plumes vent toward Jupiter.',
      },
      {
        id: 'europa-plate-2',
        title: 'Jovian Radiation & Storm Belts',
        tag: '5.20 AU · Jupiter System',
        image: SPACE_IMAGES.jupiterStorms,
        caption:
          'Elliptical Jovian orbits let Clipper dip swiftly past Europa before escaping Jupiter’s harsh trapped radiation belts.',
      },
      {
        id: 'europa-plate-3',
        title: 'Outer System Ocean Analogs',
        tag: 'Saturnian Comparison',
        image: SPACE_IMAGES.saturnRings,
        caption:
          'Findings from Saturn’s geyser moon Enceladus directly guide Clipper’s mass-spectrometer search for organic molecules.',
      },
    ],
  },

  'cassini-huygens': {
    academicTrack: 'Outer Planetary Science & Atmospheric Entry',
    deepDiveSections: [
      {
        heading: 'Huygens’ Historic Parachute Descent on Titan',
        content:
          'In January 2005, the European Huygens probe endured a 1,700 °C entry plasma peak before deploying three sequential parachutes through 150 kilometers of orange organic haze. Over a 2.5-hour descent, it measured methane humidity, stratospheric winds, and photographed drainage channels emptying onto a damp cryogenic plain strewn with water-ice cobbles hard as granite.',
      },
      {
        heading: 'The Grand Finale Proximal Orbits',
        content:
          'Before running dry of hydrazine propellant in 2017, Cassini dove 22 times through the unexplored 2,000-kilometer gap between Saturn’s upper clouds and its innermost D ring. By tracking subtle Doppler shifts on its radio beam during these plunges, scientists weighed Saturn’s rings independently for the first time and discovered Saturn’s core is diffuse rather than compact.',
      },
    ],
    studyConcepts: [
      {
        term: 'Cryovolcanism on Enceladus',
        formulaOrTag: '300 kg/s water vapor',
        explanation:
          'Cold volcanism erupting pressurized liquid water, ice grains, silica nanoparticles, and H₂ gas from warm south-polar tiger stripes.',
      },
      {
        term: 'Methane Hydrological Cycle',
        formulaOrTag: 'T = 94 K (-179 °C)',
        explanation:
          'At Titan’s surface temperature and 1.45-bar pressure, methane behaves just like water on Earth—forming clouds, rain, rivers, and polar seas.',
      },
      {
        term: 'Radio-Science Gravity Inversion',
        formulaOrTag: 'Ka-band Doppler shift',
        explanation:
          'Measuring millimeter-per-second spacecraft velocity changes caused by a planet’s uneven internal mass distribution.',
      },
    ],
    galleryImages: [
      {
        id: 'cassini-plate-1',
        title: 'Backlit Saturnian Ring System',
        tag: '294 Saturnian Orbits',
        image: SPACE_IMAGES.saturnRings,
        caption:
          'High-phase-angle views exposed gossamer dust rings fed directly by Enceladus’s south-polar ice geysers.',
      },
      {
        id: 'cassini-plate-2',
        title: 'Ocean-Moon Plume Physics',
        tag: 'Hydrothermal Chemistry',
        image: SPACE_IMAGES.oceanMoonEuropa,
        caption:
          'Comparative planetology links Saturn’s Enceladus and Jupiter’s Europa as prime astrobiological ocean targets.',
      },
      {
        id: 'cassini-plate-3',
        title: 'Deep-Space Telemetry Link',
        tag: '1.2 Billion km Range',
        image: SPACE_IMAGES.voyagerInterstellar,
        caption:
          'Cassini built directly upon Voyager’s reconnaissance, staying in Saturn orbit for 13 continuous years of seasonal change.',
      },
    ],
  },

  'new-horizons-kuiper': {
    academicTrack: 'Kuiper Belt Dynamics & Cryogenic Geology',
    deepDiveSections: [
      {
        heading: 'Convecting Nitrogen Glaciers on Pluto',
        content:
          'Planetary scientists expected a frozen, crater-saturated relic at 33 AU, yet Pluto’s 1,000-km-wide Sputnik Planitia proved completely crater-free. Solid nitrogen, methane, and carbon monoxide ices sit near their sublimation point, turning over in sluggish polygonal convection cells powered by modest radiogenic heat rising from Pluto’s rocky core.',
      },
      {
        heading: 'Arrokoth and Pebble-Cloud Accretion',
        content:
          'Flying past 486958 Arrokoth 6.6 billion kilometers from Earth revealed two gently joined flattened lobes with no violent impact fractures. That undisturbed contact-binary shape settled a decades-old debate in planet formation, proving early Kuiper Belt bodies assembled gently via gravitational collapse of swirling pebble clouds rather than violent high-speed collisions.',
      },
    ],
    studyConcepts: [
      {
        term: 'Solid-State Glacial Convection',
        formulaOrTag: 'N₂ ice overturn ~500 kyr',
        explanation:
          'Warm solid nitrogen rises at cell centers and sinks along polygonal margins, erasing impact craters across Sputnik Planitia.',
      },
      {
        term: 'Kuiper Belt Cold Classicals',
        formulaOrTag: '42 – 48 AU undisturbed',
        explanation:
          'Ancient icy planetesimals on nearly circular, low-inclination orbits untouched by Neptune’s early outward migration.',
      },
      {
        term: 'Characteristic Launch Energy (C3)',
        formulaOrTag: '157.75 km²/s² record',
        explanation:
          'Excess hyperbolic escape energy that flung New Horizons past the Moon in just 9 hours—faster than any prior spacecraft.',
      },
    ],
    galleryImages: [
      {
        id: 'newhorizons-plate-1',
        title: 'Sputnik Planitia & Blue Haze',
        tag: '12,500 km Closest Pass',
        image: SPACE_IMAGES.newHorizonsPluto,
        caption:
          'Glacial nitrogen plains bordered by 3,500-meter water-ice mountain ranges and thin photochemical hydrocarbon haze.',
      },
      {
        id: 'newhorizons-plate-2',
        title: 'Primitive Contact-Binary Relics',
        tag: '43.4 AU · Arrokoth Class',
        image: SPACE_IMAGES.cometAsteroid,
        caption:
          'Bilobed small bodies preserve untouched volatile ice mixtures from the original 4.56-billion-year-old protoplanetary disk.',
      },
      {
        id: 'newhorizons-plate-3',
        title: 'Outer Heliosphere Dust Survey',
        tag: '60+ AU Deep Cruise',
        image: SPACE_IMAGES.voyagerInterstellar,
        caption:
          'Now past 60 AU, New Horizons measures the darkness of the cosmic optical background free from inner zodiacal dust.',
      },
    ],
  },

  'saturn-ring-dynamics': {
    academicTrack: 'Astrophysical Disks & Fluid Dynamics',
    deepDiveSections: [
      {
        heading: 'The Roche Limit & Ring Architecture',
        content:
          'Saturn’s main rings orbit inside the planet’s Roche limit—the critical radius where Saturn’s differential tidal pull overcomes an orbiting icy body’s own self-gravity. Inside this zone, icy debris cannot coalesce into a large moon; instead, countless meter-to-pebble-sized water-ice fragments collide gently and flatten into a razor-thin equatorial plane.',
      },
      {
        heading: 'Ring Seismology of a Gas Giant Interior',
        content:
          'Just as earthquakes reveal Earth’s inner core, subtle acoustic oscillations inside Saturn perturb its gravitational field, exciting spiral density waves across the C ring. Analyzing these ring wave patterns allowed planetary physicists to discover that Saturn’s rocky-icy core spans nearly 60% of the planet’s radius in a fuzzy, diffused slurry.',
      },
    ],
    studyConcepts: [
      {
        term: 'Roche Tidal Limit',
        formulaOrTag: 'd ≈ 2.44 · R · (ρ_M / ρ_m)^(1/3)',
        explanation:
          'Minimum distance an icy body held together only by gravity can approach a planet before tidal forces shred it into rings.',
      },
      {
        term: 'Lindblad Orbital Resonance',
        formulaOrTag: '2:1 Mimas–Cassini Gap',
        explanation:
          'Periodic gravitational nudges by exterior moons that sweep clean gaps and launch spiral density waves through the ring plane.',
      },
      {
        term: 'Metallic Hydrogen Dynamo',
        formulaOrTag: 'P > 200 GPa interior',
        explanation:
          'Under crushing deep-giant pressures, hydrogen becomes an electrically conducting liquid metal generating immense planetary magnetic fields.',
      },
    ],
    galleryImages: [
      {
        id: 'rings-plate-1',
        title: 'Cassini Division & Ring Shadows',
        tag: '282,000 km Span · 10 m Thick',
        image: SPACE_IMAGES.saturnRings,
        caption:
          'Over 99% pure crystalline water ice behaves as an accessible natural laboratory for studying galactic disk physics.',
      },
      {
        id: 'rings-plate-2',
        title: 'Jovian Jet-Stream Dynamics',
        tag: 'Gas Giant Comparative Study',
        image: SPACE_IMAGES.jupiterStorms,
        caption:
          'Counter-flowing zonal wind bands and persistent anticyclones reveal deep convective heat rising from giant planet interiors.',
      },
      {
        id: 'rings-plate-3',
        title: 'Shepherd & Ocean Satellites',
        tag: '146 Confirmed Moons',
        image: SPACE_IMAGES.oceanMoonEuropa,
        caption:
          'Resonant icy moons sculpt ring boundaries while harvesting orbital tidal energy inside their deep subsurface oceans.',
      },
    ],
  },

  'inner-rocky-worlds': {
    academicTrack: 'Comparative Planetology & Atmospheric Evolution',
    deepDiveSections: [
      {
        heading: 'Venus’s Runaway Greenhouse Threshold',
        content:
          'Venus receives roughly twice Earth’s solar flux and lacks a carbonate-silicate weathering cycle driven by liquid oceans. Early water vapor trapped infrared heat, evaporating surface water completely; ultraviolet rays then split H₂O in the upper atmosphere, letting light hydrogen escape to space while volcanic CO₂ accumulated to a crushing 92-bar pressure.',
      },
      {
        heading: 'Core Dynamos and Atmospheric Stripping',
        content:
          'Comparing Mercury, Venus, Earth, and Mars underscores how planetary size governs interior cooling. Small Mars cooled quickly, shutting down its protective dipolar magnetic field around 4 billion years ago and allowing the solar wind to sputter away most of its thick primeval atmosphere into space.',
      },
    ],
    studyConcepts: [
      {
        term: 'Runaway Greenhouse Effect',
        formulaOrTag: '465 °C · 92 bar CO₂',
        explanation:
          'Positive feedback loop where rising surface heat evaporates more greenhouse vapor until outgoing thermal radiation hits a hard ceiling.',
      },
      {
        term: 'Super-Rotation of Venus Clouds',
        formulaOrTag: '4-day wind vs. 243-day spin',
        explanation:
          'Upper sulfuric-acid cloud decks whip around Venus 60 times faster than the solid rocky planet rotates beneath them.',
      },
      {
        term: 'Lobate Thrust Scarps',
        formulaOrTag: '~7 km radial shrinkage',
        explanation:
          'Towering tectonic cliffs across Mercury formed as its massive iron core slowly cooled and contracted the entire planet.',
      },
    ],
    galleryImages: [
      {
        id: 'rocky-plate-1',
        title: 'Venusian Sulfuric Cloud Deck',
        tag: '0.72 AU · 92 Bar Pressure',
        image: SPACE_IMAGES.venusClouds,
        caption:
          'Super-rotating cream-gold cloud bands conceal a volcanic basaltic surface hot enough to melt zinc and lead.',
      },
      {
        id: 'rocky-plate-2',
        title: 'Martian Oxidized Sedimentary Strata',
        tag: '1.52 AU · 0.006 Bar CO₂',
        image: SPACE_IMAGES.marsRover,
        caption:
          'Ancient river canyons and layered delta rocks record a warmer, wetter Martian epoch prior to dynamo shutdown.',
      },
      {
        id: 'rocky-plate-3',
        title: 'Earth’s Active Biosphere & Limb',
        tag: '1.00 AU · Plate Tectonics',
        image: SPACE_IMAGES.orbitalStation,
        caption:
          'Liquid oceans, plate tectonics, and a dipolar magnetosphere stabilize Earth’s long-term carbon-silicate thermostat.',
      },
    ],
  },

  'ocean-worlds': {
    academicTrack: 'Astrobiology & Cryogenic Fluid Mechanics',
    deepDiveSections: [
      {
        heading: 'Expanding the Habitable Zone Beyond Sunlight',
        content:
          'Classic astronomy defined the "Goldilocks Zone" strictly by surface liquid water warmed by starlight. Discoveries at Europa, Enceladus, Ganymede, and Titan shattered that boundary: tidal dissipation creates energy-rich subsurface oceans five to ten times farther from the Sun than Earth, multiplying potential habitats across the Milky Way.',
      },
      {
        heading: 'Hydrothermal Vents & Prebiotic Chemistry',
        content:
          'On Earth’s dark abyssal seafloor, alkaline hydrothermal vents support thriving ecosystems powered purely by chemosynthesis—chemical disequilibrium between warm mineral-laden vent fluid and cold seawater. Cassini’s detection of molecular hydrogen, silica nanograins, and phosphates in Enceladus’s plumes indicates identical water-rock reactions are active today.',
      },
    ],
    studyConcepts: [
      {
        term: 'Serpentinization Reactions',
        formulaOrTag: 'Olivine + H₂O → H₂ + heat',
        explanation:
          'Geochemical reaction between seafloor rock and circulating ocean water that releases hydrogen gas—a premier metabolic fuel for microbes.',
      },
      {
        term: 'CHNOPS Bio-Essential Suite',
        formulaOrTag: 'C · H · N · O · P · S',
        explanation:
          'The six foundational elements required for terrestrial biochemistry; all six have now been confirmed in Enceladus’s ocean plume.',
      },
      {
        term: 'High-Pressure Ice Polymorphs',
        formulaOrTag: 'Ice V / Ice VI mantles',
        explanation:
          'On giant moons like Ganymede and Titan, deep ocean pressures compress water into dense crystalline ice layers above the rocky core.',
      },
    ],
    galleryImages: [
      {
        id: 'ocean-plate-1',
        title: 'Europa Tectonic Ice Crust & Plumes',
        tag: '100 km Global Saltwater Ocean',
        image: SPACE_IMAGES.oceanMoonEuropa,
        caption:
          'Chaotic ice rafts and reddish salt ridges show active exchange between Europa’s surface and deep liquid ocean.',
      },
      {
        id: 'ocean-plate-2',
        title: 'Saturnian Ocean Satellites',
        tag: 'Enceladus & Titan System',
        image: SPACE_IMAGES.saturnRings,
        caption:
          'Enceladus feeds Saturn’s entire tenuous E ring with frozen ocean droplets ejected through south-polar fissures.',
      },
      {
        id: 'ocean-plate-3',
        title: 'Exoplanet Ocean Analogs',
        tag: 'Temperate Hycean Worlds',
        image: SPACE_IMAGES.exoplanetHorizon,
        caption:
          'Ocean-world physics from our Solar System informs atmospheric models for water-rich exoplanets around red dwarf stars.',
      },
    ],
  },

  'asteroids-comets': {
    academicTrack: 'Small-Body Dynamics & Planetary Defense',
    deepDiveSections: [
      {
        heading: 'Rubble Piles & Momentum Enhancement (β Factor)',
        content:
          'Near-Earth asteroids like Bennu, Ryugu, and Dimorphos are not solid monolithic boulders; they are weakly bound gravitational "rubble piles" of shattered rock held together with minimal tensile strength. When NASA’s DART spacecraft struck Dimorphos at 6.1 km/s, the massive plume of ejected boulders acted like a rocket thruster—boosting orbital deflection momentum by a factor of 3.6× over the spacecraft’s mass alone.',
      },
      {
        heading: 'Prebiotic Delivery to Early Earth',
        content:
          'Sample capsules returned from Ryugu (Hayabusa2) and Bennu (OSIRIS-REx) were opened under pure nitrogen without touching Earth’s biosphere. Laboratory analysis uncovered over 20 amino acids, uracil (an RNA building block), and hydrated clay minerals—demonstrating that organic chemistry flourished inside icy planetesimals before life began on Earth.',
      },
    ],
    studyConcepts: [
      {
        term: 'Momentum Enhancement (β)',
        formulaOrTag: 'Δp_total = β · m_sc · v_impact',
        explanation:
          'Ratio measuring extra kinetic deflection recoil generated by high-speed crater ejecta escaping an impacted asteroid.',
      },
      {
        term: 'Yarkovsky Thermal Drift',
        formulaOrTag: 'Anisotropic IR emission',
        explanation:
          'Tiny thrust produced as a rotating asteroid absorbs sunlight and radiates thermal infrared heat slightly later, slowly shifting its orbit over decades.',
      },
      {
        term: 'Cometary Sublimation',
        formulaOrTag: 'Solid Ice → Gas + Dust',
        explanation:
          'Direct phase transition in vacuum as solar heating warms CO, CO₂, and H₂O ices, launching glowing plasma and silicate dust tails.',
      },
    ],
    galleryImages: [
      {
        id: 'comet-plate-1',
        title: 'Active Bilobed Cometary Nucleus',
        tag: 'Sublimating Plasma & Dust Jets',
        image: SPACE_IMAGES.cometAsteroid,
        caption:
          'Sunlit fissures vent supersonic water and carbon-monoxide gas streams carrying primordial nebula dust grains.',
      },
      {
        id: 'comet-plate-2',
        title: 'Outer Kuiper Belt Reservoirs',
        tag: '40 – 60 AU Source Region',
        image: SPACE_IMAGES.newHorizonsPluto,
        caption:
          'Short-period comets originate from icy planetesimal reservoirs beyond Neptune perturbed inward by giant planet gravity.',
      },
      {
        id: 'comet-plate-3',
        title: 'Infrared Near-Earth Survey',
        tag: '36,400+ Tracked NEAs',
        image: SPACE_IMAGES.deepTelescope,
        caption:
          'Spaceborne thermal infrared sensors spot dark, coal-black asteroids that reflect very little visible sunlight.',
      },
    ],
  },

  'black-holes-relativity': {
    academicTrack: 'General Relativity & High-Energy Astrophysics',
    deepDiveSections: [
      {
        heading: 'The Event Horizon Shadow & Kerr Spin Metric',
        content:
          'A black hole’s dark central "shadow" observed by millimeter interferometers is roughly 2.6 times wider than its true Schwarzschild event horizon. Photons grazing near the unstable photon sphere (r = 3GM/c²) can loop around the black hole one or more times before escaping, creating nested sharp sub-rings whose shape encodes spacetime frame-dragging caused by the black hole’s spin.',
      },
      {
        heading: 'Blandford–Znajek Relativistic Jets',
        content:
          'Paradoxically, supermassive black holes power the brightest engines in the cosmos. As magnetized plasma spirals inward, twisting magnetic field lines extract rotational energy straight from the spinning black hole’s ergosphere, launching collimated beams of electrons and positrons at 99% the speed of light across thousands of light-years.',
      },
    ],
    studyConcepts: [
      {
        term: 'Schwarzschild Radius',
        formulaOrTag: 'R_s = 2GM / c²',
        explanation:
          'The spherical boundary of a non-rotating black hole where escape velocity equals the speed of light.',
      },
      {
        term: 'Relativistic Doppler Beaming',
        formulaOrTag: 'I_obs ∝ δ³ · I_emit',
        explanation:
          'Special relativistic effect making plasma orbiting toward Earth appear intensely brighter and bluer than the receding limb.',
      },
      {
        term: 'Innermost Stable Circular Orbit',
        formulaOrTag: 'ISCO = 1 to 6 R_g',
        explanation:
          'Closest stable orbit matter can hold around a black hole before plunging inexorably across the event horizon.',
      },
    ],
    galleryImages: [
      {
        id: 'bh-plate-1',
        title: 'Relativistic Accretion & Photon Ring',
        tag: 'M87* · 6.5 Billion M☉',
        image: SPACE_IMAGES.blackHole,
        caption:
          'Gravitational lensing bends light from behind the black hole over its poles, framing the dark event-horizon shadow.',
      },
      {
        id: 'bh-plate-2',
        title: 'Planet-Scale Millimeter VLBI Dishes',
        tag: '10,700 km Virtual Aperture',
        image: SPACE_IMAGES.radioTelescopeArray,
        caption:
          'Atomic-clock-synchronized radio observatories achieve micro-arcsecond sharpness to resolve galactic nuclei.',
      },
      {
        id: 'bh-plate-3',
        title: 'X-Ray High-Energy Outflows',
        tag: '0.1 – 10 keV Corona',
        image: SPACE_IMAGES.xraySupernovaRemnant,
        caption:
          'Multi-wavelength X-ray observatories trace superheated plasma flares and compact stellar-collapse remnants.',
      },
    ],
  },

  'nebulae-star-formation': {
    academicTrack: 'Interstellar Medium & Stellar Evolution',
    deepDiveSections: [
      {
        heading: 'Jeans Collapse & Protoplanetary Disks',
        content:
          'Inside frigid molecular clouds (10–30 K), pockets of hydrogen and dust become gravitationally unstable when their mass exceeds the Jeans threshold. As a dense core collapses, conservation of angular momentum flattens infalling gas into a spinning circumstellar disk while magnetic fields launch bipolar Herbig–Haro jets that clear excess spin and allow the protostar to grow.',
      },
      {
        heading: 'Infrared Transparency Through Cosmic Dust',
        content:
          'Micron-sized silicate and carbonaceous dust grains scatter short visible-light wavelengths almost completely, hiding stellar nurseries behind opaque dark curtains. Because longer infrared waves (2–28 μm) pass around tiny dust grains cleanly, spaceborne infrared telescopes peer directly into embedded protostellar clusters and detect icy organic reservoirs.',
      },
    ],
    studyConcepts: [
      {
        term: 'Jeans Instability Mass',
        formulaOrTag: 'M_J ∝ T^(3/2) · ρ^(-1/2)',
        explanation:
          'Critical cloud mass where inward gravitational attraction overwhelms internal thermal gas pressure, initiating star birth.',
      },
      {
        term: 'Photoionization Fronts',
        formulaOrTag: 'hν > 13.6 eV (UV)',
        explanation:
          'Energetic ultraviolet photons from massive O- and B-type stars strip electrons from hydrogen gas, sculpting glowing molecular cliffs.',
      },
      {
        term: 'Polycyclic Aromatic Hydrocarbons',
        formulaOrTag: '3.3 – 11.3 μm IR bands',
        explanation:
          'Complex carbon-ring molecules glowing brightly in infrared images that trace radiation heating along nebula boundaries.',
      },
    ],
    galleryImages: [
      {
        id: 'nebula-plate-1',
        title: 'Cosmic Cliffs of NGC 3324',
        tag: '7,600 ly · Near-IR Mosaic',
        image: SPACE_IMAGES.heroNebula,
        caption:
          'Infrared detectors reveal hundreds of previously hidden newborn stars erupting behind ionized molecular walls.',
      },
      {
        id: 'nebula-plate-2',
        title: 'Sculpted Dust Pillars',
        tag: 'UV & Infrared Star Nursery',
        image: SPACE_IMAGES.pillarsNebula,
        caption:
          'Dense knots of gas shield trailing columns of cool molecular hydrogen from fierce stellar winds.',
      },
      {
        id: 'nebula-plate-3',
        title: 'Spiral-Arm Starburst Regions',
        tag: 'Galactic Context',
        image: SPACE_IMAGES.spiralGalaxy,
        caption:
          'Density waves sweeping through spiral galaxies compress interstellar gas into glittering chains of new star clusters.',
      },
    ],
  },

  'exoplanets-habitability': {
    academicTrack: 'Exoplanet Spectroscopy & Atmospheric Physics',
    deepDiveSections: [
      {
        heading: 'Decoding Alien Skies via Transmission Spectroscopy',
        content:
          'When an exoplanet crosses in front of its star, the star dims slightly—by roughly 1% for a hot Jupiter or just 0.0084% (84 parts per million) for an Earth-sized planet. Measuring that transit depth across hundreds of infrared wavelengths reveals microscopic absorption dips where molecules like H₂O, CO₂, CH₄, and SO₂ block specific colors of starlight.',
      },
      {
        heading: 'The Red-Dwarf Habitability Challenge',
        content:
          'M-dwarf red stars represent 75% of all stars in our galaxy and host compact rocky systems like TRAPPIST-1. Because their habitable zones lie very close to the star, planets become tidally locked with permanent day and night hemispheres and endure intense early X-ray/UV flaring—making atmospheric retention the central question of modern astrobiology.',
      },
    ],
    studyConcepts: [
      {
        term: 'Transit Photometry Depth',
        formulaOrTag: 'ΔF / F = (R_planet / R_star)²',
        explanation:
          'Fractional drop in stellar brightness during transit, directly yielding the orbiting planet’s physical radius.',
      },
      {
        term: 'Atmospheric Scale Height',
        formulaOrTag: 'H = k_B · T / (μ · g)',
        explanation:
          'Vertical distance over which atmospheric pressure falls by a factor of e; lighter hydrogen atmospheres puff higher and give stronger spectra.',
      },
      {
        term: 'Atmospheric Biosignature Pairs',
        formulaOrTag: 'CH₄ + O₂ / CO₂ disequilibrium',
        explanation:
          'Coexistence of chemically reactive gases that would rapidly destroy one another unless continuously replenished by life.',
      },
    ],
    galleryImages: [
      {
        id: 'exo-plate-1',
        title: 'Temperate Rocky Exoplanet Horizon',
        tag: '40.66 ly · M-Dwarf System',
        image: SPACE_IMAGES.exoplanetHorizon,
        caption:
          'Backlit Rayleigh-scattered sky and global cloud circulation illuminated by an amber red-dwarf host star.',
      },
      {
        id: 'exo-plate-2',
        title: 'Cryogenic Infrared Spectrograph',
        tag: 'Sun–Earth L2 · 0.6–28 μm',
        image: SPACE_IMAGES.deepTelescope,
        caption:
          'Spaceborne infrared stability reaches parts-per-million precision needed to fingerprint distant planetary atmospheres.',
      },
      {
        id: 'exo-plate-3',
        title: 'Runaway Greenhouse Analog',
        tag: 'Inner Edge Benchmark',
        image: SPACE_IMAGES.venusClouds,
        caption:
          'Venus serves as our closest laboratory for interpreting dense carbon-dioxide spectra on hot terrestrial exoplanets.',
      },
    ],
  },

  'cosmology-dark-matter': {
    academicTrack: 'Observational Cosmology & Large-Scale Structure',
    deepDiveSections: [
      {
        heading: 'Gravitational Lensing: Weighing the Invisible',
        content:
          'General relativity predicts that mass curves spacetime itself, acting like an enormous cosmic lens. When light from distant background galaxies passes a foreground galaxy cluster, dark matter halos stretch those background galaxies into glowing sapphire Einstein rings and arcs—allowing cosmologists to weigh invisible mass directly without relying on starlight.',
      },
      {
        heading: 'The Hubble Tension & Cosmic Expansion History',
        content:
          'Measuring cosmic expansion from the early universe’s Cosmic Microwave Background (380,000 years after the Big Bang) predicts a Hubble constant of ~67.4 km/s/Mpc, whereas direct distance-ladder measurements using Cepheid stars and supernovae yield ~73.0 km/s/Mpc. Resolving this 5-sigma tension may unveil new early-universe physics or evolving dark energy.',
      },
    ],
    studyConcepts: [
      {
        term: 'Lambda-CDM Model',
        formulaOrTag: '68.5% Λ · 26.5% DM · 4.9% Baryons',
        explanation:
          'Standard cosmological framework combining a dark-energy cosmological constant (Λ) with slow-moving cold dark matter (CDM).',
      },
      {
        term: 'Strong & Weak Gravitational Lensing',
        formulaOrTag: 'θ_E = √(4GM / c² · D_ls/D_l D_s)',
        explanation:
          'Bending of background galaxy light by intervening mass; strong lensing forms arcs while weak lensing maps statistical shear across millions of galaxies.',
      },
      {
        term: 'Baryon Acoustic Oscillations (BAO)',
        formulaOrTag: '~490 million ly standard ruler',
        explanation:
          'Frozen sound waves from the primordial plasma imprinted in galaxy clustering, serving as a cosmic yardstick across 10 billion years.',
      },
    ],
    galleryImages: [
      {
        id: 'cosmo-plate-1',
        title: 'Galaxy Cluster Einstein Ring Arcs',
        tag: 'Strong Gravitational Lensing',
        image: SPACE_IMAGES.gravitationalLensing,
        caption:
          'Golden cluster ellipticals bend and magnify faint sapphire background galaxies from the earliest billion years of cosmic time.',
      },
      {
        id: 'cosmo-plate-2',
        title: 'Dark-Matter Halo Spiral Kinematics',
        tag: 'Flat Rotation Curves',
        image: SPACE_IMAGES.spiralGalaxy,
        caption:
          'Outer spiral stars orbit far faster than visible matter alone could hold, proving galaxies sit inside vast invisible dark-matter halos.',
      },
      {
        id: 'cosmo-plate-3',
        title: 'Hot Intracluster X-Ray Plasma',
        tag: 'Bullet Cluster Evidence',
        image: SPACE_IMAGES.xraySupernovaRemnant,
        caption:
          'Comparing X-ray hot gas distribution against lensing mass maps separates collisionless dark matter from ordinary baryonic plasma.',
      },
    ],
  },

  'euclid-dark-universe': {
    academicTrack: 'Wide-Field Extragalactic Surveys & Cosmology',
    deepDiveSections: [
      {
        heading: 'Wide-Field Synergy at Sun–Earth L2',
        content:
          'Narrow-field flagships like Webb peer extraordinarily deep into tiny pinpricks of sky, whereas Euclid delivers crisp space-grade imaging across more than a third of the entire sky (14,000 square degrees). Its twin instruments—a 600-megapixel visible imager (VIS) and near-infrared spectrometer (NISP)—measure exact shapes and distances for over 1.5 billion galaxies.',
      },
      {
        heading: 'Testing General Relativity on Cosmic Scales',
        content:
          'By slicing weak gravitational lensing shear maps into chronological depth bins across 10 billion years of lookback time, Euclid tracks how rapidly cosmic structure grew under gravity versus dark-energy repulsion. Any deviation from standard growth rates would indicate that Einstein’s gravity needs modification on intergalactic scales.',
      },
    ],
    studyConcepts: [
      {
        term: 'Cosmic Shear Tomography',
        formulaOrTag: '1.5 Billion Galaxy Shapes',
        explanation:
          'Statistical measurement of tiny (<1%) coherent stretching of galaxy ellipses caused by intervening dark-matter filaments.',
      },
      {
        term: 'Dark Energy Equation of State (w)',
        formulaOrTag: 'w = P / ρc² ≈ -1',
        explanation:
          'Parameter describing whether dark energy density stays strictly constant over cosmic expansion or evolves dynamically with time.',
      },
      {
        term: 'Silicon-Carbide Mirror Optics',
        formulaOrTag: '1.2 m Ultra-Rigid Mirror',
        explanation:
          'Lightweight ceramic mirror architecture engineered to prevent microscopic thermal warping that could mimic false gravitational shear.',
      },
    ],
    galleryImages: [
      {
        id: 'euclid-plate-1',
        title: 'Extragalactic Lensing Cluster Field',
        tag: '10 Billion Year Lookback',
        image: SPACE_IMAGES.gravitationalLensing,
        caption:
          'Sharp spaceborne imaging resolves faint lensed background arcs needed to reconstruct 3D dark-matter filaments.',
      },
      {
        id: 'euclid-plate-2',
        title: 'Wide-Field Spiral Survey Target',
        tag: '14,000 sq. deg. Footprint',
        image: SPACE_IMAGES.galaxyCompanionSpiral,
        caption:
          'Each Euclid pointing captures an area more than 100 times larger than Hubble’s camera in a single exposure.',
      },
      {
        id: 'euclid-plate-3',
        title: 'Deep Stellar & Galaxy Starfield',
        tag: 'Sun–Earth L2 Station',
        image: SPACE_IMAGES.deepCosmicStarfield,
        caption:
          'Beyond cosmology, Euclid’s deep wide fields discover faint free-floating rogue planets and distant quasars.',
      },
    ],
  },

  'webb-infrared-observatory': {
    academicTrack: 'Space Optics & Infrared Astrophysics',
    deepDiveSections: [
      {
        heading: 'Cosmological Redshift & the Need for Infrared',
        content:
          'As light from the universe’s first galaxies travels across expanding space for over 13 billion years, its wavelengths stretch dramatically—shifting ultraviolet and visible starlight deep into the infrared. Only a large, cryogenic infrared mirror can capture these redshifted photons without being drowned out by the telescope’s own warm thermal glow.',
      },
      {
        heading: 'Active Wavefront Sensing at 1.5 Million km',
        content:
          'Because a 6.5-meter monolithic glass mirror could not fit inside any rocket fairing, engineers crafted 18 folding hexagonal beryllium segments. After unfolding in space, 132 nanometric micro-actuators aligned every panel to within 50 nanometers—making the segmented assembly behave as a single diffraction-limited optical mirror.',
      },
    ],
    studyConcepts: [
      {
        term: 'Cosmological Redshift (z)',
        formulaOrTag: '1 + z = λ_obs / λ_emit',
        explanation:
          'Wavelength stretching caused by metric expansion of space; at z = 14, ultraviolet light stretches 15-fold into near-infrared.',
      },
      {
        term: 'Sun–Earth L2 Halo Orbit',
        formulaOrTag: '1.5 Million km Anti-Sun',
        explanation:
          'Gravitational balance point where the Sun, Earth, and Moon all stay on one side of the sunshield simultaneously.',
      },
      {
        term: 'Diffraction Limit',
        formulaOrTag: 'θ ≈ 1.22 · λ / D',
        explanation:
          'Fundamental optical sharpness determined by wavelength (λ) divided by primary mirror diameter (D = 6.5 m).',
      },
    ],
    galleryImages: [
      {
        id: 'webb-plate-1',
        title: 'Gold-Coated Beryllium Primary Mirror',
        tag: '18 Hex Panels · 6.5 m',
        image: SPACE_IMAGES.deepTelescope,
        caption:
          'Vapor-deposited gold reflects 98% of infrared light while the five-layer Kapton shield cools optics to 39 Kelvin.',
      },
      {
        id: 'webb-plate-2',
        title: 'Infrared View of Star Nurseries',
        tag: 'NIRCam 0.9 – 4.7 μm',
        image: SPACE_IMAGES.heroNebula,
        caption:
          'Long-wavelength infrared imaging slices cleanly through interstellar dust cliffs opaque to visible-light telescopes.',
      },
      {
        id: 'webb-plate-3',
        title: 'Deep-Field Lensed Early Galaxies',
        tag: 'Redshift z > 14 Frontier',
        image: SPACE_IMAGES.gravitationalLensing,
        caption:
          'Natural gravitational lenses magnify early galaxies assembling less than 300 million years after the Big Bang.',
      },
    ],
  },

  'hubble-ultraviolet-archive': {
    academicTrack: 'Multi-Wavelength Optical & UV Astronomy',
    deepDiveSections: [
      {
        heading: 'Unmatched Ultraviolet Sensitivity Above Earth’s Ozone',
        content:
          'Earth’s stratospheric ozone layer thankfully blocks harsh ultraviolet radiation—making ground-based UV astronomy impossible. Orbiting 535 kilometers above the atmosphere, Hubble remains humanity’s premier ultraviolet observatory, studying super-hot massive stars, planetary aurorae on Jupiter and Saturn, and ionized hydrogen clouds between galaxies.',
      },
      {
        heading: 'Three Decades of Time-Domain Science',
        content:
          'Five crewed Space Shuttle servicing missions upgraded Hubble’s cameras, spectrographs, solar arrays, and gyroscopes over 19 years. That remarkable longevity created a 35-year visual baseline enabling astronomers to watch distant supernova shock rings expand, track storm lifetimes on Neptune, and measure proper motions of stars inside globular clusters.',
      },
    ],
    studyConcepts: [
      {
        term: 'Fine Guidance Pointing Lock',
        formulaOrTag: '0.007 arcsecond stability',
        explanation:
          'Precision reaction-wheel pointing equivalent to holding a laser beam steady on a coin 320 kilometers away.',
      },
      {
        term: 'Hubble Deep Field Integration',
        formulaOrTag: '> 1,000,000 s exposures',
        explanation:
          'Staring at a seemingly empty patch of sky reveals over 10,000 galaxies stretching back across cosmic history.',
      },
      {
        term: 'Multi-Wavelength Synergy',
        formulaOrTag: 'UV (Hubble) + IR (Webb)',
        explanation:
          'Combining hot young star UV light with dusty cool gas IR light builds a complete physical census of galaxy evolution.',
      },
    ],
    galleryImages: [
      {
        id: 'hubble-plate-1',
        title: 'Ultraviolet & Optical Dust Pillars',
        tag: '115 – 2,500 nm Bandpass',
        image: SPACE_IMAGES.pillarsNebula,
        caption:
          'Iconic visible and UV emission lines from ionized oxygen, sulfur, and hydrogen trace newborn stellar radiation fronts.',
      },
      {
        id: 'hubble-plate-2',
        title: 'Grand-Design Spiral Structure',
        tag: 'Optical Deep-Field Archive',
        image: SPACE_IMAGES.spiralGalaxy,
        caption:
          'Cepheid variable star measurements across nearby spiral galaxies anchored the extragalactic distance ladder.',
      },
      {
        id: 'hubble-plate-3',
        title: 'Outer Planet Storm Monitoring',
        tag: '30-Year Time Baseline',
        image: SPACE_IMAGES.jupiterStorms,
        caption:
          'Annual outer-planet atmospheric surveys track the long-term shrinkage and color shifts of Jupiter’s Great Red Spot.',
      },
    ],
  },

  'gaia-astrometry-mission': {
    academicTrack: 'Galactic Archaeology & Precision Astrometry',
    deepDiveSections: [
      {
        heading: 'Micro-Arcsecond Parallax & 6D Phase Space',
        content:
          'As Gaia orbits the Sun at L2, nearby stars shift subtly against distant quasars due to Earth’s changing perspective—a geometric effect called trigonometric parallax. By scanning the entire sky continuously with twin rectangular mirrors focused onto a billion-pixel CCD mosaic, Gaia measured exact 3D positions and 3D velocities ("6D phase space") for nearly two billion stars.',
      },
      {
        heading: 'Uncovering the Milky Way’s Ancient Mergers',
        content:
          'Even billions of years after a smaller galaxy is shredded by the Milky Way’s gravity, its stars retain matching orbital energy, angular momentum, and chemical fingerprints. Gaia revealed the "Gaia-Enceladus Sausage"—the wreckage of a major dwarf galaxy collision 10 billion years ago that puffed up our galaxy’s thick disk and inner stellar halo.',
      },
    ],
    studyConcepts: [
      {
        term: 'Trigonometric Parallax',
        formulaOrTag: 'd (parsecs) = 1 / p (arcsec)',
        explanation:
          'Direct geometric distance measurement requiring zero astrophysical assumptions; Gaia resolves angles down to 20 micro-arcseconds.',
      },
      {
        term: 'Hertzsprung–Russell Precision Diagram',
        formulaOrTag: '1.8 Billion Luminosities',
        explanation:
          'Exact distances transformed stellar luminosity-temperature plots, uncovering white-dwarf crystallization cooling pauses.',
      },
      {
        term: 'Astrometric Black Hole Detection',
        formulaOrTag: 'Gaia BH3 · 33 M☉',
        explanation:
          'Tracking the tiny wobble of an ordinary star orbiting an invisible companion exposes dormant stellar-mass black holes.',
      },
    ],
    galleryImages: [
      {
        id: 'gaia-plate-1',
        title: 'Deep Galactic Starfield Census',
        tag: '1.8+ Billion Catalogued Stars',
        image: SPACE_IMAGES.deepCosmicStarfield,
        caption:
          'Precision astrometry converts a flat 2D sky into a dynamic 3D simulation of stellar streams and open clusters.',
      },
      {
        id: 'gaia-plate-2',
        title: 'Galactic Disk Dynamics',
        tag: 'Milky Way Archaeology',
        image: SPACE_IMAGES.galaxyPrimarySpiral,
        caption:
          'Gaia mapped vertical ripples across our galactic disk excited by recurring passes of the Sagittarius dwarf galaxy.',
      },
      {
        id: 'gaia-plate-3',
        title: 'High-Precision L2 Observatory Era',
        tag: '1.0 Gigapixel Focal Plane',
        image: SPACE_IMAGES.deepTelescope,
        caption:
          'Stationed at the thermally stable L2 point, Gaia achieved astrometric accuracy equivalent to measuring a human hair 1,000 km away.',
      },
    ],
  },

  'event-horizon-array': {
    academicTrack: 'Radio Interferometry & Signal Processing',
    deepDiveSections: [
      {
        heading: 'Synthesizing an Earth-Sized Telescope Aperture',
        content:
          'An optical or radio telescope’s sharpness scales directly with its diameter. By pairing millimeter-wave dishes on mountains in Chile, Hawaii, Mexico, Arizona, Europe, Greenland, and the South Pole, Very Long Baseline Interferometry (VLBI) creates a virtual 10,700-kilometer dish—and as Earth rotates beneath the target, each station pair sweeps out additional Fourier frequency samples.',
      },
      {
        heading: 'Hydrogen Masers & Petabyte Offline Correlation',
        content:
          'Because fiber-optic cables cannot carry terabits per second from Antarctica in real time, each telescope records raw electromagnetic wave voltage onto racks of helium-filled hard drives stamped by hydrogen-maser atomic clocks. Shipped to MIT Haystack and Bonn supercomputers, correlators align arrival times to picoseconds to reconstruct black-hole images.',
      },
    ],
    studyConcepts: [
      {
        term: 'Aperture Synthesis (u–v Plane)',
        formulaOrTag: 'θ ≈ λ / B_max (19 μas)',
        explanation:
          'Mathematical Fourier transform method reconstructing high-resolution sky images from phase differences between separated radio dishes.',
      },
      {
        term: 'Hydrogen Maser Clock Stability',
        formulaOrTag: '1 sec drift / 100 Myr',
        explanation:
          'Ultra-stable atomic frequency reference keeping independent continents phase-coherent at 230 and 345 GHz millimeter frequencies.',
      },
      {
        term: 'Synchrotron Linear Polarization',
        formulaOrTag: 'Magnetic Field Mapping',
        explanation:
          'Orientation of polarized millimeter waves reveals twisting helical magnetic fields funneling gas into supermassive black holes.',
      },
    ],
    galleryImages: [
      {
        id: 'eht-plate-1',
        title: 'High-Altitude Millimeter Array',
        tag: '5,058 m · Atacama Plateau',
        image: SPACE_IMAGES.radioTelescopeArray,
        caption:
          'Ultra-dry high desert air minimizes atmospheric water vapor that otherwise absorbs 1.3-mm and 0.87-mm cosmic radio waves.',
      },
      {
        id: 'eht-plate-2',
        title: 'Resolved Event-Horizon Shadow',
        tag: '230 / 345 GHz Reconstruction',
        image: SPACE_IMAGES.blackHole,
        caption:
          'Direct interferometric imaging confirmed asymmetric relativistic beaming and Einstein’s shadow size prediction.',
      },
      {
        id: 'eht-plate-3',
        title: 'Active Galactic Nuclei Host',
        tag: '55 Million Light-Years',
        image: SPACE_IMAGES.galaxyPrimarySpiral,
        caption:
          'Multi-wavelength campaigns connect event-horizon physics directly to kiloparsec-scale relativistic galactic jets.',
      },
    ],
  },

  'chandra-xray-universe': {
    academicTrack: 'High-Energy Astrophysics & Grazing-Incidence Optics',
    deepDiveSections: [
      {
        heading: 'Focusing X-Rays With Grazing-Incidence Mirrors',
        content:
          'High-energy X-rays strike ordinary parabolic telescope mirrors like bullets hitting a wall—passing right through or getting absorbed. Instead, X-ray observatories use four nested pairs of barrel-shaped, iridium-coated glass cylinders (Wolter Type I optics). Like stones skipping across a pond, X-rays graze these atomically smooth walls at under 1 degree to converge onto cryogenic CCD detectors.',
      },
      {
        heading: 'Supernova Nucleosynthesis & Cosmic Recycling',
        content:
          'Every iron atom in human blood and silicon atom in Earth’s crust was forged inside massive stars and blasted outward by core-collapse or thermonuclear supernovae. X-ray spectroscopy maps glowing elemental shells of oxygen, neon, magnesium, silicon, and iron expanding at 5,000 km/s through supernova remnants, showing how dying stars seed future planetary systems.',
      },
    ],
    studyConcepts: [
      {
        term: 'Wolter Type I Grazing Optics',
        formulaOrTag: 'Grazing angle < 1°',
        explanation:
          'Nested paraboloid-hyperboloid cylindrical mirrors that deflect high-energy X-ray photons cleanly to a sharp sub-arcsecond focus.',
      },
      {
        term: 'Bremsstrahlung & Line Emission',
        formulaOrTag: 'T = 10⁷ – 10⁸ K Plasma',
        explanation:
          'Superheated galaxy-cluster gas radiates X-rays as fast electrons brake near atomic nuclei and excite ionized heavy-element lines.',
      },
      {
        term: 'Pulsar Wind Nebulae',
        formulaOrTag: 'Rapidly Spinning Neutron Star',
        explanation:
          'Relativistic electron winds driven by magnetized neutron stars rotating dozens of times per second inside supernova shells.',
      },
    ],
    galleryImages: [
      {
        id: 'chandra-plate-1',
        title: 'Supernova Remnant & Central Pulsar',
        tag: '0.1 – 10.0 keV X-Ray Composite',
        image: SPACE_IMAGES.xraySupernovaRemnant,
        caption:
          'Electric-blue shock fronts mark relativistic electrons accelerated by an expanding supernova blast wave.',
      },
      {
        id: 'chandra-plate-2',
        title: 'Galaxy Cluster Dark Matter Proof',
        tag: 'X-Ray + Lensing Synergy',
        image: SPACE_IMAGES.gravitationalLensing,
        caption:
          'Comparing X-ray hot gas friction with gravitational lensing peaks in colliding clusters directly exposes invisible dark matter.',
      },
      {
        id: 'chandra-plate-3',
        title: 'Black Hole Accretion Corona',
        tag: 'Relativistic Iron Kα Line',
        image: SPACE_IMAGES.blackHole,
        caption:
          'Broadened X-ray iron emission lines reflect off plasma plunging within a few gravitational radii of spinning black holes.',
      },
    ],
  },

  'apollo-crewed-moonwalks': {
    academicTrack: 'Human Factors, Propulsion & Field Geology',
    deepDiveSections: [
      {
        heading: 'Three-Stage Cryogenic Rocketry: Inside Saturn V',
        content:
          'To hurl 45 metric tons toward the Moon, Saturn V combined three distinct propulsion stages. The first stage burned kerosene (RP-1) and liquid oxygen for dense thrust at sea level; the second and third stages switched to ultra-efficient liquid hydrogen (LH₂) and liquid oxygen, firing the S-IVB third stage twice—first to achieve Earth parking orbit, then again for Trans-Lunar Injection.',
      },
      {
        heading: 'Human Biomechanics in 1/6th Gravity',
        content:
          'Inside pressurized A7L spacesuits weighing 82 kg on Earth (just 13.6 kg on the Moon), astronauts quickly discovered that normal terrestrial walking felt awkward because their mass—and inertia—remained unchanged while downward traction dropped sixfold. Crews naturally adapted to an energy-saving kangaroo-hop lope and later drove battery-powered Lunar Roving Vehicles across steep highland slopes.',
      },
    ],
    studyConcepts: [
      {
        term: 'Tsiolkovsky Rocket Equation',
        formulaOrTag: 'Δv = I_sp · g₀ · ln(m₀ / m_f)',
        explanation:
          'Fundamental aerospace law explaining why multi-stage rockets shed empty tanks to reach orbital and translunar velocity.',
      },
      {
        term: 'Liquid-Cooled Garment (LCVG)',
        formulaOrTag: '90 m water-cooling tubing',
        explanation:
          'Spandex undergarment threaded with chilled water tubes preventing astronauts from overheating inside thermally insulated vacuum suits.',
      },
      {
        term: 'Apollo Guidance Computer (AGC)',
        formulaOrTag: '74 KB rope memory · Real-time OS',
        explanation:
          'First silicon integrated-circuit flight computer featuring priority-scheduled multitasking that saved Apollo 11 during radar overload alarms.',
      },
    ],
    galleryImages: [
      {
        id: 'apollo-eva-1',
        title: 'Saturn V Morning Liftoff',
        tag: '110.6 m · 3,000 Metric Tons',
        image: SPACE_IMAGES.saturnVLaunch,
        caption:
          'Still one of the most reliable super-heavy rockets ever flown, completing 13 launches without a single payload loss.',
      },
      {
        id: 'apollo-eva-2',
        title: 'Surface Field Geology Operations',
        tag: '80.6 Total EVA Hours',
        image: SPACE_IMAGES.apolloLunarLanding,
        caption:
          'Twelve moonwalkers collected core tubes, deployed ALSEP geophysical stations, and mapped ancient volcanic glass beads.',
      },
      {
        id: 'apollo-eva-3',
        title: 'Extravehicular Suit Evolution',
        tag: 'A7L to Modern EVA Heritage',
        image: SPACE_IMAGES.astronautSpacewalk,
        caption:
          'Autonomous portable life-support packs pioneered on the Moon evolved directly into modern orbital and Artemis EVA systems.',
      },
    ],
  },

  'artemis-crewed-landers': {
    academicTrack: 'Deep-Space Crew Systems & Surface Landers',
    deepDiveSections: [
      {
        heading: 'Modular Deep-Space Crew & Lander Architecture',
        content:
          'Artemis splits crew launch and lunar landing across specialized vehicles: the Orion spacecraft (with its European Service Module) carries four astronauts safely across cislunar space and back through 2,760 °C Earth reentry, while commercial Human Landing Systems (HLS) wait in lunar orbit to ferry crews smoothly down to rugged south-pole terrain and back aloft.',
      },
      {
        heading: 'Preparing for Mars: Radiation & Autonomous Medicine',
        content:
          'Low-Earth orbit crews sit inside Earth’s protective Van Allen magnetic shield and can return home in hours. Artemis expeditions venture 1,000 times farther from Earth, testing solar-storm radiation shelters, autonomous clinical diagnostics, long-duration surface rovers, and dust-tolerant airlocks essential for 2.5-year Mars journeys.',
      },
    ],
    studyConcepts: [
      {
        term: 'Near-Rectilinear Halo Orbit Staging',
        formulaOrTag: 'Perilune 3,000 km',
        explanation:
          'Cislunar transfer rendezvous point allowing crew capsules and heavy lunar landers to dock with minimal propellant overhead.',
      },
      {
        term: 'Avcoat Ablative Heat Shield',
        formulaOrTag: '2,760 °C peak reentry',
        explanation:
          'Controlled charring composite shield dissipating nearly 30× the thermal energy of a low-Earth orbital return.',
      },
      {
        term: 'Pressurized Lunar Terrain Vehicle',
        formulaOrTag: 'Multi-day polar range',
        explanation:
          'Unpressurized and pressurized electric rovers extending astronaut geological reach tens of kilometers from Base Camp.',
      },
    ],
    galleryImages: [
      {
        id: 'artemis-crew-1',
        title: 'Artemis Lunar South-Pole Base',
        tag: 'Sustained Surface Presence',
        image: SPACE_IMAGES.lunarBaseSouthPole,
        caption:
          'Pressurized habitats, vertical solar power towers, and mobility rovers anchor multi-week polar science campaigns.',
      },
      {
        id: 'artemis-crew-2',
        title: 'Cislunar Transfer Geometry',
        tag: 'Orion Crew Trajectory',
        image: SPACE_IMAGES.apolloEarthrise,
        caption:
          'Artemis II’s crewed free-return flyby takes four astronauts farther from Earth than any humans in history.',
      },
      {
        id: 'artemis-crew-3',
        title: 'Super-Heavy Launch Infrastructure',
        tag: '39.1 MN SLS / HLS Lift',
        image: SPACE_IMAGES.rocketLaunch,
        caption:
          'Combining government heavy lift and reusable commercial rockets multiplies total mass delivered to the lunar surface.',
      },
    ],
  },

  'international-space-station': {
    academicTrack: 'Microgravity Research & Closed-Loop Life Support',
    deepDiveSections: [
      {
        heading: 'Why Microgravity Transforms Physics & Biology',
        content:
          'Gravity masks subtle physical forces on Earth by driving buoyancy-driven convection and sedimentation. In free-fall orbit (10⁻⁶ g), proteins grow into far larger, defect-free crystals for drug design, flames burn as cool spherical droplets revealing clean soot chemistry, and ultra-cold Bose–Einstein condensates hover freely for seconds instead of milliseconds.',
      },
      {
        heading: 'Closing the Environmental Life Support Loop',
        content:
          'Hauling water and oxygen from Earth costs thousands of dollars per kilogram. The station’s Environmental Control and Life Support System (ECLSS) recycles over 98% of crew urine, sweat, and cabin humidity into ultra-pure drinking water while splitting water via electrolysis into oxygen—and reacting waste CO₂ with hydrogen in a Sabatier reactor to recover even more water.',
      },
    ],
    studyConcepts: [
      {
        term: 'Continuous Free-Fall (Microgravity)',
        formulaOrTag: 'g_408km ≈ 88.5% of Earth g',
        explanation:
          'Astronauts float not because gravity disappears, but because the station falls sideways around Earth at 7.66 km/s matching Earth’s curvature.',
      },
      {
        term: 'Sabatier Carbon Dioxide Recovery',
        formulaOrTag: 'CO₂ + 4H₂ → CH₄ + 2H₂O',
        explanation:
          'Catalytic chemical reactor converting exhaled cabin carbon dioxide back into recyclable liquid water.',
      },
      {
        term: 'Atmospheric Drag & Reboost',
        formulaOrTag: '~2 km altitude loss / month',
        explanation:
          'Tenuous upper thermosphere molecules slowly slow the 420-ton station, requiring periodic thruster reboosts by visiting spacecraft.',
      },
    ],
    galleryImages: [
      {
        id: 'iss-plate-1',
        title: 'Modular Orbital Laboratory',
        tag: '408 km LEO · 916 m³ Volume',
        image: SPACE_IMAGES.orbitalStation,
        caption:
          'Sixteen pressurized modules built by five international partner agencies span the length of a football field.',
      },
      {
        id: 'iss-plate-2',
        title: 'Orbital Maintenance Spacewalk',
        tag: '270+ Station EVAs',
        image: SPACE_IMAGES.astronautSpacewalk,
        caption:
          'Astronauts install roll-out solar arrays, swap ammonia thermal pumps, and mount exterior astrophysics sensors.',
      },
      {
        id: 'iss-plate-3',
        title: 'From Sputnik to Orbital Habitats',
        tag: 'Continuous LEO Heritage',
        image: SPACE_IMAGES.dawnOrbitSatellite,
        caption:
          'Over 25 years of unbroken human presence in orbit laid the foundation for next-generation commercial stations.',
      },
    ],
  },

  'lunar-gateway-habitat': {
    academicTrack: 'Three-Body Astrodynamics & Solar-Electric Propulsion',
    deepDiveSections: [
      {
        heading: 'Three-Body Mechanics of the Near-Rectilinear Halo Orbit',
        content:
          'Unlike simple Keplerian orbits around one body, Gateway’s Near-Rectilinear Halo Orbit (NRHO) exploits the combined gravitational pull of Earth and the Moon simultaneously. Sweeping close to the lunar north pole and soaring 70,000 kilometers above the south pole every 6.5 days, it requires remarkably little station-keeping fuel while avoiding long eclipses inside the Moon’s shadow.',
      },
      {
        heading: 'High-Power Solar-Electric Hall Propulsion',
        content:
          'Gateway’s Power and Propulsion Element (PPE) pioneers a 60-kilowatt solar-electric propulsion bus—more than three times stronger than any previous ion-drive spacecraft. Ionizing xenon gas with magnetic fields and accelerating ions to 30+ km/s delivers ten times the fuel efficiency of chemical rockets for deep-space logistics.',
      },
    ],
    studyConcepts: [
      {
        term: 'Near-Rectilinear Halo Orbit (NRHO)',
        formulaOrTag: '3,000 × 70,000 km · 6.5 d',
        explanation:
          'Stable Earth–Moon three-body orbit providing unobstructed solar power, continuous Earth radio contact, and efficient south-pole access.',
      },
      {
        term: 'Hall-Effect Ion Thruster',
        formulaOrTag: 'I_sp ≈ 2,500 – 3,000 s',
        explanation:
          'Electric propulsion engine using crossed electric and magnetic fields to accelerate ionized xenon propellant with ultra-high efficiency.',
      },
      {
        term: 'Deep-Space Dosimetry Suite',
        formulaOrTag: 'GCR & SPE Monitoring',
        explanation:
          'External radiation sensors characterizing galactic cosmic rays and solar storms outside Earth’s protective magnetosphere.',
      },
    ],
    galleryImages: [
      {
        id: 'gateway-plate-1',
        title: 'Cislunar Orbital Vantage',
        tag: 'NRHO Staging Hub',
        image: SPACE_IMAGES.apolloEarthrise,
        caption:
          'Unbroken Earth line-of-sight turns Gateway into a communications relay and orbital depot for lunar surface crews.',
      },
      {
        id: 'gateway-plate-2',
        title: 'South-Pole Surface Link',
        tag: 'Lander Sortie Destination',
        image: SPACE_IMAGES.lunarBaseSouthPole,
        caption:
          'Reusable lunar landers ferry astronauts between Gateway’s orbital airlock and polar base-camp habitats.',
      },
      {
        id: 'gateway-plate-3',
        title: 'Orbital Habitat Heritage',
        tag: 'International Partner Modules',
        image: SPACE_IMAGES.orbitalStation,
        caption:
          'International docking standards and robotics developed on the ISS scale directly to cislunar deep-space assembly.',
      },
    ],
  },

  'spacesuits-life-support': {
    academicTrack: 'Biomedical Engineering & Thermal Protection',
    deepDiveSections: [
      {
        heading: 'The Physics of Spacesuit Pressure & Mobility',
        content:
          'Inflate a rubber glove to sea-level pressure (14.7 psi) in a vacuum and it turns stiff as a car tire. Spacesuits solve this by operating at lower pure-oxygen pressure (4.3–8.2 psi) combined with constant-volume convoluted bearings at the shoulders, waist, hips, and knees so bending a joint never compresses internal gas volume.',
      },
      {
        heading: 'Conquering Abrasive Lunar Regolith Dust',
        content:
          'With no wind or liquid water to round rock grains over billions of years, lunar dust consists of microscopic, razor-sharp basaltic glass shards electrostatically charged by solar UV light. Next-generation lunar suits introduce rear-entry suitports—allowing astronauts to climb in from the back while the dusty exterior stays sealed outside the habitat.',
      },
    ],
    studyConcepts: [
      {
        term: 'Decompression Pre-Breathe Protocol',
        formulaOrTag: '4.3 – 8.2 psi pure O₂',
        explanation:
          'Purging dissolved nitrogen from astronauts’ blood before stepping into a lower-pressure suit prevents painful decompression sickness.',
      },
      {
        term: 'Rapid-Cycle Amine CO₂ Scrubber',
        formulaOrTag: 'Vacuum-regenerated bed',
        explanation:
          'Dual-chamber chemical scrubber that vents absorbed carbon dioxide and moisture directly to space vacuum while the other bed breathes.',
      },
      {
        term: 'Multi-Layer Insulation (MLI)',
        formulaOrTag: '14+ Reflective Layers',
        explanation:
          'Alternating aluminized Mylar and Dacron spacers stopping radiative heat loss in -210 °C crater shadows and solar roasting at +120 °C.',
      },
    ],
    galleryImages: [
      {
        id: 'eva-plate-1',
        title: 'Orbital Extravehicular Operations',
        tag: '8-Hour Autonomous PLSS',
        image: SPACE_IMAGES.astronautSpacewalk,
        caption:
          'Gold-vapor helmet visors reject harsh unfiltered ultraviolet and infrared solar radiation during orbital spacewalks.',
      },
      {
        id: 'eva-plate-2',
        title: 'Polar Surface EVA Environment',
        tag: '280 °C Thermal Swing',
        image: SPACE_IMAGES.lunarBaseSouthPole,
        caption:
          'Articulated lower-body joints let planetary geologists kneel, core icy regolith, and hike steep south-pole slopes.',
      },
      {
        id: 'eva-plate-3',
        title: 'Apollo A7L Moonwalk Lineage',
        tag: '1/6 g Field Heritage',
        image: SPACE_IMAGES.apolloLunarLanding,
        caption:
          'Lessons from dusty Apollo zippers and glove fatigue directly shaped modern bearing-sealed rear-entry planetary suits.',
      },
    ],
  },

  'orbital-launch-vehicles': {
    academicTrack: 'Cryogenic Propulsion & Reusable Launch Systems',
    deepDiveSections: [
      {
        heading: 'Full-Flow Staged Combustion & Methane Fuel',
        content:
          'In a full-flow staged combustion engine, 100% of the liquid methane flows through a fuel-rich preburner while 100% of the liquid oxygen flows through an oxygen-rich preburner before combining as hot gases inside the main chamber at 300+ bar pressure. Burning clean methane avoids soot coking inside turbine blades and matches propellant that can be synthesized on Mars via Sabatier chemistry.',
      },
      {
        heading: 'Orbital Propellant Transfer: Breaking the Tyranny of the Rocket Equation',
        content:
          'Even the tallest rocket spends roughly 90% of its liftoff mass just reaching low-Earth orbit. Refilling an upper stage in orbit via dedicated tanker flights effectively resets the Tsiolkovsky rocket equation in space—enabling a single vehicle to haul over 100 metric tons directly to the Moon or Mars.',
      },
    ],
    studyConcepts: [
      {
        term: 'Specific Impulse (I_sp)',
        formulaOrTag: '330 – 380 s (Methalox)',
        explanation:
          'Propulsion efficiency metric measuring seconds of thrust produced per unit weight of propellant—higher I_sp means higher exhaust velocity.',
      },
      {
        term: 'Supersonic Retropropulsion',
        formulaOrTag: 'Mach 3+ Booster Reentry',
        explanation:
          'Firing rocket engines directly into hypersonic incoming airflow to decelerate tall boosters for pinpoint vertical touchdown.',
      },
      {
        term: 'Cryogenic Boil-Off Management',
        formulaOrTag: 'LOX 90 K · LCH₄ 111 K',
        explanation:
          'Active sunshields and cryo-coolers minimizing evaporation of super-cold propellants stored in orbital tanker depots.',
      },
    ],
    galleryImages: [
      {
        id: 'launch-plate-1',
        title: 'Super-Heavy Night Orbital Launch',
        tag: '74.4 MN Liftoff Thrust',
        image: SPACE_IMAGES.rocketLaunch,
        caption:
          'Clustered methane-oxygen engines lift reusable heavy-class payloads past Max-Q into low-Earth staging orbits.',
      },
      {
        id: 'launch-plate-2',
        title: 'Saturn V Historical Benchmark',
        tag: '118 t LEO · Apollo Era',
        image: SPACE_IMAGES.saturnVLaunch,
        caption:
          'Comparing Saturn V’s expendable kerosene-hydrogen stages with modern stainless-steel reusable vehicles illustrates 60 years of propulsion gains.',
      },
      {
        id: 'launch-plate-3',
        title: 'Cislunar Heavy Payload Delivery',
        tag: '100+ Metric Tons Refueled',
        image: SPACE_IMAGES.lunarBaseSouthPole,
        caption:
          'In-orbit refueling unlocks heavy pressurized habitats, surface power plants, and large telescopes beyond Earth orbit.',
      },
    ],
  },
};

export function getTopicEnrichment(topicId: string, categoryId: CategoryId): TopicEnrichment {
  if (TOPIC_ENRICHMENTS[topicId]) {
    return TOPIC_ENRICHMENTS[topicId];
  }
  const fallbackByCategory: Record<CategoryId, string> = {
    missions: 'apollo-lunar-program',
    'solar-system': 'saturn-ring-dynamics',
    'deep-universe': 'black-holes-relativity',
    observatories: 'webb-infrared-observatory',
    'human-spaceflight': 'international-space-station',
  };
  return TOPIC_ENRICHMENTS[fallbackByCategory[categoryId]];
}
