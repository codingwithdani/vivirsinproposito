import { Link } from 'react-router-dom'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Seo from '../../components/Seo/Seo'
import { NOT_FOUND } from '../../seo'
import './NotFound.css'

function NotFound() {
  return (
    <>
      <Seo page={NOT_FOUND} />
      <Header />
      <main className="not-found">
        <h1>Esta página se ha soltado</h1>
        <p>El enlace no existe o ha cambiado de sitio.</p>
        <div className="btn-row">
          <Link className="btn" to="/">Ir al inicio</Link>
          <Link className="link" to="/vivir-sin-proposito">Ver Vivir sin Propósito</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default NotFound
