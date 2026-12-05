# Yuvraj Singh — portfolio

A single-page portfolio in the visual language of the supplied resume reference:
white canvas, Inter, cobalt accents, hairline rules, and a content-first layout.
Built with Vite, React, and TypeScript; all content comes from one JSON file.

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (defaults to `http://localhost:5173`).

## Scripts

```bash
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
npm run lint       # ESLint
npm run check:data # validate src/data/profile.json and its image paths
```

## Editing content

Everything is in [`src/data/profile.json`](src/data/profile.json). The full
shape and rendering rules are in [`docs/CONTENT-GUIDE.md`](docs/CONTENT-GUIDE.md).
Empty fields and empty sections are not rendered.

Put images in `public/images/` and reference them as `/images/file.ext`.

## Deploy to Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new).
2. Vercel detects Vite. Build command `npm run build`, output `dist`.
3. `vercel.json` pins the same settings, so the default import works as-is.

No environment variables or backend are required.

## Design details

- Reference-derived type scale, spacing, colors, and mobile reflow.
- Inertial wheel scrolling matching the reference site.
- Cursor-following project previews on desktop, with a slow cross-fade slideshow for multi-image projects.
- Hover/press states on buttons, social circles, and project links.
- Keyboard focus rings, a skip link, `prefers-reduced-motion` support, and a
  print stylesheet.

## Note

Contact is direct: the phone and email in the header are `tel:` and `mailto:`
links. There is no form, so nothing can pretend to send a message.
