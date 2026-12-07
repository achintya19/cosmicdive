import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { writeSitemap } from './generate-sitemap.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const CATEGORIES = [
  {
    id: 'missions',
    label: 'Space Missions & Launches',
    description:
      'Explore Indian (ISRO) missions—Chandrayaan 1–4, Mangalyaan, Gaganyaan, Aditya-L1—and international space launches across the Moon, Mars, Earth orbit, and deep space.',
  },
  {
    id: 'solar-system',
    label: 'Solar System',
    description:
      'Explore Cassini–Huygens, New Horizons & Pluto, Saturn’s rings, inner rocky worlds, ocean moons, and asteroids & comets.',
  },
  {
    id: 'deep-universe',
    label: 'Deep Universe',
    description:
      'Explore black holes & relativity, star-forming nebulae, exoplanet atmospheres, cosmology, dark matter, and the Euclid survey.',
  },
  {
    id: 'observatories',
    label: 'Observatories',
    description:
      'Explore the James Webb Space Telescope, Hubble Legacy Archive, Gaia Star Cartographer, Event Horizon Array, and Chandra X-Ray Observatory.',
  },
  {
    id: 'human-spaceflight',
    label: 'Human Spaceflight',
    description:
      'Explore Apollo moonwalks, Artemis crewed landers, the International Space Station, Lunar Gateway, EVA suits, and heavy launch vehicles.',
  },
];

