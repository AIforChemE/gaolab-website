import Link from 'next/link';
import { ResearchFigure } from '../research-figure';
import { members } from '../../content/people';
import { research, publications } from '../../content/site';

export const metadata = { title: 'Research' };

export default function Research() {
  return (
    <div className="wrap page">
      <h1>Research</h1>
      <p className="lede">We combine mechanistic modeling and machine learning to study how molecules are represented, made, and designed.</p>
      <nav className="research-jump" aria-label="Research areas">
        {research.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>
      <div className="topic-list">
        {research.map((area) => {
          const paper = publications.find(({ id }) => id === area.paper)!;
          const member = members.find(({ slug }) => slug === area.featuredMember)!;
          return (
            <section className="topic research-topic" id={area.id} key={area.id}>
              <div>
                <p className="eyebrow">{area.scale}</p>
                <h2>{area.title}</h2>
                <h3>{area.question}</h3>
                <p>{area.detail}</p>
                <div className="research-links">
                  <Link href={`/publications/#${paper.id}`}>Related publication ↗</Link>
                  <Link href={`/people/${member.slug}/`}>{member.name} ↗</Link>
                </div>
              </div>
              <ResearchFigure figure={area.figure} />
            </section>
          );
        })}
      </div>
    </div>
  );
}
