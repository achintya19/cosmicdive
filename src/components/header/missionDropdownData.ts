import { NAV_CATEGORIES } from '../../data/spaceData';
import { ROUTES } from '../../lib/routes';

export type MissionDropdownGroupId =
  | 'indian-isro'
  | 'international'
  | 'by-destination'
  | 'by-status'
  | 'dossiers';

export interface MissionDropdownSubTopic {
  id: string;
  label: string;
  summary: string;
  href: string;
}

export interface MissionDropdownGroup {
  id: MissionDropdownGroupId;
  label: string;
  description: string;
  viewAllLabel: string;
  viewAllHref: string;
  accent?: 'amber' | 'emerald';
  items: MissionDropdownSubTopic[];
}

const MISSION_DOSSIER_SUBTOPICS: MissionDropdownSubTopic[] = (
  NAV_CATEGORIES.find((c) => c.id === 'missions')?.subTopics ?? []
).map((sub) => ({
  id: sub.id,
  label: sub.label,
  summary: sub.summary,
  href: ROUTES.topic(sub.id),
}));

export const MISSION_DROPDOWN_GROUPS: MissionDropdownGroup[] = [
  {
    id: 'indian-isro',
    label: 'Indian Missions (ISRO)',
    description:
      'Lunar landings, Mars orbiters, solar observatories, and human spaceflight from Sriharikota.',
    viewAllLabel: 'All ISRO missions',
    viewAllHref: `${ROUTES.missions}?program=indian`,
    accent: 'amber',
    items: [
      {
        id: 'isro-chandrayaan',
        label: 'Chandrayaan Series (1, 2, 3 & 4)',
        summary: 'Lunar water discovery, south-pole touchdown, and upcoming sample return.',
        href: `${ROUTES.missions}?program=indian&q=Chandrayaan`,
      },
      {
        id: 'isro-mars',
        label: 'Mangalyaan 1 & 2 (Mars)',
        summary: 'India’s first-attempt Mars orbiter and planned Red Planet lander.',
        href: `${ROUTES.missions}?program=indian&destination=mars`,
      },
      {
        id: 'isro-gaganyaan',
        label: 'Gaganyaan (Human Spaceflight)',
        summary: 'Indigenous crewed orbital module, HLVM3 rocket, and Vyommitra tests.',
        href: `${ROUTES.missions}?mission=gaganyaan-program`,
      },
      {
        id: 'isro-aditya',
        label: 'Aditya-L1 Solar Observatory',
        summary: 'Continuous coronal and space-weather monitoring at Sun–Earth L1.',
        href: `${ROUTES.missions}?mission=aditya-l1`,
      },
      {
        id: 'isro-nisar',
        label: 'NISAR (NASA–ISRO Radar)',
        summary: 'Dual-frequency SAR satellite mapping Earth’s ecosystems and crust.',
        href: `${ROUTES.missions}?mission=nisar-isro-nasa`,
      },
      {
        id: 'isro-upcoming',
        label: 'Shukrayaan-1 & BAS-1 Station',
        summary: 'Upcoming Venus orbiter and India’s planned modular space station.',
        href: `${ROUTES.missions}?program=indian&status=upcoming`,
      },
    ],
  },
  {
    id: 'international',
    label: 'International Missions',
    description:
      'NASA, ESA, JAXA, and CNSA flagships across lunar, planetary, and orbital frontiers.',
    viewAllLabel: 'All international missions',
    viewAllHref: `${ROUTES.missions}?program=international`,
    items: [
      {
        id: 'intl-artemis',
        label: 'Artemis & Lunar Gateway',
        summary: 'Crewed lunar flyby, south-pole landing, and cislunar orbital outpost.',
        href: `${ROUTES.missions}?program=international&destination=moon`,
      },
      {
        id: 'intl-mars',
        label: 'Mars Rovers & Sample Return',
        summary: 'Perseverance, Ingenuity, InSight, and multi-mission core retrieval.',
        href: `${ROUTES.missions}?program=international&destination=mars`,
      },
      {
        id: 'intl-telescopes',
        label: 'Space Telescopes (Webb, Roman, Hubble)',
        summary: 'Infrared, wide-field dark-energy, and optical observatories.',
        href: `${ROUTES.missions}?program=international&q=Telescope`,
      },
      {
        id: 'intl-jupiter',
        label: 'Jupiter & Ocean Worlds (Clipper, JUICE)',
        summary: 'Ice-penetrating radar probes surveying Europa, Ganymede, and Callisto.',
        href: `${ROUTES.missions}?program=international&q=Jupiter`,
      },
      {
        id: 'intl-stations',
        label: 'Space Stations (ISS & Tiangong)',
        summary: 'Continuous orbital microgravity research in low Earth orbit.',
        href: `${ROUTES.missions}?program=international&destination=earth-orbit`,
      },
      {
        id: 'intl-lunar-historic',
        label: 'Apollo 11, Chang’e 6 & SLIM',
        summary: 'First Moonwalk, far-side sample return, and pinpoint lunar touchdown.',
        href: `${ROUTES.missions}?program=international&destination=moon&status=completed`,
      },
    ],
  },
  {
    id: 'by-destination',
    label: 'By Destination',
    description: 'Browse Indian and international launches grouped by orbital target.',
    viewAllLabel: 'Full flight manifest',
    viewAllHref: ROUTES.missions,
    items: [
      {
        id: 'dest-moon',
        label: 'Moon Missions',
        summary: 'Chandrayaan 1–4, Artemis II & III, Lunar Gateway, Chang’e 6, SLIM, and Apollo 11.',
        href: `${ROUTES.missions}?destination=moon`,
      },
      {
        id: 'dest-mars',
        label: 'Mars Missions',
        summary: 'Mangalyaan 1 & 2, Perseverance & Ingenuity, Mars Sample Return, and InSight.',
        href: `${ROUTES.missions}?destination=mars`,
      },
      {
        id: 'dest-deep-space',
        label: 'Deep Space & Solar Probes',
        summary: 'Aditya-L1, Shukrayaan-1, James Webb, Europa Clipper, JUICE, Parker, and Voyager.',
        href: `${ROUTES.missions}?destination=deep-space`,
      },
      {
        id: 'dest-earth-orbit',
        label: 'Earth Orbit & Stations',
        summary: 'Gaganyaan, NISAR, BAS-1, ISS, Tiangong, and Hubble Servicing Mission 4.',
        href: `${ROUTES.missions}?destination=earth-orbit`,
      },
    ],
  },
  {
    id: 'by-status',
    label: 'By Mission Status',
    description: 'Track live operational spacecraft, scheduled launches, and completed milestones.',
    viewAllLabel: 'All mission statuses',
    viewAllHref: ROUTES.missions,
    items: [
      {
        id: 'status-active',
        label: 'Active Missions',
        summary:
          'Currently operating spacecraft across Earth orbit, Moon, Mars, L1/L2, and deep space.',
        href: `${ROUTES.missions}?status=active`,
      },
      {
        id: 'status-upcoming',
        label: 'Upcoming Launches',
        summary: 'Gaganyaan, Chandrayaan-4, Mangalyaan-2, Artemis II & III, BAS-1, and Roman.',
        href: `${ROUTES.missions}?status=upcoming`,
      },
      {
        id: 'status-completed',
        label: 'Completed & Historic',
        summary: 'Chandrayaan-1 & 3, Mangalyaan, Apollo 11, Chang’e 6, SLIM, and Cassini–Huygens.',
        href: `${ROUTES.missions}?status=completed`,
      },
    ],
  },
  {
    id: 'dossiers',
    label: 'Mission Dossiers',
    description:
      'In-depth scientific briefings on iconic spaceflight programs and deep-space probes.',
    viewAllLabel: 'Missions directory',
    viewAllHref: ROUTES.missions,
    items: MISSION_DOSSIER_SUBTOPICS,
  },
];

