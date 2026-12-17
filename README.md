# Hanging ID Card Profile

Interactive personal profile page featuring a physics-driven hanging ID card lanyard, spotlight hover/drag portrait reveal, and responsive social links.

## Tech Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Lucide Icons

## Project Structure

- `src/App.tsx` — Main responsive layout, customize drawer, and profile state
- `src/components/HangingIdCard.tsx` — Verlet rope physics lanyard and draggable ID card
- `src/components/SpotlightPhoto.tsx` — Radial spotlight portrait reveal
- `src/components/SocialLinks.tsx` — Social platform tiles with hover/touch glow and Web Audio sound effect
- `src/utils/fixedHtml.ts` — Standalone single-file HTML exporter
- `public/assets/aistudio/` — Static images and audio assets
- `netlify.toml` & `public/_redirects` — Netlify build, SPA routing, and header configuration

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Type Check

```bash
npm run lint
npm run build
```

The production bundle is output to `dist/`.
