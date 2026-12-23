# Creative Scrolling Playground

An experimental, editorial-style showcase of scroll-driven animation built with **React + Vite + TypeScript + GSAP ScrollTrigger**.

## Sections

| # | Study | Techniques |
|---|---|---|
| 01 | Typography Reveal | pre-split chars/words, per-line stagger & speed, scroll-linked word highlight |
| 02 | Parallax Gallery | `data-speed` layers, nested image parallax, background plane |
| 03 | Pinned Storytelling | `pin`, `scrub`, label snapping, synced title / image / colour |
| 04 | Horizontal Gallery | pinned horizontal track, `containerAnimation` |
| 05 | Mask Reveal | `clip-path` circle → rect → full bleed, circle / inset / polygon masks |
| 06 | Typography Transformation | FLIP-style scale & move, colour shifts, sticky + scrub ending |

## Getting started

```bash
npm install
npm run dev      # development server
npm run build    # type-check + production build
npm run preview  # serve the build
```

## Notes

- Every section uses `useGSAP({ scope })` with `gsap.matchMedia()`, so animations and ScrollTriggers are reverted on unmount and on breakpoint changes.
- **Desktop / tablet:** full pinned and horizontal experiences.
- **Mobile (< 768px):** pins are replaced by stacked layouts, a native scroll-snap carousel and CSS `position: sticky`.
- **`prefers-reduced-motion`:** no pinning or scrubbing; content fades in and final states are shown.
- Placeholder photography comes from [picsum.photos](https://picsum.photos); swap the seeds in `src/data/content.ts` for your own images.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to **GitHub Pages**.
The workflow passes the repository sub-path to Vite (`--base=/<repo-name>/`), so no config change is needed locally.

One-time setup: in the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
