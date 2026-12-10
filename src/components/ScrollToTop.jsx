import { useEffect } from 'react'
// useLocation nos dice en qué dirección (ruta) estamos ahora mismo
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  // pathname es la ruta actual: "/", "/galeria", "/contacto"...
  const { pathname } = useLocation()

  // Este código se ejecuta CADA VEZ que cambia pathname
  useEffect(() => {
    window.scrollTo(0, 0) // sube a la posición 0 horizontal y 0 vertical (arriba del todo)
  }, [pathname])

  // No pinta nada en la pantalla: solo hace su trabajo
  return null
}

export default ScrollToTop