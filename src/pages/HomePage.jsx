// Link para los botones que llevan a otras páginas
import { Link } from 'react-router-dom'
// Los estilos de esta página van en su propio archivo
import './HomePage.css'

function HomePage() {
  // Frase que se repite en las filas de letras gigantes.
  // .repeat(6) la escribe 6 veces seguidas, para que siempre sea más larga que la pantalla
  const frase = 'Luz de Agosto · '
  const textoFila = frase.repeat(6)

  return (
    <main className="home">
      {/* ===== 1. PORTADA ===== */}
      <section className="hero">
        <img
          src="/images/portada.jpg"
          alt="Fotografía de portada del Estudio Luz de Agosto"
          className="hero-imagen"
        />
        {/* Este div va ENCIMA de la imagen */}
        <div className="hero-texto">
          <p className="etiqueta">Estudio de fotografía · Barcelona</p>
          <h1>Fotografía que se siente</h1>
        </div>
      </section>

      {/* ===== 2. EL ESTUDIO ===== */}
      <section className="home-estudio">
        <div className="home-estudio-texto">
          <p className="etiqueta">Conoce el estudio</p>
          <h2>Hola, somos Luz de Agosto</h2>
          <p>
            Somos un pequeño estudio de fotografía en Barcelona. Hacemos
            retratos, bodas y fotografía de producto con luz natural y sin
            poses forzadas. Nos gusta que cada foto cuente algo real.
          </p>
          <Link to="/sobre-nosotros" className="boton">
            Saber más
          </Link>
        </div>

        <img
          src="/images/estudio.jpg"
          alt="Fotógrafa del estudio trabajando"
          className="foto home-estudio-foto"
        />
      </section>

      {/* ===== 3. LETRAS DE FONDO ===== */}
      <section className="letras">
        {/* La franja crema con las 3 filas de texto gigante */}
        <div className="letras-fondo">
          <p className="letras-fila">{textoFila}</p>
          {/* La fila del medio lleva una clase extra para desplazarla */}
          <p className="letras-fila letras-fila-desplazada">{textoFila}</p>
          <p className="letras-fila">{textoFila}</p>
        </div>

        {/* La foto se coloca encima de las letras con position: absolute */}
        <img
          src="/images/letras.jpg"
          alt="Retrato en blanco y negro"
          className="foto letras-foto"
        />
      </section>

      {/* ===== 4. LLAMADA A RESERVAR ===== */}
      <section className="home-cta">
        <p className="etiqueta">Retratos · Bodas · Producto</p>
        <h2>¿Hablamos de tu sesión?</h2>
        <Link to="/contacto" className="boton">
          Reservar
        </Link>
      </section>
    </main>
  )
}

export default HomePage