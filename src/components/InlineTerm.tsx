import { useId, useState } from 'react';
import type { ReactNode } from 'react';

const definitions = {
  DNA: 'A molecule that stores genetic information in the order of its bases. A, C, G, and T are the four letters used to describe that order.',
  base: 'One of the chemical units represented by a sequence letter. DNA uses A, C, G, and T; RNA uses A, C, G, and U.',
  RNA: 'A molecule made using DNA as a template. A protein-coding RNA message can be read to build an amino-acid chain.',
  codon:
    'A group of three bases in the RNA message. In the standard genetic code, it specifies an amino acid or a stop signal.',
  'amino acid': 'One building block of a protein. Amino acids link together into a chain.',
  peptide:
    'A short chain of amino acids. Our diagram shows the order of the building blocks, not a folded protein.',
  mutation:
    'A change in a DNA sequence. Its effects depend on what changed and the biological context.',
  receptor:
    'A molecule that recognizes or responds to another molecule. Here we are interested in the varied recognition proteins of B and T cells.',
} as const;

/** A keyboard-operable definition that stays beside the word, without a modal. */
export default function InlineTerm({
  term,
  children,
}: {
  term: keyof typeof definitions;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <span className="inline-term">
      <button
        type="button"
        className="term-trigger"
        aria-expanded={open}
        aria-controls={id}
        aria-label={`Define ${term}`}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setOpen(false);
        }}
      >
        {children ?? term}
      </button>
      <span id={id} className="term-definition" hidden={!open}>
        <strong>{term}:</strong> {definitions[term]}
      </span>
    </span>
  );
}
