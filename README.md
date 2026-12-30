# Portfolio · Fermín Barba

Portfolio personal con estética arcade, tema claro/oscuro y versión en español e inglés.

## Tecnologías

React, Vite, CSS con variables, GSAP (ScrollTrigger) y GitHub Actions.

## En local

```bash
npm install
npm run dev
```

## Estructura

- `src/data/`: proyectos, tecnologías y datos de contacto. Es lo único que hay que tocar para añadir contenido.
- `src/styles/variables.css`: colores de los dos temas.
- `src/components/` y `src/sections/`: componentes y secciones de la página.
- `src/hooks/` y `src/context/`: animaciones, navegación, tema e idioma.

Cada push a `main` publica la web en GitHub Pages.
