import { useCallback, useEffect, useMemo, useState } from 'react'
import face from '../assets/face.jpg'
import '../styles/intro.css'

const BUTTONS = ['red', 'cyan', 'yellow', 'purple', 'red', 'cyan']

const random = (min, max) => Math.random() * (max - min) + min

const createStars = (count) =>
  Array.from({ length: count }, () => {
    const size = random(0.4, 2.4)
    return {
      width: size,
      height: size,
      top: `${random(0, 100)}%`,
      left: `${random(0, 100)}%`,
      animationDuration: `${random(1.5, 4.5)}s`,
      animationDelay: `${random(0, 3)}s`,
    }
  })

export default function Intro() {
  const [starting, setStarting] = useState(false)
  const stars = useMemo(() => createStars(80), [])
  const start = useCallback(() => setStarting(true), [])

  // Se puede empezar con Enter o espacio, como en una recreativa
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        start()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [start])

  // Parpadeo de la pantalla antes de entrar
  useEffect(() => {
    if (!starting) return
    const timer = setTimeout(() => { window.location.hash = 'proyectos' }, 600)
    return () => clearTimeout(timer)
  }, [starting])

  return (
    <main className="arcade">
      <div className="arcade__top">
        <span className="arcade__lamp" />
        <h1>PORTFOLIO</h1>
        <span className="arcade__lamp" />
      </div>

      <div className="arcade__screen">
        <button className={`crt ${starting ? 'crt--starting' : ''}`} onClick={start}>
          <span className="crt__stars" aria-hidden="true">
            {stars.map((style, i) => <i key={i} style={style} />)}
          </span>
          <span className="crt__label">// FERMÍN BARBA //</span>
          <img className="crt__face" src={face} alt="" />
          <span className="crt__start">PRESS START</span>
          <span className="crt__coin" aria-hidden="true">· INSERT COIN · INSERT COIN · INSERT COIN ·</span>
        </button>
      </div>

      <div className="arcade__controls" aria-hidden="true">
        <span className="joystick" />
        <span className="arcade__buttons">
          {BUTTONS.map((color, i) => <i key={i} className={`arcade__btn arcade__btn--${color}`} />)}
        </span>
        <span className="joystick" />
      </div>
    </main>
  )
}
