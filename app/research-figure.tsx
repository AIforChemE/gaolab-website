import Image from 'next/image';
import type { ResearchFigureData } from '../content/site';

export function ResearchFigure({ figure, compact = false }: { figure: ResearchFigureData; compact?: boolean }) {
  return (
    <figure className={compact ? 'research-figure research-figure-compact' : 'research-figure'}>
      <Image
        src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/research/${figure.file}`}
        width={figure.width}
        height={figure.height}
        alt={figure.alt}
        unoptimized
      />
      <figcaption>{figure.caption}</figcaption>
    </figure>
  );
}
