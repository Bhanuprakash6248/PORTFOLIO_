'use client';

import { useEffect, useRef, useState } from 'react';
import { profile, type Certification } from '@/data/profile';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

export function Certifications() {
  const reduced = usePrefersReducedMotion();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const certs = profile.certifications as readonly Certification[];
  const open = active !== null ? certs[active] : null;

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || reduced || active !== null) return;

    let frame = 0;
    let paused = false;
    const tick = () => {
      if (!paused) {
        el.scrollLeft += 0.45;
        const loop = el.scrollWidth / 2;
        if (el.scrollLeft >= loop) el.scrollLeft -= loop;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);

    const pause = () => {
      paused = true;
    };
    const resume = () => {
      paused = false;
    };
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resume);
    return () => {
      window.cancelAnimationFrame(frame);
      el.removeEventListener('mouseenter', pause);
      el.removeEventListener('mouseleave', resume);
      el.removeEventListener('focusin', pause);
      el.removeEventListener('focusout', resume);
    };
  }, [reduced, active]);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActive(null);
      if (event.key === 'ArrowRight') setActive((index) => (index === null ? 0 : (index + 1) % certs.length));
      if (event.key === 'ArrowLeft') {
        setActive((index) => (index === null ? 0 : (index - 1 + certs.length) % certs.length));
      }
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [active, certs.length]);

  const strip = reduced ? certs : [...certs, ...certs];

  return (
    <section id="certifications" className="scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-page px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-4xl tracking-tight sm:text-6xl">Certifications</h2>
            <p className="mt-4 max-w-xl text-muted">
              Kore.ai XO Platform credentials. The row keeps moving until you hover it. Open one to read it full size.
              NxtWave certificates stay in the personal world.
            </p>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{certs.length} credentials</p>
        </div>

        <div
          ref={scrollerRef}
          className="mt-12 flex gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {strip.map((cert, index) => (
            <CertificateCard
              key={`${cert.id}-${index}`}
              cert={cert}
              tabbable={index < certs.length}
              onOpen={() => setActive(index % certs.length)}
            />
          ))}
        </div>
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/70 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          onClick={() => setActive(null)}
        >
          <div
            className="grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-line bg-surface/75 shadow-2xl backdrop-blur-xl md:grid-cols-[minmax(0,1.5fr)_minmax(16rem,0.7fr)] md:overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex min-h-[18rem] shrink-0 items-center justify-center bg-bg/40 p-4 sm:p-6">
              <img
                src={open.image}
                alt={`${open.title}, issued by ${open.issuer}`}
                className="max-h-[52vh] w-full rounded-xl object-contain md:max-h-[70vh]"
              />
            </div>
            <aside className="flex flex-col justify-between gap-6 border-t border-line p-6 md:border-l md:border-t-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{open.issuer}</p>
                <h3 className="mt-3 font-display text-3xl leading-tight tracking-tight">{open.title}</h3>
                <p className="mt-3 text-sm text-muted">{open.date}</p>
                <p className="mt-4 text-sm leading-relaxed">{open.details}</p>
                {open.verifyUrl ? (
                  <a href={open.verifyUrl} className="mt-4 inline-block text-sm text-teal" target="_blank" rel="noreferrer">
                    Verify
                  </a>
                ) : null}
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex gap-2">
                  <button
                    type="button"
                    className="rounded-full border border-line px-3 py-1.5 text-sm"
                    onClick={() => setActive((index) => (index === null ? 0 : (index - 1 + certs.length) % certs.length))}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-line px-3 py-1.5 text-sm"
                    onClick={() => setActive((index) => (index === null ? 0 : (index + 1) % certs.length))}
                  >
                    Next
                  </button>
                </div>
                <button type="button" className="text-sm text-muted" onClick={() => setActive(null)} autoFocus>
                  Close
                </button>
              </div>
            </aside>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function CertificateCard({
  cert,
  onOpen,
  tabbable,
}: {
  cert: Certification;
  onOpen: () => void;
  tabbable: boolean;
}) {
  return (
    <button
      type="button"
      tabIndex={tabbable ? 0 : -1}
      aria-hidden={tabbable ? undefined : true}
      onClick={onOpen}
      className="group relative w-[min(82vw,26rem)] shrink-0 overflow-hidden rounded-2xl border border-line bg-surface/40 text-left shadow-[0_16px_40px_rgb(15_20_48/0.16)] backdrop-blur-md transition-transform duration-300 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <img
        src={cert.image}
        alt=""
        className="aspect-[16/10] w-full bg-white object-contain"
      />
      <span className="absolute inset-x-0 bottom-0 bg-bg/60 px-4 py-3 backdrop-blur-md">
        <span className="block font-display text-lg leading-tight tracking-tight">{cert.title}</span>
        <span className="mt-1 block text-xs text-muted">
          {cert.issuer}
          <span aria-hidden> · </span>
          {cert.date}
        </span>
      </span>
    </button>
  );
}
