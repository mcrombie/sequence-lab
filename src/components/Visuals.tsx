import { Dna, Shield, GitBranch, FlaskConical, ChartNoAxesCombined, Building2 } from 'lucide-react';

export const moduleIcons = [Dna, Shield, GitBranch, FlaskConical, ChartNoAxesCombined, Building2];
export { Helix, Cell, ModuleArt, palette } from './art/ScientificArt';

export function ConceptDiagram({ module }: { module: string }) {
  const flows: Record<string, { labels: string[]; notes: string[]; caption: string }> = {
    dna: {
      labels: ['DNA', 'RNA', 'Protein'],
      notes: ['Stored sequence', 'Transcribed message', 'Amino-acid chain'],
      caption:
        'A protein-coding gene can be expressed through RNA. Arrows represent transcription, then translation; many RNAs have functions of their own.',
    },
    immune: {
      labels: ['Diversity', 'Selection', 'Expansion', 'Memory'],
      notes: ['Many receptors', 'Activation signals', 'More descendants', 'Some persist'],
      caption:
        'Conceptual clonal selection: the matching receptor exists before the encounter. Binding alone does not guarantee activation.',
    },
    vdj: {
      labels: ['V', '(D)', 'J', 'Junction'],
      notes: ['Variable', 'Diversity', 'Joining', 'Trim + add + join'],
      caption:
        'Segment choice and junctional processing generate a rearranged variable-region sequence. D is included only for certain chains.',
    },
    sequencing: {
      labels: ['Sample', 'Library', 'Reads', 'Annotations'],
      notes: ['Cells → DNA / RNA', 'Target + amplify', 'Sequence + quality', 'References + rules'],
      caption:
        'A typical conceptual workflow. RNA is converted to cDNA before DNA amplification; specific laboratory and analysis steps vary by assay.',
    },
    repertoire: {
      labels: ['Sequences', 'Clonotypes', 'Frequencies', 'Comparison'],
      notes: ['Observed data', 'Declared rule', 'Declared unit', 'Study context'],
      caption:
        'Each arrow is a decision. A useful plot keeps the grouping rule, counting unit, and sampling context visible.',
    },
    irepertoire: {
      labels: ['Question', 'Assay', 'Analysis', 'Evidence'],
      notes: [
        'What do we need?',
        'Bulk / gDNA / cell',
        'Quality + comparison',
        'Interpret + validate',
      ],
      caption:
        'Start with the biological question. The assay and analysis determine which interpretations the data can support.',
    },
  };
  const flow = flows[module];
  return (
    <figure className="concept-figure">
      <div className="concept-flow">
        {flow.labels.map((label, i) => (
          <div className="concept-step" key={label}>
            <span className={`concept-node node-${i}`}>{label}</span>
            <small>{flow.notes[i]}</small>
            {i < flow.labels.length - 1 && <b aria-hidden="true">→</b>}
          </div>
        ))}
      </div>
      <figcaption>{flow.caption}</figcaption>
    </figure>
  );
}

export function MiniBars({
  data,
  total,
  color = '#477f6d',
  unit = '%',
}: {
  data: { label: string; value: number }[];
  total?: number;
  color?: string;
  unit?: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (
    <div className="mini-bars">
      {data.map((d) => (
        <div className="mini-bar" key={d.label}>
          <span>{d.label}</span>
          <div>
            <i style={{ width: `${(d.value / max) * 100}%`, background: color }} />
          </div>
          <strong>
            {total !== undefined ? (total ? (d.value / total) * 100 : 0).toFixed(1) : d.value}
            {unit}
          </strong>
        </div>
      ))}
    </div>
  );
}
