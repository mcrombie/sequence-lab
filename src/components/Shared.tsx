import { useState } from 'react';
import type { ReactNode } from 'react';
import { Check, ChevronDown, ExternalLink, FlaskConical, RotateCcw } from 'lucide-react';
import { sources, accessed } from '../content/sources';
import type { Question } from '../content/curriculum';

export function SourceLinks({ ids }: { ids: string[] }) {
  return (
    <div className="source-links">
      <span>Read further</span>
      {ids.map((id) => {
        const source = sources.find((s) => s.id === id);
        return (
          source && (
            <a key={id} href={source.url} target="_blank" rel="noreferrer">
              {source.title}
              <ExternalLink size={11} />
            </a>
          )
        );
      })}
    </div>
  );
}
export function ModelNote({ children }: { children: ReactNode }) {
  return (
    <aside className="model-note">
      <FlaskConical size={17} />
      <div>
        <strong>About this model</strong>
        <p>{children}</p>
      </div>
    </aside>
  );
}
export function Detail({
  title = 'A little deeper',
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <details className="detail">
      <summary>
        {title}
        <ChevronDown size={15} />
      </summary>
      <div>{children}</div>
    </details>
  );
}
export function LabHeading({
  eyebrow = 'Interactive experiment',
  title,
  description,
  onReset,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  onReset?: () => void;
}) {
  return (
    <div className="lab-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {onReset && (
        <button className="button subtle small" onClick={onReset}>
          <RotateCcw size={14} />
          Reset experiment
        </button>
      )}
    </div>
  );
}
export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: string }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <strong>{value}</strong>
      {sub && <small>{sub}</small>}
    </div>
  );
}
export function Quiz({ questions, id }: { questions: Question[]; id: string }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  return (
    <section className="quiz">
      <div className="section-heading">
        <div>
          <p className="eyebrow">A moment to reflect</p>
          <h2>Check your understanding</h2>
        </div>
        <span className="muted">No grades. No gates.</span>
      </div>
      {questions.map((q, i) => (
        <fieldset key={`${id}-${i}`} className="question">
          <legend>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {q.prompt}
          </legend>
          <div className="quiz-options">
            {q.options.map((option, j) => (
              <label key={option} className={`quiz-option ${answers[i] === j ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name={`${id}-${i}`}
                  value={j}
                  checked={answers[i] === j}
                  onChange={() => setAnswers((a) => ({ ...a, [i]: j }))}
                />
                {option}
              </label>
            ))}
          </div>
          {answers[i] !== undefined && (
            <div
              className={`feedback ${answers[i] === q.answer ? 'correct' : 'try-again'}`}
              role="status"
            >
              <strong>
                {answers[i] === q.answer ? (
                  <>
                    <Check size={16} />
                    That’s right.
                  </>
                ) : (
                  'A useful distinction to revisit.'
                )}
              </strong>
              <p>{q.explanation}</p>
            </div>
          )}
        </fieldset>
      ))}
    </section>
  );
}
export function SourcesPage() {
  return (
    <>
      <p className="eyebrow">The reference shelf</p>
      <h1>Curiosity, with sources.</h1>
      <p className="page-intro">
        Biology, methods, and company descriptions are kept distinct. All explanations and diagrams
        in Sequence Lab are original teaching material.
      </p>
      <div className="note">
        Sources reviewed {accessed}. Company material describes the company’s own services and
        performance claims; it is not independent validation. Older textbooks ground established
        mechanisms, while current AIRR documentation supplies data conventions.
      </div>
      <div className="sources-grid">
        {sources.map((s) => (
          <article className="source-card" key={s.id}>
            <span className="tag">{s.kind}</span>
            <h3>
              <a href={s.url} target="_blank" rel="noreferrer">
                {s.title}
                <ExternalLink size={15} />
              </a>
            </h3>
            <p>{s.publisher}</p>
            {s.note && <small>{s.note}</small>}
            <small>Accessed {s.accessed ?? accessed}</small>
          </article>
        ))}
      </div>
    </>
  );
}
