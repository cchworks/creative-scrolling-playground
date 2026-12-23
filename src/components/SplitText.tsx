import { Fragment, type ElementType } from 'react'

type Props = {
  /** One string per visual line. Each line is masked so its content can rise from below. */
  lines: string[]
  /** Split each line into characters or words. */
  by?: 'chars' | 'words'
  as?: ElementType
  className?: string
  lineClassName?: string
}

/**
 * Renders text pre-split into masked lines → words → chars, so GSAP can
 * animate spans directly without measuring text at runtime.
 * Screen readers get the plain text through aria-label.
 */
export function SplitText({ lines, by = 'chars', as: Tag = 'div', className, lineClassName }: Props) {
  return (
    <Tag className={className} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span className={`split-line ${lineClassName ?? ''}`} key={li} aria-hidden="true">
          <span className="split-line__inner">
            {line.split(' ').map((word, wi, arr) => (
              <Fragment key={wi}>
                <span className="split-word">
                  {by === 'chars'
                    ? [...word].map((ch, ci) => (
                        <span className="split-char" key={ci}>
                          {ch}
                        </span>
                      ))
                    : word}
                </span>
                {wi < arr.length - 1 && ' '}
              </Fragment>
            ))}
          </span>
        </span>
      ))}
    </Tag>
  )
}
