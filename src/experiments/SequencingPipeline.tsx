import { useMemo, useState } from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { align, normalizeDNA, validDNA } from '../science/sequence';
import {
  assignReference,
  expectedErrors,
  fastq,
  filterReads,
  groupUMIs,
  phredError,
  references,
  simulateReads,
} from '../science/sequencing';
import { Detail, LabHeading, ModelNote, Stat } from '../components/Shared';
import { MiniBars } from '../components/Visuals';

const stageNames = ['Molecules', 'Sequence', 'Filter', 'Group UMIs', 'Compare'];
export function AlignmentView({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div
      className="alignment-scroll"
      tabIndex={0}
      aria-label="Aligned reference and query; matches marked with a vertical bar, mismatches with a cross, and gaps with a dot"
    >
      <div className="alignment">
        <div className="alignment-labels">
          <span>Reference</span>
          <span />
          <span>Query</span>
        </div>
        {[...top].map((base, i) => (
          <div
            className={`alignment-column ${base === '-' || bottom[i] === '-' ? 'gap' : base === bottom[i] ? 'match' : 'mismatch'}`}
            key={i}
          >
            <b>{base}</b>
            <span>{base === '-' || bottom[i] === '-' ? '·' : base === bottom[i] ? '|' : '×'}</span>
            <b>{bottom[i]}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
function AlignmentLab() {
  const [a, setA] = useState('ACGTACGT');
  const [b, setB] = useState('ACGTCGT');
  const valid = validDNA(a) && validDNA(b) && a.length <= 60 && b.length <= 60;
  const result = valid ? align(a, b) : null;
  return (
    <>
      <div className="control-grid">
        <label>
          Reference sequence
          <input value={a} maxLength={60} onChange={(e) => setA(normalizeDNA(e.target.value))} />
        </label>
        <label>
          Query sequence
          <input value={b} maxLength={60} onChange={(e) => setB(normalizeDNA(e.target.value))} />
        </label>
      </div>
      {result ? (
        <>
          <AlignmentView {...result} />
          <p>
            Global alignment score: <strong>{result.score}</strong>. Match +2, mismatch −1, gap −2.
            “−” represents an alignment gap; it is not a nucleotide.
          </p>
        </>
      ) : (
        <p className="input-error" role="alert">
          Enter 1–60 A/C/G/T bases in each sequence.
        </p>
      )}
    </>
  );
}
export default function SequencingPipeline() {
  const [depth, setDepth] = useState(60);
  const [errorRate, setErrorRate] = useState(0.03);
  const [bias, setBias] = useState(1);
  const [threshold, setThreshold] = useState(0.25);
  const [stage, setStage] = useState(0);
  const [selected, setSelected] = useState(0);
  const [group, setGroup] = useState(0);
  const [format, setFormat] = useState('FASTQ');
  const reads = useMemo(() => simulateReads(depth, errorRate, bias), [depth, errorRate, bias]);
  const retained = useMemo(() => filterReads(reads, threshold), [reads, threshold]);
  const groups = useMemo(() => groupUMIs(retained), [retained]);
  const read = reads[Math.min(selected, reads.length - 1)];
  const consensus = groups[Math.min(group, groups.length - 1)];
  const assigned = consensus ? assignReference(consensus.consensus) : null;
  const reset = () => {
    setDepth(60);
    setErrorRate(0.03);
    setBias(1);
    setThreshold(0.25);
    setStage(0);
    setSelected(0);
    setGroup(0);
    setFormat('FASTQ');
  };
  return (
    <div className="experiment">
      <LabHeading
        title="Twelve molecules. Many observations."
        description="Run a reproducible miniature sequencing experiment, then inspect what survives analysis."
        onReset={reset}
      />
      <div className="pipeline-stages" aria-label="Pipeline stages">
        {stageNames.map((name, i) => (
          <button
            key={name}
            className={stage === i ? 'active' : ''}
            aria-current={stage === i ? 'step' : undefined}
            onClick={() => setStage(i)}
          >
            <span>{i + 1}</span>
            {name}
            {i < 4 && <ArrowRight size={14} />}
          </button>
        ))}
      </div>
      <div className="lab-split">
        <section className="control-panel">
          <p className="eyebrow">Synthetic experiment · seed 73</p>
          <label>
            Read depth <span className="control-value">{depth} reads</span>
            <input
              type="range"
              min={20}
              max={200}
              step={10}
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
            />
          </label>
          <label>
            Simulated base-error rate{' '}
            <span className="control-value">{Math.round(errorRate * 100)}%</span>
            <input
              type="range"
              min={0}
              max={0.12}
              step={0.01}
              value={errorRate}
              onChange={(e) => setErrorRate(Number(e.target.value))}
            />
          </label>
          <label>
            Amplification weight of R1 <span className="control-value">{bias}×</span>
            <input
              type="range"
              min={1}
              max={6}
              step={1}
              value={bias}
              onChange={(e) => setBias(Number(e.target.value))}
            />
          </label>
          <label>
            Keep reads with expected errors ≤{' '}
            <span className="control-value">{threshold.toFixed(2)}</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
            />
          </label>
          <p className="small-copy">
            A smaller cutoff is stricter. Expected errors sums the estimated error probability of
            each base; it is not the actual error count.
          </p>
          <button className="button primary" onClick={() => setStage((s) => (s === 4 ? 0 : s + 1))}>
            {stage === 0 ? (
              <>
                <Play size={15} />
                Generate reads
              </>
            ) : stage === 4 ? (
              'Back to source molecules'
            ) : (
              <>
                Next: {stageNames[stage + 1]}
                <ArrowRight size={16} />
              </>
            )}
          </button>
          <small>
            Changing a control deterministically reruns the model. Same settings, same observations.
          </small>
        </section>
        <section className="results-panel pipeline-results" aria-live="polite">
          {stage === 0 && (
            <>
              <p className="eyebrow">01 · The source population</p>
              <h3>Three receptor fragments, twelve molecules</h3>
              <p>
                One sample barcode identifies the pool. Every original molecule has its own distinct
                synthetic UMI.
              </p>
              <div className="source-molecules">
                {references.map((r, i) => (
                  <div key={r.id}>
                    <strong>
                      {r.id} · {r.copies} molecules
                    </strong>
                    <div>
                      {Array.from({ length: r.copies }, (_, j) => (
                        <span key={j} style={{ background: ['#477f6d', '#9b80b5', '#cc9d58'][i] }}>
                          {j + 1}
                        </span>
                      ))}
                    </div>
                    <code>{r.dna}</code>
                    <small>
                      Example V{r.v + 1} / D{r.d + 1} / J{r.j + 1}
                    </small>
                  </div>
                ))}
              </div>
              <p className="inline-note">
                These 27-base fragments reuse the invented segment library. They are not full
                receptors or actual sequencing-library lengths.
              </p>
            </>
          )}
          {stage === 1 && (
            <>
              <p className="eyebrow">02 · Instrument observations</p>
              <h3>A read is a sequence plus uncertainty</h3>
              <div className="inline-controls">
                <label>
                  Inspect read
                  <select
                    value={Math.min(selected, reads.length - 1)}
                    onChange={(e) => setSelected(Number(e.target.value))}
                  >
                    {reads.map((r, i) => (
                      <option key={r.id} value={i}>
                        Read {i + 1} · UMI {r.umi}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  File format
                  <select value={format} onChange={(e) => setFormat(e.target.value)}>
                    <option>FASTQ</option>
                    <option>FASTA</option>
                  </select>
                </label>
              </div>
              <pre className="fastq-record">
                {format === 'FASTQ' ? fastq(read) : `>${read.id}\n${read.dna}`}
              </pre>
              <p className="small-copy">
                {format === 'FASTQ'
                  ? 'Four lines: @identifier, base calls, + separator, and one Phred+33 quality character per base.'
                  : 'FASTA uses a >identifier and sequence. It does not retain the per-base quality scores.'}
              </p>
              <div className="quality-chart" aria-label="Per-base quality scores">
                {read.quality.map((q, i) => (
                  <div
                    key={i}
                    title={`Base ${i + 1}: ${read.dna[i]}, Q${q}; estimated error ${(phredError(q) * 100).toFixed(3)}%`}
                  >
                    <div>
                      <i style={{ height: `${(q / 40) * 100}%` }} className={q < 20 ? 'low' : ''} />
                    </div>
                    <b>{read.dna[i]}</b>
                    <small>{q}</small>
                  </div>
                ))}
              </div>
              <small>
                Base calls and Q scores. Q10 ≈ 10% error probability; Q35 ≈ 0.032%. Confidence is
                imperfect.
              </small>
              <div className="stat-row">
                <Stat label="Expected errors" value={expectedErrors(read).toFixed(3)} />
                <Stat
                  label="Simulation truth"
                  value={`${read.errors} errors`}
                  sub="known only because we generated it"
                />
              </div>
            </>
          )}
          {stage === 2 && (
            <>
              <p className="eyebrow">03 · Quality filtering</p>
              <h3>Cleaner data comes with a trade-off</h3>
              <div className="stat-row">
                <Stat label="Input reads" value={reads.length} />
                <Stat label="Retained" value={retained.length} />
                <Stat label="Removed" value={reads.length - retained.length} />
              </div>
              <div className="retention-bar">
                <i style={{ width: `${(retained.length / reads.length) * 100}%` }} />
              </div>
              <p>
                {((retained.length / reads.length) * 100).toFixed(1)}% of reads pass the current
                cutoff.
              </p>
              <div className="stat-row">
                <Stat
                  label="Retained reads with errors"
                  value={retained.filter((r) => r.errors > 0).length}
                />
                <Stat
                  label="Error-free reads removed"
                  value={
                    reads.filter((r) => r.errors === 0 && expectedErrors(r) > threshold).length
                  }
                />
              </div>
              <p className="inline-note">
                These last two counts use simulation truth, which is unavailable for an ordinary
                biological sample. Filtering is not an error oracle.
              </p>
              <h4>Retained reads by original template</h4>
              <MiniBars
                data={references.map((r) => ({
                  label: r.id,
                  value: retained.filter((read) => read.template === r.id).length,
                }))}
                unit=" reads"
              />
            </>
          )}
          {stage === 3 && (
            <>
              <p className="eyebrow">04 · Group repeated observations</p>
              <h3>Many reads can describe one molecule</h3>
              <div className="stat-row">
                <Stat label="Passing reads" value={retained.length} />
                <Stat
                  label="Observed UMI groups"
                  value={groups.length}
                  sub="out of 12 original molecules"
                />
              </div>
              {groups.length ? (
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Sample + molecule label</th>
                        <th>Reads</th>
                        <th>Inspect</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groups.map((g, i) => (
                        <tr key={g.key}>
                          <td>
                            <code>{g.key}</code>
                          </td>
                          <td>{g.reads}</td>
                          <td>
                            <button
                              className="text-button"
                              onClick={() => {
                                setGroup(i);
                                setStage(4);
                              }}
                            >
                              Compare consensus →
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="empty-state">
                  No reads passed. Raise the expected-error cutoff to retain data.
                </div>
              )}
              <p>
                Copies are collapsed by sample + UMI. Majority votes form a consensus; tied bases
                become N. The number of groups is a molecule estimate under this model, not a cell
                count.
              </p>
            </>
          )}
          {stage === 4 && (
            <>
              <p className="eyebrow">05 · Compare to example references</p>
              <h3>From a sequence to a candidate label</h3>
              {assigned && consensus ? (
                <>
                  <label>
                    UMI consensus
                    <select
                      value={Math.min(group, groups.length - 1)}
                      onChange={(e) => setGroup(Number(e.target.value))}
                    >
                      {groups.map((g, i) => (
                        <option key={g.key} value={i}>
                          {g.key} · {g.reads} reads
                        </option>
                      ))}
                    </select>
                  </label>
                  <AlignmentView {...assigned.alignment} />
                  <div className="stat-row">
                    <Stat
                      label="Closest example"
                      value={assigned.ambiguous ? assigned.candidates.join(' / ') : assigned.ref.id}
                    />
                    <Stat label="Alignment score" value={assigned.alignment.score} />
                    <Stat label="Supporting reads" value={consensus.reads} />
                  </div>
                  <div className="assignment-tags">
                    {['V', 'D', 'J'].map((type, i) => (
                      <span key={type} className="tag">
                        Example {type}
                        {[assigned.ref.v, assigned.ref.d, assigned.ref.j][i] + 1}
                      </span>
                    ))}
                  </div>
                  <p>
                    {assigned.ambiguous
                      ? 'Tied references: the labels shown belong to the first tied example and are ambiguous.'
                      : 'Labels above belong to the closest complete example reference.'}{' '}
                    This does not independently identify germline V, D, or J segments. A highest
                    score is not proof of a correct assignment.
                  </p>
                </>
              ) : (
                <div className="empty-state">
                  No consensus is available because all reads were filtered out. Relax the cutoff.
                </div>
              )}
            </>
          )}
        </section>
      </div>
      <Detail title="Optional: compare any two short DNA sequences">
        <AlignmentLab />
      </Detail>
      <ModelNote>
        The model draws reads from a fixed 12-molecule pool, uses a weighted sampling proxy for PCR
        bias, and injects substitution errors. UMIs are unique and error-free; sequencing qualities
        are illustrative. No adapters, paired-end merging, indels, true germline annotation, UMI
        collisions, or proprietary pipeline are modeled.
      </ModelNote>
    </div>
  );
}
