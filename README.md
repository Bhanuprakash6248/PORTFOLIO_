# Bhanu Prakash Mandla — portfolio

Personal site for an AI engineer working on agentic and conversational systems. All visible copy lives in one file.

The homepage is a gate. One click opens the professional world (Pronix, agents, case studies). One click opens the personal world (NxtWave projects, services, StarAgent, CCBP certificates), carried over from the earlier site at https://bhanuprakash6248.github.io/Portfolio/.

## Edit content

Open [`data/profile.ts`](data/profile.ts).

- Name, tagline, links, and the hero line
- Story chapters
- Projects (case studies and `/work/[slug]` pages)
- StarAgent
- Skills, certifications, FAQs for the on-site agent
- `siteUrl` before you deploy (used for SEO, sitemap, and Open Graph)

Intentionally not on the site: ORRIVEX, the healthcare test-results voice agent, and founder framing.

### Profile photo (GIF)

EZGif exports work. Export a GIF, then save it as:

```
public/images/profile.gif
```

`profile.profileImage` already points there. Animated GIFs are shown with a normal image tag so the animation is preserved. Until the file exists, the hero shows initials. To use another filename, change `profileImage` in `data/profile.ts`. Set it to `''` to hide the portrait.

### Resume

Put your PDF at `public/resume.pdf`. The hero and contact links already point there.

### Certifications

The seven Kore.ai XO certificates live in `public/certificates/` and are listed in `profile.certifications`. The professional page shows them as a glass gallery. NxtWave certificates stay in the personal world.

### Tarsus / Simplr

The case study is a placeholder. Fill `problem`, `built`, and `integrations` in the Tarsus project when you have the details.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

**Vercel (recommended).** Import the repo. The optional chat API route is included. Add `OPENAI_API_KEY` only if you want the floating agent to call a model; without it, answers stay rule-based from `profile.faqs`.

**GitHub Pages (static).** The API route is omitted from the export, and the chat falls back to the same rules in the browser.

```bash
npm run export
```

Upload the `out` folder. If the site is served from a subpath, set `NEXT_PUBLIC_BASE_PATH` (for example `/PORTFOLIO`) before exporting.

Update `siteUrl` in `data/profile.ts` to the live URL.

## Interactions

- On each fresh load, PORTFOLIO mirror-flips letter by letter in Syne. The name sits on the left, the role on the right, then the frame fades out. Click, Enter, or Escape skips it. It does not play when the system asks for reduced motion.
- `/` opens the command palette (ignored while typing in a field)
- “Talk to my agent” answers FAQs from `profile.ts`
- Theme toggle stores light or dark in `localStorage`
- The hero cursor appears only over the hero, and only for a fine pointer
- `prefers-reduced-motion` swaps the pinned story for a static chapter list and stops the console loop

## Stack

Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis, and a small React Three Fiber accent in the hero that unmounts if WebGL fails or motion is reduced.
