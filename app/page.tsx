import { ResearchSlides } from './research-slides';
import Image from 'next/image';
import Link from 'next/link';
import { news, research } from '../content/site';

export default function Home() {
  return (
    <>
      <header className="wrap home-intro">
        <p className="eyebrow">The Research Group of Hanyu Gao · HKUST</p>
        <h1>Computational molecular design <em>across scales.</em></h1>
      </header>
      <ResearchSlides />
      <section className="wrap section">
        <div className="section-heading"><h2>Research areas</h2><Link href="/research/">All research ↗</Link></div>
        <div className="research-grid">
          {research.map((area) => (
            <Link className="research-card" key={area.id} href={`/research/#${area.id}`}>
              <Image
                className="research-card-image"
                src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/research/${area.figure.file}`}
                alt=""
                width={area.figure.width}
                height={area.figure.height}
                unoptimized
              />
              <p className="eyebrow">{area.scale}</p>
              <h3>{area.title}</h3>
              <p>{area.question}</p>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <h2>Group news</h2>
        <ul className="rows">
          {news.map((item) => <li key={item.title}><span>{item.date}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div></li>)}
        </ul>
      </section>
      <section className="wrap section invitation">
        <h2>Work with us</h2><Link className="button" href="/join/">Joining the group <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
