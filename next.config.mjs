/** @type {import('next').NextConfig} */

// `npm run export` sets STATIC_EXPORT=true and produces a fully static site in /out
// (GitHub Pages, Netlify, any static host). The optional LLM API route lives in
// `route.server.ts`, which is only picked up for server builds (Vercel / `next start`).
const isExport = process.env.STATIC_EXPORT === 'true';
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  reactStrictMode: true,
  pageExtensions: isExport ? ['tsx', 'ts'] : ['tsx', 'ts', 'server.ts'],
  ...(isExport
    ? {
        output: 'export',
        trailingSlash: true,
        images: { unoptimized: true },
        ...(basePath ? { basePath } : {}),
      }
    : {}),
};

export default nextConfig;
