/** Invented fragments: these names are deliberately not real germline gene names. */
export const segments = {
  V: [
    { name: 'Example V1', dna: 'GCTGCTTGTGCC' },
    { name: 'Example V2', dna: 'GCTTCATGTAGC' },
    { name: 'Example V3', dna: 'GTTGCTTGTACC' },
  ],
  D: [
    { name: 'Example D1', dna: 'GGTGAC' },
    { name: 'Example D2', dna: 'AGTGGC' },
    { name: 'Example D3', dna: 'TACGGA' },
  ],
  J: [
    { name: 'Example J1', dna: 'TTCGGCGGA' },
    { name: 'Example J2', dna: 'TGGGGCAAA' },
    { name: 'Example J3', dna: 'TTCGGTACC' },
  ],
};
export const chains = [
  { id: 'TRB', name: 'TCR β (beta)', d: true, partner: 'TCR α', cell: 'T' },
  { id: 'TRA', name: 'TCR α (alpha)', d: false, partner: 'TCR β', cell: 'T' },
  { id: 'TRD', name: 'TCR δ (delta)', d: true, partner: 'TCR γ', cell: 'T' },
  { id: 'TRG', name: 'TCR γ (gamma)', d: false, partner: 'TCR δ', cell: 'T' },
  { id: 'IGH', name: 'BCR heavy (IgH)', d: true, partner: 'κ or λ light chain', cell: 'B' },
  { id: 'IGK', name: 'BCR κ (kappa)', d: false, partner: 'Heavy chain', cell: 'B' },
  { id: 'IGL', name: 'BCR λ (lambda)', d: false, partner: 'Heavy chain', cell: 'B' },
];
export type Assembly = {
  chain: string;
  v: number;
  d: number;
  j: number;
  trimV: number;
  trimD: number;
  trimJ: number;
  n1: string;
  n2: string;
};
export const defaultAssembly: Assembly = {
  chain: 'TRB',
  v: 0,
  d: 0,
  j: 0,
  trimV: 0,
  trimD: 0,
  trimJ: 0,
  n1: '',
  n2: '',
};
export function assemble(options: Assembly) {
  const hasD = chains.find((c) => c.id === options.chain)?.d ?? true;
  const parts = [
    {
      label: 'V',
      dna: segments.V[options.v].dna.slice(0, segments.V[options.v].dna.length - options.trimV),
    },
    { label: 'N1', dna: options.n1 },
    ...(hasD
      ? [
          { label: 'D', dna: segments.D[options.d].dna.slice(options.trimD) },
          { label: 'N2', dna: options.n2 },
        ]
      : []),
    { label: 'J', dna: segments.J[options.j].dna.slice(options.trimJ) },
  ];
  const dna = parts.map((p) => p.dna).join('');
  return {
    parts,
    dna,
    hasD,
    combinations: segments.V.length * segments.J.length * (hasD ? segments.D.length : 1),
    windowStart: 6,
    windowEnd: dna.length - parts[parts.length - 1].dna.length + Math.max(0, 3 - options.trimJ),
  };
}
