'use client';

import { useState } from 'react';
import { highlights, paperUrl } from '../content/highlights';

export function ResearchSlides() {
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex(i => (i + step + highlights.length) % highlights.length);
  return <section className="wrap showcase" aria-label="Featured research" aria-roledescription="carousel"
    onKeyDown={event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        move(event.key === 'ArrowLeft' ? -1 : 1);
      }
    }}>
    <div className="showcase-stage" aria-live="polite">
      {highlights.map((paper, i) => (
        <div key={paper.id} className="showcase-panel" aria-hidden={i !== index} inert={i !== index}>
          <a className="showcase-art" href={paperUrl(paper)} aria-label={'Read ' + paper.title}>
            <img src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/papers/' + paper.id + '.jpg'} alt={paper.caption} />
          </a>
          <div className="showcase-copy"><p className="eyebrow">{paper.journal} · {paper.year}</p>
            <h2><a href={paperUrl(paper)}>{paper.topic}</a></h2>
            <p>{paper.summary}</p>
            <a href={paperUrl(paper)}>Read article <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      ))}
    </div>
    <div className="showcase-nav">
      <button onClick={() => move(-1)} aria-label="Previous slide">←</button>
      <div>{highlights.map((item, i) => <button key={item.id} className="slide-dot" aria-pressed={i === index}
        aria-label={'Show ' + item.topic} onClick={() => setIndex(i)} />)}</div>
      <button onClick={() => move(1)} aria-label="Next slide">→</button>
    </div>
  </section>;
}
