import { useRef } from 'react'
import { gsap, useGSAP, CONDITIONS, type Conditions } from '../lib/gsap'
import { SLIDES } from '../data/content'
import { Picture } from '../components/Picture'
import { SectionHead } from '../components/SectionHead'
import './HorizontalGallery.css'

export function HorizontalGallery() {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(CONDITIONS, (ctx) => {
        const { isWide } = ctx.conditions as Conditions
        // Mobile & reduced motion: the track is a native, swipeable scroll-snap row (pure CSS).
        if (!isWide) return

        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth

        // Vertical scroll distance == horizontal travel, so 1px of wheel ≈ 1px of motion.
        const move = gsap.to(el, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '.hz-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            refreshPriority: 2,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        })

        gsap.fromTo('.hz-progress__fill', { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hz-pin',
            start: 'top top',
            end: () => `+=${distance()}`,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })

        // Per-slide effects run on the horizontal tween via containerAnimation.
        gsap.utils.toArray<HTMLElement>('.hz-slide').forEach((slide) => {
          const img = slide.querySelector('img')
          gsap.fromTo(
            img,
            { xPercent: -10, scale: 1.25 },
            {
              xPercent: 10,
              scale: 1.25,
              ease: 'none',
              scrollTrigger: {
                trigger: slide,
                containerAnimation: move,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          )
          gsap.from(slide.querySelectorAll('.hz-slide__num, .hz-slide__title, .hz-slide__meta'), {
            yPercent: 100,
            autoAlpha: 0,
            stagger: 0.08,
            duration: 0.9,
            ease: 'expo.out',
            scrollTrigger: {
              trigger: slide,
              containerAnimation: move,
              start: 'left 75%',
              toggleActions: 'play none none reverse',
            },
          })
        })

        // The outlined intro word slides slower than the track: depth within the row.
        gsap.to('.hz-intro__word', {
          xPercent: 40,
          ease: 'none',
          scrollTrigger: { trigger: '.hz-intro', containerAnimation: move, start: 'left left', end: 'right left', scrub: true },
        })
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="s-hz" id="s04" ref={root}>
      <SectionHead index="04" title="Horizontal Gallery" note="pin · x-scrub · containerAnimation" />

      <div className="hz-pin">
        <div className="hz-track" ref={track}>
          <div className="hz-intro">
            <span className="hz-intro__word serif" aria-hidden="true">
              Sideways
            </span>
            <h2 className="hz-intro__title">
              Scroll down,
              <br />
              travel <em className="serif">across.</em>
            </h2>
            <p className="hz-intro__lede">
              A pinned track converts vertical scroll into horizontal travel. When the last frame passes, the
              pin releases and the page continues down.
            </p>
          </div>

          {SLIDES.map((s, i) => (
            <figure className={`hz-slide hz-slide--${i % 3}`} key={s.seed}>
              <span className="hz-slide__mask">
                <span className="hz-slide__num">{String(i + 1).padStart(2, '0')}</span>
              </span>
              <Picture seed={s.seed} w={s.w} h={s.h} mono={s.mono ?? true} alt={s.title} />
              <figcaption>
                <span className="hz-slide__mask">
                  <span className="hz-slide__title">{s.title}</span>
                </span>
                <span className="hz-slide__mask">
                  <span className="hz-slide__meta mono">{s.meta}</span>
                </span>
              </figcaption>
            </figure>
          ))}

          <div className="hz-outro">
            <span className="mono">End of reel</span>
            <span className="hz-outro__arrow" aria-hidden="true">
              ↓
            </span>
          </div>
        </div>

        <div className="hz-progress" aria-hidden="true">
          <span className="hz-progress__fill" />
        </div>
      </div>
    </section>
  )
}
