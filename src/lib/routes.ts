import { NAV_CATEGORIES, SPACE_TOPICS, type CategoryId } from '../data/spaceData';

type SimpleRouteKind =
  | 'explore'
  | 'sky-tonight'
  | 'star-map'
  | 'iss-live'
  | 'moon-phase'
  | 'solar-system-3d'
  | 'space-club'
  | 'universe-origin'
  | 'celestial-bodies'
  | 'timeline';

export type ResolvedRoute =
  | { kind: 'home' }
  | { kind: SimpleRouteKind }
  | { kind: 'category'; categoryId: CategoryId }
  | { kind: 'topic'; topicId: string; categoryId: CategoryId };

export const ROUTES = {
  home: '/',
  explore: '/explore/',
  skyTonight: '/sky-tonight/',
  starMap: '/star-map/',
  issLive: '/iss-live/',
  moonPhase: '/moon-phase/',
  solarSystem3D: '/solar-system-3d/',
  spaceClub: '/space-club/',
  universeOrigin: '/universe-origin/',
  celestialBodies: '/celestial-bodies/',
  missions: '/missions/',
  timeline: '/timeline/',
  category: (categoryId: CategoryId) => `/${categoryId}/`,
  topic: (topicId: string) => `/topics/${topicId}/`,
} as const;

const SIMPLE_ROUTE_KINDS = new Set<string>([
  'explore',
  'sky-tonight',
  'star-map',
  'iss-live',
  'moon-phase',
  'solar-system-3d',
  'space-club',
  'universe-origin',
  'celestial-bodies',
  'timeline',
]);

const VALID_CATEGORY_IDS = new Set<string>(NAV_CATEGORIES.map((c) => c.id));
const TOPIC_MAP = new Map(SPACE_TOPICS.map((t) => [t.id, t]));

/**
 * Resolves the current multi-page route from the HTML document's entry attributes
 * and/or the browser pathname so both direct MPA HTML files and clean URLs work identically.
 */
export function resolveCurrentRoute(): ResolvedRoute {
  const rootEl = typeof document !== 'undefined' ? document.getElementById('root') : null;
  const dataKind = rootEl?.dataset.pageKind;
  const dataCategory = rootEl?.dataset.categoryId;
  const dataTopic = rootEl?.dataset.topicId;

  if (dataKind && SIMPLE_ROUTE_KINDS.has(dataKind)) {
    return { kind: dataKind as SimpleRouteKind };
  }
  if (dataKind === 'category' && dataCategory && VALID_CATEGORY_IDS.has(dataCategory)) {
    return { kind: 'category', categoryId: dataCategory as CategoryId };
  }
  if (dataKind === 'topic' && dataTopic) {
    const topic = TOPIC_MAP.get(dataTopic);
    if (topic) {
      return { kind: 'topic', topicId: topic.id, categoryId: topic.categoryId };
    }
  }

  // Fallback to window.location.pathname
  const rawPath =
    typeof window !== 'undefined'
      ? window.location.pathname.replace(/\/index\.html$/i, '').replace(/\/+$/, '')
      : '';
  const segments = rawPath.split('/').filter(Boolean);

  if (segments.length === 0) {
    return { kind: 'home' };
  }

  const [first, second] = segments;

  if (SIMPLE_ROUTE_KINDS.has(first)) {
    return { kind: first as SimpleRouteKind };
  }

  if (first === 'topics' && second) {
    const topic = TOPIC_MAP.get(second);
    if (topic) {
      return { kind: 'topic', topicId: topic.id, categoryId: topic.categoryId };
    }
  }

  if (VALID_CATEGORY_IDS.has(first)) {
    return { kind: 'category', categoryId: first as CategoryId };
  }

  return { kind: 'home' };
}
