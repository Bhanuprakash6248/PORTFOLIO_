import Link from 'next/link';
import { profile } from '@/data/profile';

const worlds = [
  {
    id: 'professional' as const,
    href: '/?world=professional',
    kicker: 'Professional',
    title: 'Agents at work',
    body: 'Pronix, Kore.ai, and the systems behind support — Salesforce, OMS, SAP, Five9.',
    mark: '01',
  },
  {
    id: 'personal' as const,
    href: '/?world=personal',
    kicker: 'Personal',
    title: 'Things I shipped myself',
    body: 'NxtWave builds, interface practice, StarAgent, and the certificates from learning the web.',
    mark: '02',
  },
];

export function Gateway() {
  return (
    <main id="top" className="mx-auto grid min-h-[calc(100dvh-4.5rem)] max-w-page px-5 py-8 sm:px-8 lg:grid-cols-2 lg:py-10">
      <div className="mb-8 lg:col-span-2">
        <p className="text-sm text-teal">
          {profile.location}
          <span className="text-muted"> · </span>
          {profile.name}
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[0.95] tracking-tight">
          Two worlds. One click each.
        </h1>
      </div>
      {worlds.map((item) => (
        <Link
          key={item.id}
          href={item.href}
          className="group flex flex-col justify-between border-t border-line py-8 outline-none lg:border-t-0 lg:px-8 lg:py-6 lg:first-of-type:border-r lg:first-of-type:pl-0 lg:last-of-type:pr-0"
        >
          <span className="font-mono text-sm text-accent">{item.mark}</span>
          <span className="mt-10">
            <span className="block text-sm text-teal">{item.kicker}</span>
            <span className="mt-2 block font-display text-4xl tracking-tight group-hover:text-accent sm:text-5xl">
              {item.title}
            </span>
            <span className="mt-4 block max-w-md text-base leading-relaxed text-muted">{item.body}</span>
          </span>
          <span className="mt-8 text-sm text-ink">Open</span>
        </Link>
      ))}
    </main>
  );
}
