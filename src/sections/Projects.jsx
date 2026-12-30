import { projects } from '../data/projects.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import '../styles/projects.css'

export default function Projects() {
  const { lang } = useLanguage()

  return (
    <section id="proyectos" className="section projects">
      <div className="container">
        <SectionHeader level="01" title={lang === 'es' ? <><em>MIS</em> TRABAJOS</> : <><em>MY</em> WORK</>} />
        <div className="projects__grid reveal">
          {projects.map(({ id, ...project }) => <ProjectCard key={id} {...project} />)}
        </div>
      </div>
    </section>
  )
}
