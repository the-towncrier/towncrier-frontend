import React from 'react';
import { TemplateProps } from '../../../types/aiStory';
import { PersonAvatar } from '../kit/PersonAvatar';

/** Who's who, as a tidy reference table. */
export function PeopleTable({ story }: TemplateProps) {
  return (
    <section className="w-full bg-white px-6 py-16 text-ink md:px-14 md:py-20">
      <h2 className="font-tight text-3xl font-extrabold tracking-[-0.04em]">Who’s who</h2>
      <table className="mt-6 w-full text-left">
        <thead>
          <tr className="border-b-2 border-crier font-mono text-xs text-crier">
            <th className="py-3 font-normal">Name</th>
            <th className="hidden py-3 font-normal md:table-cell">Role</th>
            <th className="hidden py-3 font-normal md:table-cell">Why they matter</th>
          </tr>
        </thead>
        <tbody>
          {story.people.map((p) =>
          <tr key={p.name} className="border-b border-hair align-middle">
              <td className="py-4 pr-4">
                <div className="flex items-center gap-3">
                  <PersonAvatar person={p} className="h-11 w-11 text-sm" />
                  <div><p className="font-tight text-lg font-bold">{p.name}</p><p className="text-sm text-stone md:hidden">{p.role}</p></div>
                </div>
              </td>
              <td className="hidden py-4 pr-4 text-stone md:table-cell">{p.role}</td>
              <td className="hidden py-4 md:table-cell">{p.line}</td>
            </tr>
          )}
        </tbody>
      </table>
    </section>);

}