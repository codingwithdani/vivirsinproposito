import { useState } from 'react'
import './Paths.css'

const PATHS = [
  {
    id: 'leer',
    image: '/camino-leer.webp',
    alt: 'Personas sentadas leyendo un libro de tapa roja',
    title: 'Quiero leer',
    text: 'Dos libros para cuestionar lo que solemos aceptar sin pensarlo.',
    cta: 'Ver los libros',
    href: '#libros',
  },
  {
    id: 'personas',
    image: '/camino-personas.webp',
    alt: 'Dos personas conversando en una mesa junto a la ventana',
    title: 'Quiero revisar algo en mi vida',
    text: 'Acompañamiento individual para quienes están revisando creencias, decisiones o estilos de vida que ya no les satisfacen.',
    cta: 'Escribir a Carlos',
    href: '#contacto',
  },
  {
    id: 'equipos',
    image: '/camino-equipos.webp',
    alt: 'Equipo reunido trabajando alrededor de una mesa',
    title: 'Quiero trabajarlo con mi equipo',
    text: 'Abordaje para identificar y resolver los puntos de fricción organizacional y de las dinámicas humanas.',
    cta: 'Pedir información',
    href: '#contacto',
  },
]

function Paths() {
  const [active, setActive] = useState('personas')

  return (
    <section className="paths" id="caminos">
      <h2 className="paths-title">¿Qué te trae por aquí?</h2>
      <div className="paths-row">
        {PATHS.map(({ id, image, alt, title, text, cta, href }) => (
          <article
            key={id}
            className={`path path--${id}${active === id ? ' is-active' : ''}`}
            onPointerEnter={() => setActive(id)}
            onClick={() => setActive(id)}
            onFocus={() => setActive(id)}
          >
            <img src={image} alt={alt} width="960" height="640" loading="lazy" />
            <div className="balloon-anchor" data-light="" />
            <div className="path-body">
              <h3>{title}</h3>
              <p>{text}</p>
              <a className="btn btn--light" href={href}>{cta}</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Paths
