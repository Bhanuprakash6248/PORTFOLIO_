'use client';

import { Suspense, type ReactNode } from 'react';
import { SmoothScroll } from '@/components/smooth-scroll';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { CommandPalette } from '@/components/command-palette';
import { AgentChat } from '@/components/agent-chat';
import { IntroLoader } from '@/components/intro-loader';
import { WorldState } from '@/components/world';

function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <IntroLoader />
      <SmoothScroll />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>
      <WorldState>
        <SiteHeader />
        <div id="content">{children}</div>
      </WorldState>
      <SiteFooter />
      <AgentChat />
      <CommandPalette />
    </>
  );
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<main className="px-5 py-16 text-muted">Loading…</main>}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
