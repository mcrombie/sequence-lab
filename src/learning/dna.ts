import { translate } from '../science/sequence';
import { BASELINE_DNA } from '../science/sequence';

/** A short synthetic coding fragment, read from base 1 with the standard code. */
export const GUIDE_DNA = 'ATGGAATCTTAA';
export const guideSteps = [
  {
    label: 'The big picture',
    title: 'Start with a question.',
    recap: 'Researchers compare sequence measurements to ask questions about immune cells.',
  },
  {
    label: 'DNA letters',
    title: 'Four letters, in a particular order.',
    recap: 'DNA is a molecule. A, C, G, and T stand for its four kinds of bases.',
  },
  {
    label: 'An RNA message',
    title: 'Make a message from the DNA.',
    recap: 'For this coding strand, the RNA has the same letter order with U in place of T.',
  },
  {
    label: 'A short chain',
    title: 'Read three letters at a time.',
    recap: 'Each three-letter codon specifies an amino acid or a stop signal.',
  },
  {
    label: 'One small change',
    title: 'What will one changed letter do?',
    recap: 'Different DNA sequences can produce the same amino-acid chain.',
  },
  {
    label: 'Keep the idea',
    title: 'Put the story in your own words.',
    recap: 'You followed a short DNA sequence into RNA and an amino-acid chain.',
  },
] as const;

export type DnaGuideState = {
  step: number;
  baseInspected: boolean;
  rnaRevealed: boolean;
  chainRevealed: boolean;
  prediction: 'same' | 'different' | 'unsure' | null;
  changedBase: 'A' | 'G' | 'C';
  recall: 'always' | 'sometimes' | null;
  confidence: 'comfortable' | 'revisit' | null;
  note: string;
  finished: boolean;
};
export const initialDnaGuide: DnaGuideState = {
  step: 0,
  baseInspected: false,
  rnaRevealed: false,
  chainRevealed: false,
  prediction: null,
  changedBase: 'A',
  recall: null,
  confidence: null,
  note: '',
  finished: false,
};
export type DnaWorkbenchState = {
  input: string;
  frame: number;
  position: number;
  kind: 'substitute' | 'insert' | 'delete';
  bases: string;
  replication: boolean;
};
export const initialDnaWorkbench: DnaWorkbenchState = {
  input: BASELINE_DNA,
  frame: 0,
  position: 6,
  kind: 'substitute',
  bases: 'C',
  replication: false,
};

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}
function choice<T extends string>(value: unknown, values: readonly T[], fallback: T): T {
  return typeof value === 'string' && values.includes(value as T) ? (value as T) : fallback;
}
export function readDnaGuide(value: unknown): DnaGuideState {
  const raw = record(value);
  return {
    step:
      Number.isInteger(raw.step) && Number(raw.step) >= 0 && Number(raw.step) < guideSteps.length
        ? Number(raw.step)
        : 0,
    baseInspected: raw.baseInspected === true,
    rnaRevealed: raw.rnaRevealed === true,
    chainRevealed: raw.chainRevealed === true,
    prediction:
      typeof raw.prediction === 'string' && ['same', 'different', 'unsure'].includes(raw.prediction)
        ? (raw.prediction as DnaGuideState['prediction'])
        : null,
    changedBase: choice(raw.changedBase, ['A', 'G', 'C'], 'A'),
    recall:
      typeof raw.recall === 'string' && ['always', 'sometimes'].includes(raw.recall)
        ? (raw.recall as DnaGuideState['recall'])
        : null,
    confidence:
      typeof raw.confidence === 'string' && ['comfortable', 'revisit'].includes(raw.confidence)
        ? (raw.confidence as DnaGuideState['confidence'])
        : null,
    note: typeof raw.note === 'string' ? raw.note.slice(0, 1000) : '',
    finished: raw.finished === true,
  };
}
export function readDnaWorkbench(value: unknown): DnaWorkbenchState {
  const raw = record(value);
  return {
    input: typeof raw.input === 'string' ? raw.input.slice(0, 120) : initialDnaWorkbench.input,
    frame:
      [0, 1, 2].includes(Number(raw.frame)) && typeof raw.frame === 'number'
        ? Number(raw.frame)
        : 0,
    position:
      typeof raw.position === 'number' &&
      Number.isInteger(raw.position) &&
      raw.position >= 0 &&
      raw.position <= 120
        ? raw.position
        : 6,
    kind: choice(raw.kind, ['substitute', 'insert', 'delete'], 'substitute'),
    bases: typeof raw.bases === 'string' ? raw.bases.slice(0, 3) : 'C',
    replication: raw.replication === true,
  };
}

export function guideSequence(base: DnaGuideState['changedBase']) {
  return GUIDE_DNA.slice(0, 5) + base + GUIDE_DNA.slice(6);
}
export function describeGuideChange(base: DnaGuideState['changedBase']) {
  const before = translate(GUIDE_DNA);
  const after = translate(guideSequence(base));
  return {
    before,
    after,
    sameChain: before.protein === after.protein,
    changedAminoAcids: [...before.protein].filter((amino, i) => amino !== after.protein[i]).length,
  };
}
