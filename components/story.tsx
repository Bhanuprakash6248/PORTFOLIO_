'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';
import { StoryArt } from '@/components/story-art';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

export function Story() {
  const reduced = usePrefersReducedMotion();
  const [touch, setTouch] = useState(false);
  const root = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const chapters = profile.story.chapters;
  const [active, setActive] = useState(0);
  const chapter = chapters[active] ?? chapters[0];

  useEffect(() => {
    const media = window.matchMedia('(pointer: coarse)');
    const update = () => setTouch(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, []);

  const simple = reduced || touch;

  useEffect(() => {
    if (simple) return;
    let alive = true;
    let revert: (() => void) | null = null;

    (async () => {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      if (!alive || !root.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: 'top 72px',
        end: 'bottom bottom',
        pin: '[data-story-stage]',
        scrub: 0.35,
        onUpdate: (self) => {
          const count = chapters.length;
          const next = Math.min(count - 1, Math.floor(self.progress * count));
          if (rail.current) rail.current.style.setProperty('--progress', `${self.progress * 100}%`);
          setActive((current) => (current === next ? current : next));
        },
      });

      revert = () => trigger.kill();
    })();

    return () => {
      alive = false;
      revert?.();
    };
  }, [simple, chapters.length]);

  if (simple) {
    return (
      <section id="story" className="scroll-mt-24 border-t border-line">
        <div className="mx-auto max-w-page px-5 py-20 sm:px-8">
          <h2 className="max-w-3xl font-display text-4xl tracking-tight sm:text-6xl">{profile.story.heading}</h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">{profile.story.intro}</p>
          <ol className="mt-14 grid gap-12">
            {chapters.map((item, index) => (
              <li key={item.id} className="grid items-center gap-6 border-t border-line pt-8 lg:grid-cols-2">
                <div>
                  <p className="font-mono text-sm text-accent">
                    {String(index + 1).padStart(2, '0')}
                    {item.meta ? <span className="text-muted"> · {item.meta}</span> : null}
                  </p>
                  <h3 className="mt-3 font-display text-3xl">{item.title}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-muted">{item.body}</p>
                </div>
                <StoryArt kind={item.illustration} />
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      id="story"
      ref={root}
      className="scroll-mt-24 border-t border-line"
      style={{ height: `${chapters.length * 100}vh` }}
    >
      <div data-story-stage className="flex h-[calc(100vh-72px)] items-center bg-bg">
        <div className="mx-auto grid w-full max-w-page grid-cols-[auto_1fr] items-center gap-6 px-5 sm:px-8 lg:grid-cols-[auto_1.1fr_0.9fr] lg:gap-12">
          <div className="flex h-[60vh] flex-col items-center gap-3">
            <div ref={rail} className="rail-progress w-px flex-1" style={{ ['--progress' as string]: '0%' }} />
            <p className="font-mono text-xs text-muted">
              {String(active + 1).padStart(2, '0')}
            </p>
          </div>
          <div>
            <p className="text-sm text-teal">{profile.story.heading}</p>
            <h2 className="mt-3 font-display text-4xl tracking-tight sm:text-5xl">{chapter.title}</h2>
            {chapter.meta ? <p className="mt-3 font-mono text-sm text-accent">{chapter.meta}</p> : null}
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{chapter.body}</p>
          </div>
          <div className="col-span-2 lg:col-span-1">
            <StoryArt kind={chapter.illustration} active />
          </div>
        </div>
      </div>
    </section>
  );
}
