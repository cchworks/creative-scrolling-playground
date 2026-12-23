import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

const NAV = [
  { id: 's01', label: '01 Type' },
  { id: 's02', label: '02 Parallax' },
  { id: 's03', label: '03 Pinned' },
  { id: 's04', label: '04 Horizontal' },
  { id: 's05', label: '05 Mask' },
  { id: 's06', label: '06 Transform' },
]

export function Header() {
  const bar = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Page-level progress bar: scaleX follows the whole document's scroll.
    gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.3,
      },
    })
  })

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <header className="site-header">
        <a className="site-header__logo" href="#s01">
          CSP<sup>®</sup>
        </a>
        <nav aria-label="Sections">
          <ul className="site-header__nav mono">
            {NAV.map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  )
}
