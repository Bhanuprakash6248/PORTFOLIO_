'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { profile } from '@/data/profile';

export function Skills({ groupIds }: { groupIds?: readonly string[] }) {
  const groups = groupIds
    ? profile.skillGroups.filter((group) => groupIds.includes(group.id))
    : profile.skillGroups;
  const [groupId, setGroupId] = useState<string>('all');
  const [active, setActive] = useState<string | null>(null);

  const skills = useMemo(() => {
    if (groupId === 'all') {
      return groups.flatMap((group) => group.skills.map((skill) => ({ skill, group: group.label })));
    }
    const group = groups.find((item) => item.id === groupId);
    return (group?.skills ?? []).map((skill) => ({ skill, group: group?.label ?? '' }));
  }, [groupId, groups]);

  const matches = active
    ? profile.projects.filter((project) => (project.skills as readonly string[]).includes(active))
    : [];

  return (
    <section id="skills" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-28">
        <h2 className="font-display text-4xl tracking-tight sm:text-6xl">Skills in orbit</h2>
        <p className="mt-4 max-w-xl text-muted">Hover a skill to see which case studies used it.</p>

        <div className="hide-scrollbar mt-8 flex w-full min-w-0 max-w-full gap-2 overflow-x-auto" role="toolbar" aria-label="Skill groups">
          <button
            type="button"
            aria-pressed={groupId === 'all'}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${groupId === 'all' ? 'bg-accent text-on-accent' : 'border border-line text-muted'}`}
            onClick={() => setGroupId('all')}
          >
            All
          </button>
          {groups.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-pressed={groupId === group.id}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm ${groupId === group.id ? 'bg-accent text-on-accent' : 'border border-line text-muted'}`}
              onClick={() => setGroupId(group.id)}
            >
              {group.label}
            </button>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {skills.map(({ skill, group }) => {
            const on = active === skill;
            return (
              <li key={`${group}-${skill}`}>
                <button
                  type="button"
                  className={`rounded-full border px-3 py-1.5 text-sm ${
                    on ? 'border-accent bg-accent/15 text-ink' : 'border-line text-muted hover:border-teal hover:text-ink'
                  }`}
                  aria-pressed={on}
                  onMouseEnter={() => setActive(skill)}
                  onFocus={() => setActive(skill)}
                  onClick={() => setActive(on ? null : skill)}
                >
                  {skill}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 min-h-16 text-sm" aria-live="polite">
          {active ? (
            matches.length ? (
              <p>
                <span className="text-teal">{active}</span>
                <span className="text-muted"> shows up in </span>
                {matches.map((project, index) => (
                  <span key={project.slug}>
                    <Link href={`/work/${project.slug}`} className="text-ink underline decoration-accent/70">
                      {project.client}
                    </Link>
                    {index < matches.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </p>
            ) : (
              <p className="text-muted">{active} is part of the toolkit, not pinned to a public case study yet.</p>
            )
          ) : (
            <p className="text-muted">Select a skill.</p>
          )}
        </div>
      </div>
    </section>
  );
}
