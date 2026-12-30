// localStorage puede fallar en modo privado: nunca debe romper la web
export const load = (key) => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export const save = (key, value) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // sin almacenamiento, la preferencia dura solo esta visita
  }
}
