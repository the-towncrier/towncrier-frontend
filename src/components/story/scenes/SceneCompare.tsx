import { BeforeAfter } from '../kit/BeforeAfter';

interface SceneCompareProps {
  title: string;
  before: string;
  after: string;
  beforeLabel: string;
  afterLabel: string;
  beforeAlt: string;
  afterAlt: string;
}

export function SceneCompare({ title, ...rest }: SceneCompareProps) {
  return (
    <section className="px-3 py-24 md:px-6 md:py-32">
      <div className="mb-8 flex items-end justify-between gap-6 px-3 md:px-10">
        <h2 className="font-display text-5xl leading-none md:text-7xl">{title}</h2>
        <p className="hidden font-mono text-xs uppercase tracking-widest opacity-60 md:block">Drag ↔</p>
      </div>
      <div className="overflow-hidden rounded-[22px]">
        <BeforeAfter {...rest} />
      </div>
    </section>);

}