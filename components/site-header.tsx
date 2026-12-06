'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '@/data/profile';
import { ThemeToggle } from '@/components/theme-toggle';
import { useWorld, type World } from '@/components/world';

function sectionHref(href: string, onHome: boolean, world: World | null) {
  if (!href.startsWith('#')) return href;
  if (onHome && world) return href;
  return `/?world=${world ?? 'professional'}${href}`;
}

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === '/';
  const { world, setWorld } = useWorld();
  const [open, setOpen] = useState(false);
  const active: World | null = world ?? (onHome ? null : 'professional');
  const links = active === 'personal' ? profile.personalNav : active === 'professional' ? profile.nav : [];

  return (
    <header className="sticky top-0 z-30 border-b border-line/80 bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="font-display text-lg tracking-tight text-ink" onClick={() => setOpen(false)}>
          {profile.shortName}
          <span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {active ? (
            <div className="flex items-center gap-2 border-r border-line pr-4">
              {(['professional', 'personal'] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active === item}
                  className={`rounded-full px-3 py-1 text-sm ${active === item ? 'bg-accent text-on-accent' : 'text-muted hover:text-ink'}`}
                  onClick={() => setWorld(item)}
                >
                  {item === 'professional' ? 'Professional' : 'Personal'}
                </button>
              ))}
            </div>
          ) : null}
          {links.map((item) => (
            <a key={item.href} href={sectionHref(item.href, onHome, active)} className="text-sm text-muted hover:text-ink">
              {item.label}
            </a>
          ))}
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            className="rounded-full border border-line px-3 py-1.5 text-sm"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-line px-5 py-4 md:hidden" aria-label="Mobile">
          <ul className="grid gap-3">
            {(['professional', 'personal'] as const).map((item) => (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={active === item}
                  className="text-base text-ink"
                  onClick={() => {
                    setWorld(item);
                    setOpen(false);
                  }}
                >
                  {item === 'professional' ? 'Professional world' : 'Personal world'}
                </button>
              </li>
            ))}
            {links.map((item) => (
              <li key={item.href}>
                <a
                  href={sectionHref(item.href, onHome, active)}
                  className="text-base text-muted"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
