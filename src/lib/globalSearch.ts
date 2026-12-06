import { CELESTIAL_BODY_TYPES } from '../data/celestialBodiesData';
import { CHRONICLE_ERAS, HUMAN_SPACE_MILESTONES } from '../data/humanChronicleData';
import { CARTOON_PLANETS, COMIC_EPISODES, SPACE_CADET_QUIZ } from '../data/kidsSpaceData';
import { SPACE_MISSIONS } from '../data/missionsData';
import { SOLAR_BODIES_3D } from '../data/solarSystem3DData';
import {
  CELESTIAL_BODIES,
  GALLERY_PLATES,
  NAV_CATEGORIES,
  SPACE_TOPICS,
  UPCOMING_EVENTS,
} from '../data/spaceData';
import {
  CONSTELLATIONS,
  DEEP_SKY_OBJECTS,
  NAMED_STARS,
  OBSERVER_LOCATIONS,
} from '../data/starCatalog';
import { TOPIC_ENRICHMENTS } from '../data/topicEnrichments';
import {
  COSMIC_EPOCHS,
  COSMIC_MYTH_CHECKS,
  EVIDENCE_PILLARS,
  ORIGIN_THEORIES,
} from '../data/universeOriginData';
import { METEOR_SHOWERS } from '../utils/skyTonight';
import { ROUTES } from './routes';

export type SearchObjectGroup =
  | 'page'
  | 'article'
  | 'planet'
  | 'celestial'
  | 'origin'
  | 'timeline'
  | 'sky'
  | 'kids'
  | 'media';

export type SearchResultAction =
  | { type: 'navigate'; href: string }
  | { type: 'open-plate'; plateId: string }
  | { type: 'open-schedule' }
  | {
      type: 'focus-lab';
      lab: 'starmap' | 'live' | 'planets' | 'kids';
      starId?: string;
      constellationId?: string;
      observerId?: string;
      deepSkyId?: string;
      planetId?: string;
    };

export interface GlobalSearchItem {
  id: string;
  title: string;
  subtitle: string;
  pageLabel: string;
  kindLabel: string;
  group: SearchObjectGroup;
  accentTone: 'emerald' | 'sky' | 'amber' | 'violet' | 'slate';
  image?: string;
  action: SearchResultAction;
  /** Pre-normalized lowercase search text */
  _titleNorm: string;
  _subtitleNorm: string;
  _keywordsNorm: string;
  _priority: number;
}

export const SEARCH_GROUP_FILTERS: { id: 'all' | SearchObjectGroup; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'article', label: 'Articles' },
  { id: 'planet', label: 'Planets & Moons' },
  { id: 'celestial', label: 'Celestial Bodies' },
  { id: 'origin', label: 'Universe Origin' },
  { id: 'sky', label: 'Stars & Sky' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'kids', label: 'Space Club' },
  { id: 'media', label: 'Photos & Launches' },
  { id: 'page', label: 'Pages & Tools' },
];

