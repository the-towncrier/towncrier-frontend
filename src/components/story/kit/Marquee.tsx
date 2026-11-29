import { CSSProperties, Fragment, ReactNode } from 'react';

interface MarqueeProps {
  items: string[];
  duration?: number;
  reverse?: boolean;
  className?: string;
  separator?: ReactNode;
}

export function Marquee({ items, duration = 40, reverse = false, className = '', separator = '✦' }: MarqueeProps) {
  const row = (key: string) =>
  <div key={key} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={key === 'b'}>
      {items.map((it, i) =>
    <Fragment key={`${key}-${i}`}>
          <span className="whitespace-nowrap">{it}</span>
          <span className="opacity-60">{separator}</span>
        </Fragment>
    )}
    </div>;


  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className={`marquee flex w-max ${reverse ? 'marquee-reverse' : ''}`}
        style={{ '--marquee-duration': `${duration}s` } as CSSProperties}>
        
        {row('a')}
        {row('b')}
      </div>
    </div>);

}