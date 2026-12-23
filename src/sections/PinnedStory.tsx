import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, CONDITIONS, type Conditions } from '../lib/gsap'
import { CHAPTERS } from '../data/content'
import { Picture } from '../components/Picture'
import { SectionHead } from '../components/SectionHead'
import './PinnedStory.css'

export function PinnedStory() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      const section = root.current!

      mm.add(CONDITIONS, (ctx) => {
        const { isWide, isReduced } = ctx.conditions as Conditions
        const chapters = gsap.utils.toArray<HTMLElement>('.story-chapter')

        /* ---------- Mobile & reduced motion: chapters are stacked blocks ---------- */
        if (!isWide) {
          chapters.forEach((ch, i) => {
            const c = CHAPTERS[i]
            // Background colour follows whichever chapter is in the middle of the screen.
            ScrollTrigger.create({
              trigger: ch,
              start: 'top 55%',
              end: 'bottom 55%',
              onToggle: (self) => {
                if (!self.isActive) return
                gsap.to(section, {
                  backgroundColor: c.bg,
                  color: c.fg,
                  duration: isReduced ? 0 : 0.6,
                  ease: 'power2.out',
                  overwrite: 'auto',
                })
              },
            })
            if (isReduced) return
            gsap.from(ch.querySelectorAll('.story-chapter__title .split-line__inner, .story-chapter__body'), {
              yPercent: 100,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.1,
              ease: 'expo.out',
              scrollTrigger: { trigger: ch, start: 'top 75%', toggleActions: 'play none none reverse' },
            })
            gsap.fromTo(
              ch.querySelector('.story-chapter__media'),
              { clipPath: 'inset(18% 0% 18% 0%)' },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                ease: 'none',
                scrollTrigger: { trigger: ch, start: 'top 85%', end: 'top 35%', scrub: true },
              },
            )
          })
          return
        }

        /* ---------- Wide screens: one pinned stage, one scrubbed timeline ---------- */
        const titles = chapters.map((ch) => ch.querySelector('.story-chapter__title .split-line__inner'))
        const bodies = chapters.map((ch) => ch.querySelector('.story-chapter__body'))
        const kickers = chapters.map((ch) => ch.querySelector('.story-chapter__kicker'))
        const medias = chapters.map((ch) => ch.querySelector('.story-chapter__media'))
        const imgs = chapters.map((ch) => ch.querySelector('.story-chapter__media img'))

        // Initial state: only chapter 0 visible.
        gsap.set(titles.slice(1), { yPercent: 130 })
        gsap.set([...bodies.slice(1), ...kickers.slice(1)], { autoAlpha: 0, y: 30 })
        gsap.set(medias.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' })
        gsap.set(imgs.slice(1), { scale: 1.35 })
        gsap.set(section, { backgroundColor: CHAPTERS[0].bg, color: CHAPTERS[0].fg })

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: '.story-stage',
            start: 'top top',
            end: () => `+=${window.innerHeight * (CHAPTERS.length - 1) * 1.1}`,
            pin: true,
            scrub: 1,
            refreshPriority: 3, // pinned sections refresh top-down
            invalidateOnRefresh: true,
            snap: { snapTo: 'labelsDirectional', duration: { min: 0.25, max: 0.7 }, delay: 0.08, ease: 'power1.inOut' },
          },
        })

        tl.addLabel('c0')
        for (let i = 1; i < CHAPTERS.length; i++) {
          const c = CHAPTERS[i]
          const at = `c${i - 1}+=0.35` // a short hold on each chapter before it changes
          tl.to(titles[i - 1], { yPercent: -130 }, at)
            .to([bodies[i - 1], kickers[i - 1]], { autoAlpha: 0, y: -30, duration: 0.6 }, at)
            .to(titles[i], { yPercent: 0 }, `${at}+=0.2`)
            .to([kickers[i], bodies[i]], { autoAlpha: 1, y: 0, stagger: 0.1, duration: 0.8 }, `${at}+=0.45`)
            .to(medias[i], { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power3.inOut' }, at)
            .to(imgs[i], { scale: 1, ease: 'power3.out', duration: 1.4 }, at)
            .to(imgs[i - 1], { scale: 1.12, duration: 1.4 }, at)
            .to(section, { backgroundColor: c.bg, color: c.fg }, at)
            .to('.story-counter__track', { yPercent: -100 * (i / CHAPTERS.length), ease: 'expo.inOut' }, at)
            .addLabel(`c${i}`, '>')
        }
        tl.to({}, { duration: 0.35 }) // hold the last chapter before release

        // Progress rail uses the same ScrollTrigger progress.
        tl.fromTo('.story-rail__fill', { scaleY: 0 }, { scaleY: 1, ease: 'none', duration: tl.duration() }, 0)
      })

      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section className="s-story" id="s03" ref={root}>
      <SectionHead index="03" title="Pinned Storytelling" note="pin · scrub · labels snap" tone="dark" />

      <div className="story-stage">
        <div className="story-counter mono" aria-hidden="true">
          <span className="story-counter__window">
            <span className="story-counter__track">
              {CHAPTERS.map((c) => (
                <span key={c.num}>{c.num}</span>
              ))}
            </span>
          </span>
          <span>/ {String(CHAPTERS.length).padStart(2, '0')}</span>
        </div>

        <div className="story-rail" aria-hidden="true">
          <span className="story-rail__fill" />
        </div>

        {CHAPTERS.map((c, i) => (
          <article className="story-chapter" key={c.num} style={{ zIndex: i + 1 }}>
            <div className="story-chapter__text">
              <span className="story-chapter__kicker mono">
                Chapter {c.num} — {c.kicker}
              </span>
              <h3 className="story-chapter__title">
                <span className="split-line">
                  <span className="split-line__inner">{c.title}</span>
                </span>
              </h3>
              <p className="story-chapter__body">{c.body}</p>
            </div>
            <div className="story-chapter__media">
              <Picture seed={c.seed} w={1000} h={1250} mono={i % 2 === 0} alt={c.title} tint={c.accent} />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
