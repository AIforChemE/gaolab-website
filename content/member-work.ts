import { highlights, paperUrl, type Highlight } from './highlights';
import { members } from './people';
import { publications } from './site';

type Work = {
  members: string[];
  title: string;
  year: number;
  venue: string;
  url: string;
  summary?: string;
  image?: { id: string; caption: string; illustration: boolean };
  figure?: Pick<Highlight, 'id' | 'figure' | 'caption' | 'name' | 'journal' | 'year'> & { illustration?: boolean };
};

const doi = (id: string) => 'https://doi.org/' + id;
const paper = (id: string) => publications.find(p => p.id === id)!;
const entry = (member: string, year: number, venue: string, title: string, id: string): Work =>
  ({ members: [member], year, venue, title, url: doi(id) });

const principal = 'hanyu-gao';
const works: Work[] = [
  ...highlights.map(p => ({
    members: [p.member], title: p.title, year: p.year, venue: [p.journal, p.status].filter(Boolean).join(' · '),
    url: paperUrl(p), summary: p.summary, figure: p,
  })),
  { members: ['yufan-chen', 'yuxuan-zhang', 'haifan-zhou', 'tina-leung'],
    figure: { id: 'extraction', figure: 'Fig. 1', caption: 'Chemical information extraction from reaction diagrams and experimental text.', name: 'Yufan Chen', journal: paper('extraction').journal, year: 2026 },
    ...paper('extraction'), venue: paper('extraction').journal, url: doi('10.1146/annurev-chembioeng-100724-080433'), summary: 'This review explains how machine learning can turn chemical diagrams and experimental text into searchable records. It compares approaches for recognizing molecules, reading reaction schemes and extracting experimental conditions.' },
  { members: ['yuxuan-zhang'], ...paper('proceduret5'), venue: paper('proceduret5').journal, url: doi('10.1039/D5RE00572H'),
    figure: { id: 'proceduret5', figure: 'Fig. 2', caption: 'The two-stage ProcedureT5 workflow for learning from Pistachio and Organic Syntheses.', name: 'Yuxuan Zhang', journal: paper('proceduret5').journal, year: 2026 },
    summary: 'ProcedureT5 combines chemistry-oriented pretraining and multiple sources of reaction data to predict experimental procedures.' },
  { members: ['yue-fang'], ...paper('circular-pmma'), venue: paper('circular-pmma').journal, url: doi('10.1016/j.cej.2026.176625'), summary: 'How does the way a polymer is made affect its recycling? This study combines kinetic simulations with Bayesian optimization to explore that question for poly(methyl methacrylate), or PMMA.', image: { id: 'pmma-cycle', caption: 'Kinetic simulation and optimization connect PMMA synthesis and recycling.', illustration: true } },
  { ...entry('puqing-deng', 2025, 'Biomacromolecules', 'Deep Learning-Assisted Discovery of Protein Entangling Motifs', '10.1021/acs.biomac.4c01243'), summary: 'This study uses amino acid sequences to screen for proteins whose chains may intertwine. The model helps narrow the search for entangling motifs.', image: { id: 'entangling-motifs', caption: 'A sequence-based model screens for protein entangling motifs.', illustration: true } },
  { ...entry('puqing-deng', 2025, 'Chemical Science', 'Computational discovery and systematic analysis of protein entangling motifs in nature: from algorithm to database', '10.1039/D4SC08649J'), summary: 'The team developed an algorithm to identify intertwined chains in known protein structures. They collected the motifs in TangleDB so researchers can explore how these arrangements occur in nature.', figure: { id: 'tangledb', figure: 'Fig. 1', caption: 'Workflow for discovering protein entanglement motifs.', name: 'Puqing Deng', journal: 'Chemical Science', year: 2025 } },
  { ...entry('haifan-zhou', 2025, 'Macromolecules', 'De Novo Design of Polymers with Specified Properties Using Reinforcement Learning', '10.1021/acs.macromol.5c00427'), summary: 'RLPolyG uses reinforcement learning to propose polymers with a target yield strength, the stress at which a material begins to deform permanently. The team evaluated candidate structures with molecular dynamics simulations.', figure: { id: 'polymer-rl-toc', figure: 'TOC graphic · Zhou et al. · CC BY 4.0', caption: 'RLPolyG links yield-strength prediction to reinforcement learning for polymer generation and molecular dynamics validation.', name: 'Haifan Zhou', journal: 'Macromolecules', year: 2025 } },
  { ...entry('haifan-zhou', 2024, 'ACS Engineering Au', 'Using Active Learning for the Computational Design of Polymer Molecular Weight Distributions', '10.1021/acsengineeringau.3c00056'), summary: 'Two polymers with the same average molecular weight can have different mixtures of short and long chains. This study uses active learning to search for conditions that produce a target distribution of chain lengths.', figure: { id: 'active-learning', figure: 'Fig. 1', name: 'Haifan Zhou', year: 2024, journal: 'ACS Engineering Au', caption: 'Active learning framework for molecular weight distribution design.' } },
  { ...entry('yufan-chen', 2024, 'Journal of Cheminformatics', 'MolNexTR: a generalized deep learning model for molecular image recognition', '10.1186/s13321-024-00926-w'), summary: 'MolNexTR reads drawings of molecules and converts them into digital structures. This makes the atoms and bonds in a published figure available for computational analysis.', figure: { id: 'molnextr', figure: 'Fig. 4', name: 'Yufan Chen', year: 2024, journal: 'Journal of Cheminformatics', caption: 'MolNexTR architecture for decoding structures from molecular images.' } },
  { ...entry('yue-fang', 2025, 'Current Opinion in Chemical Engineering', 'Kinetic modeling for radical polymerization and depolymerization', '10.1016/j.coche.2025.101152'), summary: 'This review examines how kinetic models describe the reactions that grow polymer chains and those that break them down. It connects models of radical polymerization with models of depolymerization.', image: { id: 'radical-kinetics', caption: 'Polymer growth and breakdown are the two processes considered in this review.', illustration: true } },
  entry(principal, 2024, 'Artificial Intelligence in Manufacturing · Book chapter', 'Machine learning in reaction engineering', '10.1016/B978-0-323-99135-3.00007-5'),
  entry(principal, 2022, 'Industrial & Engineering Chemistry Research', 'Machine Learning and Data Science in Chemical Engineering', '10.1021/acs.iecr.2c01788'),
  entry(principal, 2021, 'Journal of Chemical Information and Modeling', 'Direct Optimization Across Computer-Generated Reaction Networks Balances Materials Use and Feasibility of Synthesis Plans for Molecule Libraries', '10.1021/acs.jcim.0c01032'),
  entry(principal, 2020, 'Reaction Chemistry & Engineering', 'Combining retrosynthesis and mixed-integer optimization for predicting the minimum chemical inventory needed to realize a WHO essential medicines list', '10.1039/C9RE00348G'),
  { ...entry(principal, 2018, 'ACS Central Science', 'Using Machine Learning To Predict Suitable Conditions for Organic Reactions', '10.1021/acscentsci.8b00357'), figure: { id: 'reaction-conditions', figure: 'Graphical abstract', name: 'Prof. Hanyu Gao', year: 2018, journal: 'ACS Central Science', caption: 'Machine learning for predicting chemical reaction conditions.' } },
  entry(principal, 2018, 'Computers & Chemical Engineering', 'Application and comparison of derivative-free optimization algorithms to control and optimize free radical polymerization simulated using the kinetic Monte Carlo method', '10.1016/j.compchemeng.2017.09.015'),
  entry(principal, 2017, 'Chemical Engineering Journal', 'On the modeling of number and weight average molecular weight of polymers', '10.1016/j.cej.2017.06.131'),
  entry(principal, 2017, 'AIChE Journal', 'Acceleration of kinetic Monte Carlo simulations for free radical copolymerization: A hybrid approach with scaling of kinetic parameters', '10.1002/aic.15751'),
  entry(principal, 2015, 'Industrial & Engineering Chemistry Research', 'Acceleration of Kinetic Monte Carlo Method for the Simulations of Free Radical Copolymerization through Scaling', '10.1021/acs.iecr.5b03198'),
];

export function memberWork(slug: string) {
  const selected = works.filter(w => w.members.includes(slug));
  return selected.map(work => {
    if (!work.image) return work;
    const figure = {
      ...work.image,
      figure: work.image.illustration ? 'Website illustration' : 'Supporting Information · Fig. S1',
      journal: work.venue, year: work.year,
      name: members.find(m => m.slug === slug)!.name,
    };
    return { ...work, figure };
  }).sort((a, b) => b.year - a.year);
}
