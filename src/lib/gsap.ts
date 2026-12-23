import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Mobile browsers resize the viewport when the address bar shows/hides.
// Ignoring those resizes prevents pinned sections from jumping.
ScrollTrigger.config({ ignoreMobileResize: true })

gsap.defaults({ ease: 'power3.out', duration: 1 })

/**
 * Shared media conditions for gsap.matchMedia().
 *  - motion:  user has not asked for reduced motion
 *  - desktop: >= 1024px  (full pinned / horizontal experiences)
 *  - tablet:  768–1023px (pins kept, layouts adapted in CSS)
 *  - mobile:  < 768px    (pins replaced by sticky / native scroll)
 */
export const MQ = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  wide: '(min-width: 768px)',
  desktop: '(min-width: 1024px)',
  mobile: '(max-width: 767px)',
} as const

export const CONDITIONS = {
  isWide: `${MQ.wide} and ${MQ.motion}`,
  isMobile: `${MQ.mobile} and ${MQ.motion}`,
  isReduced: MQ.reduce,
}

export type Conditions = { isWide: boolean; isMobile: boolean; isReduced: boolean }

export { gsap, ScrollTrigger, useGSAP }
