import React from "react";
import { LucideIcon, CalendarIcon, CoinsIcon, MapPinIcon, RulerIcon, UsersIcon } from "lucide-react";
import { TemplateProps } from "../../../types/aiStory";
const pick = (label: string): LucideIcon => {
  const l = label.toLowerCase();
  if (/(people|men|women|pilgrim|soldier|followers|population|citizens)/.test(l)) return UsersIcon;
  if (/(year|day|month|reign|age|century)/.test(l)) return CalendarIcon;
  if (/(gold|money|naira|cost|worth|price|\$|£)/.test(l)) return CoinsIcon;
  if (/(km|mile|distance|long|tall|high|metre|meter)/.test(l)) return RulerIcon;
  return MapPinIcon;
};

/** Icon-led stats; the icon is chosen from what the number measures. */
export function StatsInfographic({
  story
}: TemplateProps) {
  return <section className="w-full bg-crier px-6 py-16 text-white md:px-14 md:py-20">
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(200px,1fr))]">
        {story.stats.map((s) => {
        const Icon = pick(s.label);
        return <li key={s.label}>
              <span className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-tc-sun text-ink"><Icon className="h-7 w-7" /></span>
              <p className="mt-5 font-anton text-5xl leading-none">{s.value}</p>
              <p className="mt-2 text-criersoft">{s.label}</p>
            </li>;
      })}
      </ul>
    </section>;
}