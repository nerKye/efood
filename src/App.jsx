import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'

import Carrinho from './components/Carrinho'
import Footer from './components/Footer'
import Home from './pages/Home'
import Perfil from './pages/Perfil'
import { EstiloGlobal } from './styles'

// Volta para o topo da página a cada troca de rota
const VoltaAoTopo = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <>
      <EstiloGlobal />
      <VoltaAoTopo />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perfil/:id" element={<Perfil />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <Carrinho />
    </>
  )
}

export default App
