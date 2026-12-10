import './App.css'
import { Routes, Route } from 'react-router-dom'

// Componentes que se ven en todas las páginas
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'

// Páginas
import HomePage from './pages/HomePage'
import GalleryPage from './pages/GalleryPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  return (
    <div className="app">
      {/* No se ve: solo sube arriba cada vez que cambia la página */}
      <ScrollToTop />

      {/* Arriba, siempre */}
      <Navbar />

      {/* En medio, cambia según la ruta */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/galeria" element={<GalleryPage />} />
        <Route path="/servicios" element={<ServicesPage />} />
        <Route path="/sobre-nosotros" element={<AboutPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      {/* Abajo, siempre */}
      <Footer />
    </div>
  )
}

export default App