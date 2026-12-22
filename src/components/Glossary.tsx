import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { glossary } from '../content/glossary';

export default function Glossary({
  onClose,
  navigate,
}: {
  onClose: () => void;
  navigate: (route: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [search, setSearch] = useState('');
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);
  const entries = glossary.filter((g) =>
    `${g.term} ${g.definition}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <dialog
      ref={ref}
      className="glossary-dialog"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby="glossary-title"
    >
      <div className="glossary-header">
        <div>
          <p className="eyebrow">Keep your curiosity moving</p>
          <h2 id="glossary-title">A little field dictionary.</h2>
        </div>
        <button className="icon-button" onClick={onClose} aria-label="Close glossary">
          <X size={21} />
        </button>
      </div>
      <label className="glossary-search">
        <Search size={18} />
        <input
          autoFocus
          aria-label="Search glossary"
          placeholder="Find a word, from antigen to V(D)J…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div className="glossary-results">
        <p className="small-copy" aria-live="polite">
          {entries.length} terms
        </p>
        {entries.map((g) => (
          <article key={g.term}>
            <h3>{g.term}</h3>
            <p>{g.definition}</p>
            <button
              className="text-button"
              onClick={() => {
                onClose();
                navigate(`module/${g.module}/learn`);
              }}
            >
              Explore the lesson
              <ArrowUpRight size={13} />
            </button>
          </article>
        ))}
        {!entries.length && (
          <p className="empty-state">
            No matching terms. Try a broader word, such as “cell” or “sequence.”
          </p>
        )}
      </div>
    </dialog>
  );
}
