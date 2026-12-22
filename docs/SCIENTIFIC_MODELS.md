# Scientific model conventions

All examples are synthetic. The app distinguishes a mechanism supported by established biology from the smaller algorithm used to teach it. Source links live in `src/content/sources.ts` and in each lesson's “Read further” section. Company descriptions were reviewed on 2026-12-21.

## Sequence workbench

The beginner walkthrough uses a separate 12-base synthetic coding fragment, `ATGGAATCTTAA`. In the standard genetic code it translates to methionine, glutamate, and serine, then stops at TAA. Editing base 6 from A to G changes GAA to GAG and preserves glutamate. Editing that same original A to C gives GAC and replaces glutamate with aspartate. Both edits are compared against the original fragment. The chain and change count are computed with the same translation functions as the full workbench.

The walkthrough shows information flow, not a physical conversion of DNA into RNA: RNA is newly synthesized using the complementary template. Its simplified cell drawing is a context diagram, not a scale model. The three-amino-acid peptide is not a complete protein or receptor, and the diagrams do not predict folding or biological function. The reading frame and stop rule are fixed; the full workbench makes those controls available. NIH MedlinePlus and the NHGRI genetic-code table are linked beside the walkthrough.

Input is coding DNA in the 5′→3′ direction, with whitespace removed and letters capitalized. Invalid bases produce an error instead of being silently discarded. The complementary strand is displayed 3′→5′; its reverse complement is available in the conventional 5′→3′ orientation. Coding-strand transcription replaces T with U.

The complete 64-codon standard nuclear code is used. Translation starts at the selected frame offset, not at a predicted start site, and stops at the first stop codon. Later codons remain visible but are marked “after stop.” Incomplete terminal codons are reported and omitted from the peptide. A frame that does not start at the starter's AUG is labeled as a fragment translation.

Mutation explanations compare against the starter in the same selected frame. A nonzero net length change modulo three changes downstream grouping. A change of a multiple of three retains the downstream frame, though peptide length and stop position can change. An unchanged translated peptide can reflect a synonymous change or a change beyond the translated portion. This is not clinical variant interpretation.

## Receptor fragments

V and J libraries have three invented fragments each. D has three fragments and is present only for IGH, TRB, and TRD. TRA, TRG, IGK, and IGL use VJ. The 27 and 9 combination counts apply solely to these example libraries.

Terminal trimming affects the V end, D start, and J start. User-supplied N additions enter the V–D and D–J joins, or the single V–J join. Removing D also removes its trimming and the second N addition from the result. The simplified model does not implement two-sided D trimming or multiple D segments.

The illustrative junction begins at the designed V cysteine neighborhood and ends toward the designed J F/W anchor. With trimming or frame changes, this highlight remains a positional teaching guide. It is not an IMGT CDR3 annotation. According to [AIRR's definition clarification](https://docs.airr-community.org/en/latest/datarep/rearrangements.html#junction-versus-cdr3), junction includes the conserved anchors while CDR3 excludes them.

## Reads and molecules

The source contains 6, 4, and 2 original molecules for references R1, R2, and R3, respectively. Molecules have unique fixed six-base synthetic UMIs and one sample label. Uniform molecule sampling is modified by a user-selected weight for R1, illustrating amplification distortion without simulating PCR chemistry.

Read choices and sequencing substitutions use separate deterministic random streams initialized from the documented seed. More reads can resample the same molecule. An error substitutes a different nucleotide; it cannot accidentally leave the original base unchanged.

Each base gets Q10 or Q35, with overlapping confidence distributions for correct and erroneous calls. These scores are intentionally not a calibrated sequencer model. Filtering uses the sum of `10^(−Q/10)` across bases, not the hidden actual error count. A threshold of zero removes every read in this model.

FASTQ has one quality character per sequence base, encoded as Q+33. The simulation provides truth labels only to demonstrate why filtering is imperfect; those truth labels are not inputs to the filtering or consensus algorithms.

UMI grouping uses sample + UMI. Consensus is an unweighted per-position majority vote, with N for ties. It does not use hidden template identity. Groups are molecule estimates under these assumptions, not cell counts.

## Alignment and assignment

Needleman–Wunsch global alignment uses +2 for matches, −1 for mismatches, and −2 per gap. Ties are deterministic: diagonal, then a gap in the query, then a gap in the reference. N is not treated as a known match to A/C/G/T.

The largest whole-reference score selects the closest synthetic reference; tied best scores are flagged. Displayed V/D/J names come from that chosen example, rather than being independently assigned. This always has a “closest” candidate even when the sequence is poor, which is why the interface explicitly avoids interpreting a best score as correctness.

## Repertoire statistics

Eight clones have fixed identities and invented V/J labels and anchor-inclusive peptides. A is the baseline population; users change B. All frequencies within a sample use its own total.

For positive counts `n_i`, total `N`, and frequencies `p_i = n_i/N`:

- Observed richness `S` is the number of positive-count clones.
- Shannon entropy `H = −Σ p_i ln(p_i)` uses natural logarithms (nats).
- Effective clone count is `exp(H)` when observations exist.
- Clonality is `1 − H/ln(S)` for `S > 1`, 1 for a single observed clone, and 0 as an explicitly labeled empty-state convention.
- An empty sample has zero total, richness, entropy, effective count, and displayed clonality. It is not interpreted as a biological measurement.

V/J and length histograms are weighted by the currently displayed counts. In population mode these are known synthetic cells. In sampling mode they are reads drawn with replacement, with equal weight per cell. A and B use separate documented seeds. The simulation does not combine expression differences and amplification bias with this sampling model; those are taught separately.

For the example peptides, junction length includes C/F anchors and strict CDR3 length is junction length minus two. The plot's title and captions make that convention explicit.

## Interpreting the company descriptions

Official pages are evidence for what the company says its products do. They are not independent proof of universal sensitivity, absence of bias, diagnostic validity, or error-free results. The app describes public principles, sample choices, and information needs without implementing proprietary methods or reproducing proprietary diagrams.

RepSeq and RepSeq+ are taught as expressed-repertoire services based on arm-PCR and dam-PCR, respectively. RepSeq IQ is distinguished as a gDNA assay with quantitative controls. iPair is used to explain physical single-cell identity and paired-chain information. A proposed specificity, lineage, vaccine effect, or clinical association still requires appropriate additional evidence.
