import { useState } from 'react';
import { Printer, ArrowUpRight } from 'lucide-react';
import { visitQuestions } from '../content/projects';
import { glossary } from '../content/glossary';
import { modules } from '../content/curriculum';
import { ConceptDiagram } from './Visuals';
import { Detail, Quiz, SourceLinks } from './Shared';

export default function VisitGuide({ openGlossary }: { openGlossary: () => void }) {
  const [review, setReview] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  return (
    <article className="visit-guide">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Your field notes · Huntsville, Alabama</p>
          <h1>Arrive with better questions.</h1>
        </div>
        <button className="button secondary print-button" onClick={() => window.print()}>
          <Printer size={16} />
          Print visit guide
        </button>
      </div>
      <p className="page-intro">
        A pocket-sized bridge between your week of learning and a conversation with the people doing
        the science.
      </p>
      <section className="visit-explainer">
        <span className="tag">iRepertoire, in ordinary language</span>
        <h2>Reading the immune system’s many different receptors.</h2>
        <p>
          iRepertoire helps scientists identify and compare B- and T-cell receptor sequences. Bulk
          measurements describe populations; single-cell measurements can link receptor chains to
          individual cells. Careful experiments and analysis turn those sequences into questions
          about immune responses, diversity, and change.
        </p>
        <SourceLinks ids={['technology', 'repseq', 'iq', 'ipair']} />
      </section>
      <h2>The journey from sample to insight</h2>
      <ConceptDiagram module="sequencing" />
      <p>
        Choose the biological question → choose tissue, timing, and DNA or RNA → prepare a library →
        sequence → inspect quality and assign receptor features → define clonotypes and compare →
        test the biological interpretation.
      </p>
      <section className="visit-questions">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Ten conversation starters</p>
            <h2>Bring your curiosity to the bench.</h2>
          </div>
          <span className="muted">Star the questions you want to take.</span>
        </div>
        {visitQuestions.map((q, i) => (
          <button
            key={q}
            className={`visit-question ${selected.includes(i) ? 'selected' : ''}`}
            aria-pressed={selected.includes(i)}
            onClick={() =>
              setSelected((s) => (s.includes(i) ? s.filter((n) => n !== i) : [...s, i]))
            }
          >
            <span>{String(i + 1).padStart(2, '0')}</span>
            <p>{q}</p>
            <b aria-hidden="true">{selected.includes(i) ? '★' : '☆'}</b>
          </button>
        ))}
      </section>
      <section className="visit-glossary">
        <div className="section-heading">
          <h2>Words to keep close</h2>
          <button className="text-button" onClick={openGlossary}>
            Open full glossary
            <ArrowUpRight size={15} />
          </button>
        </div>
        <div className="terms-grid">
          {['Clonotype', 'CDR3', 'UMI', 'Paired chains', 'Repertoire', 'Shannon entropy'].map(
            (term) => {
              const item = glossary.find((g) => g.term === term)!;
              return (
                <div key={term}>
                  <h3>{item.term}</h3>
                  <p>{item.definition}</p>
                </div>
              );
            },
          )}
        </div>
      </section>
      <Detail title="What I should be able to explain">
        <ul>
          <li>Why receptor diversity exists before an antigen encounter.</li>
          <li>How rearrangement and junctional changes produce different receptors.</li>
          <li>Why a read, an original molecule, and a cell are different counting units.</li>
          <li>What bulk data lose about chain pairing.</li>
          <li>Why a sequence pattern needs follow-up evidence before a functional conclusion.</li>
        </ul>
      </Detail>
      <div className="review-toggle">
        <h2>One last lap through the lab?</h2>
        <p>Six optional questions, one from each module. You can revisit every explanation.</p>
        <button className="button primary" onClick={() => setReview((v) => !v)}>
          {review ? 'Close review quiz' : 'Take the full-course review'}
        </button>
      </div>
      {review && <Quiz id="course-review" questions={modules.map((m) => m.questions[1])} />}
      <p className="guide-footnote">
        Independent educational project. Not affiliated with or endorsed by iRepertoire. Company
        material reviewed 21 December 2026. All datasets in Sequence Lab are synthetic; no clinical
        validation or individual diagnosis is implied.
      </p>
    </article>
  );
}
