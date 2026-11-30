import Link from 'next/link';
import { research, publications } from '../../content/site';

export const metadata = { title: 'Research' };

export default function Research() {
  return (
    <div className="wrap page">
      <h1>Research</h1>
      <p className="lede">We combine mechanistic modeling and machine learning to study how molecules are represented, made, and designed.</p>
      <div className="topic-list">
        {research.map((area) => {
          const paper = publications.find(({ id }) => id === area.paper)!;
          return (
            <section className="topic" id={area.id} key={area.id}>
              <p className="eyebrow">{area.scale}</p>
              <h2>{area.title}</h2>
              <div><h3>{area.question}</h3><p>{area.detail}</p><Link href={`/publications/#${paper.id}`}>{paper.title} ↗</Link></div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
