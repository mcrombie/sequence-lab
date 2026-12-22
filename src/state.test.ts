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
      ...value,
      completed: ['dna'],
      lessons: ['dna:0', 'immune:1'],
    });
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
  });
});
