'use client';

import { useState } from 'react';
import Link from 'next/link';
import { profile } from '@/data/profile';
import { ArchitectureDiagram } from '@/components/architecture';

export function WorkSection() {
  const featured = profile.projects.find((project) => project.featured) ?? profile.projects[0];
  const architecture = 'architecture' in featured ? featured.architecture : undefined;
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="work" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl tracking-tight sm:text-6xl">Selected work</h2>
          <p className="max-w-sm text-sm text-muted">Enterprise support systems, told as the workflows they actually run.</p>
        </div>

        <article className="mt-12 grid items-start gap-8 lg:grid-cols-2">
          <div>
            <p className="text-sm text-teal">
              {featured.client} · {featured.role}
            </p>
            <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">{featured.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{featured.summary}</p>
            <Link
              href={`/work/${featured.slug}`}
              className="mt-6 inline-flex text-sm text-accent hover:underline"
            >
              Read the case study
            </Link>
          </div>
          {architecture ? (
            <ArchitectureDiagram agent={architecture.agent} systems={architecture.systems} notes={architecture.notes} />
          ) : null}
        </article>

        <div className="mt-16 border-t border-line">
          {profile.projects.map((project) => {
            const expanded = open === project.slug;
            const panelId = `${project.slug}-panel`;
            return (
              <div key={project.slug} className="border-b border-line">
                <button
                  type="button"
                  className="flex w-full items-baseline justify-between gap-4 py-5 text-left"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={() => setOpen(expanded ? null : project.slug)}
                >
                  <span>
                    <span className="block font-display text-2xl sm:text-3xl">{project.title}</span>
                    <span className="mt-1 block text-sm text-muted">{project.client}</span>
                  </span>
                  <span className="font-mono text-sm text-accent" aria-hidden>
                    {expanded ? '–' : '+'}
                  </span>
                </button>
                {expanded ? (
                  <div id={panelId} className="grid gap-4 pb-6 lg:grid-cols-[1.4fr_0.8fr]">
                    <p className="leading-relaxed text-muted">{project.problem}</p>
                    <div>
                      <ul className="grid gap-2 text-sm">
                        {project.built.slice(0, 3).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      <Link href={`/work/${project.slug}`} className="mt-4 inline-block text-sm text-teal">
                        Full write-up
                      </Link>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
