import { describe, expect, it } from 'vitest';
import { initialProgress, parseRoute, readProgress } from './state';
describe('resilient local progress and routes', () => {
  it('recovers from corrupt data and unavailable storage', () => {
    expect(readProgress({ getItem: () => '{broken' })).toEqual(initialProgress);
    expect(
      readProgress({
        getItem: () => {
          throw new Error('Denied');
        },
      }),
    ).toEqual(initialProgress);
    expect(readProgress({ getItem: () => 'null' })).toEqual(initialProgress);
  });
  it('retains only valid unique module and lesson identities', () => {
    const value = {
      completed: ['dna', 'dna', 'bad', 12],
      lessons: ['dna:0', 'immune:1', 'dna:100', 'dna:0'],
      mode: 'explore',
      itinerary: 'quick',
      last: 'vdj',
    };
    expect(readProgress({ getItem: () => JSON.stringify(value) })).toEqual({
      ...initialProgress,
      ...value,
      completed: ['dna'],
      lessons: ['dna:0', 'immune:1'],
    });
  });
  it('migrates old progress and validates exact resume locations', () => {
    const progress = readProgress({
      getItem: () =>
        JSON.stringify({
          completed: ['dna'],
          resume: { module: 'immune', tab: 'notes' },
          lessonPositions: { dna: 2, immune: 99, vdj: -1, sequencing: '2' },
          dnaGuide: { step: 999, prediction: ['same'], note: 'Remember this', changedBase: 'N' },
          dnaWorkbench: { input: 'ATGN', frame: 3, kind: 'bad', position: -8 },
        }),
    });
    expect(progress.completed).toEqual(['dna']);
    expect(progress.resume).toBeNull();
    expect(progress.lessonPositions).toEqual({ dna: 2 });
    expect(progress.dnaGuide).toMatchObject({
      step: 0,
      prediction: null,
      note: 'Remember this',
      changedBase: 'A',
    });
    expect(progress.dnaWorkbench).toMatchObject({
      input: 'ATGN',
      frame: 0,
      kind: 'substitute',
      position: 6,
    });
    expect(
      readProgress({ getItem: () => JSON.stringify({ resume: { module: 'dna', tab: 'notes' } }) })
        .resume,
    ).toEqual({ module: 'dna', tab: 'notes' });
  });
  it('supports deep links, while unknown routes and tabs are safe', () => {
    expect(parseRoute('#/module/vdj/experiment')).toEqual({
      page: 'module',
      module: 'vdj',
      tab: 'experiment',
    });
    expect(parseRoute('#/module/vdj/invalid').tab).toBe('learn');
    expect(parseRoute('#/module/nope/learn').page).toBe('home');
    expect(parseRoute('#main-content').page).toBe('home');
    expect(parseRoute('#/module/dna/notes').tab).toBe('notes');
    expect(parseRoute('#/module/immune/notes').tab).toBe('learn');
  });
});
