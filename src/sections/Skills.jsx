import { inventory, stats, unlocking } from '../data/skills.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import Pill from '../components/Pill.jsx'
import '../styles/skills.css'

function Bar({ name, value, variant = 'stat' }) {
  return (
    <li className={`bar bar--${variant}`}>
      <span className="bar__name">{name}</span>
      <span className="bar__value">{value}%</span>
      <span className="bar__track">
        <span className="bar__fill" style={{ width: `${value}%` }} />
      </span>
    </li>
  )
}

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <SectionHeader level="02" title={<>SKILL <em>TREE</em></>} />
        <div className="skills__cols">
          <div className="reveal">
            <h3 className="subtitle">{t({ es: '// Stats principales', en: '// Main stats' })}</h3>
            <ul>{stats.map((s) => <Bar key={s.name} {...s} />)}</ul>
            <h3 className="subtitle">{t({ es: '// Desbloqueando...', en: '// Unlocking...' })}</h3>
            <ul>{unlocking.map((s) => <Bar key={t(s.name)} name={t(s.name)} value={s.value} variant="unlocking" />)}</ul>
          </div>
          <div className="reveal">
            <h3 className="subtitle">{t({ es: '// Inventario', en: '// Inventory' })}</h3>
            {inventory.map(({ group, items }) => (
              <div className="skills__group" key={t(group)}>
                <h4>{t(group)}</h4>
                <ul className="pills">{items.map((name) => <Pill key={name}>{name}</Pill>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
