import { useState } from 'react'
// Importamos el JSON: "photos" es directamente el array de fotos
import photos from '../data/photos.json'
import './GalleryPage.css'

function GalleryPage() {
  // Estado: qué categoría está seleccionada. Empieza en "todas"
  const [categoria, setCategoria] = useState('todas')

  // Lista de botones del filtro.
  // IMPORTANTE: tienen que ser iguales que los "category" del JSON
  const categorias = ['todas', 'pareja', 'retrato', 'otros']

  // Si la categoría es "todas" → todas las fotos.
  // Si no → solo las fotos cuya category coincide con la seleccionada
  const fotosFiltradas =
    categoria === 'todas'
      ? photos
      : photos.filter((foto) => foto.category === categoria)

  return (
    <main>
      {/* ===== CABECERA ===== */}
      <div className="galeria-cabecera">
        <p className="etiqueta">Portfolio</p>
        <h2>Galería</h2>
      </div>

      {/* ===== BOTONES DE FILTRO ===== */}
      <div className="galeria-filtros">
        {categorias.map((cat) => (
          <button
            key={cat}
            // Si este botón es el seleccionado, le añadimos la clase "boton-activo"
            className={cat === categoria ? 'boton boton-activo' : 'boton'}
            // Al hacer clic, cambiamos el estado → React vuelve a pintar la página
            onClick={() => setCategoria(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ===== FOTOS ===== */}
      <div className="galeria-grid">
        {fotosFiltradas.map((foto) => (
          <figure key={foto.id} className="galeria-item">
            <img src={foto.image} alt={foto.title} className="foto galeria-foto" />
            <figcaption className="etiqueta">{foto.title}</figcaption>
          </figure>
        ))}
      </div>
    </main>
  )
}

export default GalleryPage