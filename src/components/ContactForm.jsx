import { useState } from 'react'
import { EMAIL } from '../data/site.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const empty = { name: '', email: '', message: '' }

const errorsText = {
  name: { es: 'Escribe tu nombre.', en: 'Enter your name.' },
  email: { es: 'Escribe un email válido.', en: 'Enter a valid email.' },
  message: { es: 'Escribe un mensaje.', en: 'Enter a message.' },
}

const validate = ({ name, email, message }) => ({
  name: !name.trim(),
  email: !/^\S+@\S+\.\S+$/.test(email.trim()),
  message: !message.trim(),
})

// Sin backend: prepara el mensaje y abre la app de correo del visitante
export default function ContactForm() {
  const { t } = useLanguage()
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [opened, setOpened] = useState(false)

  const onChange = ({ target: { name, value } }) => {
    setValues((v) => ({ ...v, [name]: value }))
    setErrors((e) => ({ ...e, [name]: false }))
    setOpened(false)
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const found = validate(values)
    setErrors(found)

    const firstError = Object.keys(found).find((key) => found[key])
    if (firstError) {
      event.currentTarget.elements[firstError].focus()
      return
    }

    const subject = `${t({ es: 'Contacto desde el portfolio', en: 'Message from your portfolio' })}: ${values.name.trim()}`
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  const field = (name, label, props = {}) => {
    const Tag = props.type ? 'input' : 'textarea'
    return (
      <div className="form__field">
        <label htmlFor={`form-${name}`}>{t(label)}</label>
        <Tag
          id={`form-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `error-${name}` : undefined}
          {...props}
        />
        {errors[name] && <p className="form__error" id={`error-${name}`}>{t(errorsText[name])}</p>}
      </div>
    )
  }

  return (
    <form className="form reveal" onSubmit={onSubmit} noValidate>
      {field('name', { es: 'Nombre', en: 'Name' }, { type: 'text', autoComplete: 'name' })}
      {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
      {field('message', { es: 'Mensaje', en: 'Message' }, { rows: 5 })}
      <button className="btn" type="submit">▶ {t({ es: 'Preparar email', en: 'Prepare email' })}</button>
      <p className="form__status" role="status">
        {opened && t({
          es: `Se abre tu app de correo con el mensaje listo para enviar. Si no se abre, escríbeme a ${EMAIL}.`,
          en: `Your email app opens with the message ready to send. If it doesn't, write to me at ${EMAIL}.`,
        })}
      </p>
    </form>
  )
}
