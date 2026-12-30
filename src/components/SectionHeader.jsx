export default function SectionHeader({ level, title, centered = false }) {
  return (
    <header className={`section-header reveal ${centered ? 'section-header--centered' : ''}`}>
      <span className="section-header__level">LEVEL {level}</span>
      <h2 className="section-header__title">{title}</h2>
    </header>
  )
}
