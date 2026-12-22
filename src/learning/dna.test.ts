import { describe, expect, it } from 'vitest';
import {
  describeGuideChange,
  guideSequence,
  readDnaGuide,
  readDnaWorkbench,
  initialDnaGuide,
  initialDnaWorkbench,
} from './dna';

describe('the coached DNA example', () => {
  it('compares two single-base edits using the standard genetic code', () => {
    expect(guideSequence('G')).toBe('ATGGAGTCTTAA');
    expect(guideSequence('C')).toBe('ATGGACTCTTAA');
    const same = describeGuideChange('G');
    expect(same.before.protein).toBe('MES');
    expect(same.after.protein).toBe('MES');
    expect(same.sameChain).toBe(true);
    expect(same.after.stopAt).toBe(9);
    const different = describeGuideChange('C');
    expect(different.after.protein).toBe('MDS');
    expect(different.sameChain).toBe(false);
    expect(different.changedAminoAcids).toBe(1);
  });
  it('restores a partially explored session and rejects malformed values', () => {
    const guide = {
      ...initialDnaGuide,
      step: 4,
      changedBase: 'C' as const,
      prediction: 'unsure' as const,
      note: 'My explanation',
    };
    expect(readDnaGuide(JSON.parse(JSON.stringify(guide)))).toEqual(guide);
    expect(
      readDnaGuide({
        step: -1,
        prediction: ['same'],
        recall: {},
        confidence: 2,
        note: 'x'.repeat(1200),
      }),
    ).toEqual({ ...initialDnaGuide, note: 'x'.repeat(1000) });
    expect(readDnaWorkbench(null)).toEqual(initialDnaWorkbench);
    expect(readDnaWorkbench({ frame: null, position: 2.5, kind: [] })).toEqual(initialDnaWorkbench);
  });
});
