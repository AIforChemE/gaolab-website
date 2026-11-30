import { SiteFooter } from './site-footer';
import type { Metadata } from 'next';
import Link from 'next/link';
import { group } from '../content/site';
import './styles.css';

export const metadata: Metadata = {
  title: { default: 'The Research Group of Hanyu Gao · HKUST', template: '%s · The Research Group of Hanyu Gao' },
  icons: { icon: { url: (process.env.NEXT_PUBLIC_BASE_PATH || '') + '/gao-group-mark.svg', type: 'image/svg+xml' } },
  description: 'The Research Group of Hanyu Gao at HKUST develops computational methods for molecular design across scales.',
};

const navigation = [
  ['Home', '/'], ['Research', '/research/'], ['People', '/people/'],
  ['Publications', '/publications/'], ['Join Us', '/join/'],
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-inner">
            <Link className="wordmark" href="/">
              <span className="wordmark-institution">HKUST</span>
              <img className="wordmark-symbol" src={(process.env.NEXT_PUBLIC_BASE_PATH || '') + '/gao-group-mark.svg'} alt="" width={64} height={56} />
              <span className="wordmark-name">{group.name}</span>
            </Link>
            <nav aria-label="Main navigation">
              {navigation.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
