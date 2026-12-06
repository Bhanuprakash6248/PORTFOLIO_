import { profile } from '@/data/profile';

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-page flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>
          {profile.name} · {profile.location}
        </p>
        <p>
          {profile.title} at {profile.company}
        </p>
      </div>
    </footer>
  );
}
