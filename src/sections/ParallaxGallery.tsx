import { useRef, type CSSProperties } from 'react'
import { gsap, useGSAP, CONDITIONS, type Conditions } from '../lib/gsap'
import { PARALLAX } from '../data/content'
import { Picture } from '../components/Picture'
import { SectionHead } from '../components/SectionHead'
import { SplitText } from '../components/SplitText'
import './ParallaxGallery.css'

export function ParallaxGallery() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(CONDITIONS, (ctx) => {
        const { isReduced, isMobile } = ctx.conditions as Conditions

        if (isReduced) {
          gsap.from('.plx-item', {
            autoAlpha: 0,
            duration: 0.6,
            stagger: 0.05,
            scrollTrigger: { trigger: '.plx-stage', start: 'top 80%' },
          })
          return
        }

        // Title: lines rise once when the section enters.
        gsap.from('.plx-title .split-line__inner', {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.plx-title', start: 'top 85%', toggleActions: 'play none none reverse' },
        })

        // Each layer travels a y-range proportional to its speed → depth.
        // Mobile uses a smaller range so layers don't collide in the narrow column.
        const range = isMobile ? 0.12 : 0.32
        gsap.utils.toArray<HTMLElement>('[data-speed]').forEach((el) => {
          const speed = parseFloat(el.dataset.speed ?? '1')
          gsap.fromTo(
            el,
            { y: () => window.innerHeight * range * speed },
            {
              y: () => -window.innerHeight * range * speed,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          )
        })

        // Inner parallax: the photo slides inside its frame, opposite to the frame.
        gsap.utils.toArray<HTMLElement>('.plx-item .picture img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.18 },
            {
              yPercent: 8,
              scale: 1.18,
              ease: 'none',
              scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })

        // The giant background word barely moves and drifts sideways: the far plane.
        gsap.fromTo(
          '.plx-backword',
          { xPercent: 6 },
          {
            xPercent: -10,
            ease: 'none',
            scrollTrigger: { trigger: '.plx-stage', start: 'top bottom', end: 'bottom top', scrub: true },
          },
        )
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="s-plx" id="s02" ref={root}>
      <SectionHead index="02" title="Parallax Gallery" note="data-speed · scrub · nested parallax" tone="dark" />

      <div className="plx-intro">
        <SplitText className="plx-title" as="h2" by="words" lines={['Layers', 'moving at', 'different speeds']} />
        <p className="plx-lede">
          Eight layers, one scroll. Slow layers read as far away, fast layers as close: the oldest trick in
          animation, applied to a page.
        </p>
      </div>

      <div className="plx-stage">
        <span className="plx-backword serif" aria-hidden="true">
          Depth
        </span>

        {PARALLAX.map((item, i) => {
          const style = {
            '--x': `${item.x}%`,
            '--y': `${item.y}%`,
            '--w': `${item.width}%`,
            zIndex: item.z ?? 1,
          } as CSSProperties
          return item.kind === 'image' ? (
            <figure className="plx-item plx-item--image" style={style} data-speed={item.speed} key={i}>
              <Picture seed={item.seed} w={item.w} h={item.h} mono={item.mono ?? true} alt={item.caption} />
              <figcaption className="mono">
                <span>{item.caption}</span>
                <span>×{item.speed.toFixed(2)}</span>
              </figcaption>
            </figure>
          ) : (
            <div className="plx-item plx-item--text" style={style} data-speed={item.speed} key={i}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
