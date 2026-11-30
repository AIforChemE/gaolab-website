import { publications } from '../../content/site';

export const metadata = { title: 'Publications' };

export default function Publications() {
  const years = Array.from(new Set(publications.map(({ year }) => year))).sort((a, b) => b - a);
  return (
    <div className="wrap page">
      <h1>Publications</h1>
      <p className="lede">Selected work from the group.</p>
      {years.map((year) => (
        <section className="people-section" key={year}>
          <h2>{year}</h2>
          <ul className="paper-list">
            {publications.filter((paper) => paper.year === year).map((paper) => (
              <li id={paper.id} key={paper.id}>
                <h3><a href={`https://search.crossref.org/?q=${encodeURIComponent(paper.title)}`}>{paper.title}</a></h3>
                {paper.authors && <p>{paper.authors}</p>}
                <p><em>{paper.journal}</em>{paper.citation && `, ${paper.citation}`}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
