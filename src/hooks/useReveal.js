import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Anima los elementos .reveal y las barras .bar__fill al aparecer en pantalla.
// Si el usuario prefiere menos movimiento, se muestran directamente.
export function useReveal(ref) {
  useEffect(() => {
    const mm = gsap.matchMedia(ref)

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
      gsap.utils.toArray('.bar__fill').forEach((el) => {
        gsap.from(el, {
          scaleX: 0,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 95%' },
        })
      })
    })

    return () => mm.revert()
  }, [ref])
}
