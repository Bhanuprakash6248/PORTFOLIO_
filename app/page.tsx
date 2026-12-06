import { Suspense } from 'react';
import { HomeSwitch } from '@/components/home-switch';

export default function HomePage() {
  return (
    <Suspense fallback={<main className="px-5 py-16 text-muted">Loading…</main>}>
      <HomeSwitch />
    </Suspense>
  );
}
