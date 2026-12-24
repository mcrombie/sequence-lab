import { lazy, Suspense, useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Clock3,
  Dna,
  Download,
  ExternalLink,
  FlaskConical,
  Home,
  MapPin,
  Menu,
  PanelLeftClose,
  Sparkles,
} from 'lucide-react';
import { modules } from './content/curriculum';
import type { CourseModule } from './content/curriculum';
import { ConceptDiagram, Helix, ModuleArt, moduleIcons } from './components/Visuals';
import { Detail, Quiz, SourceLinks, SourcesPage } from './components/Shared';
import Glossary from './components/Glossary';
import ProgressDialog from './components/ProgressDialog';
import VisitGuide from './components/VisitGuide';
import { initialProgress, parseRoute, readProgress, storageKey } from './state';
import type { Progress } from './state';
import type { ModuleTab } from './state';
import { guideSteps } from './learning/dna';

const DNAWorkbench = lazy(() => import('./experiments/DNAWorkbench'));
const DnaWalkthrough = lazy(() => import('./learning/DnaWalkthrough'));
const labs = [
  lazy(() => import('./experiments/ImmunePopulation')),
  lazy(() => import('./experiments/ReceptorBuilder')),
  lazy(() => import('./experiments/SequencingPipeline')),
  lazy(() => import('./experiments/RepertoireExplorer')),
  lazy(() => import('./experiments/ResearchProject')),
];
type Navigation = (route: string) => void;
const quickMinutes = [4, 4, 6, 5, 6, 5];

