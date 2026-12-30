// Para añadir un proyecto basta con sumar un objeto a esta lista.
// accent: 'cyan' | 'mag' | 'yel'. image es opcional (captura de la web).
export const projects = [
  {
    id: 'ipuente',
    title: 'IPUENTE',
    cover: 'APP',
    badge: 'React · Vercel',
    accent: 'cyan',
    description: {
      es: 'Aplicación web para explorar edificios planta a planta y reservar salas por horas. Navegación por plantas, disponibilidad y flujo de reserva.',
      en: 'Web app to explore buildings floor by floor and book rooms by the hour. Floor navigation, availability and booking flow.',
    },
    tech: ['React', 'Vite', 'Firebase', 'Stripe'],
    url: 'https://ipuente.vercel.app/',
  },
  {
    id: 'jardin-el-nido',
    title: 'JARDÍN EL NIDO',
    cover: 'WEB',
    badge: { es: 'Cliente Real', en: 'Real Client' },
    accent: 'mag',
    description: {
      es: 'Sitio web para guardería real. Diseño con identidad visual propia, orientado a la marca del cliente y experiencia de usuario familiar.',
      en: 'Website for a real nursery school. Custom visual identity, client brand-driven design with family-friendly user experience.',
    },
    tech: ['React', 'Tailwind', 'JavaScript'],
    url: 'https://jardinelnido.es/',
  },
  {
    id: 'alameda-ritual',
    title: 'ALAMEDA RITUAL CLUB',
    cover: 'CLUB',
    badge: 'Cocktail Bar · Sevilla',
    accent: 'mag',
    description: {
      es: 'Web para coctelería y club en la Alameda de Hércules. Programación semanal, carta con buscador y QR, galería y reservas de grupo por WhatsApp.',
      en: 'Website for a cocktail bar and club in Alameda de Hércules. Weekly schedule, searchable QR menu, gallery and WhatsApp group bookings.',
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://fermiinbp.github.io/Alameda-Ritual/',
  },
  {
    id: 'checkpoint',
    title: 'CHECKPOINT ARCADE BAR',
    cover: 'ARCADE',
    badge: 'Bar · Sevilla',
    accent: 'yel',
    description: {
      es: 'Sitio web para un bar arcade de Sevilla. Boot sequence estilo Game Boy, animaciones retro y diseño de marca a medida.',
      en: 'Website for an arcade bar in Seville. Game Boy-style boot sequence, retro animations and custom brand design.',
    },
    tech: ['React', 'Vite', 'Tailwind', 'Framer Motion'],
    url: 'https://fermiinbp.github.io/Checkpoint/',
  },
  {
    id: 'bar-el-ambigu',
    title: 'BAR EL AMBIGÚ',
    cover: 'TAPAS',
    badge: 'Bar · Sevilla',
    accent: 'yel',
    description: {
      es: 'Web para bar de cocina casera en la calle Feria. Galería interactiva, carta completa, reservas por WhatsApp y mapa con consentimiento de cookies.',
      en: 'Website for a home-cooking bar on Calle Feria. Interactive gallery, full menu, WhatsApp bookings and cookie-consent map.',
    },
    tech: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://fermiinbp.github.io/Bar-Ambigu/',
  },
]
