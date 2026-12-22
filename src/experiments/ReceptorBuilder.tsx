import { useState } from 'react';
import { ArrowDown, Shuffle } from 'lucide-react';
import { assemble, chains, defaultAssembly, segments } from '../science/receptor';
import type { Assembly } from '../science/receptor';
import { normalizeDNA, translate } from '../science/sequence';
import { Detail, LabHeading, ModelNote, Stat } from '../components/Shared';

export default function ReceptorBuilder() {
  const [settings, setSettings] = useState<Assembly>({ ...defaultAssembly });
  const [variation, setVariation] = useState(0);
  const result = assemble(settings);
  const peptide = translate(result.dna);
  const chain = chains.find((c) => c.id === settings.chain)!;
  const valid = /^[ACGT]*$/.test(settings.n1) && /^[ACGT]*$/.test(settings.n2);
  const update = <K extends keyof Assembly>(key: K, value: Assembly[K]) =>
    setSettings((s) => ({ ...s, [key]: value }));
  const reset = () => {
    setSettings({ ...defaultAssembly });
    setVariation(0);
  };
  return (
    <div className="experiment">
      <LabHeading
        title="Build a little biological possibility."
        description="Choose invented gene fragments, then change what happens where they meet."
        onReset={reset}
      />
      <div className="builder-toolbar">
        <label>
          Receptor chain
          <select value={settings.chain} onChange={(e) => update('chain', e.target.value)}>
            {chains.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} · {c.d ? 'VDJ' : 'VJ'}
              </option>
            ))}
          </select>
        </label>
        <div>
          <span className="tag">{chain.d ? 'V + D + J' : 'V + J'}</span>
          <p>Pairs with {chain.partner}</p>
        </div>
        <button
          className="button subtle small"
          onClick={() => {
            const n = variation + 1;
            setVariation(n);
            setSettings((s) => ({
              ...s,
              v: n % 3,
              d: Math.floor(n / 3) % 3,
              j: Math.floor(n / 9) % 3,
            }));
          }}
        >
          <Shuffle size={15} />
          Next combination
        </button>
      </div>
      <div className={`segment-libraries ${!result.hasD ? 'two-segments' : ''}`}>
        {(['V', ...(result.hasD ? ['D'] : []), 'J'] as ('V' | 'D' | 'J')[]).map((type) => (
          <fieldset key={type} className={`segment-library segment-${type}`}>
            <legend>
              <b>{type}</b>
              {type === 'V' ? 'Variable' : type === 'D' ? 'Diversity' : 'Joining'}
            </legend>
            {segments[type].map((s, i) => (
              <label
                key={s.name}
                className={`segment-option ${settings[type.toLowerCase() as 'v' | 'd' | 'j'] === i ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name={`segment-${type}`}
                  checked={settings[type.toLowerCase() as 'v' | 'd' | 'j'] === i}
                  onChange={() => update(type.toLowerCase() as 'v' | 'd' | 'j', i)}
                />
                <span>
                  <strong>{s.name}</strong>
                  <code>{s.dna}</code>
                </span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      {!result.hasD && (
        <p className="inline-note">
          This is a VJ chain. D selection, D trimming, and the second junction addition are excluded
          from the assembled sequence.
        </p>
      )}
      <div className="junction-controls">
        <label>
          Trim V end <span className="control-value">{settings.trimV} bases</span>
          <input
            type="range"
            min={0}
            max={3}
            value={settings.trimV}
            onChange={(e) => update('trimV', Number(e.target.value))}
          />
        </label>
        {result.hasD && (
          <label>
            Trim D start <span className="control-value">{settings.trimD} bases</span>
            <input
              type="range"
              min={0}
              max={2}
              value={settings.trimD}
              onChange={(e) => update('trimD', Number(e.target.value))}
            />
          </label>
        )}
        <label>
          Trim J start <span className="control-value">{settings.trimJ} bases</span>
          <input
            type="range"
            min={0}
            max={2}
            value={settings.trimJ}
            onChange={(e) => update('trimJ', Number(e.target.value))}
          />
        </label>
        <label>
          Add at {result.hasD ? 'V–D' : 'V–J'} join
          <input
            aria-label="First junction additions"
            placeholder="e.g. GCA"
            value={settings.n1}
            maxLength={6}
            onChange={(e) => update('n1', normalizeDNA(e.target.value))}
          />
        </label>
        {result.hasD && (
          <label>
            Add at D–J join
            <input
              aria-label="Second junction additions"
              placeholder="e.g. AGT"
              value={settings.n2}
              maxLength={6}
              onChange={(e) => update('n2', normalizeDNA(e.target.value))}
            />
          </label>
        )}
      </div>
      {!valid ? (
        <p className="input-error" role="alert">
          Junction additions must contain only A, C, G, and T. Leave blank for no addition.
        </p>
      ) : (
        <section className="assembly-result" aria-live="polite">
          <div className="process-arrow">
            <ArrowDown size={17} />
            Illustrative coding-fragment assembly · 5′ → 3′
          </div>
          <div className="assembled-parts">
            {result.parts
              .filter((p) => p.dna)
              .map((p) => (
                <div key={p.label} className={`assembled-part segment-${p.label}`}>
                  <span>{p.label.startsWith('N') ? 'Added bases' : `Selected ${p.label}`}</span>
                  <code>{p.dna}</code>
                </div>
              ))}
          </div>
          <div className="junction-window">
            <span>Illustrative CDR3 neighborhood · anchor-inclusive junction window</span>
            <code className="sequence-string">
              <span>{result.dna.slice(0, result.windowStart)}</span>
              <mark>{result.dna.slice(result.windowStart, result.windowEnd)}</mark>
              <span>{result.dna.slice(result.windowEnd)}</span>
            </code>
          </div>
          <div className="translation-fragment">
            <span>Translation from the defined fragment frame</span>
            <code>
              {peptide.protein || '—'}
              {peptide.stopAt !== null && <b> STOP</b>}
            </code>
          </div>
          <div className="stat-row">
            <Stat
              label="Library combinations"
              value={result.combinations}
              sub="before junctional changes"
            />
            <Stat label="Fragment length" value={result.dna.length} sub="nucleotides" />
            <Stat
              label="Frame check"
              value={result.dna.length % 3 ? 'Shifted' : 'In frame'}
              sub={
                peptide.stopAt !== null
                  ? 'Stop present in fragment'
                  : 'No stop in translated fragment'
              }
            />
          </div>
        </section>
      )}
      <div className="interpretation">
        <p className="eyebrow">The pieces are only the beginning</p>
        <h3>Same segment choices. Different junction.</h3>
        <p>
          Add one base, then three. Watch the codon grouping change. A complete codon count and no
          internal stop are useful checks, but do not establish a productive or functional receptor.
        </p>
      </div>
      <Detail title="What the CDR3 highlight does—and does not—mean">
        <p>
          The highlight follows the designed V cysteine to the designed J anchor neighborhood. In
          AIRR’s IMGT convention the junction includes those C/F/W anchors and CDR3 excludes them.
          Frameshifts or trimming can disrupt the anchor; the highlight then remains only a location
          guide.
        </p>
        <p>
          Real annotations depend on biological reference sequences and boundary conventions. These
          fragments are not full genes or reference sequences. CDR1 and CDR2, most framework
          sequence, constant regions, and regulatory sequences are not represented.
        </p>
      </Detail>
      <ModelNote>
        All segment names and fragments are invented teaching examples. Concatenation displays a
        simplified outcome, not the full recombination mechanism. Only one D is modeled, including
        for TCR δ. No receptor specificity, functional productivity, or germline assignment is
        predicted.
      </ModelNote>
    </div>
  );
}
