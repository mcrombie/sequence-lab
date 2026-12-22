/** Standard nuclear genetic code and explicitly oriented, short DNA operations. */
export const BASELINE_DNA = 'ATGGCTTCTGGATACGTTCAAGGCTAA';
const partners: Record<string, string> = { A: 'T', T: 'A', C: 'G', G: 'C' };
export const normalizeDNA = (input: string) => input.toUpperCase().replace(/\s/g, '');
export const validDNA = (input: string) => /^[ACGT]+$/.test(input);
export const complement = (dna: string) => [...dna].map((b) => partners[b] ?? 'N').join('');
export const reverseComplement = (dna: string) => [...complement(dna)].reverse().join('');
/** Input is the coding strand, 5′→3′, not the template strand. */
export const transcribe = (coding: string) => coding.replace(/T/g, 'U');

const letters = 'TCAG';
const aminoCode = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';
export const geneticCode: Record<string, string> = {};
let index = 0;
for (const first of letters)
  for (const second of letters)
    for (const third of letters) {
      geneticCode[first + second + third] = aminoCode[index++];
    }
export const aminoNames: Record<string, string> = {
  A: 'Alanine',
  R: 'Arginine',
  N: 'Asparagine',
  D: 'Aspartate',
  C: 'Cysteine',
  Q: 'Glutamine',
  E: 'Glutamate',
  G: 'Glycine',
  H: 'Histidine',
  I: 'Isoleucine',
  L: 'Leucine',
  K: 'Lysine',
  M: 'Methionine',
  F: 'Phenylalanine',
  P: 'Proline',
  S: 'Serine',
  T: 'Threonine',
  W: 'Tryptophan',
  Y: 'Tyrosine',
  V: 'Valine',
  '*': 'Stop',
};
export function translate(dna: string, frame = 0) {
  const codons: { dna: string; amino: string; position: number; active: boolean }[] = [];
  let protein = '';
  let stopped = false;
  let stopAt: number | null = null;
  for (let i = frame; i + 2 < dna.length; i += 3) {
    const codon = dna.slice(i, i + 3);
    const amino = geneticCode[codon] ?? '?';
    codons.push({ dna: codon, amino, position: i, active: !stopped });
    if (!stopped && amino === '*') {
      stopped = true;
      stopAt = i;
    } else if (!stopped) protein += amino;
  }
  return { protein, codons, stopAt, remainder: Math.max(0, dna.length - frame) % 3 };
}
export function mutate(
  dna: string,
  position: number,
  kind: 'substitute' | 'insert' | 'delete',
  bases: string,
) {
  const pos = Math.min(Math.max(0, position), dna.length - (kind === 'insert' ? 0 : 1));
  if (kind === 'delete') return dna.slice(0, pos) + dna.slice(pos + Math.max(1, bases.length));
  return dna.slice(0, pos) + bases + dna.slice(pos + (kind === 'substitute' ? 1 : 0));
}
export function mutationEffect(original: string, modified: string, frame = 0) {
  if (original === modified) return 'Unchanged sequence';
  const before = translate(original, frame);
  const after = translate(modified, frame);
  const delta = modified.length - original.length;
  if (delta % 3 !== 0)
    return 'Frameshift: the net insertion or deletion changes the downstream triplet grouping';
  if (before.protein === after.protein)
    return 'Same translated peptide: the change may be synonymous or outside the translated portion';
  if (delta !== 0)
    return 'In-frame insertion or deletion: the downstream reading frame is retained; peptide length or stop position can change';
  if (after.stopAt !== null && (before.stopAt === null || after.stopAt < before.stopAt))
    return 'Earlier stop: the translated peptide ends sooner';
  if (before.stopAt !== null && (after.stopAt === null || after.stopAt > before.stopAt))
    return 'Stop lost or moved: translation continues beyond the original stop';
  return 'Amino-acid change: the altered coding sequence changes the peptide';
}

/** Needleman–Wunsch global alignment. Fixed teaching scores, deterministic ties. */
export function align(a: string, b: string) {
  const scores = Array.from({ length: a.length + 1 }, () => Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) scores[i][0] = -2 * i;
  for (let j = 1; j <= b.length; j++) scores[0][j] = -2 * j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      scores[i][j] = Math.max(
        scores[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 2 : -1),
        scores[i - 1][j] - 2,
        scores[i][j - 1] - 2,
      );
    }
  let i = a.length,
    j = b.length,
    top = '',
    bottom = '';
  while (i > 0 || j > 0) {
    if (
      i > 0 &&
      j > 0 &&
      scores[i][j] === scores[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 2 : -1)
    ) {
      top = a[--i] + top;
      bottom = b[--j] + bottom;
    } else if (i > 0 && scores[i][j] === scores[i - 1][j] - 2) {
      top = a[--i] + top;
      bottom = '-' + bottom;
    } else {
      top = '-' + top;
      bottom = b[--j] + bottom;
    }
  }
  return { top, bottom, score: scores[a.length][b.length] };
}
