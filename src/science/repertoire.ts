export type Clone = {
  id: string;
  cdr3: string;
  v: string;
  j: string;
  count: number;
  color: string;
};
export const cloneColors = [
  '#2c7768',
  '#c18b45',
  '#8c75ad',
  '#769a6a',
  '#bd7161',
  '#6d9eaa',
  '#a69b52',
  '#7382af',
];
export const baselineClones: Clone[] = [
  ['C1', 'CASSLGQETQYF', 'V1', 'J1', 16],
  ['C2', 'CASSGRTDTQYF', 'V2', 'J2', 14],
  ['C3', 'CASSQGANTGELFF', 'V1', 'J2', 14],
  ['C4', 'CASSPGTGELFF', 'V3', 'J1', 13],
  ['C5', 'CASSYRGNEQFF', 'V2', 'J3', 12],
  ['C6', 'CASSLAGGNTIYF', 'V1', 'J3', 11],
  ['C7', 'CASSTQYF', 'V3', 'J2', 10],
  ['C8', 'CASSQDRGAGNTIYF', 'V2', 'J1', 10],
].map((r, i) => ({
  id: String(r[0]),
  cdr3: String(r[1]),
  v: String(r[2]),
  j: String(r[3]),
  count: Number(r[4]),
  color: cloneColors[i],
}));
/** H uses natural logs (nats). Empty repertoire and single-clone edge cases are explicit. */
export function diversity(counts: number[]) {
  const positive = counts.filter((n) => Number.isFinite(n) && n > 0);
  const total = positive.reduce((a, b) => a + b, 0);
  const richness = positive.length;
  const entropy = total
    ? Math.max(0, -positive.reduce((sum, n) => sum + (n / total) * Math.log(n / total), 0))
    : 0;
  return {
    total,
    richness,
    entropy,
    effective: total ? Math.exp(entropy) : 0,
    clonality: richness > 1 ? 1 - entropy / Math.log(richness) : richness === 1 ? 1 : 0,
  };
}
export function usage(clones: Clone[], field: 'v' | 'j' | 'length') {
  const result: Record<string, number> = {};
  for (const c of clones) {
    const key = field === 'length' ? String(c.cdr3.length) : c[field];
    result[key] = (result[key] ?? 0) + c.count;
  }
  return Object.entries(result)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([label, value]) => ({ label, value }));
}
/** Reproducible non-cryptographic simulation generator. */
export function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
    return value / 4294967296;
  };
}
export function sampleCounts(counts: number[], depth: number, seed = 42) {
  const rng = seededRandom(seed);
  const total = counts.reduce((a, b) => a + Math.max(0, b), 0);
  const result = counts.map(() => 0);
  if (!total) return result;
  for (let i = 0; i < depth; i++) {
    let draw = rng() * total;
    for (let j = 0; j < counts.length; j++) {
      draw -= Math.max(0, counts[j]);
      if (draw < 0) {
        result[j]++;
        break;
      }
    }
  }
  return result;
}
