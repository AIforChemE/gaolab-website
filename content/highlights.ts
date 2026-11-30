export const highlights = [
  {
    id: 'hydrogels', member: 'puqing-deng', name: 'Puqing Deng',
    topic: 'Tuning how protein gels relax', area: 'proteins',
    title: 'Generating protein hydrogels with customizable stress relaxation behavior via deep learning-driven entanglement design',
    journal: 'Nature Communications', year: 2026, status: '',
    authors: 'P. Deng, Y. Wu, H. K. F. Fok, L. Li, W.-B. Zhang, F. Sun and H. Gao', doi: '10.1038/s41467-026-77607-9',
    summary: 'This study linked the way proteins intertwine to how a gel responds to stress. The team designed entangling motifs and tested the resulting networks to see how their relaxation behavior changed.',
    figure: 'Fig. 1', caption: 'Construction of the protein entanglement dataset used for hydrogel design.',
  },
  {
    id: 'copolymers', member: 'haifan-zhou', name: 'Haifan Zhou',
    topic: 'Designing copolymers for a target temperature', area: 'polymers',
    title: 'Large language models for automated data extraction and inverse design of copolymers with targeted glass transition temperatures',
    journal: 'Chemical Engineering Journal', year: 2026, status: '',
    authors: 'H. Zhou et al.', doi: '10.1016/j.cej.2026.172634',
    summary: 'Zhou and colleagues used language models to recover copolymer compositions and glass transition temperatures from the literature. Those records supported both property prediction and the reverse task of proposing compositions for a target temperature.',
    figure: 'Fig. 1', caption: 'The workflow connects literature extraction, property prediction and copolymer design.',
  },
  {
    id: 'reaction-images', member: 'yufan-chen', name: 'Yufan Chen',
    topic: 'Reading reactions from diagrams', area: 'small-molecules',
    title: 'Towards large-scale chemical reaction image parsing via a multimodal large language model',
    journal: 'Chemical Science', year: 2025, status: '',
    authors: 'Y. Chen, C.-T. Leung, Y. Huang, J. Sun, L. Li, H. Chen and H. Gao', doi: '10.1039/D5SC04173B',
    summary: 'A reaction scheme can spread molecules, arrows and conditions across a page. Chen and colleagues developed RxnIM to read these visual relationships and recover structured records of reactants, products and reaction conditions.',
    figure: 'Fig. 1', caption: 'Synthetic training diagrams and the RxnIM architecture for parsing reaction images.',
  },
  {
    id: 'polymerization', member: 'yue-fang', name: 'Yue Fang',
    topic: 'Simulating radical polymerization', area: 'polymers',
    title: 'Scaling Acceleration Algorithm for Hybrid Kinetic Monte Carlo Simulation of Linear Radical Polymerization',
    journal: 'Macromolecules', year: 2023, status: '',
    authors: 'Y. Fang and H. Gao', doi: '10.1021/acs.macromol.3c01775',
    summary: 'Radical polymerization involves reactions that occur on very different timescales. Fang and Gao used relationships among their rates to accelerate kinetic Monte Carlo simulations, making it more practical to explore how reaction conditions shape polymer chains.',
    figure: 'Fig. 1', caption: 'The flowchart shows how the scaling acceleration algorithm advances a simulation.',
  },
];

export type Highlight = (typeof highlights)[number];

export function paperUrl(paper: Highlight) {
  return paper.doi ? 'https://doi.org/' + paper.doi : 'https://scholar.google.com/scholar?q=' + encodeURIComponent(paper.title);
}
