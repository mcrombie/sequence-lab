export const projects = [
  {
    title: 'How diverse is this T-cell population?',
    context: 'An immunology group wants a broad view of TCR β clonotypes in matched blood samples.',
    best: 'bulk',
    why: 'Bulk repertoire sequencing can survey many receptor observations and summarize clone frequencies and diversity. Standardize input, chain, method, and sequencing effort.',
    can: 'Describe observed TCR β richness, frequencies, and diversity in the sampled material.',
    cannot:
      'Count every clone in the body or infer a person’s immune health from an entropy value.',
    followup:
      'How will you handle unequal sampling depth and distinguish read, molecule, and cell frequencies?',
  },
  {
    title: 'Which clones change after vaccination?',
    context:
      'A vaccine research group has samples before and after an immunization, with comparison samples.',
    best: 'bulk',
    why: 'Matched bulk repertoire measurements across time can track defined clonotypes efficiently. Biological replicates, controls, and consistent processing help separate a pattern from technical variation.',
    can: 'Identify observed frequency changes associated with the time points.',
    cannot:
      'Prove vaccine specificity, absolute expansion, or protection from a frequency change alone.',
    followup:
      'Which controls and antigen-binding or functional assays would connect the sequence changes to the vaccine?',
  },
  {
    title: 'Which chains belonged together?',
    context:
      'A cancer immunology team wants complete α/β candidates from a selected T-cell population for later characterization.',
    best: 'single',
    why: 'Single-cell paired-chain analysis preserves a cell’s identity. iPair is the company’s public example of a targeted approach to this question.',
    can: 'Associate recovered α and β sequences with individual isolated cells.',
    cannot: 'Prove tumor recognition or therapeutic usefulness without functional evidence.',
    followup:
      'How are missing chains, multiple chains, and wells containing more than one cell handled?',
  },
  {
    title: 'What do the B-cell mutations suggest?',
    context:
      'A research group wants to compare related antibody sequences after an immune response.',
    best: 'lineage',
    why: 'BCR sequencing with germline-aware lineage analysis can identify related mutated sequences. Add single-cell heavy/light pairing when reconstructing individual antibodies matters.',
    can: 'Describe mutation patterns and candidate relationships under an explicit lineage definition.',
    cannot:
      'Prove that a particular mutation improved antigen affinity or establish a unique lineage history.',
    followup:
      'How do reference alleles, sequencing errors, and the clonal grouping rule affect the inferred lineages?',
  },
  {
    title: 'Can we compare clone levels on a standardized scale?',
    context:
      'A study wants cell-related quantities from genomic DNA across samples, rather than raw RNA read fractions.',
    best: 'gdna',
    why: 'A validated gDNA assay with quantitative controls can support calibrated copy-number and cell-related estimates. RepSeq IQ is described by the company for this purpose.',
    can: 'Estimate the quantities supported by the assay’s calibration and controls.',
    cannot:
      'Convert arbitrary uncalibrated read counts into exact cell counts, or establish antigen specificity.',
    followup:
      'What assumptions, control recovery, and uncertainty accompany the reported clone and cell frequencies?',
  },
];
export const approaches = [
  {
    id: 'bulk',
    label: 'Bulk repertoire sequencing',
    detail: 'Compare populations and clone frequencies',
  },
  {
    id: 'single',
    label: 'Single-cell paired-chain analysis',
    detail: 'Keep receptor chains linked to cells',
  },
  {
    id: 'lineage',
    label: 'BCR sequencing + lineage analysis',
    detail: 'Compare related, mutated sequences',
  },
  {
    id: 'gdna',
    label: 'Calibrated gDNA repertoire assay',
    detail: 'Support standardized quantitative estimates',
  },
];
export const visitQuestions = [
  'How do you help a researcher choose between RNA, genomic DNA, and single-cell measurements?',
  'What has changed most in arm-PCR and dam-PCR since about a decade ago?',
  'Which controls reveal primer bias or loss of rare clonotypes in a particular sample type?',
  'How do you define clonotypes, and when does that definition differ between TCR and BCR projects?',
  'How do you handle UMI errors, collisions, and low-support consensus sequences?',
  'When V, D, or J assignments are ambiguous, how is that uncertainty communicated to researchers?',
  'What calibration and assumptions turn RepSeq IQ measurements into clone or cell-related quantities?',
  'For iPair, how do you evaluate pairing success, missing chains, and wells containing multiple cells?',
  'Which analysis tools and AIRR-compatible exports are available today, and how are reference and pipeline versions recorded?',
  'Can you describe a study where repertoire sequencing changed the biological question, and what follow-up experiment established function?',
];
