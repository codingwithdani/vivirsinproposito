import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import './App.css'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import AboutMe from './components/AboutMe/AboutMe'
import Paths from './components/Paths/Paths'
import Books from './components/Books/Books'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import NotFound from './pages/NotFound/NotFound'
import Seo from './components/Seo/Seo'
import { HOME } from './seo'
import VivirSinProposito from './pages/VivirSinProposito/VivirSinProposito'

function Home() {
  const location = useLocation()
  const [reason, setReason] = useState('')

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.slice(1))
      if (element) {
        element.scrollIntoView({ block: 'start' })
        return
      }
    }
    window.scrollTo(0, 0)
  }, [location.hash, location.key])

  return (
    <>
      <Seo page={HOME} />
      <Header />
      <main>
        <Hero />
        <AboutMe />
        <Books />
        <Paths onChoose={setReason} />
        <Contact reason={reason} />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/vivir-sin-proposito" element={<VivirSinProposito />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
