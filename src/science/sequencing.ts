import { align } from './sequence';
import { seededRandom } from './repertoire';
import { segments } from './receptor';

export const references = [
  { id: 'R1', v: 0, d: 0, j: 0, copies: 6 },
  { id: 'R2', v: 1, d: 1, j: 1, copies: 4 },
  { id: 'R3', v: 2, d: 2, j: 2, copies: 2 },
].map((r) => ({ ...r, dna: segments.V[r.v].dna + segments.D[r.d].dna + segments.J[r.j].dna }));
export type Read = {
  id: string;
  barcode: string;
  umi: string;
  template: string;
  dna: string;
  quality: number[];
  errors: number;
};
export const phredError = (q: number) => 10 ** (-q / 10);
export const qualityString = (scores: number[]) =>
  scores.map((q) => String.fromCharCode(q + 33)).join('');
export const meanQuality = (read: Read) =>
  read.quality.reduce((a, b) => a + b, 0) / read.quality.length;
export const expectedErrors = (read: Read) =>
  read.quality.reduce((sum, q) => sum + phredError(q), 0);
const toUMI = (value: number) =>
  value
    .toString(4)
    .padStart(6, '0')
    .replace(/[0-3]/g, (d) => 'ACGT'[Number(d)]);

/** A fixed 12-molecule input pool; repeated sequencing draws share the molecule's UMI. */
export function simulateReads(depth: number, errorRate: number, bias: number, seed = 73): Read[] {
  const pick = seededRandom(seed),
    errors = seededRandom(seed + 1);
  const molecules = references.flatMap((r) =>
    Array.from({ length: r.copies }, (_, i) => ({
      ...r,
      umi: toUMI(references.indexOf(r) * 10 + i),
      weight: r.id === 'R1' ? bias : 1,
    })),
  );
  const total = molecules.reduce((sum, m) => sum + m.weight, 0);
  return Array.from({ length: depth }, (_, i) => {
    let draw = pick() * total;
    const molecule =
      molecules.find((m) => {
        draw -= m.weight;
        return draw < 0;
      }) ?? molecules[0];
    const quality: number[] = [];
    let count = 0;
    const dna = [...molecule.dna]
      .map((base) => {
        const isError = errors() < errorRate;
        // Imperfect confidence: some wrong calls are high quality and some correct calls low.
        const lowConfidence = errors() < (isError ? 0.8 : 0.035);
        quality.push(lowConfidence ? 10 : 35);
        if (!isError) return base;
        count++;
        const alternatives = 'ACGT'.replace(base, '');
        return alternatives[Math.floor(errors() * 3)];
      })
      .join('');
    return {
      id: `synthetic_${i + 1}`,
      barcode: 'SAMPLE_A',
      umi: molecule.umi,
      template: molecule.id,
      dna,
      quality,
      errors: count,
    };
  });
}
export function filterReads(reads: Read[], maximumExpectedErrors: number) {
  return reads.filter((r) => expectedErrors(r) <= maximumExpectedErrors);
}
export function groupUMIs(reads: Read[]) {
  const groups = new Map<string, Read[]>();
  for (const r of reads) {
    const key = `${r.barcode}:${r.umi}`;
    groups.set(key, [...(groups.get(key) ?? []), r]);
  }
  return [...groups.entries()].map(([key, members]) => {
    const consensus = [...members[0].dna]
      .map((_, position) => {
        const counts = new Map<string, number>();
        for (const member of members)
          counts.set(member.dna[position], (counts.get(member.dna[position]) ?? 0) + 1);
        const sorted = [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
        return sorted.length > 1 && sorted[0][1] === sorted[1][1] ? 'N' : sorted[0][0];
      })
      .join('');
    return { key, reads: members.length, consensus };
  });
}
export function fastq(read: Read) {
  return `@${read.id} sample=${read.barcode} umi=${read.umi}\n${read.dna}\n+\n${qualityString(read.quality)}`;
}
/** Closest whole-fragment reference; labels are inherited from a toy reference, not authentic segment annotation. */
export function assignReference(dna: string) {
  const ranked = references
    .map((ref) => ({ ref, alignment: align(ref.dna, dna) }))
    .sort((a, b) => b.alignment.score - a.alignment.score);
  const tied = ranked.filter((r) => r.alignment.score === ranked[0].alignment.score);
  return { ...ranked[0], ambiguous: tied.length > 1, candidates: tied.map((t) => t.ref.id) };
}
