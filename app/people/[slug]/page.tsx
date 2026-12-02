import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { members } from '../../../content/people';
import { memberWork } from '../../../content/member-work';
import { PaperFigure } from '../../paper-figure';

type ProfilePageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return members.map(({ slug }) => ({ slug }));
}

async function getMember(params: ProfilePageProps['params']) {
  const { slug } = await params;
  const member = members.find((entry) => entry.slug === slug);
  if (!member) notFound();
  return member;
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const member = await getMember(params);
  return { title: member.name, description: member.bio };
}

export default async function MemberProfile({ params }: ProfilePageProps) {
  const member = await getMember(params);
  const works = member.slug === 'hanyu-gao' ? [] : memberWork(member.slug);

  return (
    <article className="wrap page">
      <Link className="people-back" href="/people/">← Back to People</Link>
      <header className="member-profile">
        <Image className="member-portrait" src={member.portrait.startsWith('/') ? (process.env.NEXT_PUBLIC_BASE_PATH || '') + member.portrait : member.portrait} alt={member.name} width={480} height={480} unoptimized />
        <div>
          <p className="eyebrow">{member.profileRole} · Chemical and Biological Engineering, HKUST</p>
          <h1>{member.name}</h1>
          {member.bio.split('\n\n').map(paragraph => <p className="lede" key={paragraph}>{paragraph}</p>)}
          {member.email && <a href={`mailto:${member.email}`}>{member.email}</a>}
        </div>
      </header>
      <div className="profile-details">
        {member.interests && <section>
          <h2>Research Interests</h2>
          <ul>{member.interests.map(interest => <li key={interest}>{interest}</li>)}</ul>
        </section>}
        <section>
          <h2>Education</h2>
          <ul>{member.education.map(({ program, institution }) => (
            <li key={program}><strong>{program}</strong><br />{institution}</li>
          ))}</ul>
        </section>
      </div>
      {works.length > 0 && <section className="section member-works">
        <h2>Research Work</h2>
        {works.map(work => <article className={work.figure ? 'paper-spread' : undefined} key={work.url}>
          <div>
            <p className="eyebrow">{work.year} · {work.venue}</p>
            <h3><a href={work.url}>{work.title}</a></h3>
            {work.summary && <p>{work.summary}</p>}
            {work.figurePage && <a href={work.figurePage}>View Figure 1 in the published paper (PDF)</a>}
          </div>
          {work.figure && <PaperFigure paper={work.figure}/>}
        </article>)}
      </section>}
    </article>
  );
}
