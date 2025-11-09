import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Destinos from './pages/Destinos.jsx'
import FAQ from './pages/FAQ.jsx'
import Ayuda from './pages/Ayuda.jsx'
import Crear from './pages/Crear.jsx'

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinos" element={<Destinos />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/ayuda" element={<Ayuda />} />
        <Route path="/crear" element={<Crear />} />
      </Routes>
      <Footer />
    </>
  )
}
