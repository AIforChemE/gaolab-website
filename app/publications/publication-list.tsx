'use client';

import { useState } from 'react';
import Link from 'next/link';

const themes = [
  ['all', 'All work'], ['small-molecules', 'Small molecules'], ['polymers', 'Polymers'], ['proteins', 'Proteins'], ['other', 'Other research'],
];
type Citation = { id: string; authors: string; title: string; year: number; journal: string; citation: string; url: string; theme?: string; member?: string; name?: string };

export function PublicationList({papers}: {papers: Citation[]}) {
  const [theme, setTheme] = useState('all');
  const shown = papers.filter(p => theme === 'all' || p.theme === theme);
  const years = Array.from(new Set(shown.map(p => p.year))).sort((a,b) => b - a);
  return <>
    <div className="theme-picker" role="group" aria-label="Filter by research theme">{themes.map(([id,label]) =>
      <button key={id} aria-pressed={id === theme} onClick={() => setTheme(id)}>{label}</button>)}</div>
    {years.map(year => <section key={year} className="citation-year">
      <h2>{year}</h2><ul>{shown.filter(p => p.year === year).map(p => <li id={p.id} key={p.id}>
        <p>{p.authors && p.authors + '. '}<a className="citation-title" href={p.url}>{p.title}</a>. <em>{p.journal}</em>{p.citation && ', ' + p.citation} ({p.year}).</p>
        <div className="citation-meta"><span>{themes.find(([id]) => id === p.theme)?.[1]}</span>
        {p.member && <Link href={'/people/' + p.member + '/'}>{p.name} ↗</Link>}</div>
      </li>)}</ul>
    </section>)}
  </>;
}