function norm(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function makeItem(
  item: Omit<GlobalSearchItem, '_titleNorm' | '_subtitleNorm' | '_keywordsNorm' | '_priority'>,
  keywords: string[],
  priority = 0
): GlobalSearchItem {
  return {
    ...item,
    _titleNorm: norm(item.title),
    _subtitleNorm: norm(item.subtitle),
    _keywordsNorm: norm([item.title, item.subtitle, item.pageLabel, item.kindLabel, ...keywords].join(' ')),
    _priority: priority,
  };
}

const CONSTELLATION_MAP = new Map(CONSTELLATIONS.map((c) => [c.id, c]));
const EPHEMERIS_BODY_MAP = new Map(CELESTIAL_BODIES.map((b) => [b.id, b]));

function buildGlobalSearchIndex(): GlobalSearchItem[] {
  const items: GlobalSearchItem[] = [];

  // 1. Core Portal Pages & Interactive Tools
  items.push(
    makeItem(
      {
        id: 'page-solar-3d',
        title: '3D Interactive Solar System',
        subtitle: 'Interactive Three.js orbits, moons & planet fly-to explorer',
        pageLabel: '3D Solar System',
        kindLabel: 'Interactive Page',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'navigate', href: ROUTES.solarSystem3D },
      },
      ['3d', 'webgl', 'orbits', 'solar system', 'sun', 'planets', 'fly to', 'simulation'],
      18
    ),
    makeItem(
      {
        id: 'page-universe-origin',
        title: 'Origin of the Universe & Cosmic Theories',
        subtitle: '13.8-billion-year Big Bang timeline, 6 theories, evidence & myth-buster',
        pageLabel: 'Origin of the Universe',
        kindLabel: 'Interactive Page',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'navigate', href: ROUTES.universeOrigin },
      },
      ['origin', 'universe', 'big bang', 'cosmology', 'creation', 'theories', 'timeline', 'multiverse'],
      18
    ),
    makeItem(
      {
        id: 'page-celestial-bodies',
        title: 'Types of Celestial Bodies in the Universe',
        subtitle: 'Visual guide to all 12 classes of natural objects in space with photos',
        pageLabel: 'Celestial Bodies',
        kindLabel: 'Field Guide',
        group: 'page',
        accentTone: 'sky',
        action: { type: 'navigate', href: ROUTES.celestialBodies },
      },
      ['celestial bodies', 'stars', 'planets', 'moons', 'comets', 'asteroids', 'quasars', 'pulsars', 'nebulae', 'black holes', 'galaxies'],
      18
    ),
    makeItem(
      {
        id: 'page-space-club',
        title: 'Junior Space Club',
        subtitle: 'Cartoon talking planets, space science comics & Space Cadet Quiz for students',
        pageLabel: 'Junior Space Club',
        kindLabel: 'Student Zone',
        group: 'page',
        accentTone: 'amber',
        action: { type: 'navigate', href: ROUTES.spaceClub },
      },
      ['kids', 'school', 'students', 'cartoon', 'comics', 'quiz', 'fun', 'junior space club'],
      16
    ),
    makeItem(
      {
        id: 'page-timeline',
        title: 'Human Advancements in Space (1957–2030s)',
        subtitle: '14 chronological chapters from Sputnik 1 and Apollo to Webb and Artemis',
        pageLabel: 'Spaceflight Timeline',
        kindLabel: 'Chronicle Page',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'navigate', href: ROUTES.timeline },
      },
      ['timeline', 'history', 'chronicle', 'milestones', 'spaceflight', 'human advancements', '1957'],
      16
    ),
    makeItem(
      {
        id: 'tool-sky-tonight',
        title: 'Stargazing & Sky Tonight Planner',
        subtitle: 'Dynamic local sky darkness, 24h date/time scrubber, visible planets, deep sky & meteor showers',
        pageLabel: 'Sky Tonight',
        kindLabel: 'Interactive Page',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'navigate', href: ROUTES.skyTonight },
      },
      [
        'stargazing',
        'sky tonight',
        'skytonight',
        'night sky',
        'twilight',
        'sunset',
        'sunrise',
        'date time scrubber',
        'bortle',
        'meteor shower',
        'observing',
      ],
      20
    ),
    makeItem(
      {
        id: 'tool-starmap',
        title: 'Interactive Night Sky Star Map',
        subtitle: 'Full-page 60fps sky dome with Milky Way, 14 Messier objects, constellations & live planets',
        pageLabel: 'Star Map',
        kindLabel: 'Interactive Page',
        group: 'page',
        accentTone: 'sky',
        action: { type: 'navigate', href: ROUTES.starMap },
      },
      ['star map', 'constellations', 'night sky', 'astronomy', 'sky chart', 'planetarium', 'milky way'],
      18
    ),
    makeItem(
      {
        id: 'tool-live-iss',
        title: 'ISS Live Tracking',
        subtitle: 'Real-time International Space Station ground track, altitude, velocity & visibility horizon',
        pageLabel: 'ISS Live Tracking',
        kindLabel: 'Live Page',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'navigate', href: ROUTES.issLive },
      },
      ['iss', 'international space station', 'live tracker', 'iss live tracking', 'telemetry', 'orbit', 'satellite'],
      18
    ),
    makeItem(
      {
        id: 'tool-moon-phase',
        title: 'Moon Phase Live',
        subtitle: 'Real-time shaded lunar disc, illumination %, lunar age, distance & 29.5-day cycle scrubber',
        pageLabel: 'Moon Phase Live',
        kindLabel: 'Live Page',
        group: 'page',
        accentTone: 'amber',
        action: { type: 'navigate', href: ROUTES.moonPhase },
      },
      ['moon', 'moon phase', 'moon phase live', 'lunar phase', 'full moon', 'new moon', 'illumination', 'waxing', 'waning'],
      18
    ),
    makeItem(
      {
        id: 'tool-planet-guide',
        title: 'Planetary Ephemeris & Comparison Guide',
        subtitle: 'Compare orbital periods, gravity, temperatures & atmospheres of all 8 planets',
        pageLabel: 'Explore Lab',
        kindLabel: 'Interactive Tool',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'focus-lab', lab: 'planets' },
      },
      ['planet guide', 'compare planets', 'ephemeris', 'atmosphere', 'gravity', 'solar system explorer'],
      14
    ),
    makeItem(
      {
        id: 'tool-launch-schedule',
        title: 'Upcoming Launches & Sky Events Calendar',
        subtitle: 'Scheduled rocket launches, eclipses, meteor showers & deep-space milestones',
        pageLabel: 'Launch Schedule',
        kindLabel: 'Live Calendar',
        group: 'page',
        accentTone: 'emerald',
        action: { type: 'open-schedule' },
      },
      ['launches', 'schedule', 'calendar', 'rocket launches', 'meteor shower', 'eclipse', 'upcoming events'],
      15
    )
  );

  // 2. Discipline Category Pages (5)
  for (const cat of NAV_CATEGORIES) {
    items.push(
      makeItem(
        {
          id: `cat-${cat.id}`,
          title: cat.label,
          subtitle: cat.shortDescription,
          pageLabel: 'Discipline Hub',
          kindLabel: 'Section Page',
          group: 'page',
          accentTone: 'emerald',
          image: cat.featuredImage,
          action: { type: 'navigate', href: ROUTES.category(cat.id) },
        },
        [cat.coordinateTag, ...cat.subTopics.map((s) => `${s.label} ${s.summary}`)],
        16
      )
    );
  }

  // 2.5 All Space Missions Directory Entries (/missions/)
  for (const mission of SPACE_MISSIONS) {
    const isIndian = mission.program === 'Indian (ISRO)';
    items.push(
      makeItem(
        {
          id: `mission-card-${mission.id}`,
          title: mission.name,
          subtitle: `${mission.program} · ${mission.status} · ${mission.agency} (${mission.launchDate}) — ${mission.launchVehicle}`,
          pageLabel: 'Missions',
          kindLabel: isIndian
            ? `ISRO · ${mission.destination}`
            : `${mission.status} · ${mission.destination}`,
          group: 'page',
          accentTone: isIndian
            ? 'amber'
            : mission.status === 'Active'
              ? 'emerald'
              : mission.status === 'Upcoming'
                ? 'sky'
                : 'slate',
          image: mission.image,
          action: { type: 'navigate', href: `${ROUTES.missions}?mission=${mission.id}` },
        },
        [
          mission.program,
          mission.agency,
          mission.launchDate,
          mission.status,
          mission.destination,
          mission.launchVehicle,
          mission.launchSite,
          mission.orbitOrVehicle,
          mission.keyHighlight,
          mission.summary,
          ...mission.keySpecs.map((spec) => `${spec.label} ${spec.value}`),
          ...(isIndian ? ['India', 'Indian', 'ISRO', 'Sriharikota', 'Bharat'] : ['International']),
          'mission',
          'missions',
          'launch',
          'launches',
          'spacecraft',
        ],
        20
      )
    );
  }

  // 3. All 28 Space Topics + Enriched Study Concepts
  for (const topic of SPACE_TOPICS) {
    const enrichment = TOPIC_ENRICHMENTS[topic.id];
    const specKeywords = topic.specs.map((s) => `${s.label} ${s.value} ${s.unit ?? ''}`);
    const enrichmentKeywords = enrichment
      ? [
          enrichment.academicTrack,
          ...enrichment.deepDiveSections.map((d) => d.heading),
          ...enrichment.studyConcepts.map((c) => `${c.term} ${c.formulaOrTag ?? ''}`),
        ]
      : [];

    items.push(
      makeItem(
        {
          id: `topic-${topic.id}`,
          title: topic.title,
          subtitle: topic.subtitle,
          pageLabel: topic.categoryLabel,
          kindLabel: topic.subTopicLabel,
          group: 'article',
          accentTone: 'emerald',
          image: topic.image,
          action: { type: 'navigate', href: ROUTES.topic(topic.id) },
        },
        [
          topic.subTopicLabel,
          topic.categoryLabel,
          topic.coordinates,
          topic.leadParagraph,
          ...topic.keyFindings,
          ...specKeywords,
          ...enrichmentKeywords,
        ],
        15
      )
    );

    if (enrichment) {
      for (const concept of enrichment.studyConcepts) {
        items.push(
          makeItem(
            {
              id: `concept-${topic.id}-${norm(concept.term).replace(/\s+/g, '-')}`,
              title: concept.term,
              subtitle: concept.explanation,
              pageLabel: topic.subTopicLabel,
              kindLabel: concept.formulaOrTag ? `Concept · ${concept.formulaOrTag}` : 'Study Concept',
              group: 'article',
              accentTone: 'slate',
              action: { type: 'navigate', href: ROUTES.topic(topic.id) },
            },
            [topic.title, topic.categoryLabel, enrichment.academicTrack, concept.formulaOrTag ?? ''],
            5
          )
        );
      }
    }
  }

  // 4. 3D Solar System Sun, Planets & Major Moons
  for (const body of SOLAR_BODIES_3D) {
    const ephem = EPHEMERIS_BODY_MAP.get(body.id);
    const atmNames = ephem ? ephem.atmosphere.map((a) => a.gas) : [];
    const moonNames = body.moons.map((m) => m.name);

    items.push(
      makeItem(
        {
          id: `planet-3d-${body.id}`,
          title: body.name,
          subtitle: `${body.classification} · ${body.metrics.distanceAu} · ${body.summary}`,
          pageLabel: '3D Solar System',
          kindLabel: body.id === 'sun' ? 'Star (3D Model)' : 'Planet (3D Model)',
          group: 'planet',
          accentTone: 'sky',
          action: { type: 'navigate', href: `${ROUTES.solarSystem3D}?body=${body.id}` },
        },
        [
          body.classification,
          body.metrics.distanceAu,
          body.metrics.orbitalPeriod,
          body.metrics.surfaceTemp,
          body.metrics.gravity,
          ...atmNames,
          ...moonNames,
          ephem?.summary ?? '',
          '3d',
          'solar system',
          'planet',
        ],
        20
      )
    );

    for (const moon of body.moons) {
      items.push(
        makeItem(
          {
            id: `moon-3d-${body.id}-${moon.id}`,
            title: moon.name,
            subtitle: `Natural satellite orbiting ${body.name} in the 3D Solar System model`,
            pageLabel: `3D Solar System · ${body.name}`,
            kindLabel: 'Moon',
            group: 'planet',
            accentTone: 'sky',
            action: { type: 'navigate', href: `${ROUTES.solarSystem3D}?body=${body.id}` },
          },
          [body.name, 'moon', 'satellite', 'natural satellite', '3d solar system'],
          13
        )
      );
    }
  }

  // 5. All 12 Celestial Body Classes (/celestial-bodies/)
  for (const cb of CELESTIAL_BODY_TYPES) {
    items.push(
      makeItem(
        {
          id: `celestial-class-${cb.id}`,
          title: cb.name,
          subtitle: `${cb.brief}`,
          pageLabel: 'Celestial Bodies',
          kindLabel: cb.groupLabel,
          group: 'celestial',
          accentTone: 'sky',
          image: cb.image,
          action: {
            type: 'navigate',
            href: `${ROUTES.celestialBodies}?q=${encodeURIComponent(cb.name.split('(')[0].trim())}`,
          },
        },
        [cb.examples, cb.typicalScale, cb.standoutFact, cb.groupLabel, cb.imageCaption, 'celestial body', 'cosmic object'],
        17
      )
    );
  }

  // 6. Origin of the Universe: 7 Epochs, 6 Theories, 4 Proof Pillars & 5 Myth Checks
  for (const epoch of COSMIC_EPOCHS) {
    items.push(
      makeItem(
        {
          id: `origin-epoch-${epoch.id}`,
          title: epoch.title,
          subtitle: `${epoch.ageLabel} · ${epoch.summary}`,
          pageLabel: 'Origin of the Universe',
          kindLabel: `Epoch ${epoch.step}/7`,
          group: 'origin',
          accentTone: 'violet',
          action: {
            type: 'navigate',
            href: `${ROUTES.universeOrigin}?tab=timeline&id=${encodeURIComponent(epoch.id)}`,
          },
        },
        [epoch.ageLabel, epoch.temperature, epoch.scaleNote, epoch.analogy, epoch.evidence, 'big bang', 'cosmic timeline', 'universe origin'],
        13
      )
    );
  }

  for (const theory of ORIGIN_THEORIES) {
    items.push(
      makeItem(
        {
          id: `origin-theory-${theory.id}`,
          title: theory.name,
          subtitle: `${theory.oneLiner}`,
          pageLabel: 'Origin of the Universe',
          kindLabel: 'Cosmology Theory',
          group: 'origin',
          accentTone: 'violet',
          action: {
            type: 'navigate',
            href: `${ROUTES.universeOrigin}?tab=theories&id=${encodeURIComponent(theory.id)}`,
          },
        },
        [
          theory.shortName,
          theory.proposers,
          theory.era,
          theory.howItWorks,
          theory.analogy,
          ...theory.strengths,
          ...theory.challenges,
          'universe origin',
          'theory',
        ],
        16
      )
    );
  }

  for (const ev of EVIDENCE_PILLARS) {
    items.push(
      makeItem(
        {
          id: `origin-evidence-${ev.id}`,
          title: ev.title,
          subtitle: `${ev.shortFact} (${ev.discoveredBy})`,
          pageLabel: 'Origin of the Universe',
          kindLabel: `Evidence · ${ev.metricValue}`,
          group: 'origin',
          accentTone: 'violet',
          action: {
            type: 'navigate',
            href: `${ROUTES.universeOrigin}?tab=evidence&id=${encodeURIComponent(ev.id)}`,
          },
        },
        [ev.discoveredBy, ev.explanation, ev.metricLabel, ev.metricValue, 'proof', 'evidence', 'big bang'],
        11
      )
    );
  }

  for (const myth of COSMIC_MYTH_CHECKS) {
    items.push(
      makeItem(
        {
          id: `origin-myth-${myth.id}`,
          title: myth.verdictLabel,
          subtitle: myth.statement,
          pageLabel: 'Origin of the Universe',
          kindLabel: 'Fact vs. Myth',
          group: 'origin',
          accentTone: 'violet',
          action: {
            type: 'navigate',
            href: `${ROUTES.universeOrigin}?tab=evidence`,
          },
        },
        [myth.explanation, 'myth', 'fact', 'big bang'],
        6
      )
    );
  }

  // 7. Human Spaceflight Timeline: 4 Eras + 14 Milestones
  for (const era of CHRONICLE_ERAS) {
    items.push(
      makeItem(
        {
          id: `timeline-era-${era.id}`,
          title: `${era.label} (${era.span})`,
          subtitle: era.summary,
          pageLabel: 'Spaceflight Timeline',
          kindLabel: 'Historical Era',
          group: 'timeline',
          accentTone: 'emerald',
          image: era.image,
          action: { type: 'navigate', href: `${ROUTES.timeline}?era=${era.id}` },
        },
        [era.span, 'era', 'space history', 'timeline'],
        11
      )
    );
  }

  for (const ms of HUMAN_SPACE_MILESTONES) {
    items.push(
      makeItem(
        {
          id: `timeline-${ms.id}`,
          title: ms.title,
          subtitle: `${ms.year} · ${ms.subtitle}`,
          pageLabel: 'Spaceflight Timeline',
          kindLabel: `Chapter ${ms.chapter} · ${ms.year}`,
          group: 'timeline',
          accentTone: 'emerald',
          image: ms.image,
          action: { type: 'navigate', href: `${ROUTES.timeline}#${ms.id}` },
        },
        [
          ms.year,
          ms.eraLabel,
          ms.narrative,
          ms.breakthrough,
          ms.legacy,
          ...ms.metrics.map((m) => `${m.label} ${m.value} ${m.unit ?? ''}`),
        ],
        14
      )
    );
  }

  // 8. Night Sky Catalog: 14 Constellations, 84 Named Stars, 5 Observatory Sites & 14 Deep-Sky Objects
  for (const c of CONSTELLATIONS) {
    items.push(
      makeItem(
        {
          id: `constellation-${c.id}`,
          title: `${c.name} (${c.latinSubtitle})`,
          subtitle: `${c.hemisphere} sky constellation · Best visibility: ${c.season}`,
          pageLabel: 'Star Map',
          kindLabel: 'Constellation',
          group: 'sky',
          accentTone: 'sky',
          action: { type: 'navigate', href: `${ROUTES.starMap}?constellation=${encodeURIComponent(c.id)}` },
        },
        [c.latinSubtitle, c.hemisphere, c.season, 'constellation', 'star map', 'night sky'],
        14
      )
    );
  }

  for (const star of NAMED_STARS) {
    const constellation = CONSTELLATION_MAP.get(star.constellationId);
    const constName = constellation ? constellation.name : 'Navigation Beacon';
    items.push(
      makeItem(
        {
          id: `star-${star.id}`,
          title: star.name,
          subtitle: `${star.bayer ? `${star.bayer} · ` : ''}${constName} · Mag ${star.mag.toFixed(2)} · ${star.distanceLy} ly · Class ${star.spectral}`,
          pageLabel: 'Star Map',
          kindLabel: 'Named Star',
          group: 'sky',
          accentTone: 'sky',
          action: { type: 'navigate', href: `${ROUTES.starMap}?star=${encodeURIComponent(star.id)}` },
        },
        [
          star.bayer ?? '',
          constName,
          constellation?.latinSubtitle ?? '',
          star.spectral,
          'star',
          'night sky',
          'star map',
        ],
        star.mag < 1.0 ? 12 : 9
      )
    );
  }

  for (const loc of OBSERVER_LOCATIONS) {
    items.push(
      makeItem(
        {
          id: `observer-${loc.id}`,
          title: `${loc.name} Observatory Site`,
          subtitle: `${loc.region} (${loc.lat.toFixed(2)}°, ${loc.lon.toFixed(2)}°) · View live sky dome`,
          pageLabel: 'Star Map',
          kindLabel: 'Sky Location',
          group: 'sky',
          accentTone: 'sky',
          action: { type: 'navigate', href: `${ROUTES.starMap}?observer=${encodeURIComponent(loc.id)}` },
        },
        [loc.region, 'observatory', 'sky location', 'star map'],
        8
      )
    );
  }

  for (const dso of DEEP_SKY_OBJECTS) {
    items.push(
      makeItem(
        {
          id: `dso-${dso.id}`,
          title: `${dso.catalogId} · ${dso.name}`,
          subtitle: `${dso.kindLabel} in ${dso.constellation} · ${dso.distanceLabel} · ${dso.summary}`,
          pageLabel: 'Star Map',
          kindLabel: dso.kindLabel,
          group: 'sky',
          accentTone: 'violet',
          action: { type: 'navigate', href: `${ROUTES.starMap}?dso=${encodeURIComponent(dso.id)}` },
        },
        [
          dso.catalogId,
          dso.name,
          dso.kindLabel,
          dso.constellation,
          dso.distanceLabel,
          dso.summary,
          'messier',
          'deep sky',
          'star map',
        ],
        15
      )
    );
  }

  for (const shower of METEOR_SHOWERS) {
    items.push(
      makeItem(
        {
          id: `meteor-${shower.id}`,
          title: `${shower.name} Meteor Shower`,
          subtitle: `Peak ${shower.peakMonth}/${shower.peakDay} · ZHR ${shower.zhr}/hr · Radiant in ${shower.constellation}`,
          pageLabel: 'Sky Tonight',
          kindLabel: 'Meteor Shower',
          group: 'sky',
          accentTone: 'emerald',
          action: { type: 'navigate', href: `${ROUTES.skyTonight}?tab=meteors` },
        },
        [
          shower.name,
          shower.parentBody,
          shower.constellation,
          shower.summary,
          'meteor',
          'meteor shower',
          'shooting stars',
          'stargazing',
          'sky tonight',
        ],
        15
      )
    );
  }

  // 9. Junior Space Club: 9 Cartoon Planets, 3 Space Comics & Quiz
  for (const cp of CARTOON_PLANETS) {
    items.push(
      makeItem(
        {
          id: `kids-planet-${cp.id}`,
          title: cp.name,
          subtitle: `${cp.nickname} — ${cp.tagline}`,
          pageLabel: 'Junior Space Club',
          kindLabel: 'Cartoon Character',
          group: 'kids',
          accentTone: 'amber',
          action: {
            type: 'navigate',
            href: `${ROUTES.spaceClub}?tab=planets&planet=${cp.id}`,
          },
        },
        [cp.nickname, cp.superpower, cp.coolFact, cp.sizeAnalogy, cp.speechBubble, 'kids', 'cartoon', 'school'],
        10
      )
    );
  }

  for (const comic of COMIC_EPISODES) {
    items.push(
      makeItem(
        {
          id: `kids-comic-${comic.id}`,
          title: comic.title,
          subtitle: `${comic.badge} · ${comic.takeaway}`,
          pageLabel: 'Junior Space Club',
          kindLabel: 'Space Comic',
          group: 'kids',
          accentTone: 'amber',
          action: {
            type: 'navigate',
            href: `${ROUTES.spaceClub}?tab=comics&comic=${encodeURIComponent(comic.id)}`,
          },
        },
        [
          comic.badge,
          comic.takeaway,
          ...comic.panels.map((p) => `${p.caption} ${p.speech}`),
          'comic',
          'kids',
          'school',
        ],
        11
      )
    );
  }

  items.push(
    makeItem(
      {
        id: 'kids-quiz',
        title: 'Space Cadet Quiz Challenge',
        subtitle: `${SPACE_CADET_QUIZ.length} fun multiple-choice space questions for school students`,
        pageLabel: 'Junior Space Club',
        kindLabel: 'Interactive Quiz',
        group: 'kids',
        accentTone: 'amber',
        action: { type: 'navigate', href: `${ROUTES.spaceClub}?tab=quiz` },
      },
      [
        ...SPACE_CADET_QUIZ.map((q) => `${q.question} ${q.explanation}`),
        'quiz',
        'trivia',
        'test',
        'kids',
        'school',
      ],
      10
    )
  );

  // 10. All 16 Deep-Space Photography Plates (Opens Lightbox Directly)
  for (const plate of GALLERY_PLATES) {
    items.push(
      makeItem(
        {
          id: `plate-${plate.id}`,
          title: plate.title,
          subtitle: `${plate.subject} · ${plate.instrument}`,
          pageLabel: 'Photo Archive',
          kindLabel: 'Deep-Space Photo',
          group: 'media',
          accentTone: 'emerald',
          image: plate.image,
          action: { type: 'open-plate', plateId: plate.id },
        },
        [plate.subject, plate.instrument, plate.wavelength, plate.coordinates, plate.description, 'photo', 'photograph', 'image', 'gallery'],
        9
      )
    );
  }

  // 11. All 8 Upcoming Launches & Sky Events (Opens Launch Schedule Directly)
  for (const evt of UPCOMING_EVENTS) {
    items.push(
      makeItem(
        {
          id: `event-${evt.id}`,
          title: evt.title,
          subtitle: `${evt.date} · ${evt.location} — ${evt.summary}`,
          pageLabel: 'Launch Schedule',
          kindLabel: `${evt.category} · ${evt.date}`,
          group: 'media',
          accentTone: 'amber',
          action: { type: 'open-schedule' },
        },
        [evt.date, evt.category, evt.agency, evt.location, evt.summary, 'launch', 'event', 'schedule'],
        11
      )
    );
  }

  return items;
}

