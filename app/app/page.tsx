import Image from 'next/image';
import Link from 'next/link';
import { news, research } from '../content/site';

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <p className="eyebrow">Chemical and Biological Engineering · HKUST</p>
          <h1>Computational molecular design <em>across scales.</em></h1>
          <p className="lede">We develop computational methods that connect chemical information, molecular structure, and synthesis across small molecules, polymers, and proteins.</p>
          <Link className="button" href="/research/">Explore our research <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="hero-art">
          <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/molecular-scales.jpg`} width={1440} height={737} alt="Conceptual illustration of small molecules, a polymer chain, and a folded protein" preload />
        </div>
      </section>
      <section className="wrap section">
        <h2>Research areas</h2>
        <div className="research-grid">
          {research.map((area) => (
            <Link className="research-card" key={area.id} href={`/research/#${area.id}`}>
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
