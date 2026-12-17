import { useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import { useTheme } from './utils/theme'
import Home from './pages/Home'
import Diretoria from './pages/Diretoria'
import Projetos from './pages/Projetos'
import Projeto from './pages/Projeto'
import Contato from './pages/Contato'
import Shop from './pages/Shop'
import Lamitrack from './pages/Lamitrack'
import NotFound from './pages/NotFound'
import ScrollToTop from './components/ScrollToTop'
import CookieBanner from './components/CookieBanner'

// Aplica o tema escolhido no <html>
function ThemeSync() {
  const { theme } = useTheme()

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <ThemeSync />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/diretoria" element={<Diretoria />} />
        <Route path="/projetos" element={<Projetos />} />
        <Route path="/projetos/:slug" element={<Projeto />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/lamitrack" element={<Lamitrack />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <CookieBanner />
    </>
  )
}

export default App
