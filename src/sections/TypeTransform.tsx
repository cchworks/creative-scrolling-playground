import { useRef } from 'react'
import { gsap, useGSAP, CONDITIONS, type Conditions } from '../lib/gsap'
import { SectionHead } from '../components/SectionHead'
import { SplitText } from '../components/SplitText'
import './TypeTransform.css'

/**
 * FLIP-style offset: where an element must be translated/scaled so it sits at
 * the centre of the stage. Uses offset* (layout values, unaffected by transforms)
 * so re-measuring on refresh is stable even mid-animation.
 */
function centreOf(el: HTMLElement, stage: HTMLElement) {
  return {
    x: stage.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2),
    y: stage.clientHeight / 2 - (el.offsetTop + el.offsetHeight / 2),
  }
}

export function TypeTransform() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(CONDITIONS, (ctx) => {
        const { isReduced, isMobile } = ctx.conditions as Conditions
        if (isReduced) return // CSS shows the final composition statically.

        const stage = root.current!.querySelector<HTMLElement>('.tt-stage')!
        const motion = root.current!.querySelector<HTMLElement>('.tt-motion')!
        const typo = root.current!.querySelector<HTMLElement>('.tt-typo')!
        const meter = root.current!.querySelector<HTMLElement>('.tt-meter__n')!
        const foot = gsap.utils.toArray<HTMLElement>('.tt-foot > *')
        // Explicit start states: the closing frame stays hidden until the last phase.
        gsap.set(foot, { y: 40, autoAlpha: 0 })
        gsap.set('.tt-dot', { scale: 0 })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            // The stage is position: sticky inside a tall scroller, so no pin-spacer is needed.
            trigger: '.tt-scroller',
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              meter.textContent = String(Math.round(self.progress * 100)).padStart(3, '0')
            },
          },
        })

        /* Phase 1 — "Motion" starts cropped & enormous in the centre, shrinks into the corner. */
        tl.fromTo(
          motion,
          {
            x: () => centreOf(motion, stage).x,
            y: () => centreOf(motion, stage).y,
            scale: isMobile ? 2.4 : 3.2,
          },
          { x: 0, y: 0, scale: 1, duration: 4 },
          0,
        )
          .to(stage, { backgroundColor: '#ff4a1c', duration: 2.5 }, 1.2)
          .to(stage, { color: '#0c0c0c', duration: 1.5 }, 2.6)

          /* Phase 2 — the middle phrase slides in word by word. */
          .from('.tt-mid .split-word', { yPercent: 115, duration: 1.4, stagger: 0.25, ease: 'expo.out' }, 3.6)
          .from('.tt-mid', { x: () => window.innerWidth * 0.25, duration: 2, ease: 'power3.out' }, 3.6)

          /* Phase 3 — "Typography." grows out of the centre to its final slot. */
          .fromTo(
            typo,
            {
              x: () => centreOf(typo, stage).x,
              y: () => centreOf(typo, stage).y,
              scale: 0.15,
              autoAlpha: 0,
            },
            { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 3, ease: 'power3.inOut' },
            5,
          )
          .from(typo.querySelectorAll('.split-char'), { yPercent: 60, rotate: 12, duration: 2, stagger: 0.08, ease: 'power3.out' }, 5.4)
          .to(stage, { backgroundColor: '#f1eee8', duration: 2 }, 6.2)
          .to(motion, { color: '#ff4a1c', duration: 1.5 }, 6.8)

          /* Phase 4 — the closing frame. */
          .fromTo(foot, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: 0.2, duration: 1.2, ease: 'power3.out' }, 8)
          .fromTo('.tt-dot', { scale: 0 }, { scale: 1, duration: 1.2, ease: 'back.out(2)' }, 8.4)
          .to({}, { duration: 0.8 }) // hold the finished screen
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="s-tt" id="s06" ref={root}>
      <SectionHead index="06" title="Typography Transformation" note="FLIP · scale · colour · sticky + scrub" tone="dark" />

      <div className="tt-scroller">
        <div className="tt-stage">
          <div className="tt-meter mono" aria-hidden="true">
            <span className="tt-meter__n">000</span> / 100
          </div>

          <div className="tt-layout">
            <h2 className="tt-row tt-row--top">
              <SplitText className="tt-motion tt-word" lines={['Motion']} by="chars" as="span" />
            </h2>
            <SplitText className="tt-mid serif" lines={['is the new']} by="words" as="p" />
            <p className="tt-row tt-row--bottom">
              <SplitText className="tt-typo tt-word" lines={['Typography.']} by="chars" as="span" />
              <span className="tt-dot" aria-hidden="true" />
            </p>

            <div className="tt-foot">
              <p className="tt-foot__cta">
                Let&rsquo;s make things <em className="serif">move</em>.
              </p>
              <ul className="tt-foot__list mono">
                <li>01 Typography Reveal</li>
                <li>02 Parallax Gallery</li>
                <li>03 Pinned Storytelling</li>
                <li>04 Horizontal Gallery</li>
                <li>05 Mask Reveal</li>
                <li>06 Typography Transformation</li>
              </ul>
              <a className="tt-foot__top mono" href="#s01">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
