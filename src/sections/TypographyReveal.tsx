import { useRef } from 'react'
import { gsap, useGSAP, CONDITIONS, type Conditions } from '../lib/gsap'
import { SplitText } from '../components/SplitText'
import { SectionHead } from '../components/SectionHead'
import './TypographyReveal.css'

const MANIFESTO = [
  'We treat the scrollbar as a timeline.',
  'Every pixel of travel is a frame —',
  'type rises, images drift, colour shifts,',
  'and the reader directs the film.',
]

const STATS = [
  { n: '06', label: 'Scroll techniques' },
  { n: '01', label: 'Shared timeline engine' },
  { n: '60', label: 'Frames per second, target' },
]

export function TypographyReveal() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(CONDITIONS, (ctx) => {
        const { isReduced } = ctx.conditions as Conditions

        /* ---------- Reduced motion: gentle fades, no travel ---------- */
        if (isReduced) {
          gsap.from('.hero__title, .hero__meta, .hero__foot', { autoAlpha: 0, duration: 0.6, stagger: 0.1 })
          gsap.set('.manifesto .split-word', { opacity: 1 })
          return
        }

        /* ---------- Intro: plays once on load ---------- */
        const lines = gsap.utils.toArray<HTMLElement>('.hero__title .split-line')
        const intro = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 })

        // Each line gets its own speed, stagger and order so the title feels hand-set.
        intro
          .from(lines[0].querySelectorAll('.split-char'), {
            yPercent: 115,
            duration: 1.3,
            stagger: 0.045,
          })
          .from(
            lines[1].querySelectorAll('.split-char'),
            {
              yPercent: 115,
              duration: 1.0,
              stagger: { each: 0.035, from: 'end' },
            },
            0.25,
          )
          .from(
            lines[2].querySelectorAll('.split-char'),
            {
              yPercent: 115,
              rotate: 8,
              duration: 1.6,
              stagger: { each: 0.06, from: 'random' },
            },
            0.45,
          )
          .from('.hero__dot', { scale: 0, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 1.1)
          .from(
            '.hero__meta > *, .hero__foot > *',
            { y: 16, autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' },
            0.9,
          )

        /* ---------- Scroll out: lines drift apart at different rates ---------- */
        const drift = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
        drift
          .to(lines[0], { xPercent: -14 }, 0)
          .to(lines[1], { xPercent: 10 }, 0)
          .to(lines[2], { xPercent: -6, yPercent: -20 }, 0)
          .to('.hero__foot', { autoAlpha: 0, y: -40 }, 0)

        /* ---------- Manifesto: word-by-word ink, synced to scroll ---------- */
        gsap.fromTo(
          '.manifesto .split-word',
          { opacity: 0.12 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: {
              trigger: '.manifesto__text',
              start: 'top 80%',
              end: 'bottom 45%',
              scrub: true,
            },
          },
        )

        /* ---------- Stats: lines rise in with stagger when entering ---------- */
        gsap.from('.stat', {
          yPercent: 40,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.stats',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="s-type" id="s01" ref={root}>
      <div className="hero">
        <div className="hero__meta">
          <span className="mono">(Motion Lab) Vol. 01</span>
          <span className="mono">GSAP × ScrollTrigger</span>
          <span className="mono">Index 01 — 06</span>
        </div>

        <h1 className="hero__title">
          <SplitText lines={['Creative', 'Scrolling', 'Playground']} by="chars" as="span" />
          <span className="hero__dot" aria-hidden="true" />
        </h1>

        <div className="hero__foot">
          <p className="hero__lede">
            An experimental index of scroll-driven motion: <em className="serif">six studies</em> in type,
            depth, time and space.
          </p>
          <span className="hero__scroll mono">
            Scroll <span aria-hidden="true">↓</span>
          </span>
        </div>
      </div>

      <SectionHead index="01" title="Typography Reveal" note="split · stagger · scrub" />

      <div className="manifesto">
        <SplitText className="manifesto__text" lines={MANIFESTO} by="words" as="p" />
        <ul className="stats">
          {STATS.map((s) => (
            <li className="stat" key={s.label}>
              <span className="stat__n">{s.n}</span>
              <span className="stat__label mono">{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
