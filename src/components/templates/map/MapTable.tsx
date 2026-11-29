import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { RouteMap } from '../kit/RouteMap';

/** A small locator map above a gazetteer table of places. */
export function MapTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="rounded-[20px] bg-crierlight p-3 md:col-span-4">
          <RouteMap places={story.places} showLabels={false} className="h-[240px]" />
        </div>
        <table className="w-full self-start text-left md:col-span-8">
          <thead><tr className="border-b-2 border-crier font-mono text-xs text-crier"><th className="py-3 font-normal">#</th><th className="py-3 font-normal">Place</th><th className="py-3 font-normal">Role in the story</th></tr></thead>
          <tbody>
            {story.places.map((p, i) =>
            <tr key={p.name} className="border-b border-hair">
                <td className="py-3 pr-4 font-mono text-sm text-crier">{i + 1}</td>
                <td className="py-3 pr-4 font-tight text-lg font-bold">{p.name}</td>
                <td className="py-3 text-stone">{p.note}</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>);

}