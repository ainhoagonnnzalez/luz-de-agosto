import { useState } from 'react'
// NUEVO: Axios para hacer la petición a nuestra API
import axios from 'axios'
import services from '../data/services.json'
import './ContactPage.css'

// Cómo es el formulario vacío
const formularioVacio = {
  nombre: '',
  email: '',
  telefono: '',
  sesion: '',
  fecha: '',
  mensaje: '',
}

// NUEVO: la dirección de nuestra API, sacada de la variable de entorno.
// import.meta.env es donde Vite guarda las variables del .env.local
const API_URL = import.meta.env.VITE_API_URL

function ContactPage() {
  const [formData, setFormData] = useState(formularioVacio)
  const [enviado, setEnviado] = useState(false)

  // NUEVO: ¿se está enviando ahora mismo? (para desactivar el botón)
  const [enviando, setEnviando] = useState(false)
  // NUEVO: ¿ha fallado el envío?
  const [error, setError] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  // NUEVO: ahora es async porque tiene que ESPERAR la respuesta del servidor
  async function handleSubmit(event) {
    event.preventDefault()
    setEnviando(true) // empieza el envío
    setError(false)   // borramos el error anterior, si lo había

    try {
      // La MISMA petición que hiciste en Postman, pero desde el código:
      // POST a /api/contact con los datos del formulario en el body
      await axios.post(`${API_URL}/api/contact`, formData)

      // Si llegamos aquí, el servidor ha respondido 200: todo bien
      setEnviado(true)
    } catch (err) {
      // Si el servidor responde con error (400, 500) o no responde, venimos aquí
      console.log('Error al enviar:', err)
      setError(true)
    } finally {
      // finally se ejecuta SIEMPRE, haya ido bien o mal
      setEnviando(false)
    }
  }

  function handleReset() {
    setFormData(formularioVacio)
    setEnviado(false)
  }

  return (
    <main className="contacto">
      {/* ===== COLUMNA IZQUIERDA: INFORMACIÓN ===== */}
      <div className="contacto-info">
        <p className="etiqueta">Contacto y reservas</p>
        <h2>Hablemos</h2>
        <p className="contacto-intro">
          Cuéntanos qué tienes en mente y te responderemos en menos de 48
          horas con disponibilidad y presupuesto.
        </p>

        <div className="contacto-datos">
          <div>
            <p className="etiqueta">Email</p>
            <p>hola@luzdeagosto.com</p>
          </div>
          <div>
            <p className="etiqueta">Estudio</p>
            <p>Barcelona</p>
          </div>
          <div>
            <p className="etiqueta">Instagram</p>
            <p>@luzdeagosto.estudio</p>
          </div>
        </div>
      </div>

      {/* ===== COLUMNA DERECHA: FORMULARIO O MENSAJE ===== */}
      <div className="contacto-formulario">
        {enviado ? (
          <div className="contacto-gracias">
            <h3>¡Gracias, {formData.nombre}!</h3>
            <p>
              Hemos recibido tu mensaje. Te escribiremos a {formData.email} muy
              pronto.
            </p>
            <button className="boton" onClick={handleReset}>
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="formulario">
            <label className="campo">
              <span className="etiqueta">Nombre *</span>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </label>

            <div className="fila">
              <label className="campo">
                <span className="etiqueta">Email *</span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="campo">
                <span className="etiqueta">Teléfono</span>
                <input
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                />
              </label>
            </div>

            <div className="fila">
              <label className="campo">
                <span className="etiqueta">Tipo de sesión *</span>
                <select
                  name="sesion"
                  value={formData.sesion}
                  onChange={handleChange}
                  required
                >
                  <option value="">Elige una opción</option>
                  {services.map((servicio) => (
                    <option key={servicio.id} value={servicio.name}>
                      {servicio.name}
                    </option>
                  ))}
                  <option value="Otro">Otro</option>
                </select>
              </label>

              <label className="campo">
                <span className="etiqueta">Fecha preferida</span>
                <input
                  type="date"
                  name="fecha"
                  value={formData.fecha}
                  onChange={handleChange}
                />
              </label>
            </div>

            <label className="campo">
              <span className="etiqueta">Mensaje *</span>
              <textarea
                name="mensaje"
                rows="5"
                value={formData.mensaje}
                onChange={handleChange}
                required
              />
            </label>

            {/* NUEVO: si ha fallado, mostramos un aviso.
                && significa "si error es true, pinta esto; si no, nada" */}
            {error && (
              <p>
                No se ha podido enviar el mensaje. Inténtalo de nuevo en unos
                minutos.
              </p>
            )}

            {/* NUEVO: mientras se envía, el botón se desactiva y cambia el texto */}
            <button
              type="submit"
              className="boton formulario-boton"
              disabled={enviando}
            >
              {enviando ? 'Enviando…' : 'Enviar'}
            </button>
          </form>
        )}
      </div>
    </main>
  )
}

export default ContactPage