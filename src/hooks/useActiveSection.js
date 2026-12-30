import { useEffect, useState } from 'react'

// Devuelve la sección visible y el progreso de lectura (0 a 1)
export function useActiveSection(ids) {
  const [state, setState] = useState({ active: ids[0], progress: 0 })

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const active = ids.findLast((id) => {
        const el = document.getElementById(id)
        return el && el.getBoundingClientRect().top <= 120
      })
      setState({ active: active ?? ids[0], progress: max > 0 ? window.scrollY / max : 0 })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [ids])

  return state
}
