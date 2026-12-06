'use client';

import { useEffect, useRef } from 'react';

export function HeroCursor({ active }: { active: boolean }) {
  const dot = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!active) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let trailX = x;
    let trailY = y;
    let frame = 0;

    const onMove = (event: MouseEvent) => {
      x = event.clientX;
      y = event.clientY;
    };

    const loop = () => {
      trailX += (x - trailX) * 0.16;
      trailY += (y - trailY) * 0.16;
      if (dot.current) {
        dot.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (trail.current) {
        trail.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%)`;
      }
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(frame);
    };
  }, [active]);

  if (!active) return null;

  return (
    <div aria-hidden className="pointer-events-none">
      <div
        ref={trail}
        className="fixed left-0 top-0 z-[70] h-8 w-8 rounded-full border border-teal/80"
      />
      <div ref={dot} className="fixed left-0 top-0 z-[71] h-2.5 w-2.5 rounded-full bg-accent" />
    </div>
  );
}
