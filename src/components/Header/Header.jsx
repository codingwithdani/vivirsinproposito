import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current.focus()
    }
    const onPointerDown = (event) => {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  const handleLogo = () => {
    setOpen(false)
    if (pathname === '/') window.scrollTo(0, 0)
  }

  return (
    <header className="header dark" ref={header}>
      <Link to="/" className="logo" onClick={handleLogo}>Carlos A. Aguilera<span className="logo-alias"> (Malavé)</span></Link>
      <button
        type="button"
        className="menu-toggle"
        ref={toggle}
        aria-expanded={open}
        aria-controls="menu-principal"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Cerrar' : 'Menú'}
      </button>
      <nav id="menu-principal" className={open ? 'nav is-open' : 'nav'} aria-label="Principal" onClick={(event) => event.target.closest('a') && setOpen(false)}>
        <Link to="/#sobre-mi">Sobre mí</Link>
        <Link to="/#libros">Libros</Link>
        <a href="https://malavelico.substack.com/" target="_blank" rel="noopener noreferrer">Blog</a>
        <Link to="/#contacto">Contacto</Link>
      </nav>
    </header>
  )
}

export default Header