export const GLOBAL_SEARCH_INDEX: GlobalSearchItem[] = buildGlobalSearchIndex();

export function searchAllSiteObjects(
  rawQuery: string,
  groupFilter: 'all' | SearchObjectGroup = 'all'
): { items: GlobalSearchItem[]; countsByGroup: Partial<Record<SearchObjectGroup, number>>; totalMatches: number } {
  const query = norm(rawQuery);
  if (!query) {
    return { items: [], countsByGroup: {}, totalMatches: 0 };
  }

  const tokens = query.split(' ').filter(Boolean);
  const scored: { item: GlobalSearchItem; score: number }[] = [];

  for (const item of GLOBAL_SEARCH_INDEX) {
    // Every search token must appear somewhere in the item's indexed fields
    let allMatch = true;
    for (const token of tokens) {
      if (!item._keywordsNorm.includes(token)) {
        allMatch = false;
        break;
      }
    }
    if (!allMatch) continue;

    let score = item._priority;

    if (item._titleNorm === query) {
      score += 180;
    } else if (item._titleNorm.startsWith(query)) {
      score += 120;
    } else if (item._titleNorm.includes(` ${query}`) || item._titleNorm.includes(`(${query}`)) {
      score += 95;
    } else if (item._titleNorm.includes(query)) {
      score += 75;
    }

    if (item._subtitleNorm.includes(query)) {
      score += 32;
    }

    // Per-token title match boosts for multi-word queries
    for (const token of tokens) {
      if (item._titleNorm === token) {
        score += 55;
      } else if (item._titleNorm.startsWith(token) || item._titleNorm.includes(` ${token}`)) {
        score += 35;
      } else if (item._titleNorm.includes(token)) {
        score += 20;
      } else if (item._subtitleNorm.includes(token)) {
        score += 10;
      }
    }

    scored.push({ item, score });
  }

  scored.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));

  const countsByGroup: Partial<Record<SearchObjectGroup, number>> = {};
  for (const entry of scored) {
    const g = entry.item.group;
    countsByGroup[g] = (countsByGroup[g] ?? 0) + 1;
  }

  const filtered =
    groupFilter === 'all'
      ? scored.map((s) => s.item)
      : scored.filter((s) => s.item.group === groupFilter).map((s) => s.item);

  return {
    items: filtered,
    countsByGroup,
    totalMatches: scored.length,
  };
}
