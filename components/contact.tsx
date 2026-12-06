import { profile } from '@/data/profile';

const links = [
  { label: 'Email', href: `mailto:${profile.email}`, text: profile.email },
  { label: 'LinkedIn', href: profile.linkedin, text: 'bhanu-prakash-mandla' },
  { label: 'GitHub', href: profile.github, text: profile.githubHandle },
  { label: 'Resume', href: profile.resumeUrl, text: 'Download PDF' },
];

export function Contact({
  heading = profile.contact.heading,
  body = profile.contact.body,
}: {
  heading?: string;
  body?: string;
}) {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-page px-5 py-24 sm:px-8 sm:py-32">
        <h2 className="max-w-4xl font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-tight">
          {heading}
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted">{body}</p>
        <ul className="mt-12 grid min-w-0 gap-6 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.label} className="min-w-0">
              <a
                href={link.href}
                className="group block"
                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...(link.label === 'Resume' && link.href.startsWith('/') ? { download: true } : {})}
              >
                <span className="block text-sm text-muted">{link.label}</span>
                <span className="mt-1 block break-all font-display text-2xl text-ink group-hover:text-accent">
                  {link.label === 'Resume' ? 'Open resume' : link.text}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
