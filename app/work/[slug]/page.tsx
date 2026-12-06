import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { profile } from '@/data/profile';
import { ArchitectureDiagram } from '@/components/architecture';

type Params = { slug: string };

export function generateStaticParams() {
  return profile.projects.map((project) => ({ slug: project.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const project = profile.projects.find((item) => item.slug === params.slug);
  if (!project) return { title: 'Work' };
  return { title: project.title, description: project.summary };
}

export default function WorkDetailPage({ params }: { params: Params }) {
  const project = profile.projects.find((item) => item.slug === params.slug);
  if (!project) notFound();

  const architecture = 'architecture' in project ? project.architecture : undefined;

  return (
    <main className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-20">
      <Link href="/#work" className="text-sm text-teal hover:text-accent">
        All work
      </Link>
      <p className="mt-8 text-sm text-muted">
        {project.client} · {project.role}
      </p>
      <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight tracking-tight sm:text-6xl">{project.title}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted">{project.summary}</p>

      {architecture ? (
        <div className="mt-12">
          <ArchitectureDiagram
            agent={architecture.agent}
            systems={architecture.systems}
            notes={architecture.notes}
          />
        </div>
      ) : null}

      <div className="mt-14 grid gap-12 lg:grid-cols-2">
        <section>
          <h2 className="font-display text-2xl">Problem</h2>
          <p className="mt-4 leading-relaxed text-muted">{project.problem}</p>
        </section>
        <section>
          <h2 className="font-display text-2xl">What I built</h2>
          <ul className="mt-4 grid gap-3">
            {project.built.map((item) => (
              <li key={item} className="border-l-2 border-accent/70 pl-4 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-2xl">Integrations</h2>
          <ul className="mt-4 grid gap-2 text-muted">
            {project.integrations.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="font-display text-2xl">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-line px-3 py-1 text-sm">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
