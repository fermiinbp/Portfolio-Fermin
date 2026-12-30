import { useState } from 'react'
import { sections } from '../data/site.js'
import { useTheme } from '../context/ThemeContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import { useActiveSection } from '../hooks/useActiveSection.js'
import '../styles/navbar.css'

const ids = sections.map((s) => s.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang, t } = useLanguage()
  const { active, progress } = useActiveSection(ids)

  // Aunque el hash ya sea el mismo, el clic siempre lleva a la sección
  const goTo = (id) => {
    setOpen(false)
    document.getElementById(id)?.scrollIntoView()
  }

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <button
          className="navbar__burger"
          aria-label={t({ es: 'Menú', en: 'Menu' })}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>

        <div id="nav-links" className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {sections.map(({ id, label }) => (
            <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => goTo(id)}>
              {t(label)}
            </a>
          ))}
        </div>

        <div className="navbar__actions">
          <button
            className="navbar__btn"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t({ es: 'Activar tema claro', en: 'Switch to light theme' }) : t({ es: 'Activar tema oscuro', en: 'Switch to dark theme' })}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <button className="navbar__btn" onClick={toggleLang} aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
          <a href="#" className="navbar__logo">
            <span>Portfolio</span>
            <small>Fermín Barba Pérez</small>
          </a>
        </div>
      </div>
      <div className="navbar__progress" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  )
}

const iconProps = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, 'aria-hidden': true }

const SunIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2" />
  </svg>
)

const MoonIcon = () => (
  <svg {...iconProps}>
    <path d="M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z" />
  </svg>
)
