import { Link, useLocation } from 'react-router-dom'
import './Header.css'

function Header() {
  const { pathname } = useLocation()

  const handleLogo = () => {
    if (pathname === '/') window.scrollTo(0, 0)
  }

  return (
    <header className="header dark">
      <Link to="/" className="logo" onClick={handleLogo}>Carlos A. Aguilera (Malavé)</Link>
      <nav className="nav" aria-label="Principal">
        <Link to="/#sobre-mi">Sobre mí</Link>
        <Link to="/#libros">Libros</Link>
        <a href="https://malavelico.substack.com/" target="_blank" rel="noopener noreferrer">Blog</a>
        <Link to="/#contacto">Contacto</Link>
      </nav>
    </header>
  )
}

export default Header
