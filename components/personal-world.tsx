import { profile } from '@/data/profile';
import { Products } from '@/components/products';
import { Contact } from '@/components/contact';

export function PersonalWorld() {
  const personal = profile.personal;

  return (
    <main id="top">
      <section className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
        <p className="text-sm text-teal">Personal · NxtWave and after</p>
        <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
          {personal.title}
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-snug text-ink/90">{personal.line}</p>
        <p className="mt-6 max-w-2xl leading-relaxed text-muted">{personal.about}</p>
      </section>

      <section id="personal-projects" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Projects from the first portfolio</h2>
          <div className="mt-10 border-t border-line">
            {personal.projects.map((project) => (
              <article key={project.name} className="grid gap-3 border-b border-line py-6 sm:grid-cols-[12rem_1fr_auto] sm:items-baseline">
                <h3 className="font-display text-2xl">{project.name}</h3>
                <p className="leading-relaxed text-muted">
                  <span className="text-teal">{project.stack}. </span>
                  {project.summary}
                </p>
                <a href={project.href} target="_blank" rel="noreferrer" className="text-sm text-accent">
                  Open live
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">How I practiced the craft</h2>
          <ol className="mt-10 grid gap-8">
            {personal.services.map((service, index) => (
              <li key={service.title} className="grid gap-2 border-t border-line pt-6 sm:grid-cols-[4rem_1fr]">
                <span className="font-mono text-sm text-accent">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-display text-2xl">{service.title}</h3>
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted">{service.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Products />

      <section id="certificates" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-page px-5 py-16 sm:px-8 sm:py-24">
          <h2 className="font-display text-4xl tracking-tight sm:text-5xl">NxtWave CCBP</h2>
          <p className="mt-4 max-w-xl text-muted">Ten certificates from the earlier portfolio. Each opens the original image.</p>
          <ul className="mt-8 border-t border-line">
            {personal.certificates.map((certificate) => (
              <li key={certificate.name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                <span>{certificate.name}</span>
                <a href={certificate.href} target="_blank" rel="noreferrer" className="shrink-0 text-sm text-teal">
                  View
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact heading={personal.contact.heading} body={personal.contact.body} />
    </main>
  );
}
