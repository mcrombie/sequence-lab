export type Lesson = {
  title: string;
  paragraphs: string[];
  takeaway: string;
  detail: string;
  sources: string[];
};
export type Question = { prompt: string; options: string[]; answer: number; explanation: string };
export type CourseModule = {
  id: string;
  number: string;
  title: string;
  short: string;
  subtitle: string;
  description: string;
  experiment: string;
  minutes: number;
  color: string;
  lessons: Lesson[];
  questions: Question[];
  summary: string[];
  challenge: string;
};
export const modules: CourseModule[] = [
  {
    id: 'dna',
    number: '01',
    title: 'The language of life',
    short: 'DNA fundamentals',
    subtitle: 'From four letters to a living system',
    description:
      'Meet DNA, follow a gene into a protein, and discover what happens when a letter changes.',
    experiment: 'DNA Workbench',
    minutes: 25,
    color: 'sage',
    lessons: [
      {
        title: 'A cell is a working world',
        paragraphs: [
          'A cell is a small, organized living system. Most human cells hold their main DNA collection in a nucleus. Long DNA molecules, packaged with proteins, form chromosomes. A genome is the complete genetic collection; a gene is a region used to produce a functional RNA or, through RNA, a protein.',
          'Think of zooming inward: body → cell → nucleus → chromosome → DNA → gene. A gene is part of a chromosome, not a separate object floating beside it. Different cell types use different parts of much the same inherited instruction set.',
        ],
        takeaway: 'A genome is a collection; a gene is a usable region within it.',
        detail:
          'Mature human red blood cells have no nucleus, and mitochondria have their own small genome. The familiar 23 chromosome pairs describe typical diploid human cells, not every cell in every situation. Immune receptor rearrangement will introduce another important exception to “the same DNA.”',
        sources: ['genes'],
      },
      {
        title: 'Two strands, four bases',
        paragraphs: [
          'A DNA strand is a chain of nucleotides with bases called adenine (A), thymine (T), cytosine (C), and guanine (G). The sequence records their order. In a DNA double helix, A pairs with T and C pairs with G.',
          'The strands run in opposite chemical directions, labeled 5′ and 3′. If one is 5′–ATGC–3′, the partner below it is 3′–TACG–5′. To report that partner in the usual 5′→3′ direction, reverse it: GCAT. That is the reverse complement.',
        ],
        takeaway: 'Complementary strands pair base by base and run in opposite directions.',
        detail:
          'During replication, the strands separate and each templates a new complementary strand. Each resulting double helix contains one old strand and one new strand. Polymerases synthesize DNA in the 5′→3′ direction; the two sides of a replication fork therefore require different arrangements of synthesis.',
        sources: ['dna'],
      },
      {
        title: 'A gene becomes a message',
        paragraphs: [
          'Transcription makes an RNA copy using one DNA strand as a template. RNA uses U, uracil, in place of T. Our workbench accepts the coding DNA strand written 5′→3′: its RNA counterpart has the same letter order with U replacing T. The template strand is the complementary one.',
          'Sequence and expression answer different questions. Sequence asks “what letters are here?” Expression asks “how much of this gene’s product is being made?” Two cells can share a gene sequence while making very different amounts of its RNA.',
        ],
        takeaway:
          'RNA abundance is influenced by activity, not just by how many cells carry a gene.',
        detail:
          'Human protein-coding transcripts usually undergo processing, including removal of introns by splicing. The workbench starts with an already joined coding fragment and does not model promoters, splicing, RNA stability, or translation efficiency. Some genes produce functional RNA rather than protein.',
        sources: ['rna'],
      },
      {
        title: 'Read in threes, build a protein',
        paragraphs: [
          'A ribosome reads an RNA message in groups of three bases called codons. Each codon specifies an amino acid or a stop signal. AUG usually supplies the starting methionine. Amino acids link into a chain, which can fold into a three-dimensional protein.',
          'The starting position establishes the reading frame. AUG GCU UCU means something different from UGG CUU CUG. The workbench lets you move that frame, but a cell does not arbitrarily choose a frame from a menu: initiation depends on biological signals.',
        ],
        takeaway:
          'A nucleotide sequence describes an amino-acid chain; the chain’s chemistry helps determine its function.',
        detail:
          'We use the standard nuclear genetic code. Multiple codons can specify the same amino acid. UAA, UAG, and UGA are stop codons in this code. Alternative codes and recoding exist. The peptide beads show order, not a predicted protein structure.',
        sources: ['protein'],
      },
      {
        title: 'When the letters change',
        paragraphs: [
          'A substitution changes a base. It may preserve the amino acid, change it, or create a stop. An insertion or deletion can shift all following codon boundaries when the number of added or removed bases is not a multiple of three.',
          'A changed peptide does not, by itself, tell us what happens to a cell or a person. Location, folding, regulation, and the biological setting matter. In the lab, sequence comparison finds changes; additional evidence establishes their effects.',
        ],
        takeaway:
          'A sequence difference is an observation. Its biological consequence needs interpretation.',
        detail:
          'Try the “Same amino acid” preset, then “Early stop,” then “One-base deletion.” Our labels compare the translated fragments in the chosen frame; they do not classify clinical variants or predict disease.',
        sources: ['genes', 'protein'],
      },
    ],
    questions: [
      {
        prompt: 'The coding strand is 5′–ATGC–3′. What is its RNA counterpart?',
        options: ['5′–UACG–3′', '5′–AUGC–3′', '5′–GCAT–3′'],
        answer: 1,
        explanation:
          'Coding DNA matches the RNA sequence except that RNA uses U instead of T. RNA is synthesized from the complementary template strand.',
      },
      {
        prompt: 'Why can deleting one base be more disruptive than changing one base?',
        options: [
          'It always destroys the chromosome.',
          'It can shift every downstream codon boundary.',
          'RNA cannot contain deletions.',
        ],
        answer: 1,
        explanation:
          'One removed base shifts the downstream reading frame. A substitution keeps the length and codon grouping intact, although it can still have a large effect.',
      },
      {
        prompt: 'Twice as many receptor RNA molecules necessarily means twice as many cells.',
        options: ['True', 'False'],
        answer: 1,
        explanation:
          'Cells can express different numbers of RNA molecules. RNA abundance, molecule abundance, and cell abundance are distinct measurements.',
      },
    ],
    summary: [
      'DNA is a paired sequence with direction.',
      'Transcription makes RNA; translation builds a peptide.',
      'Sequence identity and expression level measure different things.',
    ],
    challenge:
      'Can you change the DNA without changing the peptide? Then make a change that shifts the reading frame.',
  },
  {
    id: 'immune',
    number: '02',
    title: 'An army of individuals',
    short: 'Adaptive immunity',
    subtitle: 'Recognition, selection, and memory',
    description:
      'Explore how different B and T cells recognize targets, expand, and leave a memory.',
    experiment: 'Immune Population',
    minutes: 20,
    color: 'lavender',
    lessons: [
      {
        title: 'Two connected defenses',
        paragraphs: [
          'Innate immunity includes barriers, inflammatory signals, and cells that respond to recurring features of danger. Adaptive immunity uses B and T lymphocytes with highly varied receptors. These systems cooperate: innate signals help shape adaptive responses.',
          'Receptor diversity lets a population cover many possible targets. A single lymphocyte has a much narrower recognition range than the population as a whole. Diversity exists before an encounter; an antigen does not write the receptor that will recognize it.',
        ],
        takeaway: 'The immune system searches a diverse population of existing receptors.',
        detail:
          'This is a simplified contrast. Innate responses can also change with previous exposure. Adaptive responses require more than binding alone, including appropriate activation signals and regulation.',
        sources: ['immunity'],
      },
      {
        title: 'B cells and T cells see differently',
        paragraphs: [
          'An antigen is something recognized by an immune receptor; an epitope is the particular part it recognizes. B-cell receptors can bind accessible structures directly. Activated B-cell lineages can produce plasma cells that secrete antibodies, soluble relatives of those receptors.',
          'Conventional αβ T cells usually recognize a peptide fragment displayed by an MHC molecule on another cell. The receptor encounters the peptide and its presentation context together. Helper and cytotoxic T cells then contribute different kinds of responses.',
        ],
        takeaway:
          'Direct antigen binding and peptide–MHC recognition are different biological encounters.',
        detail:
          'CD4 T cells generally recognize peptide–MHC II; CD8 T cells generally recognize peptide–MHC I. Unconventional T cells, including many γδ T cells, have different recognition modes. The population experiment illustrates conventional αβ T cells when T-cell mode is selected.',
        sources: ['recognition', 'mhc'],
      },
      {
        title: 'Selection changes the population',
        paragraphs: [
          'When a compatible cell receives the right activation signals, it can divide. Its descendants form an expanded clone. After the response, many effector cells disappear, while some descendants persist as memory cells.',
          'A repertoire collected later may contain a larger fraction of some receptor sequences. That is a clue about population history, not proof of which antigen caused it. The population experiment assigns compatibility by hand so you can see selection, expansion, and contraction.',
        ],
        takeaway:
          'Clonal expansion changes frequencies without needing a new receptor for every daughter cell.',
        detail:
          'The simulation uses arbitrary cell counts and fixed growth rules. It omits competition, migration, cell death kinetics, affinity differences, and regulatory networks. “Memory” here is a labeled surviving subset, not a quantitative prediction of protection.',
        sources: ['immunity'],
      },
      {
        title: 'A receptor is a partnership',
        paragraphs: [
          'Most T cells use an α chain paired with a β chain. Another group uses γ paired with δ. A B-cell receptor’s immunoglobulin contains two identical heavy chains and two identical light chains; a light chain is κ or λ.',
          'Those seven chain categories—α, β, γ, δ, heavy, κ, and λ—are the seven chains often mentioned in repertoire sequencing. They are measured across a population, not all assembled into one receptor. Chain pairing influences recognition.',
        ],
        takeaway:
          'Measuring both chain types in bulk does not tell you which chains were paired in each cell.',
        detail:
          'A receptor’s full sequence, its paired chains, molecular structure, and biological context all matter. Even a paired receptor sequence does not establish antigen binding or function without appropriate evidence.',
        sources: ['recognition', 'technology'],
      },
    ],
    questions: [
      {
        prompt: 'What does a conventional αβ T-cell receptor usually recognize?',
        options: [
          'Any freely floating DNA sequence',
          'A peptide presented by an MHC molecule',
          'Only an intact antibody',
        ],
        answer: 1,
        explanation:
          'The peptide–MHC combination is the recognition surface. Presentation and additional signals matter for activation.',
      },
      {
        prompt:
          'After a clone expands, what can its higher sequencing frequency tell us on its own?',
        options: [
          'The precise antigen it recognized',
          'That its measured representation is higher',
          'That the person is protected from infection',
        ],
        answer: 1,
        explanation:
          'Higher representation can motivate a hypothesis about expansion. Sampling, expression, and assay effects must also be considered; specificity and protection need additional evidence.',
      },
      {
        prompt: 'Why is chain pairing useful?',
        options: [
          'Each chain contributes to a receptor’s recognition surface.',
          'It makes sequencing errors impossible.',
          'It proves what a receptor binds.',
        ],
        answer: 0,
        explanation:
          'The paired receptor is a more complete biological unit, but pairing alone does not prove specificity.',
      },
    ],
    summary: [
      'B and T cells recognize antigens in different ways.',
      'Selected clones can expand, contract, and form memory.',
      'A sequence is not an antigen-specificity certificate.',
    ],
    challenge:
      'Introduce an antigen, expand its compatible clone, then let the response contract. What remains different from the starting population?',
  },
  {
    id: 'vdj',
    number: '03',
    title: 'The genetic lottery',
    short: 'V(D)J recombination',
    subtitle: 'Many receptors from a finite set of parts',
    description:
      'Assemble a receptor fragment and discover why the joins are as interesting as the pieces.',
    experiment: 'Receptor Builder',
    minutes: 30,
    color: 'sand',
    lessons: [
      {
        title: 'Rearranging a cell’s own DNA',
        paragraphs: [
          'During B- and T-cell development, receptor loci undergo somatic DNA rearrangement. One variable (V) segment and one joining (J) segment are brought together; some chains also include diversity (D) segments.',
          'Choosing different inherited segments creates combinatorial diversity. This happens in developing lymphocytes, not in every cell, and it is not a change to the DNA you pass to your children.',
        ],
        takeaway: 'V(D)J recombination changes receptor DNA within a developing immune cell.',
        detail:
          'RAG proteins and DNA repair machinery act at recombination signal sequences. Segment order, orientation, and signal compatibility constrain real rearrangements. Our builder displays the coding outcome using invented short fragments; it does not reproduce DNA cutting, hairpins, repair, or locus architecture.',
        sources: ['vdj'],
      },
      {
        title: 'Which chains use D?',
        paragraphs: [
          'Heavy immunoglobulin chains, TCR β, and TCR δ use V, D, and J segments. Immunoglobulin κ and λ light chains, TCR α, and TCR γ use V and J without D.',
          'Our tiny library has three choices of each segment. That gives 3 × 3 × 3 = 27 combinations for a VDJ example or 3 × 3 = 9 for VJ, before any changes at the joins. These counts describe this library, not a human repertoire.',
        ],
        takeaway: 'The parentheses in V(D)J remind you that not every chain uses D.',
        detail:
          'TCR δ rearrangements can incorporate more than one D segment. We represent only a single D choice. Real diversity also depends on chain pairing and on which rearrangements survive developmental selection.',
        sources: ['vdj', 'diversification'],
      },
      {
        title: 'The joins create more variety',
        paragraphs: [
          'The ends of segments may lose nucleotides, and new nucleotides may be added at the junctions. This junctional diversity means two cells choosing the same V, D, and J segments can still produce different receptor sequences.',
          'Some joins disrupt the reading frame or introduce a stop codon. Not every rearrangement yields a working receptor. Move the trimming controls and add a few bases to see the consequences in the translated fragment.',
        ],
        takeaway: 'Segment choices do not uniquely determine the resulting receptor sequence.',
        detail:
          'The builder models terminal deletions and user-specified N additions. It omits P nucleotides, nucleotide addition preferences, allelic exclusion, developmental selection, and rescue rearrangements. A fragment with no stop is not automatically a productive biological receptor.',
        sources: ['diversification'],
      },
      {
        title: 'Why everyone talks about CDR3',
        paragraphs: [
          'Complementarity-determining regions, or CDRs, are variable loops that contribute to the receptor’s binding surface. Each variable domain has CDR1, CDR2, and CDR3. CDR3 spans the rearrangement junction and often carries especially informative sequence diversity.',
          'Analysts use this region to describe and compare receptors. Boundary conventions matter: AIRR’s IMGT-style junction includes conserved flanking cysteine and phenylalanine/tryptophan residues; CDR3 excludes those anchors.',
        ],
        takeaway: 'CDR3 is informative, but its name must be paired with a boundary convention.',
        detail:
          'The builder highlights a designed junction neighborhood from the example V cysteine toward the example J anchor. It is an illustration, not an annotation algorithm. Trimming or a frame change can destroy the recognizable anchor. Authentic calls require suitable germline references, alignments, and explicit conventions.',
        sources: ['airr', 'recognition'],
      },
      {
        title: 'B cells keep another kind of record',
        paragraphs: [
          'Activated B-cell lineages can accumulate point mutations in immunoglobulin variable regions through somatic hypermutation. Selection can favor descendants with improved binding in a particular response, a process contributing to affinity maturation.',
          'T-cell receptors do not normally undergo this B-cell diversification process. B-cell analysis therefore often asks both “which cells belong to a lineage?” and “how have their sequences changed?” Closely related B-cell sequences need not be identical.',
        ],
        takeaway:
          'Recombination creates the initial receptor; B-cell hypermutation can diversify descendants later.',
        detail:
          'Class-switch recombination changes the immunoglobulin heavy-chain constant region and effector role, while retaining the rearranged variable region. It is distinct from V(D)J recombination and from somatic hypermutation. Mutations alone do not prove improved affinity.',
        sources: ['diversification', 'analysis'],
      },
    ],
    questions: [
      {
        prompt: 'Which chain uses V and J without a D segment?',
        options: ['TCR β', 'Immunoglobulin heavy', 'TCR α'],
        answer: 2,
        explanation:
          'TCR α and γ, and immunoglobulin κ and λ, use VJ. TCR β and δ and immunoglobulin heavy chains use VDJ.',
      },
      {
        prompt: 'Two receptors use the same V, D, and J. Must their junction sequences match?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation:
          'Different trimming and nucleotide additions can make different junctions from the same chosen segments.',
      },
      {
        prompt:
          'A fragment has an open reading frame and no stop. Have we established a functional receptor?',
        options: [
          'Yes, that is sufficient.',
          'No, a full receptor and other biological requirements remain.',
        ],
        answer: 1,
        explanation:
          'A productive annotation and biological function depend on more than these two fragment checks. Expression, complete sequence, pairing, and selection also matter.',
      },
    ],
    summary: [
      'Chain type determines VJ versus VDJ.',
      'Junctional changes greatly extend combinatorial diversity.',
      'CDR3, junctions, and productive calls need explicit definitions.',
    ],
    challenge:
      'Make two different nucleotide junctions using the same segment choices. Switch from TCR β to TCR α and explain what disappears.',
  },
  {
    id: 'sequencing',
    number: '04',
    title: 'From sample to sequence',
    short: 'Sequencing the repertoire',
    subtitle: 'What the instrument actually measures',
    description:
      'Follow molecules through amplification, sequencing, quality filtering, and annotation.',
    experiment: 'Sequencing Pipeline',
    minutes: 30,
    color: 'blue',
    lessons: [
      {
        title: 'Choose what to collect',
        paragraphs: [
          'A study begins with a biological question and a sample: for example, blood or tissue collected at defined time points. Extraction recovers nucleic acids. Genomic DNA records rearranged loci; RNA reflects expressed receptor transcripts. Reverse transcription converts RNA into complementary DNA, or cDNA.',
          'Neither approach samples the entire immune system. Tissue, collection, input amount, and the targeted chain affect what you can observe. RNA molecule counts also depend on expression per cell.',
        ],
        takeaway: 'The sample and nucleic-acid choice define what your data can represent.',
        detail:
          'DNA-based measurements can support cell-related quantification under an appropriate assay model. Receptor copy number, multiple rearrangements, extraction efficiency, and controls still matter. Neither generic DNA read counts nor RNA read counts are automatically cell counts.',
        sources: ['workflow', 'analysis'],
      },
      {
        title: 'Make enough copies to read',
        paragraphs: [
          'PCR amplifies DNA using short primers that bind selected sequences. Multiplex PCR uses many primers so a diverse family of receptor genes can be targeted together. The resulting products are prepared as a sequencing library.',
          'Amplification can distort abundance: some templates copy more efficiently than others. More reads from a sequence can reflect more original molecules, more copies per molecule, or both. The pipeline’s amplification-bias control makes that distinction visible.',
        ],
        takeaway: 'Amplification increases material and can change its apparent proportions.',
        detail:
          'The simulation uses a weighted draw to represent amplification bias, rather than simulating PCR cycles or primer binding. It is not an implementation of arm-PCR or dam-PCR and provides no laboratory protocol.',
        sources: ['workflow', 'analysis'],
      },
      {
        title: 'Reads come with uncertainty',
        paragraphs: [
          'Next-generation sequencing produces many sequence observations called reads. Read depth is how many observations you obtain. Coverage can describe how extensively positions or target regions are represented; these terms need an explicit context in a targeted repertoire assay.',
          'FASTA stores a named sequence. FASTQ additionally stores a quality score for each base. A Phred score Q represents an estimated error probability: Q20 means 1 in 100 per base; Q30 means 1 in 1,000 per base. These are not promises that every read is correct.',
        ],
        takeaway:
          'Sequence letters are measurements, and quality scores describe confidence in individual calls.',
        detail:
          'Modern Phred+33 FASTQ encodes Q as a character whose character code is Q + 33. We filter on the sum of per-base error probabilities, called expected errors. Our synthetic confidence scores deliberately overlap between correct and wrong calls, so filtering can discard good reads and retain errors.',
        sources: ['quality'],
      },
      {
        title: 'Labels for samples and molecules',
        paragraphs: [
          'A sample barcode lets mixed reads be assigned back to a sample. A cell barcode can preserve a cell’s identity in some single-cell methods. A unique molecular identifier, or UMI, labels an original molecule before amplification so repeated copies can be recognized.',
          'Grouping reads with the same molecule label can reduce the influence of PCR duplication and support a consensus sequence. A UMI represents a tagged molecule, not automatically a cell. Multiple transcripts can come from the same cell.',
        ],
        takeaway: 'Always ask whether a label identifies a sample, a cell, or a molecule.',
        detail:
          'Here the 12 source molecules have unique, error-free UMIs and one sample label. Grouping uses sample + UMI, then majority vote at each base; ties become N. Real processing must address UMI collisions, UMI errors, variable read lengths, and grouping rules.',
        sources: ['analysis', 'dam'],
      },
      {
        title: 'Turn reads into interpretable records',
        paragraphs: [
          'Analysis commonly separates samples, checks quality, removes assay sequences, combines overlapping reads where appropriate, handles molecule groups, aligns sequences to germline references, and assigns receptor regions and gene calls. Clonotype definitions then support counting and comparison.',
          'Our small alignment demo finds the best-scoring comparison against three complete synthetic references. V, D, and J labels are inherited from the closest example. This makes the idea visible; it is not genuine germline annotation, especially for short or ambiguous D regions.',
        ],
        takeaway:
          'Annotations are interpretations of data, with references and assumptions attached.',
        detail:
          'The optional alignment tool uses global alignment with match +2, mismatch −1, and gap −2. Production tools use specialized methods and curated references. AIRR standardizes useful fields and metadata, making analysis easier to share and reproduce.',
        sources: ['airr', 'irweb'],
      },
    ],
    questions: [
      {
        prompt: 'What does a UMI group ideally represent?',
        options: ['One original tagged molecule', 'One person', 'One distinct cell in every assay'],
        answer: 0,
        explanation:
          'A UMI helps identify copies of an original molecule. A separate cell identifier or assay design is needed to associate that molecule with a cell.',
      },
      {
        prompt: 'A base has Q30. What is the estimated error probability?',
        options: ['30%', '1 in 30', '1 in 1,000'],
        answer: 2,
        explanation:
          'P(error) = 10^(−Q/10), so Q30 corresponds to 0.001 per base. It is an estimate, not certainty.',
      },
      {
        prompt: 'Will sequencing a biased library more deeply remove its amplification bias?',
        options: ['Yes', 'No'],
        answer: 1,
        explanation:
          'More reads observe the library more thoroughly. They do not restore molecules lost or distorted during collection and library preparation.',
      },
    ],
    summary: [
      'Samples become libraries, and libraries produce reads.',
      'Reads, UMI groups, and cells are different counting units.',
      'Filtering and annotation help, but do not remove all uncertainty.',
    ],
    challenge:
      'Increase amplification bias, then compare raw reads with UMI groups. Make filtering stricter and look for the trade-off between retained molecules and errors.',
  },
  {
    id: 'repertoire',
    number: '05',
    title: 'Read the repertoire',
    short: 'Repertoire exploration',
    subtitle: 'A population, seen through its sequences',
    description:
      'Explore clonal expansion, diversity, gene usage, sampling, and the information bulk data loses.',
    experiment: 'Repertoire Explorer',
    minutes: 30,
    color: 'rose',
    lessons: [
      {
        title: 'What counts as a clonotype?',
        paragraphs: [
          'An immune repertoire is the collection of immune receptors represented in a population at a particular time. An observed repertoire is a sample of that collection. A clonotype groups observations using a declared rule.',
          'A rule might use a chain, V/J calls, and an identical junction nucleotide sequence, or it might group by amino-acid sequence. B-cell lineage analysis often groups related, mutated sequences. Our explorer uses eight predeclared synthetic clones with a single chain and labeled junction peptides.',
        ],
        takeaway: 'A clonotype count is meaningful only when you know the grouping rule.',
        detail:
          'The example peptides include flanking C and F anchors. The interface calls their length “junction length” to distinguish it from strict IMGT CDR3 length. In publications, “CDR3” is sometimes used with a different boundary convention; check before comparing tables.',
        sources: ['airr', 'analysis'],
      },
      {
        title: 'Expansion changes relative abundance',
        paragraphs: [
          'A frequency is a count divided by the total. If one clone expands, its fraction rises and other clones’ fractions may fall even when their absolute counts stay the same. Contraction can produce the reverse pattern.',
          'Compare sample A with a synthetic later sample B. A changed frequency suggests a question about biology, but it does not alone establish absolute cell growth, the triggering antigen, or causation by a treatment.',
        ],
        takeaway: 'A lower percentage does not necessarily mean fewer cells.',
        detail:
          'The default explorer counts are known synthetic cell counts. When sampling is enabled, they become simulated read counts drawn with replacement. The label above the chart tells you which quantity is being shown.',
        sources: ['sampling'],
      },
      {
        title: 'Diversity is more than a count',
        paragraphs: [
          'Richness asks how many clonotypes are observed. Evenness asks how balanced their frequencies are. Shannon entropy combines both: H = −Σ p ln(p), where p is each clone’s frequency. Equal frequencies give a larger H than one dominant clone at the same richness.',
          'We use natural logarithms, so H is measured in nats. exp(H) is the effective number of equally frequent clones. Our clonality display is 1 − H/ln(S), with S the number of observed clones; it describes concentration under this particular definition.',
        ],
        takeaway: 'Richness can stay unchanged while expansion lowers evenness and entropy.',
        detail:
          'Different software can use different diversity measures, logarithms, definitions, or filtering. For a single observed clone we define clonality as 1; with no observations we show zero counts and an empty-state message. Diversity is not a stand-alone health score.',
        sources: ['sampling', 'analysis'],
      },
      {
        title: 'Sampling leaves things unseen',
        paragraphs: [
          'Rare clones can be missed when you sample only a few cells or reads. More reads may uncover additional sequences in a library, but they cannot recover cells absent from the original specimen. Bias and expression differences can further distort the distribution.',
          'Gene-usage plots summarize assigned V and J genes. Length plots summarize junction lengths. They describe patterns and suggest comparisons, but neither tells you directly what the receptors recognize.',
        ],
        takeaway: 'The repertoire you observe is shaped by sampling and measurement.',
        detail:
          'Our sampling control uses a fixed seed for reproducibility, drawing with replacement from synthetic counts. It illustrates uncertainty but is not a confidence interval, a rarefaction estimator, or a model of all laboratory effects. Biological replicates and study design remain essential.',
        sources: ['sampling', 'analysis'],
      },
      {
        title: 'Two lists are not a set of pairs',
        paragraphs: [
          'Imagine two T cells: one has α1 with β1, the other α2 with β2. Bulk sequencing can yield lists {α1, α2} and {β1, β2}. Those same lists also fit α1–β2 and α2–β1. The cell-level relationship has been lost.',
          'Single-cell approaches preserve a link between chains and cells through physical separation or cell identifiers. That enables paired-chain analysis, although missing chains, doublets, and other technical errors still require care.',
        ],
        takeaway:
          'Paired-chain measurements answer a question that separate bulk chain lists cannot.',
        detail:
          'Not every cell yields both chains, and some T cells express more than one α chain. Our two-cell pairing illustration assumes one α and one β per cell to isolate the information-loss problem.',
        sources: ['ipair', 'recognition'],
      },
    ],
    questions: [
      {
        prompt:
          'One clone expands while the other absolute counts stay unchanged. What happens to the others’ frequencies?',
        options: ['They can decrease.', 'They must stay fixed.', 'They must increase.'],
        answer: 0,
        explanation:
          'The total count grows, so the same numerator divided by a larger denominator gives a smaller relative frequency.',
      },
      {
        prompt:
          'Eight equal clones become one dominant clone plus seven small clones. What usually happens to Shannon entropy?',
        options: ['It increases.', 'It decreases.', 'It is determined only by the number eight.'],
        answer: 1,
        explanation:
          'Richness remains eight, but evenness decreases. Shannon entropy responds to that imbalance.',
      },
      {
        prompt: 'Bulk α and β chain lists uniquely recover each cell’s receptor pair.',
        options: ['True', 'False'],
        answer: 1,
        explanation:
          'The same separate lists can arise from different pairings. Cell identity must be preserved to determine the actual pairings.',
      },
    ],
    summary: [
      'Define the clonotype and the counting unit.',
      'Interpret diversity alongside sampling and assay design.',
      'Single-cell data can preserve paired-chain relationships.',
    ],
    challenge:
      'Expand clone C1. Watch its frequency and Shannon entropy change, then enable shallow sampling. Can a clone disappear from the observed data?',
  },
  {
    id: 'irepertoire',
    number: '06',
    title: 'Inside iRepertoire',
    short: 'Connecting to iRepertoire',
    subtitle: 'From biological questions to a study design',
    description:
      'Connect what you’ve learned to publicly documented technologies, services, and research questions.',
    experiment: 'A Researcher’s Project',
    minutes: 25,
    color: 'sage',
    lessons: [
      {
        title: 'The company in ordinary language',
        paragraphs: [
          'iRepertoire helps researchers read and compare the diverse receptor sequences of B and T cells. Those measurements can reveal which sequences are present, how their observed frequencies differ, and—when individual cells are tracked—which receptor chains belong together.',
          'Researchers can use these observations to study immune responses, vaccine-associated changes, cancer immunology, and autoimmune disease. A sequence pattern is evidence to investigate; establishing a mechanism or a useful biomarker requires a properly designed study and validation.',
        ],
        takeaway:
          'The scientific value comes from connecting well-designed experiments to interpretable sequence measurements.',
        detail:
          'This is an independent educational guide, not an official iRepertoire product. Company descriptions below are attributed to public materials reviewed on 21 December 2026. Product offerings and specifications may change; ask the team about current availability.',
        sources: ['technology', 'workflow'],
      },
      {
        title: 'Two ideas behind multiplex amplification',
        paragraphs: [
          'According to iRepertoire, arm-PCR uses nested target-specific primers to capture receptor sequences and add shared adaptor sequences. After target products are rescued, primers for those shared sequences amplify them. The intent is sensitive recovery across diverse targets.',
          'Its public description of dam-PCR separates target capture and extension from later amplification, with cleanup to remove unused primers before amplification through shared tags. The approach aims to reduce primer-dimer products and amplification distortion, and can incorporate UMIs.',
        ],
        takeaway:
          'Both methods address the challenge of capturing a diverse receptor population with many primers.',
        detail:
          'These are conceptual descriptions, not experimental protocols. Performance language belongs to the company. No assay should be assumed universally unbiased or error-free; ask about controls, validation data, input requirements, and the limits relevant to a particular study.',
        sources: ['arm', 'dam'],
      },
      {
        title: 'Match the bulk service to the question',
        paragraphs: [
          'The company describes RepSeq as arm-PCR-based profiling of expressed receptor chains, with one chain amplified per reaction and semi-quantitative results. RepSeq+ uses dam-PCR for more quantitative repertoire profiling, with combinations of the seven chain categories in a reaction.',
          'RepSeq IQ has a different emphasis: genomic DNA, internal quantitative controls, and housekeeping-gene measurements to support standardized estimates of receptor copy numbers and cell-related frequencies. It is an assay, not simply a display of RNA-sequencing results.',
        ],
        takeaway:
          'Choose the measurement and input material before treating service names as interchangeable.',
        detail:
          'These descriptions summarize the public service pages. Ask which chains, species, inputs, controls, and analysis outputs are supported for your project. The seven-chain capability of a bulk assay does not establish cell-level pairing.',
        sources: ['repseq', 'repseqplus', 'iq'],
      },
      {
        title: 'What iPair and analysis add',
        paragraphs: [
          'iRepertoire describes iPair as targeted, single-cell sequencing of paired receptor variable regions from cells isolated by fluorescence-activated cell sorting. Keeping a cell’s identity lets researchers connect its receptor chains. That can inform follow-up antibody or TCR characterization.',
          'After sequencing, bioinformatics work turns reads into annotated records, handles quality and grouping, defines clonotypes, measures distributions, and compares samples. The company’s iRweb educational page describes diversity, V/J usage, and CDR3-related outputs; its current navigation also lists Intellimune.',
        ],
        takeaway:
          'Pairing preserves a relationship; analysis makes measurements usable and comparable.',
        detail:
          'Ask which analysis platform and file formats are currently delivered. Reference versions, ambiguous gene assignments, clonotype rules, batch effects, and reproducible metadata are productive topics for a bioinformatics conversation. Paired chains still need functional testing to establish binding.',
        sources: ['ipair', 'irweb', 'airr'],
      },
    ],
    questions: [
      {
        prompt: 'Which approach directly addresses “which two chains came from the same cell?”',
        options: [
          'Deeper sequencing of independent bulk chain lists',
          'Single-cell analysis that preserves cell identity',
          'Shannon entropy alone',
        ],
        answer: 1,
        explanation:
          'Single-cell identity preserves the relationship. Bulk depth and diversity statistics do not restore pairing after it has been lost.',
      },
      {
        prompt: 'What distinguishes the public description of RepSeq IQ?',
        options: [
          'Genomic DNA and quantitative controls',
          'A generic RNA expression heat map',
          'Guaranteed antigen identification',
        ],
        answer: 0,
        explanation:
          'The company describes gDNA-based amplification with internal quantitative controls and housekeeping genes for standardized quantitative measurements.',
      },
      {
        prompt: 'A clone becomes frequent after vaccination. What is a useful next question?',
        options: [
          'How can I prove protection from frequency alone?',
          'What controls and functional evidence link this clone to the vaccine response?',
          'Can I ignore sample timing?',
        ],
        answer: 1,
        explanation:
          'Longitudinal association is a starting point. Controls, matched sampling, and appropriate specificity or functional assays help interpret it.',
      },
    ],
    summary: [
      'Match bulk, gDNA, and single-cell methods to the question.',
      'Separate company performance claims from established mechanisms.',
      'Ask how controls and analysis choices support the interpretation.',
    ],
    challenge:
      'Choose a study question, select an approach, and explain one thing the experiment could establish and one thing it could not.',
  },
];
