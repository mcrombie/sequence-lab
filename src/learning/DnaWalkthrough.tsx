import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Check, Pause, RotateCcw } from 'lucide-react';
import InlineTerm from '../components/InlineTerm';
import { Detail, SourceLinks } from '../components/Shared';
import { aminoNames, transcribe, translate } from '../science/sequence';
import { describeGuideChange, GUIDE_DNA, guideSequence, guideSteps, initialDnaGuide } from './dna';
import type { DnaGuideState } from './dna';

function SequenceStrip({
  label,
  sequence,
  highlight = false,
}: {
  label: string;
  sequence: string;
  highlight?: boolean;
}) {
  return (
    <figure
      className="guide-sequence"
      role="img"
      aria-label={`${label}: ${sequence.split('').join(' ')}${highlight ? '. Letter 6 is highlighted.' : ''}`}
    >
      <figcaption>
        {label}
        <span>12 letters</span>
      </figcaption>
      <div className="guide-bases" aria-hidden="true">
        {[...sequence].map((base, i) => (
          <span
            key={i}
            className={`${base === 'U' ? 'rna-base' : ''} ${highlight && i === 5 ? 'changed-base' : ''}`}
          >
            {base}
          </span>
        ))}
      </div>
      {highlight && <small>Look at letter 6.</small>}
    </figure>
  );
}

function Chain({ protein, changed = false }: { protein: string; changed?: boolean }) {
  return (
    <ol className="guide-chain" aria-label="Amino-acid chain">
      {[...protein].map((amino, i) => (
        <li key={i} className={changed && i === 1 ? 'changed-amino' : ''}>
          <span>{i + 1}</span>
          {aminoNames[amino]}
        </li>
      ))}
    </ol>
  );
}

function CellPicture() {
  return (
    <svg
      className="guide-cell"
      viewBox="0 0 440 235"
      role="img"
      aria-label="A simplified human immune cell. DNA is inside the nucleus; a receptor is at the cell surface."
    >
      <ellipse cx="212" cy="116" rx="115" ry="94" fill="#e7eee2" stroke="#53705b" strokeWidth="2" />
      <ellipse cx="210" cy="115" rx="53" ry="47" fill="#eae3f0" stroke="#796189" strokeWidth="2" />
      <path
        d="M195 88 C230 96 190 116 224 137 M224 88 C190 96 230 116 195 137"
        stroke="#5c486b"
        strokeWidth="3"
        fill="none"
      />
      <path d="M202 96 H217 M201 111 H218 M201 127 H218" stroke="#5c486b" strokeWidth="2" />
      <path
        d="M320 87 L343 76 L348 56 M343 76 L363 81"
        stroke="#90602c"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M270 25 L242 87 M130 207 L198 132 M80 116 H95 M374 109 L348 84"
        stroke="#627066"
        fill="none"
      />
      <g fill="#263b32" fontSize="15" fontFamily="Segoe UI, sans-serif">
        <text x="23" y="120">
          Cell
        </text>
        <text x="248" y="16">
          Nucleus
        </text>
        <text x="55" y="222">
          DNA inside
        </text>
        <text x="337" y="130">
          Receptor
        </text>
      </g>
    </svg>
  );
}

