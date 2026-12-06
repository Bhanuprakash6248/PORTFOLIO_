'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { profile } from '@/data/profile';
import { usePrefersReducedMotion } from '@/lib/use-reduced-motion';

function Phone() {
  return (
    <div className="mx-auto w-[240px] rounded-[2rem] border border-line bg-surface p-3 shadow-2xl" aria-hidden>
      <div className="rounded-[1.5rem] bg-bg px-4 pb-5 pt-6">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-line" />
        <p className="font-display text-lg">StarAgent</p>
        <p className="mt-1 text-xs text-muted">Today’s book</p>
        <ul className="mt-4 grid gap-2 text-sm">
          {['A. Rao · policy due', 'M. Iyer · EMI 4/12', 'S. Khan · payment'].map((row) => (
            <li key={row} className="rounded-xl border border-line px-3 py-2">
              {row}
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-xl bg-accent px-3 py-2 text-center text-xs font-medium text-on-accent">
          New customer
        </div>
      </div>
    </div>
  );
}

export function Products() {
  const product = profile.products[0];
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [16, -8]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [-14, 10]);

  if (!product) return null;

  return (
    <section id="products" ref={ref} className="scroll-mt-24 border-t border-line">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2 className="font-display text-4xl tracking-tight sm:text-6xl">{product.name}</h2>
          <p className="mt-3 text-lg text-teal">{product.tagline}</p>
          <p className="mt-5 max-w-xl leading-relaxed text-muted">{product.description}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li key={feature} className="text-sm">
                {feature}
              </li>
            ))}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {product.stack.map((item) => (
              <li key={item} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center [perspective:900px]">
          {reduced ? (
            <Phone />
          ) : (
            <motion.div style={{ rotateX, rotateY, transformPerspective: 900 }}>
              <Phone />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
