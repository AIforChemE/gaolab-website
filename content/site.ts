export const group = {
  name: 'The Research Group of Hanyu Gao',
  email: 'hanyugao@ust.hk',
  institution: 'The Hong Kong University of Science and Technology',
  department: 'Department of Chemical and Biological Engineering',
};

export type ResearchFigureData = {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const research = [
  {
    id: 'small-molecules',
    scale: 'Small molecules',
    title: 'Chemical synthesis',
    question: 'How can we turn the chemistry literature into practical synthesis plans?',
    detail: 'We extract structured reaction information from text and diagrams, then use it to study how computational tools can plan and compare multistep synthetic routes.',
    paper: 'proceduret5',
    featuredMember: 'yufan-chen',
    figure: {
      file: 'reaction-diagram-parsing.jpg',
      width: 647,
      height: 746,
      alt: 'Model architecture for reading reaction diagrams and converting their contents into structured text',
      caption: 'Reaction diagram parsing · Chen, Gao and colleagues, Chemical Science (2025)',
    },
  },
  {
    id: 'polymers',
    scale: 'Synthetic macromolecules',
    title: 'Polymer design',
    question: 'How can we design both the polymer and the process that makes it?',
    detail: 'We use kinetic Monte Carlo models to study polymerization and data-driven methods to connect monomer choice, polymerization conditions, and material properties. Our work also examines how design choices affect recycling.',
    paper: 'copolymers',
    featuredMember: 'haifan-zhou',
    figure: {
      file: 'polymer-design.jpg',
      width: 1165,
      height: 670,
      alt: 'Four-stage polymer design pipeline from database construction to property prediction, inverse design, and molecular dynamics validation',
      caption: 'Property-driven polymer design workflow · HKUST research presentation (2026)',
    },
  },
  {
    id: 'proteins',
    scale: 'Sequence-defined macromolecules',
    title: 'Protein topology',
    question: 'What can naturally entangled proteins teach us about material design?',
    detail: 'We analyze recurring entanglement patterns in protein structures and investigate how topology relates to the properties of protein-based materials.',
    paper: 'protein-motifs',
    featuredMember: 'puqing-deng',
    figure: {
      file: 'protein-topology.jpg',
      width: 842,
      height: 390,
      alt: 'Eight examples of entangled protein assemblies in the TangleDB collection',
      caption: 'Protein structures from TangleDB · Deng, Gao and colleagues, Chemical Science (2025)',
    },
  },
];

export const publications = [
  { id: 'biaryls', year: 2026, title: 'Enantioselective synthesis of ring-constrained biaryls via a twist-expand-seal strategy', authors: 'Yuxing Cai, Yuxuan Zhang, Prof. Hanyu Gao, and Yong Huang', journal: 'Nature Communications', citation: '17, 9095' },
  { id: 'proceduret5', year: 2026, title: 'ProcedureT5: Adaptive experimental procedure prediction with data-augmented pre-training and multi-source data integration', authors: 'Y. Zhang, Y. Fang, H. Zhou, B. Yu, T. F. Fung, Q. Liu, C. Len, and H. Gao', journal: 'Reaction Chemistry & Engineering', citation: '11, 1584–1598' },
  { id: 'copolymers', year: 2026, title: 'Large language models for automated data extraction and inverse design of copolymers with targeted glass transition temperatures', authors: 'H. Zhou, Y. Fang, H. Ma, A. P. Roxas, P. Deng, G. Zhang, Y. Wang, Y. Zhang, W. Zhou, L. Li, F. H. Hung, Z. Luo, and H. Gao', journal: 'Chemical Engineering Journal', citation: '529, 172634' },
  { id: 'circular-pmma', year: 2026, title: 'A unified kinetic Monte Carlo and Bayesian optimization framework for the circular design of poly(methyl methacrylate): From synthesis to recycling', authors: 'Y. Fang, Y. Jin, and H. Gao', journal: 'Chemical Engineering Journal', citation: '538, 176625' },
  { id: 'extraction', year: 2026, title: 'Use of machine learning and large language models in chemical information extraction', authors: 'Y. Chen, Y. Zhang, H. Zhou, C. T. Leung, and H. Gao', journal: 'Annual Review of Chemical and Biomolecular Engineering', citation: '17, 417–441' },
  { id: 'protein-motifs', year: 2024, title: 'Systematic discovery and feature analysis of intertwined symmetric protein motifs for topology engineering', authors: '', journal: 'Giant', citation: '' },
];

// Descending 2025 Journal Impact Factor (2026 JCR release).
export const featured = ['copolymers', 'protein-motifs', 'proceduret5'].map(
  (id) => publications.find((paper) => paper.id === id)!,
);

export const news = [
  { date: 'September 2026', title: 'Computational Molecular Design Across Scales', detail: 'Prof. Hanyu Gao presented the group’s research across three molecular scales at HKUST.' },
  { date: 'July 2026', title: 'Ring-constrained biaryl synthesis', detail: 'A collaborative study on enantioselective biaryl synthesis was published in Nature Communications.' },
];
