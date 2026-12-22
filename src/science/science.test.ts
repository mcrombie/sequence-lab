import { describe, expect, it } from 'vitest';
import {
  align,
  BASELINE_DNA,
  complement,
  geneticCode,
  mutate,
  mutationEffect,
  normalizeDNA,
  reverseComplement,
  transcribe,
  translate,
  validDNA,
} from './sequence';
import { assemble, chains, defaultAssembly, segments } from './receptor';
import { baselineClones, diversity, sampleCounts, usage } from './repertoire';
import {
  assignReference,
  expectedErrors,
  fastq,
  filterReads,
  groupUMIs,
  phredError,
  qualityString,
  references,
  simulateReads,
} from './sequencing';
import type { Read } from './sequencing';

describe('DNA orientation and the standard nuclear genetic code', () => {
  it('accepts whitespace and case while rejecting ambiguity or invalid bases', () => {
    expect(normalizeDNA('atg\n gct ')).toBe('ATGGCT');
    expect(validDNA('ATG')).toBe(true);
    expect(validDNA('')).toBe(false);
    expect(validDNA('AUG')).toBe(false);
    expect(validDNA('NNN')).toBe(false);
  });
  it('distinguishes the antiparallel complement from the 5-prime reverse complement', () => {
    expect(complement('ATGC')).toBe('TACG');
    expect(reverseComplement('ATGC')).toBe('GCAT');
    expect(reverseComplement(reverseComplement(BASELINE_DNA))).toBe(BASELINE_DNA);
    expect(transcribe('ATGC')).toBe('AUGC');
  });
  it('contains all 64 codons with 61 sense codons and the three standard stops', () => {
    expect(Object.keys(geneticCode)).toHaveLength(64);
    expect(
      Object.entries(geneticCode)
        .filter(([, a]) => a === '*')
        .map(([c]) => c)
        .sort(),
    ).toEqual(['TAA', 'TAG', 'TGA']);
    const known: Record<string, string> = {
      GCT: 'A',
      CGT: 'R',
      AAT: 'N',
      GAT: 'D',
      TGT: 'C',
      CAA: 'Q',
      GAA: 'E',
      GGT: 'G',
      CAT: 'H',
      ATT: 'I',
      TTA: 'L',
      AAA: 'K',
      ATG: 'M',
      TTT: 'F',
      CCT: 'P',
      TCT: 'S',
      ACT: 'T',
      TGG: 'W',
      TAT: 'Y',
      GTT: 'V',
    };
    for (const [codon, amino] of Object.entries(known)) expect(geneticCode[codon]).toBe(amino);
  });
  it('translates the starter and stops at the first in-frame stop', () => {
    expect(translate(BASELINE_DNA).protein).toBe('MASGYVQG');
    expect(translate(BASELINE_DNA).stopAt).toBe(24);
    const r = translate('ATGTAAGCT');
    expect(r.protein).toBe('M');
    expect(r.codons[2].active).toBe(false);
  });
  it('handles frame offsets and incomplete trailing codons explicitly', () => {
    expect(translate('AATGGCT', 1).protein).toBe('MA');
    expect(translate('ATGG').protein).toBe('M');
    expect(translate('ATGG').remainder).toBe(1);
    expect(translate('A', 2).codons).toEqual([]);
    expect(translate('A', 2).remainder).toBe(0);
  });
  it('distinguishes a synonymous change, early stop, and frame shift', () => {
    expect(translate(mutate(BASELINE_DNA, 5, 'substitute', 'C')).protein).toBe('MASGYVQG');
    expect(mutationEffect(BASELINE_DNA, mutate(BASELINE_DNA, 5, 'substitute', 'C'))).toContain(
      'Same translated peptide',
    );
    expect(
      mutationEffect(BASELINE_DNA, BASELINE_DNA.slice(0, 6) + 'TGA' + BASELINE_DNA.slice(9)),
    ).toContain('Earlier stop');
    expect(mutationEffect(BASELINE_DNA, mutate(BASELINE_DNA, 4, 'delete', 'A'))).toContain(
      'Frameshift',
    );
  });
  it('supports insertion at the end and in-frame insertions', () => {
    expect(mutate('ATG', 3, 'insert', 'GCA')).toBe('ATGGCA');
    expect(mutationEffect('ATGGCTTAA', 'ATGGCTGCATAA')).toContain('In-frame');
  });
});
describe('receptor teaching assembly', () => {
  it('switches the D segment and second addition off for every VJ chain', () => {
    for (const c of chains) {
      const r = assemble({ ...defaultAssembly, chain: c.id, n2: 'GCA' });
      expect(r.parts.some((p) => p.label === 'D')).toBe(c.d);
      expect(r.parts.some((p) => p.label === 'N2')).toBe(c.d);
      expect(r.combinations).toBe(c.d ? 27 : 9);
    }
  });
  it('applies terminal trimming and additions in a defined order', () => {
    const r = assemble({ ...defaultAssembly, trimV: 1, trimD: 2, trimJ: 1, n1: 'AC', n2: 'T' });
    expect(r.dna).toBe(
      segments.V[0].dna.slice(0, -1) +
        'AC' +
        segments.D[0].dna.slice(2) +
        'T' +
        segments.J[0].dna.slice(1),
    );
  });
  it('starts its illustrative junction at C and ends at the J F anchor in the unmodified example', () => {
    const r = assemble(defaultAssembly);
    expect(translate(r.dna.slice(r.windowStart, r.windowEnd)).protein).toBe('CAGDF');
  });
});
describe('global sequence alignment', () => {
  it('scores exact matches, mismatches, and gaps', () => {
    expect(align('ACGT', 'ACGT')).toEqual({ top: 'ACGT', bottom: 'ACGT', score: 8 });
    expect(align('ACGT', 'AGGT').score).toBe(5);
    const r = align('ACGTACGT', 'ACGTCGT');
    expect(r.score).toBe(12);
    expect(r.bottom).toContain('-');
    expect(r.bottom.replaceAll('-', '')).toBe('ACGTCGT');
  });
  it('handles an empty sequence without inventing bases', () => {
    expect(align('AC', '')).toEqual({ top: 'AC', bottom: '--', score: -4 });
    expect(align('', '')).toEqual({ top: '', bottom: '', score: 0 });
  });
});
describe('repertoire measurements', () => {
  it('uses natural-log Shannon entropy and the documented clonality convention', () => {
    const r = diversity([10, 10, 10, 10]);
    expect(r.entropy).toBeCloseTo(Math.log(4));
    expect(r.effective).toBeCloseTo(4);
    expect(r.clonality).toBeCloseTo(0);
    expect(diversity([40, 0]).clonality).toBe(1);
    expect(diversity([40, 0]).entropy).toBe(0);
    expect(diversity([0, 0])).toEqual({
      total: 0,
      richness: 0,
      entropy: 0,
      effective: 0,
      clonality: 0,
    });
  });
  it('shows that expansion lowers evenness but need not change richness', () => {
    const even = diversity([10, 10, 10, 10]),
      expanded = diversity([200, 10, 10, 10]);
    expect(expanded.richness).toBe(even.richness);
    expect(expanded.entropy).toBeLessThan(even.entropy);
  });
  it('conserves weighted counts in gene and length distributions', () => {
    for (const field of ['v', 'j', 'length'] as const)
      expect(usage(baselineClones, field).reduce((s, d) => s + d.value, 0)).toBe(100);
  });
  it('samples reproducibly and cannot invent observations from an empty source', () => {
    expect(sampleCounts([10, 20, 30], 100, 42)).toEqual(sampleCounts([10, 20, 30], 100, 42));
    expect(sampleCounts([10, 20, 30], 100, 42).reduce((a, b) => a + b, 0)).toBe(100);
    expect(sampleCounts([0, 0], 100)).toEqual([0, 0]);
    expect(sampleCounts([10, 0, 0], 50)).toEqual([50, 0, 0]);
  });
});
describe('sequencing, quality, and molecule grouping', () => {
  it('uses Phred error probabilities and Phred+33 encoding', () => {
    expect(phredError(20)).toBeCloseTo(0.01);
    expect(phredError(30)).toBeCloseTo(0.001);
    expect(qualityString([0, 10, 20, 30, 40])).toBe('!+5?I');
  });
  it('generates reproducible reads with valid four-line FASTQ records', () => {
    const reads = simulateReads(60, 0.03, 2);
    expect(reads).toEqual(simulateReads(60, 0.03, 2));
    for (const r of reads) {
      const lines = fastq(r).split('\n');
      expect(lines).toHaveLength(4);
      expect(lines[0]).toMatch(/^@/);
      expect(lines[2]).toBe('+');
      expect(lines[1].length).toBe(lines[3].length);
      expect(r.quality).toHaveLength(r.dna.length);
    }
  });
  it('keeps source molecule identity across amplification duplicates', () => {
    const reads = simulateReads(500, 0, 1);
    expect(groupUMIs(reads)).toHaveLength(12);
    expect(reads.every((r) => r.errors === 0)).toBe(true);
    for (const g of groupUMIs(reads))
      expect(references.some((r) => r.dna === g.consensus)).toBe(true);
  });
  it('filters using confidence rather than hidden simulation truth', () => {
    const reads = simulateReads(200, 0.08, 1);
    expect(filterReads(reads, 0)).toHaveLength(0);
    const passing = filterReads(reads, 0.25);
    expect(passing.every((r) => expectedErrors(r) <= 0.25)).toBe(true);
    expect(passing.some((r) => r.errors > 0)).toBe(true);
  });
  it('uses sample+UMI groups, with N for tied consensus bases', () => {
    const base: Read = {
      id: 'one',
      barcode: 'A',
      umi: 'AAAAAA',
      template: 'R1',
      dna: 'ACG',
      quality: [30, 30, 30],
      errors: 0,
    };
    const groups = groupUMIs([
      base,
      { ...base, id: 'two', dna: 'ATG' },
      { ...base, id: 'three', barcode: 'B' },
    ]);
    expect(groups).toHaveLength(2);
    expect(groups[0].consensus).toBe('ANG');
    expect(groups[0].reads).toBe(2);
  });
  it('finds each exact example reference and reports ties as ambiguous', () => {
    for (const ref of references) {
      const a = assignReference(ref.dna);
      expect(a.ref.id).toBe(ref.id);
      expect(a.ambiguous).toBe(false);
    }
    expect(assignReference('N'.repeat(27)).ambiguous).toBe(true);
  });
});