export const MOBILE_ISRO_LINKS: { label: string; href: string; highlighted?: boolean }[] = [
  { label: 'All ISRO', href: `${ROUTES.missions}?program=indian`, highlighted: true },
  { label: 'Chandrayaan 1–4', href: `${ROUTES.missions}?program=indian&q=Chandrayaan` },
  { label: 'Mangalyaan 1 & 2', href: `${ROUTES.missions}?program=indian&destination=mars` },
  { label: 'Gaganyaan', href: `${ROUTES.missions}?mission=gaganyaan-program` },
  { label: 'Aditya-L1', href: `${ROUTES.missions}?mission=aditya-l1` },
  { label: 'NISAR Radar', href: `${ROUTES.missions}?mission=nisar-isro-nasa` },
];

export const MOBILE_GLOBAL_MISSION_LINKS: { label: string; href: string; accent?: string }[] = [
  { label: 'All International', href: `${ROUTES.missions}?program=international` },
  { label: 'Moon Missions', href: `${ROUTES.missions}?destination=moon` },
  { label: 'Mars Missions', href: `${ROUTES.missions}?destination=mars` },
  { label: 'Deep Space', href: `${ROUTES.missions}?destination=deep-space` },
  { label: 'Earth Orbit', href: `${ROUTES.missions}?destination=earth-orbit` },
  { label: 'Upcoming Launches', href: `${ROUTES.missions}?status=upcoming`, accent: 'text-sky-300' },
];
