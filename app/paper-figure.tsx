import { type Highlight } from '../content/highlights';

export function PaperFigure({paper}: {paper: Pick<Highlight, 'id' | 'figure' | 'caption' | 'name' | 'journal' | 'year'> & { illustration?: boolean }}) {
  const src = (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/papers/' + paper.id + (paper.illustration ? '.svg' : '.jpg');
  return <figure className="paper-figure">
    <a href={src} aria-label={'Open full-size figure: ' + paper.caption}><img loading="lazy" src={src} alt={paper.caption} /></a>
    <figcaption>{paper.illustration ? 'Website illustration · ' + paper.caption : <>{paper.figure} · <i>{paper.journal}</i> ({paper.year})</>}</figcaption>
  </figure>;
}
