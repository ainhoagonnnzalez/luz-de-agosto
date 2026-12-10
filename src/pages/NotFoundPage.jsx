import { Link } from 'react-router-dom'
import './NotFoundPage.css'

function NotFoundPage() {
  return (
    <main className="no-encontrada">
      <p className="etiqueta">Error</p>
      <h1 className="no-encontrada-numero">404</h1>
      <h2>Fuera de plano</h2>
      <p className="no-encontrada-texto">
        La página que buscas no existe o se ha movido.
      </p>
      <Link to="/" className="boton">
        Volver al inicio
      </Link>
    </main>
  )
}

export default NotFoundPage