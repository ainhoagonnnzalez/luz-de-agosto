import { Link } from 'react-router-dom'
import './AboutPage.css'

function AboutPage() {
  // Los 3 pasos de cómo trabajamos.
  // Esta vez el array va DENTRO del componente y no en un JSON:
  // es poco texto y solo se usa en esta página
  const pasos = [
    {
      titulo: 'Nos conocemos',
      texto: 'Hablamos antes de la sesión para entender qué buscas, qué te gusta y dónde te sientes cómoda.',
    },
    {
      titulo: 'La sesión',
      texto: 'Sin prisas y sin poses forzadas. Te guiamos en todo momento para que solo tengas que disfrutar.',
    },
    {
      titulo: 'La entrega',
      texto: 'Editamos cada foto a mano y te enviamos una galería online privada para descargarlas.',
    },
  ]

  return (
    <main>
      {/* ===== 1. PRESENTACIÓN ===== */}
      {/* Esta vez la foto va a la IZQUIERDA (en la home iba a la derecha): así las páginas no se ven todas iguales */}
      <section className="sobre-intro">
        <img
          src="/images/sobre-nosotros.jpg"
          alt="Fotógrafa del Estudio Luz de Agosto con su cámara"
          className="foto sobre-foto"
        />

        <div className="sobre-texto">
          <p className="etiqueta">Sobre nosotros</p>
          <h2>Detrás de la cámara</h2>
          <p>
            Luz de Agosto nació en Barcelona con una idea sencilla: hacer fotos
            que se sientan de verdad. Nos encanta la luz natural, el blanco y
            negro y los momentos que pasan sin avisar.
          </p>
          <p>
            Trabajamos con parejas, familias, marcas y cualquier persona que
            quiera guardar un recuerdo bonito. Cada sesión es diferente porque
            cada historia lo es.
          </p>
        </div>
      </section>

      {/* ===== 2. CÓMO TRABAJAMOS ===== */}
      <section className="sobre-proceso">
        <p className="etiqueta">Cómo trabajamos</p>

        <div className="proceso-grid">
          {pasos.map((paso, index) => (
            // Usamos el título como key porque no se repite
            <div key={paso.titulo} className="proceso-paso">
              <p className="etiqueta proceso-numero">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3>{paso.titulo}</h3>
              <p>{paso.texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 3. FRASE FINAL ===== */}
      <section className="sobre-cita">
        {/* blockquote = etiqueta semántica para citas o frases destacadas */}
        <blockquote>“Las mejores fotos no se posan, se viven.”</blockquote>
        <Link to="/galeria" className="boton">
          Ver galería
        </Link>
      </section>
    </main>
  )
}

export default AboutPage