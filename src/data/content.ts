/* Content for every section. Images are picsum.photos seeds (see components/Picture). */

export type ParallaxItem =
  | {
      kind: 'image'
      seed: string
      w: number
      h: number
      mono?: boolean
      caption: string
      speed: number
      /** desktop placement, % of the stage */
      x: number
      y: number
      width: number
      z?: number
    }
  | {
      kind: 'text'
      title: string
      body: string
      speed: number
      x: number
      y: number
      width: number
      z?: number
    }

export const PARALLAX: ParallaxItem[] = [
  { kind: 'image', seed: 'csp-dune', w: 800, h: 1000, caption: 'Fig. 01 — Dune, 05:42', speed: 0.5, x: 5, y: 3, width: 30 },
  { kind: 'image', seed: 'csp-glass', w: 900, h: 640, caption: 'Fig. 02 — Glasshouse', speed: 1.35, x: 60, y: 0, width: 22, z: 3 },
  {
    kind: 'text',
    title: 'Depth is a lie told at different speeds.',
    body: 'Background layers crawl, foreground layers sprint. The eye reads the difference as distance.',
    speed: 0.9,
    x: 41,
    y: 22,
    width: 26,
    z: 2,
  },
  { kind: 'image', seed: 'csp-coast', w: 800, h: 1040, mono: false, caption: 'Fig. 03 — Coast (colour)', speed: 0.3, x: 72, y: 27, width: 23 },
  { kind: 'image', seed: 'csp-stair', w: 800, h: 800, caption: 'Fig. 04 — Stairwell', speed: 1.55, x: 14, y: 47, width: 19, z: 3 },
  { kind: 'image', seed: 'csp-tower', w: 800, h: 1100, caption: 'Fig. 05 — Tower', speed: 0.75, x: 39, y: 53, width: 27 },
  {
    kind: 'text',
    title: 'Speed ∝ proximity',
    body: 'data-speed 0.3 → 1.55. Each layer maps scroll progress to its own y-range with scrub.',
    speed: 1.2,
    x: 73,
    y: 70,
    width: 20,
    z: 2,
  },
  { kind: 'image', seed: 'csp-field', w: 900, h: 600, caption: 'Fig. 06 — Field', speed: 1.1, x: 3, y: 80, width: 22, z: 1 },
]

export type Chapter = {
  num: string
  kicker: string
  title: string
  body: string
  seed: string
  bg: string
  fg: string
  accent: string
}

export const CHAPTERS: Chapter[] = [
  {
    num: '01',
    kicker: 'Pin',
    title: 'Hold the frame.',
    body: 'The stage is pinned while the scroll keeps flowing. Scroll distance turns into story time instead of page movement.',
    seed: 'csp-studio',
    bg: '#0c0c0c',
    fg: '#f1eee8',
    accent: '#ff4a1c',
  },
  {
    num: '02',
    kicker: 'Scrub',
    title: 'Scroll is the playhead.',
    body: 'scrub: 1 links timeline progress to the scrollbar with a one-second catch-up, smoothing fast flicks.',
    seed: 'csp-orbit',
    bg: '#ff4a1c',
    fg: '#0c0c0c',
    accent: '#f1eee8',
  },
  {
    num: '03',
    kicker: 'Sync',
    title: 'Everything moves together.',
    body: 'Title, copy, image and background colour live on one timeline, so they can never drift out of step.',
    seed: 'csp-mirror',
    bg: '#3b3bff',
    fg: '#f1eee8',
    accent: '#d6ff3d',
  },
  {
    num: '04',
    kicker: 'Release',
    title: 'Then let go.',
    body: 'At the end of the pin the spacer hands the page back, and normal scrolling resumes into the next section.',
    seed: 'csp-horizon',
    bg: '#d6ff3d',
    fg: '#0c0c0c',
    accent: '#3b3bff',
  },
]

export type Slide = {
  seed: string
  title: string
  meta: string
  w: number
  h: number
  mono?: boolean
}

export const SLIDES: Slide[] = [
  { seed: 'csp-h-concrete', title: 'Concrete Poetry', meta: 'Lisbon — 2024', w: 900, h: 1150 },
  { seed: 'csp-h-signal', title: 'Signal / Noise', meta: 'Osaka — 2025', w: 1200, h: 800, mono: false },
  { seed: 'csp-h-veil', title: 'Veil', meta: 'Reykjavík — 2023', w: 800, h: 1000 },
  { seed: 'csp-h-arc', title: 'Low Arc', meta: 'Marfa — 2025', w: 1100, h: 820 },
  { seed: 'csp-h-salt', title: 'Salt Flats', meta: 'Uyuni — 2026', w: 820, h: 1100, mono: false },
  { seed: 'csp-h-grid', title: 'Grid Study', meta: 'Berlin — 2026', w: 1000, h: 1000 },
]

export type MaskTile = {
  seed: string
  shape: 'circle' | 'rect' | 'diamond'
  title: string
  code: string
  mono?: boolean
}

export const MASK_TILES: MaskTile[] = [
  { seed: 'csp-m-iris', shape: 'circle', title: 'Iris', code: 'circle(0%) → circle(75%)' },
  { seed: 'csp-m-aperture', shape: 'rect', title: 'Aperture', code: 'inset(50%) → inset(0%)', mono: false },
  { seed: 'csp-m-prism', shape: 'diamond', title: 'Prism', code: 'polygon(◇) → polygon(□)' },
]
