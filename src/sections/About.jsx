import avatar from '../assets/avatar.jpg'
import { useLanguage } from '../context/LanguageContext.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import '../styles/about.css'

const sheet = [
  [{ es: 'Ciudad', en: 'City' }, 'SEVILLA'],
  [{ es: 'Edad', en: 'Age' }, '22'],
  [{ es: 'Clase', en: 'Class' }, 'DEVELOPER'],
  [{ es: 'Nivel', en: 'Level' }, 'JUNIOR+'],
]

const bio = {
  es: (
    <>
      <p>Mi nombre es <strong>Fermín Barba Pérez</strong>, tengo 22 años y resido en Sevilla. Formado en <strong>DAM (Desarrollo de Aplicaciones Multiplataforma)</strong>, en el <strong>bootcamp Full Stack de The Bridge</strong> y en <strong>Marketing y Publicidad</strong>.</p>
      <p>Me apasiona la tecnología en todas sus formas. Me encanta experimentar creando y diseñando en el amplio abanico de posibilidades que existen.</p>
      <p>Me encanta aprender y resolver todo tipo de problemas. Tres mundos me apasionan especialmente: <strong>Unity</strong>, la <strong>Inteligencia Artificial</strong> y el <strong>diseño web con identidad propia</strong>.</p>
    </>
  ),
  en: (
    <>
      <p>My name is <strong>Fermín Barba Pérez</strong>, I'm 22 and based in Seville. Trained in <strong>DAM (Cross-Platform App Development)</strong>, <strong>The Bridge's Full Stack bootcamp</strong> and <strong>Marketing & Advertising</strong>.</p>
      <p>I'm passionate about technology in all its forms. I love experimenting by creating and designing across the wide range of possibilities that exist.</p>
      <p>I love learning and solving all kinds of problems. Three worlds fascinate me: <strong>Unity</strong>, <strong>Artificial Intelligence</strong> and <strong>brand-driven web design</strong>.</p>
    </>
  ),
}

export default function About() {
  const { lang, t } = useLanguage()

  return (
    <section id="sobre-mi" className="section about">
      <div className="container">
        <SectionHeader level="03" title={<>PLAYER <em>ONE</em></>} />
        <div className="about__cols">
          <div className="player reveal">
            <figure className="player__frame">
              <div className="player__photo"><img src={avatar} alt="Fermín Barba" loading="lazy" /></div>
              <figcaption>
                <span>FERMIN.EXE</span>
                <small>DAM · MARKETING · UNITY · AI</small>
              </figcaption>
            </figure>
            <dl className="player__sheet">
              {sheet.map(([label, value]) => (
                <div key={value}><dt>{t(label)}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </div>
          <div className="about__bio reveal">
            <h3 className="subtitle">{t({ es: '// Descripción', en: '// Description' })}</h3>
            {bio[lang]}
            <a className="btn" href="./cv-fermin-barba.pdf" download>▼ {t({ es: 'Descargar CV', en: 'Download CV' })}</a>
          </div>
        </div>
      </div>
    </section>
  )
}
