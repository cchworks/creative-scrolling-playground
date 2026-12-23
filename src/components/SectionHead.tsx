type Props = {
  index: string
  title: string
  note?: string
  tone?: 'dark' | 'light'
}

/** Editorial section divider: index · title · technique note. */
export function SectionHead({ index, title, note, tone = 'light' }: Props) {
  return (
    <header className={`section-head section-head--${tone}`}>
      <span className="section-head__index">{index}</span>
      <span className="section-head__rule" />
      <span className="section-head__title">{title}</span>
      {note && <span className="section-head__note">{note}</span>}
    </header>
  )
}
