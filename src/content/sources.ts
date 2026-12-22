export const accessed = '2026-12-21';
export type Source = {
  id: string;
  title: string;
  publisher: string;
  url: string;
  kind: 'Biology' | 'Standards' | 'Company' | 'Methods';
  note?: string;
  accessed?: string;
};
export const sources: Source[] = [
  {
    id: 'makingprotein',
    accessed: '2026-12-22',
    title: 'How do genes direct the production of proteins?',
    publisher: 'NIH · MedlinePlus Genetics',
    url: 'https://medlineplus.gov/genetics/understanding/howgeneswork/makingprotein/',
    kind: 'Biology',
    note: 'Beginner walkthrough: transcription, translation, codons, and stop signals. Reviewed 2026-12-22.',
  },
  {
    id: 'geneticcode',
    accessed: '2026-12-22',
    title: 'The genetic code · NHGRI genomics primer',
    publisher: 'NIH · National Human Genome Research Institute',
    url: 'https://www.genome.gov/sites/default/files/genome-old/pages/Research/IntramuralResearch/DIRCalendar/CTGA2014/CTGA2014_Lec01_color.pdf#page=10',
    kind: 'Biology',
    note: 'Walkthrough examples: GAA and GAG specify glutamate; GAC specifies aspartate. Reviewed 2026-12-22.',
  },
  {
    id: 'dna',
    title: 'DNA replication mechanisms',
    publisher: 'NCBI Bookshelf · Molecular Biology of the Cell',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK26850/',
    kind: 'Biology',
  },
  {
    id: 'rna',
    title: 'From DNA to RNA',
    publisher: 'NCBI Bookshelf · Molecular Biology of the Cell',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK26887/',
    kind: 'Biology',
  },
  {
    id: 'protein',
    title: 'From RNA to protein',
    publisher: 'NCBI Bookshelf · Molecular Biology of the Cell',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK26829/',
    kind: 'Biology',
  },
  {
    id: 'genes',
    title: 'How genes work',
    publisher: 'NIH · MedlinePlus Genetics',
    url: 'https://medlineplus.gov/download/genetics/understanding/howgeneswork.pdf',
    kind: 'Biology',
  },
  {
    id: 'immunity',
    title: 'Principles of innate and adaptive immunity',
    publisher: 'NCBI Bookshelf · Immunobiology',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK27090/',
    kind: 'Biology',
  },
  {
    id: 'recognition',
    title: 'Antigen recognition by B-cell and T-cell receptors',
    publisher: 'NCBI Bookshelf · Immunobiology',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK10770/',
    kind: 'Biology',
  },
  {
    id: 'mhc',
    title: 'The generation of T-cell receptor ligands',
    publisher: 'NCBI Bookshelf · Immunobiology',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK27137/',
    kind: 'Biology',
  },
  {
    id: 'diversification',
    title: 'The generation of diversity in immunoglobulins',
    publisher: 'NCBI Bookshelf · Immunobiology',
    url: 'https://www.ncbi.nlm.nih.gov/books/NBK27140/',
    kind: 'Biology',
  },
  {
    id: 'vdj',
    title: 'Molecular mechanisms of DNA sequence selectivity in V(D)J recombination',
    publisher: 'Peer-reviewed review · PubMed Central',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10536018/',
    kind: 'Biology',
  },
  {
    id: 'airr',
    title: 'AIRR Rearrangement Schema',
    publisher: 'AIRR Community',
    url: 'https://docs.airr-community.org/en/latest/datarep/rearrangements.html',
    kind: 'Standards',
    note: 'Junction versus CDR3, locus names, annotation fields, and productive rearrangements.',
  },
  {
    id: 'quality',
    title: 'Quality scores and FASTQ encoding',
    publisher: 'Illumina · BaseSpace documentation',
    url: 'https://help.basespace.illumina.com/files-used-by-basespace/quality-scores',
    kind: 'Methods',
  },
  {
    id: 'sampling',
    title:
      'Robust estimates of overall immune-repertoire diversity from high-throughput measurements on samples',
    publisher: 'Peer-reviewed research · PubMed Central',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4912625/',
    kind: 'Methods',
  },
  {
    id: 'analysis',
    title: 'Practical guidelines for B-cell receptor repertoire sequencing analysis',
    publisher: 'Genome Medicine · 2015',
    url: 'https://link.springer.com/article/10.1186/s13073-015-0243-2',
    kind: 'Methods',
  },
  {
    id: 'technology',
    title: 'Technology overview',
    publisher: 'iRepertoire · official company material',
    url: 'https://irepertoire.com/technology/',
    kind: 'Company',
  },
  {
    id: 'workflow',
    title: 'How to perform immune repertoire sequencing',
    publisher: 'iRepertoire · educational material',
    url: 'https://irepertoire.com/how-to-sequence-the-immune-repertoire/',
    kind: 'Company',
  },
  {
    id: 'arm',
    title: 'arm-PCR',
    publisher: 'iRepertoire · official technology description',
    url: 'https://irepertoire.com/arm-pcr/',
    kind: 'Company',
  },
  {
    id: 'dam',
    title: 'iRepertoire’s amplification technologies',
    publisher: 'iRepertoire · official technology description',
    url: 'https://irepertoire.com/irepertoires-amplification-technologies/',
    kind: 'Company',
    note: 'Public explanation of dam-PCR; the dedicated dam-PCR page was indexed but not directly retrievable during review.',
  },
  {
    id: 'repseq',
    title: 'RepSeq',
    publisher: 'iRepertoire · official service description',
    url: 'https://irepertoire.com/repseq/',
    kind: 'Company',
  },
  {
    id: 'repseqplus',
    title: 'RepSeq+',
    publisher: 'iRepertoire · official service description',
    url: 'https://irepertoire.com/repseq-plus/',
    kind: 'Company',
  },
  {
    id: 'iq',
    title: 'RepSeq IQ',
    publisher: 'iRepertoire · official service description',
    url: 'https://irepertoire.com/repseqiq/',
    kind: 'Company',
  },
  {
    id: 'ipair',
    title: 'iPair single-cell V(D)J analysis',
    publisher: 'iRepertoire · official service description',
    url: 'https://irepertoire.com/ipair/single-cell-vdj-analysis/',
    kind: 'Company',
  },
  {
    id: 'irweb',
    title: 'Data analysis services and iRweb',
    publisher: 'iRepertoire · official educational material',
    url: 'https://irepertoire.com/irweb-data-analysis-services/',
    kind: 'Company',
    note: 'This page describes iRweb; current site navigation also lists Intellimune. Ask which platform applies to a current project.',
  },
];
