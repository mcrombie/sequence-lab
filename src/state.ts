import { modules } from './content/curriculum';
export type Progress = {
  completed: string[];
  lessons: string[];
  mode: 'guided' | 'explore';
  itinerary: 'quick' | 'full';
  last: string;
};
export const storageKey = 'sequence-lab.progress.v1';
export const initialProgress: Progress = {
  completed: [],
  lessons: [],
  mode: 'guided',
  itinerary: 'full',
  last: 'dna',
};
export function readProgress(storage: Pick<Storage, 'getItem'>): Progress {
  try {
    const raw = JSON.parse(storage.getItem(storageKey) || '{}');
    if (!raw || typeof raw !== 'object') return { ...initialProgress };
    const ids = modules.map((m) => m.id);
    const lessons = modules.flatMap((m) => m.lessons.map((_, i) => `${m.id}:${i}`));
    return {
      completed: Array.isArray(raw.completed)
        ? [
            ...new Set<string>(
              (raw.completed as unknown[]).filter(
                (id): id is string => typeof id === 'string' && ids.includes(id),
              ),
            ),
          ]
        : [],
      lessons: Array.isArray(raw.lessons)
        ? [
            ...new Set<string>(
              (raw.lessons as unknown[]).filter(
                (id): id is string => typeof id === 'string' && lessons.includes(id),
              ),
            ),
          ]
        : [],
      mode: raw.mode === 'explore' ? 'explore' : 'guided',
      itinerary: raw.itinerary === 'quick' ? 'quick' : 'full',
      last: ids.includes(raw.last) ? raw.last : 'dna',
    };
  } catch {
    return { ...initialProgress };
  }
}
export function parseRoute(hash: string) {
  const parts = hash.replace(/^#\/?/, '').split('/');
  if (parts[0] === 'module' && modules.some((m) => m.id === parts[1]))
    return {
      page: 'module',
      module: parts[1],
      tab: ['learn', 'experiment', 'review'].includes(parts[2]) ? parts[2] : 'learn',
    };
  return {
    page: ['explore', 'sources', 'visit'].includes(parts[0]) ? parts[0] : 'home',
    module: '',
    tab: '',
  };
}
