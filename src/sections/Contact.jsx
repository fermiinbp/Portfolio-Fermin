import { contactLinks } from '../data/site.js'
import { useLanguage } from '../context/LanguageContext.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import ContactForm from '../components/ContactForm.jsx'
import '../styles/contact.css'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <SectionHeader level="04" title={<>GAME <em>OVER</em>?</>} centered />
        <p className="contact__continue reveal">CONTINUE?</p>
        <p className="contact__lead reveal">
          {t({ es: '¿Tienes un proyecto o quieres saber más? Elige tu opción.', en: 'Got a project or want to know more? Choose your option.' })}
        </p>
        <div className="contact__cols">
          <ContactForm />
          <ul className="contact__links reveal">
            {contactLinks.map(({ label, value, href, external }) => (
              <li key={href}>
                <a href={href} {...(external && { target: '_blank', rel: 'noreferrer' })}>
                  <span>{t(label)}</span>
                  <small>{value}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <footer>
          © {new Date().getFullYear()} Fermín Barba Pérez · {t({ es: 'Diseñado y desarrollado en Sevilla', en: 'Designed & developed in Seville' })}
        </footer>
      </div>
    </section>
  )
}
