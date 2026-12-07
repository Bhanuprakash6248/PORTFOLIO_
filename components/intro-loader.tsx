
'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { profile } from '@/data/profile';

const WORD = 'PORTFOLIO';
const HOLD_MS = 2400;
const LEAVE_MS = 650;

const nameParts = profile.name.split(' ');
const familyName = nameParts.pop() ?? '';
const givenName = nameParts.join(' ');

export function IntroLoader() {
  const [show, setShow] = useState(true);
  const [leaving, setLeaving] = useState(false);

  const leavingRef = useRef(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startLeave = useCallback(() => {
    if (leavingRef.current) return;

    leavingRef.current = true;
    setLeaving(true);

    hideTimer.current = setTimeout(() => {
      setShow(false);
    }, LEAVE_MS);
  }, []);

  useEffect(() => {
    if (!show) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }, [show]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShow(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const holdTimer = setTimeout(startLeave, HOLD_MS);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter') {
        clearTimeout(holdTimer);
        startLeave();
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(holdTimer);

      if (hideTimer.current) {
        clearTimeout(hideTimer.current);
      }

      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [startLeave]);

  if (!show) return null;

  return (
    <div
      className={`intro-screen fixed inset-0 z-[80] flex items-center justify-center bg-bg text-ink ${
        leaving ? 'intro-leave' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label={`${profile.name}. ${profile.title}. Opening portfolio.`}
    >
      {/* Background details */}
      <div className="intro-glow" aria-hidden="true" />

      <div className="intro-content w-full max-w-7xl px-6">

        {/* Top metadata */}
        <div className="intro-top flex justify-between items-center">
          <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted">
            Independent Developer
          </span>

          <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
            EST. 2026
          </span>
        </div>

        {/* Main composition */}
        <div className="intro-grid grid items-center gap-10 py-20 md:grid-cols-[1fr_auto_1fr] md:gap-12">

          {/* Name */}
          <div className="intro-name text-center md:text-right">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              Based in {profile.location}
            </p>

            <h1 className="font-display text-[clamp(2rem,3.5vw,3.2rem)] font-semibold leading-[0.95] tracking-tight">
              {givenName}
            </h1>

            <p className="font-display text-[clamp(2rem,3.5vw,3.2rem)] font-semibold leading-[0.95] tracking-tight text-teal">
              {familyName}
            </p>
          </div>

          {/* Center typography */}
          <div className="intro-center text-center">
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
              Welcome to my world
            </p>

            <h2 className="font-display text-[clamp(2.5rem,7vw,6rem)] font-bold leading-none tracking-[-0.065em]">
              <span className="sr-only">{WORD}</span>

              <span aria-hidden="true" className="inline-flex">
                {WORD.split('').map((letter, index) => (
                  <span
                    key={`${letter}-${index}`}
                    className="intro-letter"
                    style={{
                      animationDelay: `${0.12 + index * 0.075}s`,
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h2>

            <p className="mt-5 font-mono text-[10px] tracking-[0.18em] text-muted">
              DESIGN · ENGINEERING · INTELLIGENCE
            </p>
          </div>

          {/* Professional identity */}
          <div className="intro-role text-center md:text-left">
            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
              Currently
            </p>

            <h3 className="font-display text-xl font-semibold leading-tight">
              {profile.title}
            </h3>

            <p className="mt-2 max-w-[230px] text-sm leading-relaxed text-muted md:mx-0 mx-auto">
              {profile.subtitle}
            </p>

            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.15em] text-teal">
              Building what comes next.
            </p>
          </div>
        </div>

        {/* Bottom progress */}
        <div className="intro-bottom">
          <div className="mb-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            <span>Initializing experience</span>
            <span>Welcome</span>
          </div>

          <div className="intro-progress-track">
            <div className="intro-progress-fill" />
          </div>

          <div className="mt-5 flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted">
              AI / FULL-STACK / CREATIVE ENGINEERING
            </span>

            <button
              type="button"
              onClick={startLeave}
              className="intro-skip font-mono text-[10px] uppercase tracking-[0.15em] text-ink hover:text-accent transition-colors"
            >
              Skip Intro ↗
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
