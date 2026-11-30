import { PublicationList } from './publication-list';
import { highlights, paperUrl } from '../../content/highlights';
import { publications as existing } from '../../content/site';

export const metadata = { title: 'Publications' };

export default function Publications() {
  const publications = [...existing, ...highlights.filter(h => !existing.some(p => p.id === h.id)).map(h => ({...h, citation: h.status}))];
  return <div className="wrap page publications-page">
    <h1>Publications</h1>
    <p className="lede">Selected work from the group. <a href="https://scholar.google.com/citations?user=zL4-oVYAAAAJ">Google Scholar ↗</a></p>
    <PublicationList papers={publications.map(p => {
      const highlight = highlights.find(h => h.id === p.id);
      const theme = highlight?.area ?? ({ biaryls: 'small-molecules', proceduret5: 'small-molecules', 'circular-pmma': 'polymers', extraction: 'small-molecules', 'protein-motifs': 'proteins' }[p.id]);
      return { ...p, theme, url: highlight ? paperUrl(highlight) : 'https://search.crossref.org/?q=' + encodeURIComponent(p.title), member: highlight?.member, name: highlight?.name };
    })} />
  </div>;
}
