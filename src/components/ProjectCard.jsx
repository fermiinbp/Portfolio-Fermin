import { useLanguage } from '../context/LanguageContext.jsx'
import Pill from './Pill.jsx'

export default function ProjectCard({ title, cover, badge, accent, description, tech, url, image }) {
  const { t } = useLanguage()

  return (
    <article className={`project-card project-card--${accent}`}>
      <div className="project-card__cover">
        {image ? <img src={image} alt="" loading="lazy" /> : <span aria-hidden="true">{cover}</span>}
        <span className="project-card__badge">{t(badge)}</span>
      </div>
      <div className="project-card__body">
        <h3>{title}</h3>
        <p>{t(description)}</p>
        <ul className="pills">
          {tech.map((name) => <Pill key={name}>{name}</Pill>)}
        </ul>
        <a className="project-card__link" href={url} target="_blank" rel="noreferrer" aria-label={`${t({ es: 'Ver', en: 'View' })} ${title}`}>
          ▶ {t({ es: 'Ver web', en: 'View site' })}
        </a>
      </div>
    </article>
  )
}
