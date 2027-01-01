import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { LOOSE_BALLOON, LOOSE_BALLOON_FILL } from '../../drawings'
import './Books.css'

function BookDetails({ items }) {
  return (
    <details className="book-details">
      <summary>Qué vas a encontrar</summary>
      <ul>
        {items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </details>
  )
}

function Books() {
  const predator = useRef(null)
  const [clawed, setClawed] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setClawed(true)
        observer.disconnect()
      }
    }, { threshold: 0.35 })
    observer.observe(predator.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="libros" aria-label="Libros">
      <article className="book dark">
        <svg className="book-balloon drawing" viewBox="0 90 200 560" strokeWidth="2.4" aria-hidden="true">
          <path className="drawing-red" d={LOOSE_BALLOON_FILL} />
          <path d={LOOSE_BALLOON} />
        </svg>
        <img src="/VivirSinProposito-v2.webp" alt="Portada de Vivir sin Propósito" width="1000" height="1600" loading="lazy" />
        <div className="book-text">
          <h2>¿Y si realmente no es necesario tener un Propósito para ser feliz?</h2>
          <p>
            Vivimos bombardeados por la idea de que debemos tener un gran propósito, dejar un legado y trascender. Pero, ¿qué pasa si esa presión es, en sí misma, lo que te impide vivir plenamente?
          </p>
          <BookDetails items={[
            'Cuestiona los mandatos culturales sobre el éxito y el significado',
            'Descubre nuevas formas de habitar tu vida con aceptación y presencia',
            'Explora personajes icónicos como espejos de tu propia historia',
            'Un diálogo íntimo que abre posibilidades en lugar de cerrarlas',
          ]} />
          <Link className="btn" to="/vivir-sin-proposito">Descubre Vivir sin Propósito</Link>
        </div>
      </article>

      <article ref={predator} className={`book book--predator${clawed ? ' is-clawed' : ''}`}>
        <svg className="book-claw" viewBox="350 450 570 620" aria-hidden="true">
          <path d="M700 457Q690 720 358 1049Q660 720 700 457" />
          <path d="M809 472Q800 740 467 1057Q765 740 809 472" />
          <path d="M909 503Q905 780 576 1062Q860 780 909 503" />
        </svg>
        <img src="/ganaleAlDepredador-v2.webp" alt="Portada de Gánale al Depredador" width="1000" height="1600" loading="lazy" />
        <div className="book-text">
          <h2>¿Y si nadie viene a rescatarte?</h2>
          <p>
            La violencia en el trabajo no siempre se ve. A veces es sutil, silenciosa, sistemática. <em>Gánale al Depredador</em> te da las herramientas para reconocerla, enfrentarla y salir adelante.
          </p>
          <BookDetails items={[
            'Identifica patrones de violencia directa y sutil en tu entorno',
            'Aprende estrategias concretas de empoderamiento ante el agresor',
            'Toma medidas preventivas antes de que el daño se profundice',
            'Escrito de forma amena, como un juego con reglas claras para ganar',
          ]} />
          <a className="btn" href="https://amzn.to/4eDQs9f" target="_blank" rel="sponsored noopener noreferrer">Comprar en Amazon</a>
        </div>
      </article>
    </section>
  )
}

export default Books
