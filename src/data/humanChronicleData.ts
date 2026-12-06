import { SPACE_IMAGES } from './spaceData';

export type ChronicleEraId = 'all' | 'dawn' | 'lunar' | 'orbital' | 'modern';

export interface ChronicleEraMeta {
  id: Exclude<ChronicleEraId, 'all'>;
  label: string;
  shortLabel: string;
  span: string;
  image: string;
  summary: string;
}

export interface SpaceMilestone {
  id: string;
  chapter: string;
  year: string;
  eraId: Exclude<ChronicleEraId, 'all'>;
  eraLabel: string;
  title: string;
  subtitle: string;
  image: string;
  imageCaption: string;
  narrative: string;
  breakthrough: string;
  legacy: string;
  metrics: { label: string; value: string; unit?: string }[];
  relatedTopicId?: string;
}

export const CHRONICLE_ERAS: ChronicleEraMeta[] = [
  {
    id: 'dawn',
    label: 'Dawn of Orbit',
    shortLabel: 'Dawn of Orbit',
    span: '1957 – 1968',
    image: SPACE_IMAGES.dawnOrbitSatellite,
    summary: 'First artificial satellites, human orbital flight, spacewalks, and orbital rendezvous.',
  },
  {
    id: 'lunar',
    label: 'Lunar Triumph',
    shortLabel: 'Lunar Triumph',
    span: '1969 – 1979',
    image: SPACE_IMAGES.apolloLunarLanding,
    summary: 'Apollo lunar landings, first space stations, and outer-planet Grand Tour probes.',
  },
  {
    id: 'orbital',
    label: 'Stations & Deep Probes',
    shortLabel: 'Stations & Probes',
    span: '1980 – 2014',
    image: SPACE_IMAGES.orbitalStation,
    summary: 'Reusable shuttles, Hubble deep fields, continuous ISS habitation, and Cassini at Saturn.',
  },
  {
    id: 'modern',
    label: 'Artemis & Cosmic Dawn',
    shortLabel: 'Modern & Future',
    span: '2015 – 2030s',
    image: SPACE_IMAGES.deepTelescope,
    summary: 'Reusable rockets, Pluto & solar corona flybys, Webb infrared optics, and Artemis return.',
  },
];

