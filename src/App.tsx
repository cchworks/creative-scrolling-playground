import { useEffect } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { Header } from './components/Header'
import { TypographyReveal } from './sections/TypographyReveal'
import { ParallaxGallery } from './sections/ParallaxGallery'
import { PinnedStory } from './sections/PinnedStory'
import { HorizontalGallery } from './sections/HorizontalGallery'
import { MaskReveal } from './sections/MaskReveal'
import { TypeTransform } from './sections/TypeTransform'

export default function App() {
  useEffect(() => {
    // Web fonts change line heights & widths: re-measure every trigger once they're in.
    let cancelled = false
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh()
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <>
      <Header />
      <main>
        <TypographyReveal />
        <ParallaxGallery />
        <PinnedStory />
        <HorizontalGallery />
        <MaskReveal />
        <TypeTransform />
      </main>
      <footer className="site-footer mono">
        <span>Creative Scrolling Playground</span>
        <span>React · Vite · GSAP ScrollTrigger</span>
      </footer>
    </>
  )
}
