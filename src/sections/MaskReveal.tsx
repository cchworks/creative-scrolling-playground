import { useRef } from 'react'
import { gsap, useGSAP, CONDITIONS, type Conditions } from '../lib/gsap'
import { MASK_TILES, type MaskTile } from '../data/content'
import { Picture } from '../components/Picture'
import { SectionHead } from '../components/SectionHead'
import { SplitText } from '../components/SplitText'
import './MaskReveal.css'

/** Start / end clip-paths per tile shape. Each pair has matching value counts so GSAP can interpolate. */
const SHAPES: Record<MaskTile['shape'], [string, string]> = {
  circle: ['circle(0% at 50% 50%)', 'circle(75% at 50% 50%)'],
  rect: ['inset(50% 50% 50% 50%)', 'inset(0% 0% 0% 0%)'],
  diamond: [
    'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
    'polygon(50% -50%, 150% 50%, 50% 150%, -50% 50%)',
  ],
}

/**
 * The hero mask is a single `inset(... round r)` so it can morph from a circle
 * (square inset + radius = half its size) to a portrait rectangle to full bleed.
 */
function insetFor(w: number, h: number, boxW: number, boxH: number, radius: number) {
  const x = Math.max(0, (w - boxW) / 2)
  const y = Math.max(0, (h - boxH) / 2)
  return `inset(${y}px ${x}px ${y}px ${x}px round ${radius}px)`
}

export function MaskReveal() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(CONDITIONS, (ctx) => {
        const { isWide, isReduced } = ctx.conditions as Conditions

        if (isReduced) {
          gsap.from('.mask-tile, .mask-hero__copy', {
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.1,
            scrollTrigger: { trigger: '.mask-hero', start: 'top 80%' },
          })
          return
        }

        const st = stage.current!
        const size = () => ({ w: st.clientWidth, h: st.clientHeight })
        const circle = () => {
          const { w, h } = size()
          const d = Math.min(w, h) * 0.22
          return insetFor(w, h, d, d, d / 2)
        }
        const portrait = () => {
          const { w, h } = size()
          const bh = h * 0.78
          return insetFor(w, h, Math.min(w * 0.86, bh * 0.72), bh, 0)
        }
        const full = () => insetFor(size().w, size().h, size().w, size().h, 0)

        /* ---------- Hero mask: circle → rectangle → full bleed ---------- */
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: isWide
            ? {
                trigger: '.mask-hero',
                start: 'top top',
                end: () => `+=${window.innerHeight * 2.2}`,
                pin: true,
                scrub: 1,
                refreshPriority: 1,
                invalidateOnRefresh: true,
              }
            : {
                // Mobile: no pin. The mask opens while the stage scrolls through the viewport.
                trigger: '.mask-hero',
                start: 'top 85%',
                end: 'bottom 30%',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
        })

        tl.fromTo('.mask-hero__media', { clipPath: circle }, { clipPath: portrait, duration: 1, ease: 'power2.inOut' })
          .fromTo('.mask-hero__media img', { scale: 1.6 }, { scale: 1.15, duration: 1, ease: 'power2.inOut' }, 0)
          .from('.mask-hero__label', { autoAlpha: 0, y: 20, duration: 0.3 }, 0.6)
          // Explicit from-value: the browser's computed inset() is shortened (e.g. "inset(98px 523px)"),
          // which would break GSAP's number-by-number interpolation.
          .fromTo(
            '.mask-hero__media',
            { clipPath: portrait },
            { clipPath: full, duration: 1, ease: 'power3.inOut', immediateRender: false },
            '+=0.15',
          )
          .to('.mask-hero__media img', { scale: 1, duration: 1, ease: 'power3.inOut' }, '<')
          .to('.mask-hero__label', { autoAlpha: 0, duration: 0.2 }, '<')
          .from(
            '.mask-hero__copy .split-char',
            { yPercent: 110, duration: 0.6, stagger: 0.03, ease: 'expo.out' },
            '-=0.35',
          )
          .from('.mask-hero__sub', { autoAlpha: 0, y: 24, duration: 0.4, ease: 'power2.out' }, '-=0.3')

        if (isWide) tl.to({}, { duration: 0.3 }) // hold the finished frame before the pin releases

        /* ---------- Tiles: three mask shapes, scrubbed on entry ---------- */
        gsap.utils.toArray<HTMLElement>('.mask-tile').forEach((tile) => {
          const shape = tile.dataset.shape as MaskTile['shape']
          const [from, to] = SHAPES[shape]
          const t = gsap.timeline({
            scrollTrigger: { trigger: tile, start: 'top 90%', end: 'top 30%', scrub: 0.8 },
          })
          t.fromTo(tile.querySelector('.mask-tile__media'), { clipPath: from }, { clipPath: to, ease: 'power2.out' })
            .fromTo(tile.querySelector('img'), { scale: 1.4, rotate: shape === 'diamond' ? -6 : 0 }, { scale: 1, rotate: 0, ease: 'power2.out' }, 0)
            .fromTo(
              tile.querySelectorAll('.mask-tile__cap > *'),
              { yPercent: 100, autoAlpha: 0 },
              { yPercent: 0, autoAlpha: 1, stagger: 0.1, ease: 'power3.out' },
              0.4,
            )
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="s-mask" id="s05" ref={root}>
      <SectionHead index="05" title="Mask Reveal" note="clip-path · inset round · polygon" tone="dark" />

      <div className="mask-hero">
        <div className="mask-hero__stage" ref={stage}>
          <div className="mask-hero__media">
            <Picture seed="csp-m-hero" w={1800} h={1100} mono={false} alt="Revealed landscape" tint="#3b3bff" />
          </div>
          <span className="mask-hero__label mono">clip-path: inset(… round r)</span>
          <div className="mask-hero__copy">
            <SplitText lines={['Open', 'the frame']} by="chars" as="h2" />
            <p className="mask-hero__sub">
              A single <code>inset()</code> with a radius morphs circle → rectangle → full bleed.
            </p>
          </div>
        </div>
      </div>

      <div className="mask-tiles">
        {MASK_TILES.map((t, i) => (
          <figure className={`mask-tile mask-tile--${i}`} data-shape={t.shape} key={t.seed}>
            <div className="mask-tile__media">
              <Picture seed={t.seed} w={800} h={1000} mono={t.mono ?? true} alt={t.title} />
            </div>
            <figcaption className="mask-tile__cap">
              <span className="mask-tile__title serif">{t.title}</span>
              <span className="mono">{t.code}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
