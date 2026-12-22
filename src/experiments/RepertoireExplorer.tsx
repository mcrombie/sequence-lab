import { useMemo, useState } from 'react';
import { ArrowRightLeft } from 'lucide-react';
import { baselineClones, diversity, sampleCounts, usage } from '../science/repertoire';
import { Detail, LabHeading, ModelNote, Stat } from '../components/Shared';
import { MiniBars } from '../components/Visuals';

function PairingDemo() {
  const [single, setSingle] = useState(false);
  const [alternative, setAlternative] = useState(false);
  return (
    <section className="pairing-demo">
      <div className="section-heading">
        <div>
          <p className="eyebrow">The missing relationship</p>
          <h3>Same bulk lists. Different receptors.</h3>
        </div>
        <button className="button secondary small" onClick={() => setSingle((v) => !v)}>
          {single ? 'Pool the chains' : 'Preserve cell identity'}
        </button>
      </div>
      <div className="pairing-cells">
        {[1, 2].map((n, i) => (
          <div className={`paired-cell ${single ? 'outlined' : ''}`} key={n}>
            <span>{single ? `Cell ${n}` : 'Bulk pool'}</span>
            <b>α{n}</b>
            <i>{single ? '↔' : '?'}</i>
            <b>β{alternative ? 2 - i : n}</b>
          </div>
        ))}
      </div>
      {!single && (
        <button className="text-button" onClick={() => setAlternative((v) => !v)}>
          <ArrowRightLeft size={14} />
          Show another possible pairing
        </button>
      )}
      <p>
        {single
          ? 'With cell identity preserved, α and β are linked within each cell. The recovered pairing supports reconstruction of a receptor, but does not prove what it binds.'
          : 'Bulk data contain α1, α2 and β1, β2. Either arrangement fits those separate lists. Sequencing more deeply cannot recover the missing cell identity.'}
      </p>
    </section>
  );
}
export default function RepertoireExplorer() {
  const [counts, setCounts] = useState(baselineClones.map((c) => c.count));
  const [selected, setSelected] = useState(0);
  const [depth, setDepth] = useState(0);
  const [seed, setSeed] = useState(42);
  const aCounts = useMemo(
    () =>
      depth
        ? sampleCounts(
            baselineClones.map((c) => c.count),
            depth,
            seed,
          )
        : baselineClones.map((c) => c.count),
    [depth, seed],
  );
  const bCounts = useMemo(
    () => (depth ? sampleCounts(counts, depth, seed + 1) : counts),
    [counts, depth, seed],
  );
  const aStats = diversity(aCounts),
    stats = diversity(bCounts);
  const clones = baselineClones.map((c, i) => ({ ...c, count: bCounts[i] }));
  const selectedClone = clones[selected];
  const setCount = (value: number) =>
    setCounts((c) =>
      c.map((n, i) => (i === selected ? Math.max(0, Math.min(500, Math.round(value) || 0)) : n)),
    );
  const reset = () => {
    setCounts(baselineClones.map((c) => c.count));
    setSelected(0);
    setDepth(0);
    setSeed(42);
  };
  return (
    <div className="experiment">
      <LabHeading
        title="Every repertoire tells a population story."
        description="Keep sample A as a reference. Change sample B and watch the interpretation shift."
        onReset={reset}
      />
      <div className="lab-split repertoire-layout">
        <section className="control-panel">
          <p className="eyebrow">Edit synthetic sample B</p>
          <label>
            Selected clonotype
            <select value={selected} onChange={(e) => setSelected(Number(e.target.value))}>
              {baselineClones.map((c, i) => (
                <option key={c.id} value={i}>
                  {c.id} · {c.cdr3}
                </option>
              ))}
            </select>
          </label>
          <label>
            Cells in selected clone <span className="control-value">{counts[selected]}</span>
            <input
              type="range"
              min={0}
              max={500}
              step={1}
              value={counts[selected]}
              onChange={(e) => setCount(Number(e.target.value))}
            />
            <input
              aria-label="Selected clone cell count"
              type="number"
              min={0}
              max={500}
              value={counts[selected]}
              onChange={(e) => setCount(Number(e.target.value))}
            />
          </label>
          <div className="preset-buttons">
            <button
              onClick={() => {
                setSelected(0);
                setCounts(baselineClones.map((c, i) => (i === 0 ? 200 : c.count)));
              }}
            >
              Expand C1
            </button>
            <button onClick={() => setCounts(baselineClones.map(() => 12))}>Make all equal</button>
            <button onClick={() => setCounts(baselineClones.map(() => 0))}>Empty sample B</button>
          </div>
          <hr />
          <label>
            Observation mode
            <select value={depth} onChange={(e) => setDepth(Number(e.target.value))}>
              <option value={0}>Known synthetic cell population</option>
              <option value={10}>Sample 10 reads</option>
              <option value={30}>Sample 30 reads</option>
              <option value={100}>Sample 100 reads</option>
              <option value={1000}>Sample 1,000 reads</option>
            </select>
          </label>
          {depth > 0 && (
            <>
              <button className="button secondary small" onClick={() => setSeed((s) => s + 1)}>
                Take next reproducible draw
              </button>
              <small>
                Seeds {seed} and {seed + 1}. Independent draws for A and B.
              </small>
            </>
          )}
          <p className="small-copy">
            Changing one clone leaves the other absolute cell counts unchanged. Read sampling is a
            simple draw with replacement, with equal weight per cell.
          </p>
        </section>
        <section className="results-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Clonotype frequencies</p>
              <h3>A population in proportions</h3>
            </div>
            <span className="tag">{depth ? 'Simulated reads' : 'Known synthetic cells'}</span>
          </div>
          <div className="chart-key">
            <span>
              <i className="key-a" />
              Sample A · baseline
            </span>
            <span>
              <i className="key-b" />
              Sample B · your population
            </span>
          </div>
          <div className="frequency-chart">
            {clones.map((c, i) => {
              const a = aStats.total ? (aCounts[i] / aStats.total) * 100 : 0;
              const b = stats.total ? (bCounts[i] / stats.total) * 100 : 0;
              return (
                <button
                  key={c.id}
                  className={`frequency-row ${selected === i ? 'selected' : ''}`}
                  onClick={() => setSelected(i)}
                  aria-label={`${c.id}: sample A ${a.toFixed(1)} percent, sample B ${b.toFixed(1)} percent; select clone`}
                >
                  <strong>{c.id}</strong>
                  <div className="bar-pair">
                    <i style={{ width: `${a}%` }} className="bar-a" />
                    <i style={{ width: `${b}%`, background: c.color }} className="bar-b" />
                  </div>
                  <span>
                    {a.toFixed(1)}% <b>→ {b.toFixed(1)}%</b>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="chart-axis">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <div className="stat-row">
            <Stat
              label="Observed richness · B"
              value={stats.richness}
              sub={`${stats.total} ${depth ? 'reads' : 'cells'}`}
            />
            <Stat
              label="Shannon H · B"
              value={stats.entropy.toFixed(3)}
              sub={`A: ${aStats.entropy.toFixed(3)} nats`}
            />
            <Stat label="Clonality · B" value={stats.clonality.toFixed(3)} sub="1 − H / ln(S)" />
          </div>
          {stats.total === 0 && (
            <p className="inline-note" role="status">
              Sample B has no observations. Zero-valued diversity displays are empty-state
              conventions, not a measured biological repertoire.
            </p>
          )}
          <div className="clone-inspector">
            <strong>{selectedClone.id} · selected clone</strong>
            <code>{selectedClone.cdr3}</code>
            <span>
              Example {selectedClone.v} / {selectedClone.j} · junction {selectedClone.cdr3.length}{' '}
              aa · strict CDR3 {selectedClone.cdr3.length - 2} aa
            </span>
            <small>Synthetic anchor-inclusive peptide; all examples share one modeled chain.</small>
          </div>
        </section>
      </div>
      <div className="distribution-grid">
        <section className="chart-panel">
          <p className="eyebrow">Sample B · weighted by {depth ? 'reads' : 'cells'}</p>
          <h3>Junction length</h3>
          <MiniBars
            data={usage(clones, 'length').map((d) => ({ ...d, label: `${d.label} aa` }))}
            total={stats.total}
            color="#9b80b5"
          />
          <small>Includes C/F anchors. Strict IMGT CDR3 lengths are 2 aa shorter here.</small>
        </section>
        <section className="chart-panel">
          <p className="eyebrow">Example gene labels</p>
          <h3>V gene usage</h3>
          <MiniBars data={usage(clones, 'v')} total={stats.total} />
        </section>
        <section className="chart-panel">
          <p className="eyebrow">Example gene labels</p>
          <h3>J gene usage</h3>
          <MiniBars data={usage(clones, 'j')} total={stats.total} color="#bf955b" />
        </section>
      </div>
      <div className="interpretation">
        <p className="eyebrow">What does the number mean?</p>
        <h3>
          {stats.total
            ? `Sample B behaves like ${stats.effective.toFixed(2)} equally frequent clones.`
            : 'No observations, no repertoire estimate.'}
        </h3>
        <p>
          {stats.total
            ? 'That is exp(H), the effective number of clones under Shannon diversity. Expansion can reduce this value while the number of distinct clones stays the same. It is a description of this distribution, not a health score.'
            : 'Increase a clone count to build a population. Sampling an empty source cannot create real observations.'}
        </p>
      </div>
      <Detail title="Read the exact frequencies">
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Clone</th>
                <th>Junction peptide</th>
                <th>A count</th>
                <th>B count</th>
                <th>Change in percentage points</th>
              </tr>
            </thead>
            <tbody>
              {clones.map((c, i) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>
                    <code>{c.cdr3}</code>
                  </td>
                  <td>{aCounts[i]}</td>
                  <td>{c.count}</td>
                  <td>
                    {(
                      (stats.total ? (c.count / stats.total) * 100 : 0) -
                      (aStats.total ? (aCounts[i] / aStats.total) * 100 : 0)
                    ).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Detail>
      <PairingDemo />
      <ModelNote>
        Eight synthetic, predeclared single-chain clonotypes. Gene labels and peptides are
        educational examples. Population counts are known only because they are synthetic; read
        sampling omits expression differences, PCR bias, and errors. Actual repertoire inference
        needs assay controls, sampling context, and an explicit clone definition.
      </ModelNote>
    </div>
  );
}
