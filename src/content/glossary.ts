export const glossary: { term: string; definition: string; module: string }[] = [
  {
    term: 'Adaptive immunity',
    definition: 'B- and T-cell responses shaped by diverse receptors, selection, and memory.',
    module: 'immune',
  },
  {
    term: 'Amino acid',
    definition:
      'A building block of a protein. Codons specify amino acids in a translated message.',
    module: 'dna',
  },
  {
    term: 'Antibody',
    definition:
      'A secreted immunoglobulin that binds a target; produced by plasma cells derived from B cells.',
    module: 'immune',
  },
  {
    term: 'Antigen / epitope',
    definition:
      'An antigen is recognized by an immune receptor; an epitope is the particular part recognized.',
    module: 'immune',
  },
  {
    term: 'Barcode',
    definition:
      'A sequence label used to identify a sample, or in some assays a cell. Its meaning depends on the design.',
    module: 'sequencing',
  },
  {
    term: 'BCR',
    definition:
      'B-cell receptor. Its immunoglobulin contains two identical heavy chains and two identical κ or λ light chains.',
    module: 'immune',
  },
  {
    term: 'cDNA',
    definition: 'Complementary DNA made from an RNA template by reverse transcription.',
    module: 'sequencing',
  },
  {
    term: 'CDR3',
    definition:
      'Complementarity-determining region 3, a variable loop spanning the receptor rearrangement junction. In AIRR’s IMGT convention it excludes the conserved flanking anchors.',
    module: 'vdj',
  },
  {
    term: 'Chromosome',
    definition: 'A long DNA molecule packaged with proteins. Genes are regions of that DNA.',
    module: 'dna',
  },
  {
    term: 'Clonal expansion',
    definition: 'An increase in the number of cells descended from a particular lymphocyte.',
    module: 'immune',
  },
  {
    term: 'Clonality',
    definition:
      'A measure of concentration in a repertoire. This app uses 1 − H/ln(S), with stated edge-case conventions.',
    module: 'repertoire',
  },
  {
    term: 'Clonotype',
    definition:
      'A group defined by a stated receptor-sequence rule. Definitions can use nucleotide or amino-acid sequence, gene calls, or relatedness.',
    module: 'repertoire',
  },
  {
    term: 'Codon',
    definition: 'Three RNA bases read together to specify an amino acid or a stop signal.',
    module: 'dna',
  },
  {
    term: 'Coverage',
    definition:
      'How extensively a position or target region is represented by sequence observations. Define the context when using it.',
    module: 'sequencing',
  },
  {
    term: 'FASTA / FASTQ',
    definition:
      'FASTA contains a name and sequence. FASTQ also contains a per-base quality string.',
    module: 'sequencing',
  },
  {
    term: 'Frameshift',
    definition:
      'A change to downstream codon grouping, often caused by an insertion or deletion whose length is not a multiple of three.',
    module: 'dna',
  },
  {
    term: 'Gene / genome',
    definition:
      'A gene is a region used to make functional RNA or protein. A genome is the complete genetic collection.',
    module: 'dna',
  },
  {
    term: 'Gene expression',
    definition:
      'Production of RNA or protein from genetic information. Expression level can vary without a sequence change.',
    module: 'dna',
  },
  {
    term: 'Germline reference',
    definition:
      'A reference sequence for an inherited, unrearranged receptor gene segment, used when interpreting rearranged sequences.',
    module: 'vdj',
  },
  {
    term: 'Junctional diversity',
    definition:
      'Sequence variation introduced at rearrangement joins by base removal and addition.',
    module: 'vdj',
  },
  {
    term: 'MHC',
    definition:
      'Major histocompatibility complex. MHC molecules present peptides for recognition by conventional αβ T cells; human MHC is also called HLA.',
    module: 'immune',
  },
  {
    term: 'Multiplex PCR',
    definition:
      'Amplification using multiple primer pairs to target many related sequences in the same reaction.',
    module: 'sequencing',
  },
  {
    term: 'Nucleotide',
    definition:
      'A sugar, phosphate, and base unit of DNA or RNA. A, C, G, T, and U name the bases.',
    module: 'dna',
  },
  {
    term: 'Paired chains',
    definition:
      'Receptor chains linked to the same individual cell, such as TCR α/β or BCR heavy/light.',
    module: 'repertoire',
  },
  {
    term: 'PCR',
    definition:
      'Polymerase chain reaction: a way to copy selected DNA regions using primers and a polymerase.',
    module: 'sequencing',
  },
  {
    term: 'Phred score',
    definition:
      'A base-call confidence score: Q = −10 log10(P(error)). Q30 means an estimated 0.1% error probability per base.',
    module: 'sequencing',
  },
  {
    term: 'Primer',
    definition:
      'A short nucleic-acid sequence that binds a template and provides a starting point for synthesis.',
    module: 'sequencing',
  },
  {
    term: 'Read',
    definition:
      'One sequence observation produced by a sequencing instrument. Many reads may come from the same original molecule.',
    module: 'sequencing',
  },
  {
    term: 'Repertoire',
    definition:
      'A collection of immune receptors in a population at a given time. An assay observes a sample of it.',
    module: 'repertoire',
  },
  {
    term: 'Shannon entropy',
    definition:
      'H = −Σ p ln(p), combining richness and evenness of frequencies. This app uses natural logs, measured in nats.',
    module: 'repertoire',
  },
  {
    term: 'Somatic hypermutation',
    definition:
      'Mutations introduced into immunoglobulin variable regions in activated B-cell lineages. Distinct from initial V(D)J rearrangement.',
    module: 'vdj',
  },
  {
    term: 'TCR',
    definition:
      'T-cell receptor. Usually an α/β pair, or a γ/δ pair, together with associated signaling proteins.',
    module: 'immune',
  },
  {
    term: 'Transcription / translation',
    definition:
      'Transcription makes RNA from a DNA template. Translation reads RNA codons to assemble a peptide.',
    module: 'dna',
  },
  {
    term: 'UMI',
    definition:
      'Unique molecular identifier: a tag added to an original molecule so its amplified copies can be grouped.',
    module: 'sequencing',
  },
  {
    term: 'V, D, J',
    definition:
      'Variable, diversity, and joining gene segments. Some receptor chains use VDJ; others use VJ.',
    module: 'vdj',
  },
];