export default function DnaWalkthrough({
  state,
  onChange,
  navigate,
}: {
  state: DnaGuideState;
  onChange: (patch: Partial<DnaGuideState>) => void;
  navigate: (path: string) => void;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef(state.step);
  useEffect(() => {
    if (previousStep.current !== state.step) {
      heading.current?.focus({ preventScroll: true });
      heading.current?.scrollIntoView?.({ block: 'start', behavior: 'instant' });
      previousStep.current = state.step;
    }
  }, [state.step]);
  const step = guideSteps[state.step];
  const change = describeGuideChange(state.changedBase);
  const showChange = state.changedBase !== 'A';
  const finish = (path: string) => {
    onChange({ finished: true });
    navigate(path);
  };
  return (
    <section className="dna-guide" aria-label="Guided DNA walkthrough">
      <div className="guide-topline">
        <p className="eyebrow">
          STEP {state.step + 1} OF {guideSteps.length} · AT YOUR PACE
        </p>
        <button className="text-button" onClick={() => navigate('')}>
          <Pause size={14} />
          Pause here
        </button>
      </div>
      <nav className="guide-map" aria-label="DNA walkthrough steps">
        {guideSteps.map((item, i) => (
          <button
            key={item.label}
            aria-current={i === state.step ? 'step' : undefined}
            onClick={() => onChange({ step: i })}
          >
            <span>{i + 1}</span>
            {item.label}
          </button>
        ))}
      </nav>
      <article className="guide-card">
        <p className="guide-location">
          {
            [
              'Looking at a cell',
              'Looking at DNA',
              'Looking at DNA and RNA',
              'Looking at RNA and its chain',
              'Comparing two sequences',
              'Connecting the ideas',
            ][state.step]
          }
        </p>
        <h2 ref={heading} tabIndex={-1}>
          {step.title}
        </h2>
        {state.step === 0 && (
          <>
            <p>
              How can researchers compare the many different immune cells in a sample? One approach
              is to measure sequences associated with their{' '}
              <InlineTerm term="receptor">receptors</InlineTerm>.
            </p>
            <CellPicture />
            <div className="guide-takeaway">
              <strong>Your goal for today</strong>
              <p>
                Follow one short DNA example into a message and a chain of building blocks. Then
                change one letter and see what happens.
              </p>
            </div>
            <p className="guide-caption">
              Later modules connect this idea to immune receptors and sequence measurements. For
              now, one small example is enough.
            </p>
          </>
        )}
        {state.step === 1 && (
          <>
            <p>
              <InlineTerm term="DNA" /> is a molecule. The letters A, C, G, and T stand for four
              kinds of <InlineTerm term="base">bases</InlineTerm>. A sequence tells us their order.
            </p>
            <SequenceStrip
              label="Our small DNA example"
              sequence={GUIDE_DNA}
              highlight={state.baseInspected}
            />
            <button
              className="button primary"
              onClick={() => onChange({ baseInspected: !state.baseInspected })}
            >
              {state.baseInspected ? 'Hide the highlight' : 'Inspect one letter'}
            </button>
            {state.baseInspected && (
              <div className="guide-feedback" role="status">
                <strong>This is an A at position 6.</strong>
                <p>
                  The letters describe chemical building blocks in a real molecule. We will change
                  this particular letter later.
                </p>
              </div>
            )}
            <p className="guide-caption">
              This invented 12-letter example is much shorter than a real gene. You do not need to
              memorize it.
            </p>
          </>
        )}
        {state.step === 2 && (
          <>
            <p>
              A cell can use DNA to make an <InlineTerm term="RNA" /> message. This process is
              called transcription. The original DNA remains in place.
            </p>
            <SequenceStrip label="DNA reference · coding strand" sequence={GUIDE_DNA} />
            {state.rnaRevealed ? (
              <>
                <div className="guide-process">
                  <ArrowRight size={18} /> A new RNA message is made
                </div>
                <SequenceStrip label="RNA message" sequence={transcribe(GUIDE_DNA)} />
                <div className="guide-feedback" role="status">
                  <strong>Notice the U letters.</strong>
                  <p>
                    We are showing the DNA coding strand. Its letter order matches this RNA message,
                    with U in place of T. The cell makes RNA using the other DNA strand as its
                    template.
                  </p>
                </div>
                <button className="text-button" onClick={() => onChange({ rnaRevealed: false })}>
                  <RotateCcw size={14} />
                  Replay this step
                </button>
              </>
            ) : (
              <button className="button primary" onClick={() => onChange({ rnaRevealed: true })}>
                Make the RNA message
                <ArrowRight size={16} />
              </button>
            )}
          </>
        )}
        {state.step === 3 && (
          <>
            <p>
              The cell reads the RNA in groups of three letters. Each group, called a{' '}
              <InlineTerm term="codon" />, specifies an <InlineTerm term="amino acid" /> or a stop
              signal.
            </p>
            {state.chainRevealed ? (
              <>
                <div className="guide-codons" aria-label="Four RNA codons and their meanings">
                  {translate(GUIDE_DNA).codons.map((codon, i) => (
                    <div key={codon.position} className={codon.amino === '*' ? 'guide-stop' : ''}>
                      <small>Group {i + 1}</small>
                      <code>{transcribe(codon.dna)}</code>
                      <ArrowRight size={16} />
                      <strong>{aminoNames[codon.amino]}</strong>
                      <span>
                        {codon.amino === '*'
                          ? 'No building block added'
                          : `Building block ${i + 1}`}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="guide-feedback" role="status">
                  <strong>Four groups. Three building blocks.</strong>
                  <p>The last group says “stop.” It does not add an amino acid to the chain.</p>
                </div>
                <p>
                  This short chain is a <InlineTerm term="peptide" />. Longer amino-acid chains can
                  fold into proteins. This picture only shows the order.
                </p>
                <Chain protein={translate(GUIDE_DNA).protein} />
                <button className="text-button" onClick={() => onChange({ chainRevealed: false })}>
                  <RotateCcw size={14} />
                  Replay this step
                </button>
              </>
            ) : (
              <>
                <SequenceStrip label="RNA ready to read" sequence={transcribe(GUIDE_DNA)} />
                <button
                  className="button primary"
                  onClick={() => onChange({ chainRevealed: true })}
                >
                  Read the RNA in threes
                  <ArrowRight size={16} />
                </button>
              </>
            )}
          </>
        )}
        {state.step === 4 && (
          <>
            <p>
              Changing a DNA letter is one kind of <InlineTerm term="mutation" />.{' '}
              {showChange
                ? `The A at position 6 is now ${state.changedBase}. Compare the original and edited chains below.`
                : 'We will replace the A at position 6 with G, then compare the chains.'}
            </p>
            {!showChange ? (
              <>
                <SequenceStrip label="Before the edit" sequence={GUIDE_DNA} highlight />
                <fieldset className="guide-choice">
                  <legend>
                    What do you predict? <small>(Optional)</small>
                  </legend>
                  {(
                    [
                      ['same', 'The chain will stay the same'],
                      ['different', 'The chain will change'],
                      ['unsure', 'I’m not sure yet'],
                    ] as const
                  ).map(([value, label]) => (
                    <label key={value}>
                      <input
                        type="radio"
                        name="dna-prediction"
                        value={value}
                        checked={state.prediction === value}
                        onChange={() => onChange({ prediction: value })}
                      />
                      {label}
                    </label>
                  ))}
                </fieldset>
                <button className="button primary" onClick={() => onChange({ changedBase: 'G' })}>
                  Change A to G<ArrowRight size={16} />
                </button>
              </>
            ) : (
              <>
                <div className="guide-comparison">
                  <div>
                    <SequenceStrip label="Before · original DNA" sequence={GUIDE_DNA} highlight />
                    <p className="guide-chain-label">Resulting chain</p>
                    <Chain protein={change.before.protein} />
                  </div>
                  <div>
                    <SequenceStrip
                      label={`After · A changed to ${state.changedBase}`}
                      sequence={guideSequence(state.changedBase)}
                      highlight
                    />
                    <p className="guide-chain-label">Resulting chain</p>
                    <Chain protein={change.after.protein} changed={!change.sameChain} />
                  </div>
                </div>
                <div className="guide-feedback" role="status">
                  <strong>
                    {change.sameChain
                      ? 'The DNA changed. The chain stayed the same.'
                      : `${change.changedAminoAcids} building block changed in the chain.`}
                  </strong>
                  <p>
                    {change.sameChain
                      ? 'The RNA group changed from GAA to GAG. Both specify glutamate, so the three amino acids stay the same.'
                      : 'This time, the RNA group changed from GAA to GAC. It specifies aspartate instead of glutamate. The other two amino acids stay the same.'}
                  </p>
                  {state.changedBase === 'G' && state.prediction && (
                    <p>
                      {state.prediction === 'same'
                        ? 'Your prediction matched this example.'
                        : state.prediction === 'different'
                          ? 'A reasonable prediction to test. Here, two different groups of letters specify the same building block.'
                          : 'Now you have an example to keep: a changed DNA letter can leave the chain unchanged.'}
                    </p>
                  )}
                  <p className="guide-caption">
                    This result tells us the chain’s sequence. It does not establish what would
                    happen in a living cell.
                  </p>
                </div>
                <button
                  className="button secondary"
                  onClick={() => onChange({ changedBase: state.changedBase === 'G' ? 'C' : 'G' })}
                >
                  {state.changedBase === 'G' ? 'Try A to C instead' : 'Compare A to G again'}
                </button>
                <button
                  className="text-button guide-replay"
                  onClick={() => onChange({ changedBase: 'A', prediction: null })}
                >
                  <RotateCcw size={14} />
                  Replay this experiment
                </button>
              </>
            )}
          </>
        )}
        {state.step === 5 && (
          <>
            <div className="guide-takeaway">
              <strong>Three ideas to take with you</strong>
              <ul>
                <li>DNA letters describe the order of chemical building blocks.</li>
                <li>An RNA message can be read in threes to build an amino-acid chain.</li>
                <li>A changed DNA letter can leave that chain unchanged, or change it.</li>
              </ul>
            </div>
            <fieldset className="guide-choice">
              <legend>One quick check: does changing a DNA letter always change the chain?</legend>
              {(
                [
                  ['always', 'Yes, always'],
                  ['sometimes', 'No, it depends on the change'],
                ] as const
              ).map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="dna-recall"
                    value={value}
                    checked={state.recall === value}
                    onChange={() => onChange({ recall: value })}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
            {state.recall && (
              <div className="guide-feedback" role="status">
                <strong>
                  {state.recall === 'sometimes'
                    ? 'Yes — it depends on the change.'
                    : 'Think back to the A-to-G edit.'}
                </strong>
                <p>
                  GAA and GAG both specify glutamate. GAC specifies aspartate. A changed letter can
                  have either outcome.
                </p>
                <button className="text-button" onClick={() => onChange({ step: 4 })}>
                  Revisit the comparison
                  <ArrowRight size={14} />
                </button>
              </div>
            )}
            <label className="guide-note">
              In my own words <span>(optional)</span>
              <textarea
                rows={3}
                maxLength={1000}
                value={state.note}
                onChange={(event) => onChange({ note: event.target.value })}
                placeholder="What happens between a DNA sequence and an amino-acid chain?"
              />
            </label>
            <fieldset className="guide-choice guide-confidence">
              <legend>How does the idea feel?</legend>
              {(
                [
                  ['comfortable', 'I can explain the main idea'],
                  ['revisit', 'I’d like another look'],
                ] as const
              ).map(([value, label]) => (
                <label key={value}>
                  <input
                    type="radio"
                    name="dna-confidence"
                    checked={state.confidence === value}
                    onChange={() => onChange({ confidence: value })}
                  />
                  {label}
                </label>
              ))}
            </fieldset>
            <p className="guide-caption">
              This is a good stopping point. Your note and selections stay with your progress in
              this browser when storage is available.
            </p>
          </>
        )}
      </article>
      <div className="guide-navigation">
        <button
          className="button secondary"
          disabled={state.step === 0}
          onClick={() => onChange({ step: state.step - 1 })}
        >
          <ArrowLeft size={16} />
          Back
        </button>
        {state.step < guideSteps.length - 1 ? (
          <button className="button primary" onClick={() => onChange({ step: state.step + 1 })}>
            Next: {guideSteps[state.step + 1].label}
            <ArrowRight size={16} />
          </button>
        ) : (
          <button className="button primary" onClick={() => finish('')}>
            <Check size={16} />
            Finish for now
          </button>
        )}
      </div>
      <p className="guide-pause-note">
        You can pause at any step. Use “Continue your journey” on the home page to return here.
      </p>
      {state.step === 5 && (
        <button className="text-button" onClick={() => finish('module/immune/learn')}>
          Ready for more? Continue to immune cells
          <ArrowRight size={15} />
        </button>
      )}
      <Detail title="More context and sources">
        <p>
          This synthetic fragment is already prepared for translation. DNA and RNA are displayed
          from 5′ to 3′. We read from the first base, use the standard genetic code, and stop at TAA
          (UAA in RNA). We do not model RNA processing, start-site selection, folding, or function.
        </p>
        <p>
          These are three amino acids, not a complete receptor. Later modules explain how receptor
          sequences vary and how researchers measure them.
        </p>
        <SourceLinks ids={['makingprotein', 'geneticcode', 'rna', 'protein', 'recognition']} />
        <button className="text-button" onClick={() => navigate('module/dna/notes')}>
          Read the full DNA lessons
          <ArrowRight size={14} />
        </button>
        <button
          className="text-button guide-replay"
          onClick={() =>
            onChange({ ...initialDnaGuide, note: state.note, confidence: state.confidence })
          }
        >
          <RotateCcw size={14} />
          Replay from the beginning
        </button>
      </Detail>
    </section>
  );
}
