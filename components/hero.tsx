'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { profile } from '@/data/profile';
import { AgentConsole } from '@/components/agent-console';
import { HeroCursor } from '@/components/hero-cursor';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

const HeroOrb = dynamic(() => import('@/components/hero-orb').then((mod) => mod.HeroOrb), {
  ssr: false,
});

function Portrait() {
  const [status, setStatus] = useState<'checking' | 'ready' | 'missing'>('checking');

  useEffect(() => {
    if (!profile.profileImage) {
      setStatus('missing');
      return;
    }
    const probe = new Image();
    probe.onload = () => setStatus('ready');
    probe.onerror = () => setStatus('missing');
    probe.src = profile.profileImage;
  }, []);

  if (status !== 'ready') {
    return (
      <div
        aria-hidden
        className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full border border-line bg-surface font-display text-xl"
      >
        BP
      </div>
    );
  }

  return (
    // Animated GIF (EZGif) — next/image would flatten the motion.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={profile.profileImage}
      alt={profile.profileImageAlt}
      width={72}
      height={72}
      className="h-[4.5rem] w-[4.5rem] shrink-0 rounded-full border border-accent/60 object-cover"
    />
  );
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const [pointerFine, setPointerFine] = useState(false);
  const [inside, setInside] = useState(false);

  return (
    <section
      id="top"
      className={`relative overflow-hidden ${inside && pointerFine && !reduced ? 'hero-live-cursor' : ''}`}
      onMouseEnter={() => {
        setInside(true);
        setPointerFine(window.matchMedia('(pointer: fine)').matches);
      }}
      onMouseLeave={() => setInside(false)}
    >
      <HeroCursor active={inside && pointerFine && !reduced} />
      <HeroOrb />
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-6">
          <div className="flex items-center gap-4">
            <Portrait />
            <p className="text-sm text-teal">
              {profile.location}
              <span className="text-muted"> · </span>
              {profile.company}
              <span className="text-muted"> · </span>
              {profile.experienceYears}
            </p>
          </div>
          <h1 className="mt-8 font-display text-[clamp(3.25rem,7vw,5.75rem)] leading-[0.92] tracking-tight">
            {profile.name.split(' ').slice(0, -1).join(' ')}
            <br />
            {profile.name.split(' ').slice(-1)}
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-snug text-ink/90 sm:text-2xl">{profile.tagline}</p>
          <p className="mt-4 text-base text-muted">
            {profile.title}
            <span className="text-line"> / </span>
            {profile.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {profile.heroCtas.map((cta) => (
              <a
                key={cta.label}
                href={cta.href}
                {...(cta.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                {...('download' in cta ? { download: true } : {})}
                className={
                  cta.href.startsWith('#')
                    ? 'rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-on-accent'
                    : 'rounded-full border border-line px-5 py-2.5 text-sm text-ink hover:border-accent'
                }
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <AgentConsole />
        </div>
      </div>
    </section>
  );
}
