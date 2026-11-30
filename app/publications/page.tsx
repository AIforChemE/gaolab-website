import { PublicationList } from './publication-list';
import { highlights, paperUrl } from '../../content/highlights';
import catalog from '../../content/publication-catalog.json';

export const metadata = { title: 'Publications' };

export default function Publications() {
  const papers = catalog.map(paper => {
    const highlight = highlights.find(item => item.id === paper.id);
    return highlight
      ? { ...paper, url: paperUrl(highlight), member: highlight.member, name: highlight.name }
      : paper;
  });
  return <div className="wrap page publications-page">
    <h1>Publications</h1>
    <p className="lede">{papers.length} publications · <a href="https://scholar.google.com/citations?user=zL4-oVYAAAAJ&hl=en">Google Scholar ↗</a></p>
    <PublicationList papers={papers} />
  </div>;
}
