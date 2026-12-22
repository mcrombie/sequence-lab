import { useState } from 'react';
import { ArrowRight, Check, Lightbulb } from 'lucide-react';
import { approaches, projects } from '../content/projects';
import { LabHeading, ModelNote } from '../components/Shared';

export default function ResearchProject() {
  const [project, setProject] = useState(0);
  const [choice, setChoice] = useState('');
  const question = projects[project];
  return (
    <div className="experiment">
      <LabHeading
        title="Start with a question worth asking."
        description="Choose an approach, then examine the evidence it could produce."
        onReset={() => {
          setProject(0);
          setChoice('');
        }}
      />
      <div className="project-tabs" aria-label="Research scenarios">
        {projects.map((p, i) => (
          <button
            key={p.title}
            className={project === i ? 'active' : ''}
            onClick={() => {
              setProject(i);
              setChoice('');
            }}
          >
            Project {i + 1}
          </button>
        ))}
      </div>
      <div className="research-question">
        <span className="tag">Hypothetical research brief</span>
        <h2>{question.title}</h2>
        <p>{question.context}</p>
      </div>
      <fieldset className="approach-choices">
        <legend>Which approach would you start with?</legend>
        {approaches.map((a) => (
          <label key={a.id} className={choice === a.id ? 'selected' : ''}>
            <input
              type="radio"
              name="research-approach"
              checked={choice === a.id}
              onChange={() => setChoice(a.id)}
            />
            <span>
              <strong>{a.label}</strong>
              <small>{a.detail}</small>
            </span>
            <ArrowRight size={17} />
          </label>
        ))}
      </fieldset>
      {choice && (
        <div className="research-feedback" role="status">
          <div className="feedback-heading">
            {choice === question.best ? <Check size={22} /> : <Lightbulb size={22} />}
            <h3>
              {choice === question.best
                ? 'A strong starting point.'
                : 'Consider what this question needs.'}
            </h3>
          </div>
          <p>
            {choice !== question.best &&
              `For this brief, a useful starting point is ${approaches.find((a) => a.id === question.best)?.label.toLowerCase()}. `}
            {question.why}
          </p>
          <div className="inference-grid">
            <section>
              <span>What it could establish</span>
              <p>{question.can}</p>
            </section>
            <section>
              <span>What it cannot establish alone</span>
              <p>{question.cannot}</p>
            </section>
          </div>
          <div className="followup">
            <strong>A question for the scientist</strong>
            <p>“{question.followup}”</p>
          </div>
        </div>
      )}
      <ModelNote>
        These scenarios are original educational examples, not study recommendations for a
        particular patient or a statement of current service availability. Multiple approaches can
        contribute to a real project; the highlighted choice isolates the main information need.
      </ModelNote>
    </div>
  );
}
