import { Link } from 'react-router-dom'
import services from '../data/services.json'
import './ServicesPage.css'

function ServicesPage() {
  return (
    <main>
      {/* ===== CABECERA ===== */}
      <div className="servicios-cabecera">
        <p className="etiqueta">Servicios y precios</p>
        <h2>Lo que hacemos</h2>
        <p className="servicios-intro">
          Todas las sesiones incluyen edición profesional y una galería online
          privada para descargar tus fotos.
        </p>
      </div>

      {/* ===== TARJETAS DE SERVICIOS ===== */}
      <div className="servicios-grid">
        {/* .map() recibe un segundo parámetro: "index", la posición (0, 1, 2, 3...) */}
        {services.map((servicio, index) => (
          <article key={servicio.id} className="servicio">
            {/* index empieza en 0, por eso sumamos 1.
                padStart(2, '0') añade un 0 delante si solo tiene una cifra: 1 → "01" */}
            <p className="etiqueta servicio-numero">
              {String(index + 1).padStart(2, '0')}
            </p>

            <h3>{servicio.name}</h3>
            <p className="servicio-descripcion">{servicio.description}</p>

            {/* .map() DENTRO de otro .map(): recorremos la lista "includes" de ESTE servicio */}
            <ul className="servicio-incluye">
              {servicio.includes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="servicio-pie">
              <div>
                <p className="servicio-precio">{servicio.price}</p>
                <p className="etiqueta servicio-duracion">{servicio.duration}</p>
              </div>
              <Link to="/contacto" className="boton">
                Reservar
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* ===== NOTA FINAL ===== */}
      <div className="servicios-nota">
        <p>¿Buscas algo diferente?</p>
        <Link to="/contacto" className="boton">
          Escríbenos
        </Link>
      </div>
    </main>
  )
}

export default ServicesPage