import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  aminoNames,
  BASELINE_DNA,
  complement,
  mutate,
  mutationEffect,
  normalizeDNA,
  reverseComplement,
  transcribe,
  translate,
  validDNA,
} from '../science/sequence';
import { Detail, LabHeading, ModelNote, Stat } from '../components/Shared';
import { initialDnaWorkbench } from '../learning/dna';
import type { DnaWorkbenchState } from '../learning/dna';

export default function DNAWorkbench({
  state,
  onChange,
}: {
  state: DnaWorkbenchState;
  onChange: (patch: Partial<DnaWorkbenchState>) => void;
}) {
  const { input, frame, position, kind, bases, replication } = state;
  const setInput = (value: string) => onChange({ input: value });
  const setFrame = (value: number) => onChange({ frame: value });
  const setPosition = (value: number) => onChange({ position: value });
  const setKind = (value: DnaWorkbenchState['kind']) => onChange({ kind: value });
  const setBases = (value: string) => onChange({ bases: value });
  const dna = normalizeDNA(input);
  const valid = validDNA(dna) && dna.length <= 90;
  const result = translate(valid ? dna : '', frame);
  const reset = () => {
    onChange({ ...initialDnaWorkbench });
  };
  const canMutate =
    valid &&
    position >= 1 &&
    position <= dna.length + (kind === 'insert' ? 1 : 0) &&
    (kind === 'delete' || (validDNA(bases) && bases.length <= (kind === 'substitute' ? 1 : 3)));
  return (
    <div className="experiment dna-workbench">
      <LabHeading
        title="A small edit. A different message."
        description="Write a coding DNA fragment, then follow its letters into RNA and a peptide."
        onReset={reset}
      />
      <div className="lab-split">
        <section className="control-panel">
          <label className="field-label" htmlFor="coding-dna">
            Coding DNA <span>5′ → 3′</span>
          </label>
          <textarea
            id="coding-dna"
            value={input}
            maxLength={120}
            spellCheck={false}
            onChange={(e) => setInput(e.target.value)}
            aria-describedby="dna-help"
            className="sequence-input"
            rows={3}
          />
          <small id="dna-help">
            Use A, C, G, and T. Up to 90 bases; spaces and lowercase are accepted.
          </small>
          {!valid && (
            <p role="alert" className="input-error">
              Enter 1–90 DNA bases using only A, C, G, and T.
            </p>
          )}
          <div className="preset-buttons">
            <span>Try a change</span>
            <button onClick={() => setInput(mutate(BASELINE_DNA, 5, 'substitute', 'C'))}>
              Same amino acid
            </button>
            <button
              onClick={() => setInput(BASELINE_DNA.slice(0, 6) + 'TGA' + BASELINE_DNA.slice(9))}
            >
              Early stop
            </button>
            <button onClick={() => setInput(mutate(BASELINE_DNA, 4, 'delete', 'A'))}>
              One-base deletion
            </button>
          </div>
          <hr />
          <h3>Make your own mutation</h3>
          <div className="control-grid">
            <label>
              Change
              <select value={kind} onChange={(e) => setKind(e.target.value as typeof kind)}>
                <option value="substitute">Substitute one base</option>
                <option value="insert">Insert 1–3 bases</option>
                <option value="delete">Delete one base</option>
              </select>
            </label>
            <label>
              Position (1-based)
              <input
                type="number"
                min={1}
                max={dna.length + (kind === 'insert' ? 1 : 0)}
                value={position}
                onChange={(e) => setPosition(Number(e.target.value))}
              />
            </label>
            {kind !== 'delete' && (
              <label>
                {kind === 'insert' ? 'Bases to insert' : 'New base'}
                <input
                  value={bases}
                  maxLength={kind === 'insert' ? 3 : 1}
                  onChange={(e) => setBases(normalizeDNA(e.target.value))}
                />
              </label>
            )}
          </div>
          <button
            className="button secondary"
            disabled={!canMutate}
            onClick={() =>
              setInput(mutate(dna, position - 1, kind, kind === 'delete' ? 'A' : bases))
            }
          >
            Apply mutation
            <ArrowRight size={15} />
          </button>
          <label className="frame-select">
            Reading frame
            <select value={frame} onChange={(e) => setFrame(Number(e.target.value))}>
              <option value={0}>Start at base 1</option>
              <option value={1}>Start at base 2</option>
              <option value={2}>Start at base 3</option>
            </select>
          </label>
        </section>
        <section className="results-panel" aria-label="Sequence results" aria-live="polite">
          {valid ? (
            <>
              <div className="stat-row">
                <Stat label="DNA length" value={dna.length} sub="nucleotides" />
                <Stat
                  label="Peptide length"
                  value={result.protein.length}
                  sub="amino acids before stop"
                />
                <Stat
                  label="Stop codon"
                  value={result.stopAt === null ? 'None' : `Base ${result.stopAt + 1}`}
                  sub="in selected frame"
                />
              </div>
              <div className="strand-block">
                <div className="strand-title">
                  Coding strand <span>5′ → 3′</span>
                </div>
                <code className="sequence-string">{dna}</code>
                <div className="strand-title">
                  Complementary template <span>3′ → 5′</span>
                </div>
                <code className="sequence-string template-strand">{complement(dna)}</code>
              </div>
              <div className="process-arrow">
                <ArrowDown size={16} />
                Transcription
              </div>
              <div className="strand-block rna-block">
                <div className="strand-title">
                  RNA <span>5′ → 3′</span>
                </div>
                <code className="sequence-string">{transcribe(dna)}</code>
              </div>
              <div className="process-arrow">
                <ArrowDown size={16} />
                Translation · group by three
              </div>
              <div className="codon-grid">
                {result.codons.map((c, i) => (
                  <div
                    key={c.position}
                    className={`codon ${c.amino === '*' ? 'stop' : ''} ${!c.active ? 'inactive' : ''}`}
                    title={`${aminoNames[c.amino]}${!c.active ? ' · after the first stop; not translated' : ''}`}
                  >
                    <span>{transcribe(c.dna)}</span>
                    <i>↓</i>
                    <b>{c.amino === '*' ? 'STOP' : c.amino}</b>
                    <small>{c.active ? aminoNames[c.amino] : 'after stop'}</small>
                    <em>{i + 1}</em>
                  </div>
                ))}
              </div>
              {result.remainder > 0 && (
                <p className="inline-note">
                  {result.remainder} trailing base{result.remainder > 1 ? 's do' : ' does'} not form
                  a complete codon.
                </p>
              )}
              {(frame !== 0 || dna.slice(frame, frame + 3) !== 'ATG') && (
                <p className="inline-note">
                  This is a codon translation of a selected frame, not a predicted start site. The
                  selected frame does not begin with the starter’s AUG initiation signal.
                </p>
              )}
              <div className="peptide">
                <span>Peptide · N → C</span>
                <div className="peptide-beads">
                  {[...result.protein].map((a, i) => (
                    <b key={i} title={aminoNames[a]}>
                      {a}
                    </b>
                  ))}
                  {!result.protein && (
                    <small>No amino acids before the stop, or no complete codon.</small>
                  )}
                </div>
                <small>
                  Each bead represents an amino acid. Real chains fold through physical
                  interactions; this is an order diagram.
                </small>
              </div>
            </>
          ) : (
            <div className="empty-state">
              Your sequence will appear here when the input is valid.
            </div>
          )}
        </section>
      </div>
      {valid && (
        <div className="interpretation">
          <p className="eyebrow">What changed?</p>
          <h3>{mutationEffect(BASELINE_DNA, dna, frame)}</h3>
          <p>
            Compared with the {BASELINE_DNA.length}-base starter in the same selected frame. A
            sequence change does not establish a functional or medical consequence.
          </p>
        </div>
      )}
      <Detail title="Replication and the reverse complement">
        <p>
          The reverse complement writes the opposite strand in the standard 5′→3′ direction:{' '}
          <code className="break-sequence">
            {valid ? reverseComplement(dna) : 'Enter a valid sequence first.'}
          </code>
        </p>
        <button
          className="button secondary small"
          disabled={!valid}
          onClick={() => onChange({ replication: !replication })}
        >
          {replication ? 'Hide' : 'Show'} a replication outcome
        </button>
        {replication && valid && (
          <div className="replication-pairs">
            <div>
              <strong>Daughter molecule 1</strong>
              <p>Old: 5′–{dna}–3′</p>
              <p>New: 3′–{complement(dna)}–5′</p>
            </div>
            <div>
              <strong>Daughter molecule 2</strong>
              <p>New: 5′–{dna}–3′</p>
              <p>Old: 3′–{complement(dna)}–5′</p>
            </div>
          </div>
        )}
        <p>
          Each daughter double helix has one old and one newly synthesized strand. This diagram
          shows the outcome, not the replication-fork machinery.
        </p>
      </Detail>
      <ModelNote>
        A synthetic, already spliced coding fragment and the standard nuclear genetic code.
        Translation stops at the first in-frame stop. Promoters, splicing, alternative genetic
        codes, protein folding, and biological function are not predicted.
      </ModelNote>
    </div>
  );
}
