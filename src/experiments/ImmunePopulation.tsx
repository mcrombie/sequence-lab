import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Cell } from '../components/Visuals';
import { LabHeading, ModelNote, Stat } from '../components/Shared';
import { cloneColors } from '../science/repertoire';

const phases = [
  'A diverse population',
  'Recognition',
  'Clonal expansion',
  'Contraction & memory',
  'A recall response',
];
const descriptions = [
  'Six illustrative clones are present before the encounter. Each begins with four cells.',
  'Compatibility is assigned by the model. A compatible receptor plus appropriate activation signals can lead to a response.',
  'Descendants of the selected clone become more numerous. The other absolute counts stay fixed in this example.',
  'Many responding cells are removed; a larger-than-baseline pool of the selected clone persists as illustrative memory.',
  'The same assigned target produces a larger response from the remembered population in this toy scenario.',
];
export default function ImmunePopulation() {
  const [target, setTarget] = useState(0);
  const [phase, setPhase] = useState(0);
  const [mode, setMode] = useState('B');
  const [presented, setPresented] = useState(true);
  const [signals, setSignals] = useState(true);
  const canActivate = signals && (mode === 'B' || presented);
  const selectedCount = canActivate ? [4, 4, 24, 8, 32][phase] : 4;
  const counts = Array.from({ length: 6 }, (_, i) => (i === target ? selectedCount : 4));
  const cells = counts.flatMap((n, i) => Array.from({ length: n }, () => i));
  const reset = () => {
    setTarget(0);
    setPhase(0);
    setMode('B');
    setPresented(true);
    setSignals(true);
  };
  return (
    <div className="experiment">
      <LabHeading
        title="Diversity first. Selection next."
        description="Watch a hypothetical encounter change the composition of an immune population."
        onReset={reset}
      />
      <div className="lab-split">
        <div className="control-panel">
          <label>
            Cell population
            <select
              value={mode}
              onChange={(e) => {
                setMode(e.target.value);
                setPhase(0);
              }}
            >
              <option value="B">B cells · direct recognition</option>
              <option value="T">Conventional αβ T cells</option>
            </select>
          </label>
          <label>
            Hypothetical target
            <select
              value={target}
              onChange={(e) => {
                setTarget(Number(e.target.value));
                setPhase(0);
              }}
            >
              <option value={0}>Antigen A · assigned to C1</option>
              <option value={2}>Antigen B · assigned to C3</option>
              <option value={4}>Antigen C · assigned to C5</option>
            </select>
          </label>
          {mode === 'T' && (
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={presented}
                onChange={(e) => {
                  setPresented(e.target.checked);
                  setPhase(0);
                }}
              />
              Peptide presented on compatible MHC
            </label>
          )}
          <label className="checkbox-label">
            <input
              type="checkbox"
              checked={signals}
              onChange={(e) => {
                setSignals(e.target.checked);
                setPhase(0);
              }}
            />
            Required activation signals present
          </label>
          <div className="antigen-card">
            <span className="antigen-symbol">{['△', '', '◇', '', '○'][target]}</span>
            <div>
              <strong>Assigned compatibility</strong>
              <p>
                Target {['A', '', 'B', '', 'C'][target]} → clone C{target + 1}
              </p>
            </div>
          </div>
          <p className="small-copy">
            The symbols are teaching labels, not molecular structures or computed binding
            predictions.
          </p>
          <button
            className="button primary"
            onClick={() => setPhase((p) => Math.min(4, p + 1))}
            disabled={phase === 4}
          >
            {
              [
                'Introduce target',
                'Expand compatible clone',
                'Let response contract',
                'Encounter target again',
                'Recall shown',
              ][phase]
            }
            <ArrowRight size={16} />
          </button>
        </div>
        <section className="results-panel">
          <div className="phase-track">
            {phases.map((_, i) => (
              <span key={i} className={phase >= i ? 'active' : ''}>
                {i + 1}
              </span>
            ))}
          </div>
          <h3>{phases[phase]}</h3>
          <p>{descriptions[phase]}</p>
          {!canActivate && phase > 0 && (
            <p className="inline-note" role="status">
              No activation or expansion in this model:{' '}
              {mode === 'T' && !presented
                ? 'compatible peptide–MHC presentation is absent.'
                : 'required activation signals are absent.'}
            </p>
          )}
          <svg
            className="population-svg"
            viewBox={`0 0 550 ${Math.ceil(cells.length / 10) * 53 + 24}`}
            role="img"
            aria-label={`${cells.length} cells in six clones. Selected clone C${target + 1} has ${selectedCount} cells.`}
          >
            {cells.map((clone, i) => (
              <Cell
                key={`${clone}-${i}`}
                x={28 + (i % 10) * 55}
                y={30 + Math.floor(i / 10) * 53}
                color={cloneColors[clone]}
                label={`${clone + 1}`}
                size={15}
                selected={clone === target && phase > 0 && canActivate}
              />
            ))}
          </svg>
          <div className="stat-row">
            <Stat label="Total cells" value={cells.length} />
            <Stat label={`Clone C${target + 1} cells`} value={selectedCount} />
            <Stat
              label="Selected frequency"
              value={`${((selectedCount / cells.length) * 100).toFixed(1)}%`}
            />
          </div>
          <div className="clone-legend">
            {counts.map((n, i) => (
              <span key={i}>
                <i style={{ background: cloneColors[i] }} />C{i + 1}: {n} cells
              </span>
            ))}
          </div>
        </section>
      </div>
      <div className="interpretation">
        <p className="eyebrow">Look at the denominator</p>
        <h3>
          {phase >= 2 && canActivate
            ? 'The other clones are less frequent, even though none were removed.'
            : 'The receptor diversity is present before the target arrives.'}
        </h3>
        <p>
          {phase >= 2 && canActivate
            ? `Each unselected clone still has four cells, but its frequency is now ${((4 / cells.length) * 100).toFixed(1)}%, compared with 16.7% at the start.`
            : 'Selection changes the representation of an existing clone. Real receptors can have cross-reactivity, and activation depends on biological context.'}
        </p>
      </div>
      <ModelNote>
        Compatibility and cell counts are explicitly assigned. Growth, contraction, and memory are
        conceptual, with no biological timescale. Receptor sequence alone does not establish antigen
        specificity; this experiment does not predict binding, immune protection, or clinical
        outcomes.
      </ModelNote>
    </div>
  );
}
