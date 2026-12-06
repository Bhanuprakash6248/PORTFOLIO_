'use client';

import { createContext, useContext, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export type World = 'professional' | 'personal';

type WorldValue = {
  world: World | null;
  setWorld: (next: World | null) => void;
};

const WorldContext = createContext<WorldValue | null>(null);

export function WorldState({ children }: { children: React.ReactNode }) {
  const params = useSearchParams();
  const router = useRouter();
  const raw = params.get('world');
  const world: World | null = raw === 'professional' || raw === 'personal' ? raw : null;

  const value = useMemo<WorldValue>(
    () => ({
      world,
      setWorld: (next) => {
        if (!next) router.push('/');
        else router.push(`/?world=${next}`);
      },
    }),
    [router, world],
  );

  return <WorldContext.Provider value={value}>{children}</WorldContext.Provider>;
}

export function useWorld() {
  const value = useContext(WorldContext);
  if (!value) throw new Error('useWorld must be used inside WorldState');
  return value;
}
