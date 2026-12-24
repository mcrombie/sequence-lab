import { describe, expect, it } from 'vitest';
import { createProgressBackup, readProgressBackup } from './progressBackup';
import { initialProgress } from './state';

describe('portable progress backups', () => {
  it('round-trips course progress, the exact resume activity, notes, and DNA controls', () => {
    const progress = {
      ...initialProgress,
      completed: ['immune'],
      lessons: ['immune:1', 'dna:0'],
      resume: { module: 'dna', tab: 'experiment' as const },
      lessonPositions: { immune: 1 },
      dnaGuide: {
        ...initialProgress.dnaGuide,
        step: 4,
        note: 'A changed letter can keep the same amino acid.',
      },
      dnaWorkbench: { ...initialProgress.dnaWorkbench, input: 'ATGGAGTAA', frame: 1 },
    };
    expect(readProgressBackup(createProgressBackup(progress)).progress).toEqual(progress);
  });

  it.each([
    '{broken',
    'null',
    '[]',
    '{}',
    JSON.stringify({ format: 'sequence-lab-progress', version: 2, progress: initialProgress }),
  ])('rejects an unrelated, damaged, or incompatible file: %s', (text) => {
    expect(() => readProgressBackup(text)).toThrow();
  });

  it('rejects oversized files and validates stored identities before restoring', () => {
    expect(() => readProgressBackup('x'.repeat(100_001))).toThrow(/too large/);
    const data = JSON.parse(createProgressBackup(initialProgress));
    data.progress.completed = ['dna', 'dna', 'unknown'];
    data.progress.dnaGuide = { note: 'x'.repeat(2000), step: 900 };
    data.progress.resume = { module: 'unknown', tab: 'experiment' };
    const restored = readProgressBackup(JSON.stringify(data)).progress;
    expect(restored.completed).toEqual(['dna']);
    expect(restored.resume).toBeNull();
    expect(restored.dnaGuide.step).toBe(0);
    expect(restored.dnaGuide.note.length).toBeLessThanOrEqual(1000);
  });
});