const TOPICS = [
  { id: 'apollo-lunar-program', categoryId: 'missions', title: 'Apollo Program', desc: 'Historic Saturn V lunar landings, moonwalks, and 382 kg of lunar samples.' },
  { id: 'artemis-lunar-program', categoryId: 'missions', title: 'Artemis Program', desc: 'Sustained lunar south-pole exploration and deep-space staging.' },
  { id: 'voyager-interstellar', categoryId: 'missions', title: 'Voyager Interstellar', desc: 'Direct plasma measurements beyond the solar heliopause.' },
  { id: 'parker-solar-probe', categoryId: 'missions', title: 'Parker Solar Probe', desc: 'Flying inside the Sun’s outer corona at 692,000 km/h.' },
  { id: 'mars-sample-return', categoryId: 'missions', title: 'Mars Sample Return', desc: 'Core caching across Jezero delta sediments and orbital retrieval.' },
  { id: 'europa-clipper', categoryId: 'missions', title: 'Europa Clipper', desc: 'Ice-penetrating radar reconnaissance of Jupiter’s ocean moon.' },

  { id: 'cassini-huygens', categoryId: 'solar-system', title: 'Cassini–Huygens Mission', desc: 'Thirteen years orbiting Saturn and landing on Titan’s hazy plains.' },
  { id: 'new-horizons-kuiper', categoryId: 'solar-system', title: 'New Horizons & Pluto', desc: 'First close reconnaissance of Pluto’s nitrogen glaciers and the Kuiper Belt.' },
  { id: 'saturn-ring-dynamics', categoryId: 'solar-system', title: 'Gas & Ice Giants', desc: 'Ring resonance physics and deep atmospheric jet streams.' },
  { id: 'inner-rocky-worlds', categoryId: 'solar-system', title: 'Inner Rocky Worlds', desc: 'Volcanic resurfacing on Venus, Mercury’s core, and Martian history.' },
  { id: 'ocean-worlds', categoryId: 'solar-system', title: 'Moons & Ocean Worlds', desc: 'Subsurface liquid oceans on Europa, Enceladus, and Titan.' },
  { id: 'asteroids-comets', categoryId: 'solar-system', title: 'Asteroids & Comets', desc: 'Carbonaceous remnants and planetary defense deflection science.' },

  { id: 'black-holes-relativity', categoryId: 'deep-universe', title: 'Black Holes & Relativity', desc: 'Photon rings, event horizon shadows, and gravitational waves.' },
  { id: 'nebulae-star-formation', categoryId: 'deep-universe', title: 'Nebulae & Star Nurseries', desc: 'Molecular dust pillars sculpted by ultraviolet stellar winds.' },
  { id: 'exoplanets-habitability', categoryId: 'deep-universe', title: 'Exoplanets & Atmospheres', desc: 'Transmission spectroscopy of temperate rocky worlds.' },
  { id: 'cosmology-dark-matter', categoryId: 'deep-universe', title: 'Cosmology & Dark Matter', desc: 'Large-scale filament structure and early-universe inflation.' },
  { id: 'euclid-dark-universe', categoryId: 'deep-universe', title: 'Euclid Deep-Space Survey', desc: 'L2 wide-field mission mapping ten billion years of cosmic expansion.' },

  { id: 'webb-infrared-observatory', categoryId: 'observatories', title: 'Webb Infrared Telescope', desc: 'Cryogenic segmented optics peering into redshifted galaxies.' },
  { id: 'hubble-ultraviolet-archive', categoryId: 'observatories', title: 'Hubble Legacy Archive', desc: 'Three decades of visible and ultraviolet deep-field surveys.' },
  { id: 'gaia-astrometry-mission', categoryId: 'observatories', title: 'Gaia Star Cartographer', desc: 'Precision 3D astrometry of 1.8 billion Milky Way stars at L2.' },
  { id: 'event-horizon-array', categoryId: 'observatories', title: 'Very Long Baseline Arrays', desc: 'Earth-sized millimeter interferometry resolving galactic nuclei.' },
  { id: 'chandra-xray-universe', categoryId: 'observatories', title: 'Chandra X-Ray Observatory', desc: 'Mapping superheated cluster gas and neutron star mergers.' },

  { id: 'apollo-crewed-moonwalks', categoryId: 'human-spaceflight', title: 'Apollo Moonwalks & Saturn V', desc: 'Twelve astronauts traversing lunar highlands in three-stage heavy rockets.' },
  { id: 'artemis-crewed-landers', categoryId: 'human-spaceflight', title: 'Artemis Crewed Landings', desc: 'Orion deep-space capsules and human landing systems for the lunar south pole.' },
  { id: 'international-space-station', categoryId: 'human-spaceflight', title: 'Orbital Laboratories', desc: 'Microgravity life science and continuous orbital habitation.' },
  { id: 'lunar-gateway-habitat', categoryId: 'human-spaceflight', title: 'Lunar Gateway Habitat', desc: 'Near-rectilinear halo orbit staging for crewed surface sorties.' },
  { id: 'spacesuits-life-support', categoryId: 'human-spaceflight', title: 'Life Support & EVA Suits', desc: 'Closed-loop oxygen recovery and lunar regolith dust mitigation.' },
  { id: 'orbital-launch-vehicles', categoryId: 'human-spaceflight', title: 'Heavy Launch Vehicles', desc: 'Reusable methane-oxygen propulsion and orbital propellant transfer.' },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildHtml({ title, description, rootAttrs }) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const attrString = Object.entries(rootAttrs)
    .map(([k, v]) => ` ${k}="${escapeHtml(v)}"`)
    .join('');

  return `<!doctype html>
<html lang="en">
  <head>
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-PDGCYSLZ31"></script>
    <script>
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-PDGCYSLZ31');
    </script>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600&family=Bellefair&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
  </head>
  <body class="bg-[#06080F] text-slate-100 antialiased selection:bg-blue-500/30 selection:text-white">
    <div id="root"${attrString}></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
}

function writePage(relDir, html) {
  const outDir = path.join(rootDir, relDir);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
}

// 1. Dedicated Explore Atlas & Live Telemetry page
writePage(
  'explore',
  buildHtml({
    title: 'Explore Space Atlas & Live Telemetry — CosmicDive',
    description:
      'Interactive high-resolution star map, real-time ISS orbital tracker, lunar phases, cosmic weight meter, solar system comparator, and space mission archives.',
    rootAttrs: { 'data-page-kind': 'explore' },
  })
);

// 2. Dedicated 3D Interactive Solar System page
writePage(
  'solar-system-3d',
  buildHtml({
    title: '3D Interactive Solar System — CosmicDive',
    description:
      'High-resolution interactive 3D Solar System model with smooth orbital animation, Saturn’s rings, Galilean moons, asteroid belts, and live camera tracking.',
    rootAttrs: { 'data-page-kind': 'solar-system-3d' },
  })
);

// 2b. Dedicated Junior Space Club cartoon school-student page
writePage(
  'space-club',
  buildHtml({
    title: 'Junior Space Club — Cartoon Solar System & Space Comics — CosmicDive',
    description:
      'Fun cartoon planet characters, 3-panel space science comics, and an interactive Space Cadet Quiz designed for school students.',
    rootAttrs: { 'data-page-kind': 'space-club' },
  })
);

// 2c. Dedicated Origin of the Universe & Cosmological Theories page
writePage(
  'universe-origin',
  buildHtml({
    title: 'Origin of the Universe & Cosmic Theories — CosmicDive',
    description:
      'Interactive 7-stage cosmic timeline from the Big Bang to today, side-by-side comparison of six origin theories, observational proof, and a Fact-vs-Myth checker.',
    rootAttrs: { 'data-page-kind': 'universe-origin' },
  })
);

// 2d. Dedicated Celestial Bodies Field Guide page
writePage(
  'celestial-bodies',
  buildHtml({
    title: 'Types of Celestial Bodies in the Universe — CosmicDive',
    description:
      'Visual field guide briefly explaining stars, planets, moons, exoplanets, dwarf planets, comets, nebulae, white dwarfs, pulsars, black holes, galaxies, and quasars.',
    rootAttrs: { 'data-page-kind': 'celestial-bodies' },
  })
);

// 2e. Dedicated Interactive Star Map page
writePage(
  'star-map',
  buildHtml({
    title: 'Interactive Night Sky Star Map — CosmicDive',
    description:
      'High-detail interactive 60fps planetarium sky dome with 1,750 twinkling stars, Milky Way dust lanes, 14 Messier deep-sky objects, live planets, and constellations.',
    rootAttrs: { 'data-page-kind': 'star-map' },
  })
);

// 2f. Dedicated ISS Live Tracking page
writePage(
  'iss-live',
  buildHtml({
    title: 'ISS Live Tracking & Orbital Telemetry — CosmicDive',
    description:
      'Real-time International Space Station ground track over a geographical world map with live altitude, velocity, solar terminator, visibility footprint, and overflight region.',
    rootAttrs: { 'data-page-kind': 'iss-live' },
  })
);

// 2g. Dedicated Moon Phase Live page
writePage(
  'moon-phase',
  buildHtml({
    title: 'Moon Phase Live & Lunar Cycle Calendar — CosmicDive',
    description:
      'Live high-resolution shaded lunar phase disc with real-time illumination percentage, lunar age, Earth-Moon distance, next Full and New Moon dates, and an interactive cycle scrubber.',
    rootAttrs: { 'data-page-kind': 'moon-phase' },
  })
);

// 2h. Dedicated Stargazing & Sky Tonight page
writePage(
  'sky-tonight',
  buildHtml({
    title: 'Stargazing & Sky Tonight — Dynamic Local Sky Planner — CosmicDive',
    description:
      'Dynamic local stargazing planner with GPS, global cities, custom coordinates, 24-hour date and time scrubber, twilight darkness curve, visible planets, constellations, deep-sky targets, and meteor showers.',
    rootAttrs: { 'data-page-kind': 'sky-tonight' },
  })
);

// 3. Dedicated pages for each of the 5 major discipline tabs
for (const cat of CATEGORIES) {
  writePage(
    cat.id,
    buildHtml({
      title: `${cat.label} — CosmicDive`,
      description: cat.description,
      rootAttrs: { 'data-page-kind': 'category', 'data-category-id': cat.id },
    })
  );
}

// 4. Dedicated Space Timeline page
writePage(
  'timeline',
  buildHtml({
    title: 'Human Advancements in Space (1957–2030s) — CosmicDive',
    description:
      'Sequential exhibition tracing humanity’s milestones in spaceflight from Sputnik 1 and Apollo to Webb and Artemis.',
    rootAttrs: { 'data-page-kind': 'timeline' },
  })
);

// 5. Dedicated page for every one of the 28 sub-topic posts
for (const topic of TOPICS) {
  writePage(
    path.join('topics', topic.id),
    buildHtml({
      title: `${topic.title} — CosmicDive`,
      description: topic.desc,
      rootAttrs: {
        'data-page-kind': 'topic',
        'data-category-id': topic.categoryId,
        'data-topic-id': topic.id,
      },
    })
  );
}

const { count: sitemapCount } = writeSitemap({ rootDir });
console.log(
  `Generated ${9 + CATEGORIES.length + 1 + TOPICS.length} dedicated MPA HTML pages and updated public/sitemap.xml (${sitemapCount} URLs).`
);
