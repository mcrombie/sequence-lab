import { modules } from './content/curriculum';
import {
  initialDnaGuide,
  initialDnaWorkbench,
  readDnaGuide,
  readDnaWorkbench,
} from './learning/dna';
import type { DnaGuideState, DnaWorkbenchState } from './learning/dna';
export type ModuleTab = 'learn' | 'experiment' | 'review' | 'notes';
export type Progress = {
  completed: string[];
  lessons: string[];
  mode: 'guided' | 'explore';
  itinerary: 'quick' | 'full';
  last: string;
  resume: { module: string; tab: ModuleTab } | null;
  lessonPositions: Record<string, number>;
  dnaGuide: DnaGuideState;
  dnaWorkbench: DnaWorkbenchState;
};
export const storageKey = 'sequence-lab.progress.v1';
export const initialProgress: Progress = {
  completed: [],
  lessons: [],
  mode: 'guided',
  itinerary: 'full',
  last: 'dna',
  resume: null,
  lessonPositions: {},
  dnaGuide: initialDnaGuide,
  dnaWorkbench: initialDnaWorkbench,
};
export function readProgress(storage: Pick<Storage, 'getItem'>): Progress {
  try {
    const raw = JSON.parse(storage.getItem(storageKey) || '{}');
    if (!raw || typeof raw !== 'object') return { ...initialProgress };
    const ids = modules.map((m) => m.id);
    const lessons = modules.flatMap((m) => m.lessons.map((_, i) => `${m.id}:${i}`));
    const lessonPositions: Record<string, number> = {};
    for (const module of modules) {
      const index = raw.lessonPositions?.[module.id];
      if (Number.isInteger(index) && index >= 0 && index < module.lessons.length) {
        lessonPositions[module.id] = index;
      }
    }
    const resume =
      raw.resume &&
      ids.includes(raw.resume.module) &&
      ['learn', 'experiment', 'review', ...(raw.resume.module === 'dna' ? ['notes'] : [])].includes(
        raw.resume.tab,
      )
        ? { module: raw.resume.module as string, tab: raw.resume.tab as ModuleTab }
        : null;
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
      resume,
      lessonPositions,
      dnaGuide: readDnaGuide(raw.dnaGuide),
      dnaWorkbench: readDnaWorkbench(raw.dnaWorkbench),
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
      tab: ['learn', 'experiment', 'review', ...(parts[1] === 'dna' ? ['notes'] : [])].includes(
        parts[2],
      )
        ? parts[2]
        : 'learn',
    };
  return {
    page: ['explore', 'sources', 'visit'].includes(parts[0]) ? parts[0] : 'home',
    module: '',
    tab: '',
  };
}
