import { useState } from 'react'
// Reutilizamos los servicios para el desplegable: si añades un servicio al JSON, aparece aquí solo
import services from '../data/services.json'
import './ContactPage.css'

// Cómo es el formulario vacío. Lo guardamos FUERA del componente
// porque lo usamos dos veces: al empezar y al vaciar el formulario
const formularioVacio = {
  nombre: '',
  email: '',
  telefono: '',
  sesion: '',
  fecha: '',
  mensaje: '',
}

function ContactPage() {
  // Estado 1: lo que hay escrito en el formulario (un objeto con todos los campos)
  const [formData, setFormData] = useState(formularioVacio)

  // Estado 2: si ya se ha enviado o no (true / false)
  const [enviado, setEnviado] = useState(false)

  // Se ejecuta CADA VEZ que se escribe una letra en cualquier campo
  function handleChange(event) {
    // Sacamos el "name" y el "value" del campo que ha cambiado
    const { name, value } = event.target

    // Copiamos todo lo que ya había (...formData) y cambiamos SOLO ese campo
    setFormData({ ...formData, [name]: value })
  }

  // Se ejecuta al pulsar "Enviar"
  function handleSubmit(event) {
    // Evita que el navegador recargue la página (lo que hace un formulario por defecto)
    event.preventDefault()

    // De momento no hay backend: mostramos los datos en la consola para comprobarlo
    console.log('Datos del formulario:', formData)

    setEnviado(true)
  }

  // Vuelve a dejar el formulario vacío y lo enseña otra vez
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
        {/* Renderizado condicional: si "enviado" es true → mensaje. Si es false → formulario */}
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
            {/* Cada campo tiene:
                - name: tiene que ser IGUAL que la propiedad en formData
                - value: lo que se ve, sale del estado
                - onChange: cada vez que escribes, se actualiza el estado */}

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

            {/* Dos campos en la misma fila */}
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
                  {/* Una opción por cada servicio del JSON */}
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

            <button type="submit" className="boton formulario-boton">
              Enviar
            </button>
          </form>
        )}
      </div>
    </main>
  )
}

export default ContactPage