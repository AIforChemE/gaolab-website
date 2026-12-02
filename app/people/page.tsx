import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Image from 'next/image';
import Link from 'next/link';
import { members } from '../../content/people';

export const metadata = { title: 'People' };

const sections = ['Principal investigator', 'PhD students', 'Alumni'];

export default function People() {
  const hasGroupPhoto = existsSync(join(process.cwd(), 'public/people/group-photo.jpg'));
  return (
    <div className="wrap page directory">
      <h1>People</h1>
      {hasGroupPhoto && <figure className="group-photo">
        <img src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/people/group-photo.jpg'} alt="Members of The Research Group of Hanyu Gao at HKUST" />
        <figcaption>The Research Group of Hanyu Gao · HKUST</figcaption>
      </figure>}
      <nav className="directory-index" aria-label="Member groups">
        {sections.map(role => <a key={role} href={'#' + role.toLowerCase().replaceAll(' ', '-')}>{role}</a>)}
      </nav>
      {sections.map((role) => (
        <section className="people-section" id={role.toLowerCase().replaceAll(' ', '-')} key={role}>
          <h2>{role}</h2>
          <ul className="people-grid">
            {members.filter((member) => member.role === role).map((member) => (
              <li key={member.slug}>
                <Link className="member-card" href={`/people/${member.slug}/`}>
                  <Image className="member-portrait" src={member.portrait.startsWith('/') ? (process.env.NEXT_PUBLIC_BASE_PATH || '') + member.portrait : member.portrait} alt="" width={320} height={320} unoptimized />
                  <h3>{member.name}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
