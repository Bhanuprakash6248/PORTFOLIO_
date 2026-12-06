import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto max-w-page px-5 py-24 sm:px-8">
      <h1 className="font-display text-5xl">This page is not on the map.</h1>
      <p className="mt-4 text-muted">The link may be out of date.</p>
      <Link href="/" className="mt-8 inline-block text-accent">
        Back home
      </Link>
    </main>
  );
}
