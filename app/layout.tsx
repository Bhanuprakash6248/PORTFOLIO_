import type { Metadata } from 'next';
import { Bricolage_Grotesque, Instrument_Sans, Syne } from 'next/font/google';
import { profile } from '@/data/profile';
import { Providers } from '@/components/providers';
import './globals.css';

const display = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

const body = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const intro = Syne({
  subsets: ['latin'],
  variable: '--font-intro',
  display: 'swap',
  weight: ['600', '700'],
});

const title = `${profile.name} · AI Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s · ${profile.name}`,
  },
  description: profile.summary,
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    type: 'website',
    url: profile.siteUrl,
    title,
    description: profile.tagline,
    images: [{ url: '/og.svg', width: 1200, height: 630, alt: profile.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: profile.tagline,
    images: ['/og.svg'],
  },
  robots: { index: true, follow: true },
};

const themeBoot = `try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    worksFor: { '@type': 'Organization', name: profile.company },
    email: profile.email,
    url: profile.siteUrl,
    address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'IN' },
    sameAs: [profile.linkedin, profile.github],
    alumniOf: profile.education.institution,
  };

  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${intro.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