export const HUMAN_SPACE_MILESTONES: SpaceMilestone[] = [
  {
    id: 'ms-1957-sputnik',
    chapter: '01',
    year: '1957',
    eraId: 'dawn',
    eraLabel: 'Era I · Dawn of Orbit',
    title: 'Sputnik 1 & The First Artificial Satellite',
    subtitle: 'Humanity breaks Earth’s gravitational grip and opens the Space Age.',
    image: SPACE_IMAGES.dawnOrbitSatellite,
    imageCaption: 'Fig. 1 — Polished spherical orbital satellite gliding above Earth’s curved cobalt atmosphere.',
    narrative:
      'On October 4, 1957, a 58-centimeter pressurized aluminum sphere launched atop an R-7 rocket entered elliptical low-Earth orbit, broadcasting rhythmic dual-frequency radio pulses heard by receivers around the globe. For the first time in four billion years of planetary history, a human-built object circled Earth every 96.2 minutes.',
    breakthrough:
      'Demonstrated orbital mechanics, multi-stage liquid rocket staging, and upper-atmosphere drag measurement via radio Doppler shift.',
    legacy:
      'Catalyzed global aerospace engineering, satellite communications, weather forecasting, and orbital navigation.',
    metrics: [
      { label: 'Orbital Period', value: '96.2', unit: 'min' },
      { label: 'Mass', value: '83.6', unit: 'kg' },
      { label: 'Total Orbits', value: '1,440', unit: 'revolutions' },
    ],
  },
  {
    id: 'ms-1961-gagarin',
    chapter: '02',
    year: '1961',
    eraId: 'dawn',
    eraLabel: 'Era I · Dawn of Orbit',
    title: 'Vostok 1 & Yuri Gagarin’s First Human Spaceflight',
    subtitle: 'A 108-minute orbital voyage proves humans can survive launch acceleration and weightlessness.',
    image: SPACE_IMAGES.apolloEarthrise,
    imageCaption: 'Fig. 2 — Human perspective of Earth’s sunlit blue atmosphere framed against pitch-black space.',
    narrative:
      'On April 12, 1961, cosmonaut Yuri Gagarin lifted off from Baikonur aboard Vostok 1, completing a full orbit around Earth at an apogee of 327 kilometers before reentering safely. Weeks later, Alan Shepard and John Glenn followed with Mercury suborbital and orbital flights, proving human cognition and physiological stability in microgravity.',
    breakthrough:
      'Pressurized human life-support cabin, ablative spherical reentry heat shield, and automated orbital attitude control.',
    legacy:
      'Established crewed spaceflight medicine and showed that human pilots could operate spacecraft in orbit.',
    metrics: [
      { label: 'Flight Duration', value: '108', unit: 'minutes' },
      { label: 'Peak Altitude', value: '327', unit: 'km' },
      { label: 'Orbital Speed', value: '27,400', unit: 'km/h' },
    ],
  },
  {
    id: 'ms-1965-eva',
    chapter: '03',
    year: '1965',
    eraId: 'dawn',
    eraLabel: 'Era I · Dawn of Orbit',
    title: 'First Spacewalk (EVA) & Orbital Rendezvous',
    subtitle: 'Astronauts step directly into the vacuum of space and master docking two craft in orbit.',
    image: SPACE_IMAGES.astronautSpacewalk,
    imageCaption: 'Fig. 3 — Extravehicular operations in hard orbital vacuum high above Earth’s cloud decks.',
    narrative:
      'In March 1965, Alexei Leonov floated outside Voskhod 2 for twelve minutes as humanity’s first spacewalker, soon followed by Ed White during Gemini 4. Across the Gemini program (1965–1966), crews perfected orbital maneuvering, two-week endurance flights, and the first physical docking between two spacecraft in orbit.',
    breakthrough:
      'Multi-layer pressurized EVA spacesuits, precision orbital phase matching, and computer-assisted rendezvous radar.',
    legacy:
      'Unlocked the orbital assembly and docking choreography essential for Apollo lunar orbit rendezvous and future space stations.',
    metrics: [
      { label: 'First EVA', value: '12', unit: 'min (Voskhod 2)' },
      { label: 'First Docking', value: '1966', unit: 'Gemini VIII' },
      { label: 'Suit Pressure', value: '3.7 – 4.3', unit: 'psi' },
    ],
    relatedTopicId: 'spacesuits-life-support',
  },
  {
    id: 'ms-1969-apollo',
    chapter: '04',
    year: '1969',
    eraId: 'lunar',
    eraLabel: 'Era II · Lunar Triumph',
    title: 'Apollo 11 & Six Crewed Lunar Landings (1969–1972)',
    subtitle: 'Humanity sets foot on another celestial body and returns 382 kg of lunar geology.',
    image: SPACE_IMAGES.apolloLunarLanding,
    imageCaption: 'Fig. 4 — Apollo Lunar Module resting on cratered dust with bootprints and Earth suspended overhead.',
    narrative:
      'On July 20, 1969, Lunar Module Eagle touched down at Tranquility Base as Neil Armstrong and Buzz Aldrin stepped onto the Moon while Michael Collins orbited overhead. Five subsequent landings—Apollo 12, 14, 15, 16, and 17—expanded surface stays to three days, introduced electric Lunar Roving Vehicles, and turned the Moon into an active geological field site.',
    breakthrough:
      'Saturn V super-heavy launch vehicle, real-time digital Apollo Guidance Computer, and lunar orbit rendezvous architecture.',
    legacy:
      'Remains humanity’s farthest crewed voyage (400,171 km on Apollo 13) and anchored Solar System impact dating.',
    metrics: [
      { label: 'Moonwalkers', value: '12', unit: 'astronauts' },
      { label: 'Samples', value: '382', unit: 'kg lunar rock' },
      { label: 'Distance', value: '384,400', unit: 'km' },
    ],
    relatedTopicId: 'apollo-lunar-program',
  },
  {
    id: 'ms-1971-stations',
    chapter: '05',
    year: '1971 – 1973',
    eraId: 'lunar',
    eraLabel: 'Era II · Lunar Triumph',
    title: 'Salyut 1, Skylab & The First Orbital Laboratories',
    subtitle: 'Spaceflight transitions from brief capsule sorties to multi-month living and research in orbit.',
    image: SPACE_IMAGES.orbitalStation,
    imageCaption: 'Fig. 5 — Pressurized solar-powered orbital habitat circling above Earth’s stratosphere.',
    narrative:
      'In 1971, Salyut 1 became the world’s first monolithic space station, followed in 1973 by Skylab—built from the cavernous upper stage of a Saturn V rocket. Skylab crews conducted solar X-ray astronomy, Earth resource imaging, and 84-day biomedical studies, even rescuing the station through an impromptu orbital spacewalk repair.',
    breakthrough:
      'Large-volume habitable dry workshops, solar-array power grids, and long-duration human bone and cardiovascular monitoring.',
    legacy:
      'Proved crews could perform complex in-orbit repairs and live productively in weightlessness for months.',
    metrics: [
      { label: 'Skylab Volume', value: '360', unit: 'm³ cabin' },
      { label: 'Record Stay', value: '84', unit: 'days (Skylab 4)' },
      { label: 'Solar Telescope', value: '150k+', unit: 'exposures' },
    ],
    relatedTopicId: 'international-space-station',
  },
  {
    id: 'ms-1977-voyager',
    chapter: '06',
    year: '1977',
    eraId: 'lunar',
    eraLabel: 'Era II · Lunar Triumph',
    title: 'Voyager 1 & 2 Interstellar Grand Tour',
    subtitle: 'Twin robotic ambassadors tour all four giant planets and enter interstellar space.',
    image: SPACE_IMAGES.voyagerInterstellar,
    imageCaption: 'Fig. 6 — Deep-space probe gliding past the heliopause amid ionized interstellar medium.',
    narrative:
      'Seizing a once-in-176-year geometric alignment of the outer planets, Voyager 1 and Voyager 2 used successive gravitational slingshots to unveil active volcanoes on Io, cracked icy oceans on Europa, intricate resonance waves in Saturn’s rings, and the first close-ups of Uranus and Neptune before crossing the heliopause into interstellar space.',
    breakthrough:
      'Multi-planet gravity-assist astrodynamics, plutonium-238 radioisotope power, and autonomous fault-protection flight software.',
    legacy:
      'Nearly five decades later, both probes remain operational past 20 billion kilometers—carrying the Golden Record into the Milky Way.',
    metrics: [
      { label: 'Voyager 1 Dist.', value: '165+', unit: 'AU' },
      { label: 'Giant Worlds', value: '4', unit: 'surveyed' },
      { label: 'Signal Delay', value: '22h 55m', unit: 'one-way' },
    ],
    relatedTopicId: 'voyager-interstellar',
  },
  {
    id: 'ms-1981-shuttle',
    chapter: '07',
    year: '1981',
    eraId: 'orbital',
    eraLabel: 'Era III · Stations & Deep Probes',
    title: 'Space Shuttle & Reusable Winged Orbiters',
    subtitle: 'Ceramic heat tiles and runway landings usher in satellite servicing and modular station assembly.',
    image: SPACE_IMAGES.rocketLaunch,
    imageCaption: 'Fig. 7 — Heavy-lift orbital ascent lighting coastal cloud decks beneath starry skies.',
    narrative:
      'On April 12, 1981, Space Shuttle Columbia roared into orbit and glided back to a dry-lake runway landing. Over 135 missions across thirty years, the Shuttle fleet deployed major space observatories (Hubble, Chandra), carried up to eight crew members per flight, performed robotic grappling repairs, and hauled the massive truss and laboratory modules of the ISS.',
    breakthrough:
      'Reusable silica thermal protection tiles, staged-combustion liquid hydrogen main engines, and robotic orbital manipulator arms.',
    legacy:
      'Demonstrated orbital satellite repair and constructed humanity’s largest permanent spacecraft in orbit.',
    metrics: [
      { label: 'Total Flights', value: '135', unit: 'missions' },
      { label: 'Payload Bay', value: '27.5', unit: 'metric tons' },
      { label: 'Crew Flown', value: '355', unit: 'individuals' },
    ],
    relatedTopicId: 'orbital-launch-vehicles',
  },
  {
    id: 'ms-1990-hubble',
    chapter: '08',
    year: '1990',
    eraId: 'orbital',
    eraLabel: 'Era III · Stations & Deep Probes',
    title: 'Hubble Space Telescope & The Deep-Field Revolution',
    subtitle: 'An orbital mirror above Earth’s turbulent sky measures the age of the universe.',
    image: SPACE_IMAGES.pillarsNebula,
    imageCaption: 'Fig. 8 — Ultraviolet-sculpted molecular dust pillars unveiling newborn stars.',
    narrative:
      'Deployed in low-Earth orbit in 1990 and upgraded across five historic astronaut servicing missions, the Hubble Space Telescope pierced atmospheric blur to pin down the universe’s 13.8-billion-year age, discover accelerating dark energy, image protoplanetary disks, and capture the Hubble Ultra Deep Field revealing thousands of galaxies in a speck of sky.',
    breakthrough:
      'Sub-arcsecond reaction-wheel pointing stability and modular astronaut-serviceable scientific instruments.',
    legacy:
      'Transformed astrophysics into a visual science shared with billions and anchored multi-wavelength astronomy.',
    metrics: [
      { label: 'Primary Mirror', value: '2.4', unit: 'meters' },
      { label: 'Exposures', value: '1.6M+', unit: 'archived' },
      { label: 'Servicing EVAs', value: '5', unit: 'missions' },
    ],
    relatedTopicId: 'hubble-ultraviolet-archive',
  },
  {
    id: 'ms-2000-iss',
    chapter: '09',
    year: '1998 – 2000',
    eraId: 'orbital',
    eraLabel: 'Era III · Stations & Deep Probes',
    title: 'International Space Station & Unbroken Orbital Presence',
    subtitle: 'Fifteen partner nations assemble a permanent football-field-sized microgravity laboratory.',
    image: SPACE_IMAGES.orbitalStation,
    imageCaption: 'Fig. 9 — International Space Station solar arrays illuminated over Earth’s blue limb.',
    narrative:
      'Beginning with Zarya and Unity in 1998 and welcoming Expedition 1 in November 2000, the International Space Station inaugurated an unbroken human presence in space. Orbiting at 27,600 km/h roughly 408 kilometers high, crews conduct thousands of experiments in protein crystal growth, combustion, materials physics, and long-duration human physiology.',
    breakthrough:
      'International modular pressurized assembly, regenerative 98% water-recovery life support, and automated orbital visiting craft.',
    legacy:
      'Proved peaceful multinational orbital cooperation and paved the way for commercial low-Earth-orbit stations.',
    metrics: [
      { label: 'Total Mass', value: '420', unit: 'metric tons' },
      { label: 'Continuous Crew', value: '26+', unit: 'years' },
      { label: 'Orbital Speed', value: '7.66', unit: 'km/s' },
    ],
    relatedTopicId: 'international-space-station',
  },
  {
    id: 'ms-2004-cassini-rovers',
    chapter: '10',
    year: '2004 – 2017',
    eraId: 'orbital',
    eraLabel: 'Era III · Stations & Deep Probes',
    title: 'Cassini–Huygens at Saturn & Autonomous Mars Rovers',
    subtitle: 'Humanity lands on Titan, discovers Enceladus’s ocean, and drives mobile geologists across Mars.',
    image: SPACE_IMAGES.saturnRings,
    imageCaption: 'Fig. 10 — Saturnian ring geometry and icy moons charted across thirteen years of Cassini orbits.',
    narrative:
      'During the 2000s and 2010s, planetary robotics reached extraordinary maturity. Spirit, Opportunity, and nuclear-powered Curiosity proved Mars once hosted ancient freshwater lakes and organic carbon, while Cassini–Huygens parachuted onto Titan’s methane-carved plains and flew directly through water-ice plumes venting from Enceladus’s hidden ocean.',
    breakthrough:
      'Autonomous hazard-avoiding Mars surface navigation, sky-crane landing architecture, and outer-planet atmospheric entry probes.',
    legacy:
      'Redefined habitable zones to include subsurface ocean moons throughout the outer Solar System.',
    metrics: [
      { label: 'Titan Landing', value: '2005', unit: 'Huygens probe' },
      { label: 'Cassini Orbits', value: '294', unit: 'around Saturn' },
      { label: 'Opportunity Drive', value: '45.16', unit: 'km on Mars' },
    ],
    relatedTopicId: 'cassini-huygens',
  },
  {
    id: 'ms-2015-pluto-reusable',
    chapter: '11',
    year: '2015',
    eraId: 'modern',
    eraLabel: 'Era IV · Artemis & Cosmic Dawn',
    title: 'New Horizons at Pluto & First Propulsive Booster Landings',
    subtitle: 'Humanity completes its initial survey of all classical worlds while rockets learn to land vertically.',
    image: SPACE_IMAGES.newHorizonsPluto,
    imageCaption: 'Fig. 11 — Pluto’s convecting nitrogen-ice glacier plain rimmed by blue atmospheric haze.',
    narrative:
      '2015 marked a dual watershed in space history. In July, New Horizons sped past Pluto and Charon at nearly five billion kilometers, revealing active nitrogen glaciers and icy mountains. Five months later, an orbital-class Falcon 9 first-stage booster returned from space and touched down vertically on a landing pad—ending the era of wholly expendable rockets.',
    breakthrough:
      'Supersonic retropropulsion, autonomous vertical booster guidance, and deep-Kuiper-Belt optical navigation.',
    legacy:
      'Slashed orbital launch costs by an order of magnitude while completing the first planetary grand reconnaissance.',
    metrics: [
      { label: 'Pluto Distance', value: '4.8', unit: 'billion km' },
      { label: 'Booster Reuse', value: '20+', unit: 'flights/core' },
      { label: 'Flyby Speed', value: '49,600', unit: 'km/h' },
    ],
    relatedTopicId: 'new-horizons-kuiper',
  },
  {
    id: 'ms-2018-parker-ingenuity',
    chapter: '12',
    year: '2018 – 2021',
    eraId: 'modern',
    eraLabel: 'Era IV · Artemis & Cosmic Dawn',
    title: 'Parker Solar Probe & Powered Flight on Mars',
    subtitle: 'Spacecraft plunge into the Sun’s corona while the Ingenuity rotorcraft takes off in thin Martian air.',
    image: SPACE_IMAGES.parkerSolarProbe,
    imageCaption: 'Fig. 12 — Heat-shielded solar probe sweeping through fiery coronal magnetic streamers.',
    narrative:
      'In 2018, Parker Solar Probe launched toward the blazing Sun, eventually crossing into the solar corona itself at 692,000 km/h. Three years later on Mars, the Perseverance rover landed in Jezero Crater’s ancient river delta to cache rock cores and deployed the 1.8-kilogram Ingenuity helicopter—achieving 72 powered flights in an atmosphere 1% as dense as Earth’s.',
    breakthrough:
      'Carbon-composite 1,400 °C solar shields, autonomous extraterrestrial rotorcraft flight, and Mars MOXIE oxygen production.',
    legacy:
      'Proved aerial scouting on other planets and unlocked direct sampling of solar wind acceleration physics.',
    metrics: [
      { label: 'Parker Speed', value: '692,000', unit: 'km/h' },
      { label: 'Mars Flights', value: '72', unit: 'Ingenuity' },
      { label: 'Cores Cached', value: '25+', unit: 'Jezero delta' },
    ],
    relatedTopicId: 'parker-solar-probe',
  },
  {
    id: 'ms-2022-webb',
    chapter: '13',
    year: '2021 – 2022',
    eraId: 'modern',
    eraLabel: 'Era IV · Artemis & Cosmic Dawn',
    title: 'James Webb Space Telescope & The Cosmic Dawn',
    subtitle: 'An origami 6.5-meter gold infrared mirror unfolds at L2 to see the earliest galaxies.',
    image: SPACE_IMAGES.deepTelescope,
    imageCaption: 'Fig. 13 — Eighteen gold-coated hexagonal mirror segments shielded behind a five-layer sunshield.',
    narrative:
      'Launched on Christmas Day 2021 and unfolded through 344 precision deployments en route to Sun–Earth L2, the James Webb Space Telescope opened an unprecedented cryogenic infrared window. Webb has identified luminous galaxies shining less than 300 million years after the Big Bang and decoded water vapor, carbon dioxide, and methane in distant exoplanet skies.',
    breakthrough:
      'Deployable 18-segment nanometer-phased beryllium mirror and passive five-layer sunshield cooling optics to 40 Kelvin.',
    legacy:
      'Reshaping early-universe cosmology and exoplanet atmospheric spectroscopy for decades to come.',
    metrics: [
      { label: 'Mirror Span', value: '6.5', unit: 'meters' },
      { label: 'Operating Temp.', value: '40', unit: 'Kelvin' },
      { label: 'Lookback Era', value: '13.5', unit: 'Gyr ago' },
    ],
    relatedTopicId: 'webb-infrared-observatory',
  },
  {
    id: 'ms-2026-artemis-future',
    chapter: '14',
    year: '2022 – 2030s',
    eraId: 'modern',
    eraLabel: 'Era IV · Artemis & Cosmic Dawn',
    title: 'Artemis Lunar Return, Europa Clipper & Path to Mars',
    subtitle: 'Permanent cislunar habitation, ocean-world exploration, and fully reusable deep-space transport.',
    image: SPACE_IMAGES.oceanMoonEuropa,
    imageCaption: 'Fig. 14 — Cryovolcanic plumes rising from Europa’s icy crust as deep-space exploration expands.',
    narrative:
      'Humanity’s next chapter unites crewed return to the Moon’s south pole under Artemis, assembly of the cislunar Lunar Gateway, Europa Clipper’s ocean-world reconnaissance, fully reusable super-heavy methane rockets with orbital propellant transfer, and Euclid’s cosmic dark-matter survey—building the foundation for the first human footprints on Mars.',
    breakthrough:
      'In-situ lunar water-ice utilization, orbital cryogenic propellant depots, and high-power solar-electric deep-space tugs.',
    legacy:
      'Transitions humanity from temporary visitors in low-Earth orbit to a sustained multi-world scientific civilization.',
    metrics: [
      { label: 'Gateway Orbit', value: '6.5', unit: 'day NRHO' },
      { label: 'Europa Flybys', value: '49', unit: 'close passes' },
      { label: 'Next Horizon', value: 'Moon → Mars', unit: '2030s' },
    ],
    relatedTopicId: 'artemis-lunar-program',
  },
];
