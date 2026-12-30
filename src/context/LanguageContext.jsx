import { createContext, useContext, useEffect, useState } from 'react'
import { load, save } from '../utils/storage.js'

const LanguageContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => (load('lang') === 'en' ? 'en' : 'es'))

  useEffect(() => {
    document.documentElement.lang = lang
    save('lang', lang)
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'))
  // t({ es, en }) devuelve el texto del idioma activo; un string se queda igual
  const t = (text) => (typeof text === 'string' ? text : text[lang])

  return <LanguageContext.Provider value={{ lang, toggleLang, t }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)
