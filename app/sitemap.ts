import type { MetadataRoute } from 'next';
import { profile } from '@/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: profile.siteUrl, lastModified, changeFrequency: 'monthly', priority: 1 },
    ...profile.projects.map((project) => ({
      url: `${profile.siteUrl}/work/${project.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
