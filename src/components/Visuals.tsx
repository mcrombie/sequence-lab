import { Dna, Shield, GitBranch, FlaskConical, ChartNoAxesCombined, Building2 } from 'lucide-react';

export const moduleIcons = [Dna, Shield, GitBranch, FlaskConical, ChartNoAxesCombined, Building2];
export const palette = ['#477f6d', '#9b80b5', '#cc9d58', '#6f9fae', '#bc8178', '#6e8963'];

export function Helix({ compact = false }: { compact?: boolean }) {
  const rungs = Array.from({ length: 15 }, (_, i) => {
    const y = 26 + i * 17;
    const x = 158 + 65 * Math.sin(i * 0.49);
    const other = 316 - x;
    const base = 'ACGT'[i % 4];
    const pair: Record<string, string> = { A: 'T', C: 'G', G: 'C', T: 'A' };
    return { x, other, y, base, pair: pair[base] };
  });
  return (
    <svg
      className={compact ? 'helix compact' : 'helix'}
      viewBox="0 0 330 310"
      role="img"
      aria-label="Schematic DNA double helix showing A–T and C–G base pairs. Strands run in opposite directions."
    >
      <g transform="rotate(28 165 155)">
        {rungs.map((r, i) => (
          <g key={i} opacity={0.5 + 0.5 * Math.abs(Math.sin(i * 0.49))}>
            <line
              x1={r.x}
              y1={r.y}
              x2={r.other}
              y2={r.y}
              stroke={i % 2 ? '#bba9c7' : '#9cb8a4'}
              strokeWidth="8"
              strokeLinecap="round"
            />
            {!compact && Math.abs(r.x - r.other) > 80 && (
              <>
                <text
                  x={(r.x + 158) / 2}
                  y={r.y + 4}
                  textAnchor="middle"
                  fill="#244f40"
                  fontSize="10"
                >
                  {r.base}
                </text>
                <text
                  x={(r.other + 158) / 2}
                  y={r.y + 4}
                  textAnchor="middle"
                  fill="#4f3a64"
                  fontSize="10"
                >
                  {r.pair}
                </text>
              </>
            )}
          </g>
        ))}
        <polyline
          points={rungs.map((r) => `${r.x},${r.y}`).join(' ')}
          fill="none"
          stroke="#477f6d"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points={rungs.map((r) => `${r.other},${r.y}`).join(' ')}
          fill="none"
          stroke="#9b83ac"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {!compact && (
          <g fontSize="12" fill="#526459">
            <text x="135" y="10">
              5′
            </text>
            <text x="175" y="10">
              3′
            </text>
            <text x={rungs[14].x - 5} y="290">
              3′
            </text>
            <text x={rungs[14].other - 5} y="290">
              5′
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

export function Cell({
  x,
  y,
  color,
  label,
  size = 19,
  selected = false,
}: {
  x: number;
  y: number;
  color: string;
  label?: string;
  size?: number;
  selected?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={size + 5} fill={color} opacity={selected ? 0.19 : 0.08} />
      <circle
        r={size}
        fill={color}
        fillOpacity=".12"
        stroke={color}
        strokeWidth={selected ? 2.5 : 1.5}
      />
      {[0, 72, 144, 216, 288].map((a) => (
        <path
          key={a}
          transform={`rotate(${a})`}
          d={`M0 ${-size}v-6m0 0l-4-4m4 4l4-4`}
          stroke={color}
          fill="none"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      ))}
      {label && (
        <text textAnchor="middle" dy="4" fill="#344c40" fontSize="11" fontWeight="600">
          {label}
        </text>
      )}
    </g>
  );
}

export function ModuleArt({ index }: { index: number }) {
  if (index === 0)
    return (
      <div className="card-art">
        <Helix compact />
      </div>
    );
  return (
    <svg className="card-art" viewBox="0 0 260 116" aria-hidden="true">
      {index === 1 && (
        <>
          {[
            [80, 60],
            [130, 40],
            [173, 75],
            [216, 35],
            [31, 26],
          ].map(([x, y], i) => (
            <Cell key={i} x={x} y={y} color={palette[i % 3]} size={i === 1 ? 22 : 15} />
          ))}
          <path d="M92 61l20-13m36 3l14 14" stroke="#b3a1be" strokeDasharray="3 4" />
        </>
      )}
      {index === 2 && (
        <>
          <path
            d="M55 37v21q0 15 20 15h35m40 0h40q20 0 20-15V37"
            stroke="#c4b699"
            fill="none"
            strokeDasharray="4 4"
          />
          {['V', 'D', 'J'].map((l, i) => (
            <g key={l} transform={`translate(${24 + 82 * i} 18)`}>
              <rect width="64" height="30" rx="5" fill={palette[i]} fillOpacity=".25" />
              <text x="32" y="20" textAnchor="middle" fill="#564a39" fontSize="13">
                {l}
              </text>
            </g>
          ))}
          <rect x="90" y="64" width="28" height="21" rx="3" fill={palette[0]} />
          <rect x="120" y="64" width="20" height="21" rx="3" fill={palette[1]} />
          <rect x="142" y="64" width="28" height="21" rx="3" fill={palette[2]} />
        </>
      )}
      {index === 3 && (
        <>
          {Array.from({ length: 6 }, (_, r) => (
            <g key={r}>
              {Array.from({ length: 16 }, (_, c) => (
                <rect
                  key={c}
                  x={35 + c * 12 + (r % 2) * 5}
                  y={19 + r * 13}
                  width="9"
                  height="7"
                  rx="2"
                  fill={palette[(r + c * 3) % 6]}
                  opacity={0.35 + (c % 3) * 0.18}
                />
              ))}
            </g>
          ))}
        </>
      )}
      {index === 4 && (
        <>
          {[72, 42, 32, 25, 18, 13, 10, 7].map((h, i) => (
            <rect
              key={i}
              x={33 + i * 25}
              y={96 - h}
              width="17"
              height={h}
              rx="3"
              fill={palette[i % 6]}
              opacity=".8"
            />
          ))}
          <path d="M25 98h211" stroke="#ccbcb4" />
        </>
      )}
      {index === 5 && (
        <>
          <path d="M56 55h147" stroke="#abbca7" strokeDasharray="4 4" />
          {[55, 130, 205].map((x, i) => (
            <g key={x}>
              <circle
                cx={x}
                cy="55"
                r="24"
                fill={palette[i]}
                fillOpacity=".12"
                stroke={palette[i]}
                strokeWidth="1.3"
              />
              <text x={x} y="60" fill={palette[i]} textAnchor="middle" fontSize="15">
                {['AT', 'VJ', '↗'][i]}
              </text>
            </g>
          ))}
        </>
      )}
    </svg>
  );
}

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
