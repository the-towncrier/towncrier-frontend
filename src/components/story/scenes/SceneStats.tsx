import { CountUp } from '../kit/CountUp';
import { FlowReveal } from '../kit/FlowReveal';
import { Stat } from '../../../types/story';

export function SceneStats({ items, note, tone = 'dark' }: {items: Stat[];note?: string;tone?: 'dark' | 'accent' | 'surface';}) {
  const bg = tone === 'accent' ? 'bg-s-accent text-s-on-accent' : tone === 'surface' ? 'bg-s-surface text-s-fg' : 'bg-s-bg text-s-fg';
  return (
    <section className={`px-5 py-14 sm:px-8 sm:py-24 md:px-16 md:py-36 ${bg}`}>
      <dl className="mx-auto grid max-w-[1300px] grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
        {items.map((s, i) => (
          <FlowReveal key={s.label} drift={20 + i * 8} className="flex min-w-0 flex-col">
            <dd className="font-display text-5xl sm:text-6xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl leading-none tracking-tight break-words">
              <CountUp to={s.value} prefix={s.prefix} suffix={s.suffix} decimals={s.decimals} />
            </dd>
            <dt className="mt-4 max-w-[16rem] text-sm sm:text-base opacity-75 leading-snug">{s.label}</dt>
          </FlowReveal>
        ))}
      </dl>
      {note && <p className="mx-auto mt-12 max-w-[1300px] font-mono text-[11px] uppercase tracking-wider opacity-55">{note}</p>}
    </section>);

}