function HomePage({
  progress,
  navigate,
  start,
}: {
  progress: Progress;
  navigate: Navigation;
  start: (itinerary: 'quick' | 'full') => void;
}) {
  const hasProgress =
    !!progress.resume || progress.lessons.length > 0 || progress.completed.length > 0;
  const resumePath = progress.resume
    ? `module/${progress.resume.module}/${progress.resume.tab}`
    : `module/${progress.last}/learn`;
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="live-dot" />A FIELD GUIDE TO YOUR IMMUNE SYSTEM
          </p>
          <h1>
            Small sequences.
            <br />
            <em>Extraordinary stories.</em>
          </h1>
          <p>
            From the letters of DNA to the diversity of the immune repertoire. Learn the biology,
            run the experiments, and see what the data can tell you.
          </p>
          <div className="hero-actions">
            <button
              className="button primary"
              onClick={() => (hasProgress ? navigate(resumePath) : start('full'))}
            >
              {hasProgress ? 'Continue your journey' : 'Begin your journey'}
              <ArrowRight size={17} />
            </button>
            <span>No biology background needed</span>
          </div>
          {progress.resume?.module === 'dna' && progress.resume.tab === 'learn' && (
            <div className="home-recap">
              <strong>
                {progress.dnaGuide.finished
                  ? 'DNA walkthrough completed'
                  : `Your place: ${guideSteps[progress.dnaGuide.step].label}`}
              </strong>
              <p>
                {progress.dnaGuide.finished
                  ? guideSteps[5].recap
                  : progress.dnaGuide.step > 0
                    ? guideSteps[progress.dnaGuide.step - 1].recap
                    : 'A small example, one step at a time. Continue whenever you are ready.'}
              </p>
              {progress.dnaGuide.confidence === 'revisit' && (
                <small>You marked this idea for another look.</small>
              )}
            </div>
          )}
          <div className="hero-meta">
            <span>
              <BookOpen size={14} />6 connected modules
            </span>
            <span>
              <FlaskConical size={14} />6 hands-on experiments
            </span>
          </div>
        </div>
        <div className="hero-science">
          <div className="hero-plate-heading">
            <span>FIG. 01</span>
            <span>THE DNA DOUBLE HELIX</span>
          </div>
          <div className="hero-helix-stage">
            <Helix dark />
          </div>
          <div className="hero-plate-key" role="group" aria-label="Complementary DNA base pairs">
            <span>
              <b className="base-a">A</b>
              <i>↔</i>
              <b className="base-t">T</b>
            </span>
            <span>
              <b className="base-c">C</b>
              <i>↔</i>
              <b className="base-g">G</b>
            </span>
          </div>
          <p className="hero-plate-caption">Two strands. Complementary pairs.</p>
          <small className="hero-plate-note">Illustrated structure · not to scale</small>
        </div>
      </section>
      <section className="learning-path" id="learning-path">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Follow the thread</p>
            <h2>Your path through Sequence Lab</h2>
          </div>
          <span className="muted">Start at the beginning. Explore at your own pace.</span>
        </div>
        <div className="module-grid">
          {modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <button
                className={`module-card tone-${m.color}`}
                key={m.id}
                onClick={() => navigate(`module/${m.id}/learn`)}
              >
                <div className="card-top">
                  <span className="module-number">MODULE {m.number}</span>
                  <span className="card-duration">
                    {progress.completed.includes(m.id) ? (
                      <>
                        <Check size={13} />
                        Completed
                      </>
                    ) : (
                      <>
                        <Clock3 size={12} />
                        {m.minutes} min
                      </>
                    )}
                  </span>
                </div>
                <ModuleArt index={i} />
                <div className="card-content">
                  <h3>{m.title}</h3>
                  <p>{m.description}</p>
                  <div className="card-bottom">
                    <span>
                      <Icon size={14} />
                      {m.experiment}
                    </span>
                    <ArrowUpRight size={17} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
      <section className="itineraries">
        <div>
          <p className="eyebrow">Make room for a little discovery</p>
          <h2>Two ways to spend your time.</h2>
          <p>Every module stays open. Pick the route that fits your visit.</p>
        </div>
        <button className="itinerary-card" onClick={() => start('quick')}>
          <Clock3 size={19} />
          <span>
            <strong>The 30-minute orientation</strong>
            <small>
              One key idea and one experiment per module, with a focus on the company visit.
            </small>
          </span>
          <ArrowRight size={17} />
        </button>
        <button className="itinerary-card" onClick={() => start('full')}>
          <BookOpen size={19} />
          <span>
            <strong>A little each day</strong>
            <small>
              Begin with a coached DNA walkthrough. Pause, return, and explore at your own pace.
            </small>
          </span>
          <ArrowRight size={17} />
        </button>
      </section>
      <section className="visit-banner">
        <div className="visit-icon">
          <MapPin size={26} />
        </div>
        <div>
          <p className="eyebrow">From this lab to a real one</p>
          <h2>Preparing to visit iRepertoire?</h2>
          <p>Take a clear mental picture, a pocket glossary, and ten thoughtful questions.</p>
        </div>
        <button className="button secondary" onClick={() => navigate('visit')}>
          Open your field notes
          <ArrowUpRight size={16} />
        </button>
      </section>
    </>
  );
}
function ExplorePage({ navigate }: { navigate: Navigation }) {
  return (
    <>
      <p className="eyebrow">Free exploration</p>
      <h1>Pick a lab bench.</h1>
      <p className="page-intro">
        Follow a question, turn a dial, and see what changes. Every experiment is open, and each has
        a lesson nearby when you need it.
      </p>
      <div className="module-grid">
        {modules.map((m, i) => (
          <button
            className={`module-card tone-${m.color}`}
            key={m.id}
            onClick={() => navigate(`module/${m.id}/experiment`)}
          >
            <div className="card-top">
              <span className="module-number">EXPERIMENT {m.number}</span>
              <ArrowUpRight size={18} />
            </div>
            <ModuleArt index={i} />
            <div className="card-content">
              <h3>{m.experiment}</h3>
              <p>{m.challenge}</p>
              <div className="card-bottom">
                <span>Open experiment</span>
                <ArrowRight size={17} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </>
  );
}
function Lessons({
  module,
  progress,
  mark,
  navigate,
  setProgress,
}: {
  module: CourseModule;
  progress: Progress;
  mark: (id: string) => void;
  navigate: Navigation;
  setProgress: Dispatch<SetStateAction<Progress>>;
}) {
  const active = progress.lessonPositions[module.id] ?? 0;
  const setActive = (index: number) =>
    setProgress((p) => ({ ...p, lessonPositions: { ...p.lessonPositions, [module.id]: index } }));
  const lesson = module.lessons[active];
  const readNext = () => {
    mark(`${module.id}:${active}`);
    if (active < module.lessons.length - 1) setActive(active + 1);
    else navigate(`module/${module.id}/experiment`);
  };
  return (
    <div className="lesson-layout">
      <nav className="lesson-nav" aria-label="Short lessons">
        <p className="eyebrow">In this module</p>
        {module.lessons.map((l, i) => (
          <button
            key={l.title}
            className={active === i ? 'active' : ''}
            onClick={() => setActive(i)}
            aria-current={active === i ? 'step' : undefined}
          >
            <span>
              {progress.lessons.includes(`${module.id}:${i}`) ? (
                <Check size={13} />
              ) : (
                String(i + 1).padStart(2, '0')
              )}
            </span>
            {l.title}
          </button>
        ))}
        <div className="lesson-lab-note">
          <FlaskConical size={20} />
          <strong>Put it into practice</strong>
          <p>{module.experiment}</p>
          <button
            className="text-button"
            onClick={() => navigate(`module/${module.id}/experiment`)}
          >
            Go to the experiment
            <ArrowRight size={14} />
          </button>
        </div>
      </nav>
      <article className="lesson-content">
        <p className="eyebrow">
          Lesson {active + 1} of {module.lessons.length} · Pause whenever you like
        </p>
        <h2>{lesson.title}</h2>
        {lesson.paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <ConceptDiagram module={module.id} />
        <div className="takeaway">
          <span>The idea to keep</span>
          <p>{lesson.takeaway}</p>
        </div>
        <Detail>{lesson.detail}</Detail>
        <SourceLinks ids={lesson.sources} />
        <div className="lesson-next">
          <span>
            {progress.lessons.includes(`${module.id}:${active}`) ? (
              <>
                <Check size={14} />
                You’ve read this lesson
              </>
            ) : (
              'Make a mental note, then keep going.'
            )}
          </span>
          <button className="button primary" onClick={readNext}>
            {active < module.lessons.length - 1
              ? 'Mark read & next lesson'
              : 'Mark read & open experiment'}
            <ArrowRight size={15} />
          </button>
        </div>
      </article>
    </div>
  );
}
function ModulePage({
  module,
  tab,
  progress,
  navigate,
  mark,
  complete,
  setProgress,
}: {
  module: CourseModule;
  tab: string;
  progress: Progress;
  navigate: Navigation;
  mark: (id: string) => void;
  complete: (id: string) => void;
  setProgress: Dispatch<SetStateAction<Progress>>;
}) {
  const index = modules.indexOf(module);
  const Lab = labs[index - 1];
  const isDna = module.id === 'dna';
  const isWalkthrough = isDna && tab === 'learn';
  const Icon = moduleIcons[index];
  return (
    <>
      <div className="breadcrumb">
        <button onClick={() => navigate(progress.mode === 'explore' ? 'explore' : '')}>
          Sequence Lab
        </button>
        <ChevronRight size={13} />
        <span>Module {module.number}</span>
      </div>
      <div className={`module-heading tone-${module.color}`}>
        <div className="module-heading-icon">
          <Icon size={27} />
        </div>
        <div>
          <p className="eyebrow">
            MODULE {module.number} / {module.subtitle}
          </p>
          <h1>{module.title}</h1>
          <p>
            {isWalkthrough
              ? 'Follow one small example. One idea, one action, one step at a time.'
              : module.description}
          </p>
        </div>
        <span className="duration-badge">
          <Clock3 size={14} />
          {isDna
            ? 'At your pace'
            : `${progress.itinerary === 'quick' ? quickMinutes[index] : module.minutes} min${progress.itinerary === 'quick' ? ' · quick path' : ''}`}
        </span>
      </div>
      {!isDna && progress.mode === 'guided' && progress.itinerary === 'quick' && (
        <div className="quick-path-note">
          <Sparkles size={17} />
          <p>
            <strong>Your 30-minute path:</strong> keep these ideas in mind—
            {module.summary.slice(0, 2).join(' ')} Try the experiment, then move to the next module.
            The full lessons are here whenever you want more.
          </p>
          <button
            className="text-button"
            onClick={() => navigate(`module/${module.id}/experiment`)}
          >
            Try it
            <ArrowRight size={14} />
          </button>
        </div>
      )}
      <nav className="module-tabs" aria-label="Module sections">
        {[
          { id: 'learn', label: isDna ? 'Guided walkthrough' : 'Learn the idea', icon: BookOpen },
          {
            id: 'experiment',
            label: isDna ? 'Open workbench' : 'Try the experiment',
            icon: FlaskConical,
          },
          { id: 'review', label: 'Reflect & review', icon: Check },
        ].map((t) => (
          <button
            key={t.id}
            className={tab === t.id ? 'active' : ''}
            aria-current={tab === t.id ? 'page' : undefined}
            onClick={() => navigate(`module/${module.id}/${t.id}`)}
          >
            <t.icon size={16} />
            {t.label}
          </button>
        ))}
      </nav>
      {isWalkthrough && (
        <Suspense fallback={<p className="loading">Opening your walkthrough…</p>}>
          <DnaWalkthrough
            state={progress.dnaGuide}
            onChange={(patch) =>
              setProgress((p) => ({ ...p, dnaGuide: { ...p.dnaGuide, ...patch } }))
            }
            navigate={navigate}
          />
        </Suspense>
      )}
      {isDna && tab === 'notes' && (
        <div className="dna-notes-heading">
          <p>Full lessons · Return to your walkthrough whenever you like.</p>
          <button className="button secondary" onClick={() => navigate('module/dna/learn')}>
            Back to the walkthrough
            <ArrowRight size={15} />
          </button>
        </div>
      )}
      {((tab === 'learn' && !isDna) || (tab === 'notes' && isDna)) && (
        <Lessons
          key={module.id}
          module={module}
          progress={progress}
          navigate={navigate}
          mark={mark}
          setProgress={setProgress}
        />
      )}
      {tab === 'experiment' && (
        <>
          <div className="experiment-prompt">
            <span>YOUR MISSION</span>
            <p>{module.challenge}</p>
          </div>
          <Suspense fallback={<p className="loading">Setting up the lab bench…</p>}>
            {isDna ? (
              <DNAWorkbench
                state={progress.dnaWorkbench}
                onChange={(patch) =>
                  setProgress((p) => ({ ...p, dnaWorkbench: { ...p.dnaWorkbench, ...patch } }))
                }
              />
            ) : (
              <Lab />
            )}
          </Suspense>
          <div className="lab-next">
            <button
              className="button primary"
              onClick={() => navigate(`module/${module.id}/review`)}
            >
              Pause and reflect
              <ArrowRight size={16} />
            </button>
          </div>
        </>
      )}
      {tab === 'review' && (
        <>
          <section className="module-summary">
            <p className="eyebrow">The ideas to take with you</p>
            <h2>You’ve followed another part of the story.</h2>
            <ul>
              {module.summary.map((s) => (
                <li key={s}>
                  <Check size={16} />
                  {s}
                </li>
              ))}
            </ul>
          </section>
          <Quiz key={module.id} id={module.id} questions={module.questions} />
        </>
      )}
      {!isWalkthrough && (
        <footer className="module-footer">
          <button
            className={`button ${progress.completed.includes(module.id) ? 'complete-button' : 'secondary'}`}
            onClick={() => complete(module.id)}
          >
            <Check size={16} />
            {progress.completed.includes(module.id)
              ? 'Module marked complete'
              : 'Mark module complete'}
          </button>
          <span className="small-copy">Move on whenever you’re ready.</span>
          <button
            className="button primary"
            onClick={() => navigate(index < 5 ? `module/${modules[index + 1].id}/learn` : 'visit')}
          >
            {index < 5 ? `Next: ${modules[index + 1].short}` : 'Prepare for your visit'}
            <ArrowRight size={16} />
          </button>
        </footer>
      )}
    </>
  );
}

export default function App() {
  const [hash, setHash] = useState(() => window.location.hash);
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      return readProgress(window.localStorage);
    } catch {
      return { ...initialProgress };
    }
  });
  const [saved, setSaved] = useState(true);
  const [glossary, setGlossary] = useState(false);
  const [showProgress, setShowProgress] = useState(false);
  const [menu, setMenu] = useState(false);
  const route = parseRoute(hash);
  useEffect(() => {
    const change = () => setHash(window.location.hash);
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(progress));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }, [progress]);
  useEffect(() => {
    const m = modules.find((m) => m.id === route.module);
    document.title = m
      ? `${m.title} · Sequence Lab`
      : 'Sequence Lab · From DNA to the Immune Repertoire';
  }, [route.module]);
  useEffect(() => {
    if (route.page !== 'module') return;
    setProgress((p) =>
      p.resume?.module === route.module && p.resume.tab === route.tab
        ? p
        : {
            ...p,
            last: route.module,
            resume: { module: route.module, tab: route.tab as ModuleTab },
          },
    );
  }, [route.page, route.module, route.tab]);
  const navigate: Navigation = (path) => {
    window.location.hash = `/${path}`;
    setHash(`#/${path}`);
    setMenu(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const start = (itinerary: 'quick' | 'full') => {
    setProgress((p) => ({ ...p, mode: 'guided', itinerary }));
    navigate('module/dna/learn');
  };
  const mark = (id: string) =>
    setProgress((p) => ({
      ...p,
      lessons: p.lessons.includes(id) ? p.lessons : [...p.lessons, id],
    }));
  const complete = (id: string) =>
    setProgress((p) => ({
      ...p,
      completed: p.completed.includes(id) ? p.completed : [...p.completed, id],
    }));
  const current = modules.find((m) => m.id === route.module);
  return (
    <div className="app-shell">
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        Skip to content
      </a>
      <aside className={`sidebar ${menu ? 'mobile-open' : ''}`}>
        <button className="brand" onClick={() => navigate('')} aria-label="Sequence Lab home">
          <span className="brand-mark">
            <Dna size={26} />
          </span>
          <span>
            sequence<span className="brand-light">lab</span>
            <small>FROM DNA TO DISCOVERY</small>
          </span>
        </button>
        <button
          className="mobile-close icon-button"
          aria-label="Close navigation"
          onClick={() => setMenu(false)}
        >
          <PanelLeftClose size={20} />
        </button>
        <div className="mode-switch" aria-label="Learning mode">
          <button
            className={progress.mode === 'guided' ? 'active' : ''}
            onClick={() => {
              setProgress((p) => ({ ...p, mode: 'guided' }));
              navigate('');
            }}
          >
            Guided path
          </button>
          <button
            className={progress.mode === 'explore' ? 'active' : ''}
            onClick={() => {
              setProgress((p) => ({ ...p, mode: 'explore' }));
              navigate('explore');
            }}
          >
            Explore freely
          </button>
        </div>
        <nav className="main-navigation" aria-label="Main navigation">
          <button
            className={`nav-overview ${route.page === 'home' || route.page === 'explore' ? 'active' : ''}`}
            onClick={() => navigate(progress.mode === 'guided' ? '' : 'explore')}
          >
            <Home size={17} />
            {progress.mode === 'guided' ? 'The big picture' : 'All experiments'}
          </button>
          <p className="nav-section-label">YOUR LEARNING JOURNEY</p>
          {modules.map((m, i) => {
            const Icon = moduleIcons[i];
            return (
              <button
                key={m.id}
                className={`module-nav-item ${current?.id === m.id ? 'active' : ''}`}
                aria-current={current?.id === m.id ? 'page' : undefined}
                onClick={() =>
                  navigate(`module/${m.id}/${progress.mode === 'explore' ? 'experiment' : 'learn'}`)
                }
              >
                <span className="nav-module-icon">
                  <Icon size={17} />
                </span>
                <span>
                  <small>{m.number}</small>
                  {m.short}
                </span>
                {progress.completed.includes(m.id) && <Check className="nav-check" size={14} />}
              </button>
            );
          })}
          <div className="nav-divider" />
          <button
            className={`nav-overview ${route.page === 'visit' ? 'active' : ''}`}
            onClick={() => navigate('visit')}
          >
            <MapPin size={17} />
            Prepare for your visit
            <ArrowUpRight size={13} />
          </button>
          <button
            className={`nav-overview ${route.page === 'sources' ? 'active' : ''}`}
            onClick={() => navigate('sources')}
          >
            <BookOpen size={17} />
            The reference shelf
          </button>
        </nav>
        <div className="sidebar-bottom">
          <div className="progress-heading">
            <span>A little progress, every day</span>
            <b>{progress.completed.length}/6</b>
          </div>
          <div className="progress-track">
            <i style={{ width: `${(progress.completed.length / 6) * 100}%` }} />
          </div>
          <p>
            {saved
              ? 'Your progress stays in this app. Use Progress to keep a backup.'
              : 'Local storage is unavailable. Export a backup to keep your progress.'}
          </p>
          <div className="sidebar-note">
            <span>INDEPENDENT BY DESIGN</span>
            <p>
              A place to learn, explore,
              <br />
              and ask better questions.
            </p>
          </div>
        </div>
      </aside>
      {menu && (
        <button className="menu-backdrop" aria-label="Close menu" onClick={() => setMenu(false)} />
      )}
      <div className="main-shell">
        <header className="topbar">
          <div>
            <button
              className="mobile-menu icon-button"
              aria-label="Open navigation"
              onClick={() => setMenu(true)}
            >
              <Menu size={21} />
            </button>
            <span className="topbar-title">FROM DNA TO THE IMMUNE REPERTOIRE</span>
          </div>
          <div className="topbar-actions">
            <span className="saved-indicator">
              <i />
              {saved ? 'Progress saved locally' : 'Session progress only'}
            </span>
            <button className="glossary-button" onClick={() => setShowProgress(true)}>
              <Download size={16} />
              Progress
            </button>
            <button className="glossary-button" onClick={() => setGlossary(true)}>
              <BookOpen size={16} />
              Glossary
            </button>
          </div>
        </header>
        <main id="main-content" tabIndex={-1} className={`main-content page-${route.page}`}>
          {route.page === 'home' && (
            <HomePage progress={progress} navigate={navigate} start={start} />
          )}
          {route.page === 'explore' && <ExplorePage navigate={navigate} />}
          {current && (
            <ModulePage
              key={current.id}
              module={current}
              tab={route.tab}
              progress={progress}
              navigate={navigate}
              mark={mark}
              complete={complete}
              setProgress={setProgress}
            />
          )}
          {route.page === 'sources' && <SourcesPage />}
          {route.page === 'visit' && <VisitGuide openGlossary={() => setGlossary(true)} />}
          <footer className="site-footer">
            <span>
              <Dna size={15} />
              Sequence Lab
            </span>
            <p>Synthetic data. Real scientific curiosity.</p>
            <button onClick={() => navigate('sources')}>
              Sources & model notes
              <ExternalLink size={12} />
            </button>
            <small>
              Independent educational project · Not affiliated with or endorsed by iRepertoire.
            </small>
          </footer>
        </main>
      </div>
      {glossary && <Glossary onClose={() => setGlossary(false)} navigate={navigate} />}
      {showProgress && (
        <ProgressDialog
          progress={progress}
          saved={saved}
          onClose={() => setShowProgress(false)}
          onImport={(restored) => {
            setProgress(restored);
            navigate('');
          }}
        />
      )}
      <button
        className="mobile-glossary"
        aria-label="Open glossary"
        onClick={() => setGlossary(true)}
      >
        <BookOpen size={20} />
      </button>
    </div>
  );
}
