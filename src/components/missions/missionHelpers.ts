import {
  SPACE_MISSIONS,
  type MissionDestination,
  type MissionProgram,
  type MissionStatus,
  type SpaceMission,
} from '../../data/missionsData';

export type ProgramFilter = 'All' | MissionProgram;
export type StatusFilter = 'All' | MissionStatus;
export type DestinationFilter = 'All' | MissionDestination;
export type MissionSort = 'newest' | 'oldest' | 'alpha';

/** Curated balanced starter lineup (3 Indian ISRO + 3 International) for the embedded Explore section */
export const FEATURED_SECTION_IDS: readonly string[] = [
  'chandrayaan-3',
  'gaganyaan-program',
  'mangalyaan-mom',
  'james-webb',
  'artemis-ii',
  'perseverance-rover',
];

const STATUS_BADGE_MAP: Record<MissionStatus, { classes: string; symbol: string }> = {
  Active: {
    classes: 'border-emerald-400/50 bg-emerald-500/18 text-emerald-200',
    symbol: '●',
  },
  Upcoming: {
    classes: 'border-sky-400/50 bg-sky-500/18 text-sky-200',
    symbol: '◆',
  },
  Completed: {
    classes: 'border-slate-400/40 bg-slate-500/18 text-slate-200',
    symbol: '✓',
  },
};

const URL_PROGRAM_MAP: Record<string, MissionProgram> = {
  indian: 'Indian (ISRO)',
  isro: 'Indian (ISRO)',
  international: 'International',
};

const URL_STATUS_MAP: Record<string, MissionStatus> = {
  active: 'Active',
  upcoming: 'Upcoming',
  completed: 'Completed',
};

const URL_DESTINATION_MAP: Record<string, MissionDestination> = {
  moon: 'Moon',
  mars: 'Mars',
  'deep-space': 'Deep Space',
  deepspace: 'Deep Space',
  'earth-orbit': 'Earth Orbit',
  earthorbit: 'Earth Orbit',
};

export function getStatusBadgeStyle(status: MissionStatus): { classes: string; symbol: string } {
  return STATUS_BADGE_MAP[status];
}

export function matchesMissionQuery(mission: SpaceMission, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const haystack = [
    mission.name,
    mission.program,
    mission.agency,
    mission.launchDate,
    mission.destination,
    mission.status,
    mission.launchVehicle,
    mission.launchSite,
    mission.orbitOrVehicle,
    mission.keyHighlight,
    mission.summary,
    ...mission.keySpecs.map((s) => `${s.label} ${s.value}`),
    mission.program === 'Indian (ISRO)' ? 'india indian isro bharat' : 'international global',
  ]
    .join(' ')
    .toLowerCase();

  return normalizedQuery
    .split(/\s+/)
    .filter(Boolean)
    .every((token) => haystack.includes(token));
}

export interface ParsedMissionUrlFilters {
  program?: MissionProgram;
  status?: MissionStatus;
  destination?: MissionDestination;
  query?: string;
  missionId?: string;
}

export function parseMissionUrlFilters(search: string): ParsedMissionUrlFilters {
  const params = new URLSearchParams(search);
  const programKey = params.get('program')?.toLowerCase() ?? '';
  const statusKey = params.get('status')?.toLowerCase() ?? '';
  const destKey = params.get('destination')?.toLowerCase() ?? '';
  const query = params.get('q')?.trim();
  const missionParam = params.get('mission');

  const missionMatch = missionParam
    ? SPACE_MISSIONS.find((m) => m.id === missionParam)?.id
    : undefined;

  return {
    program: URL_PROGRAM_MAP[programKey],
    status: URL_STATUS_MAP[statusKey],
    destination: URL_DESTINATION_MAP[destKey],
    query: query && query.length > 0 ? query : undefined,
    missionId: missionMatch,
  };
}
