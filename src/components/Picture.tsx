type Props = {
  seed: string
  w: number
  h: number
  alt: string
  mono?: boolean
  className?: string
  /** Fallback tint shown while loading / offline */
  tint?: string
}

/**
 * Remote placeholder photography (picsum.photos) inside a fixed-ratio frame.
 * The frame reserves space up-front so ScrollTrigger measurements never shift
 * when images load, and shows a gradient if the network is unavailable.
 */
export function Picture({ seed, w, h, alt, mono = true, className = '', tint = '#2a2a2a' }: Props) {
  const src = `https://picsum.photos/seed/${seed}/${w}/${h}${mono ? '?grayscale' : ''}`
  return (
    <div
      className={`picture ${className}`}
      style={{ aspectRatio: `${w} / ${h}`, ['--tint' as string]: tint }}
    >
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" draggable={false} />
    </div>
  )
}
