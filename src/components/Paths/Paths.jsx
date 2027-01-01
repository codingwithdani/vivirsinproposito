import { useState } from 'react'
import './Paths.css'

/* `reason` llega al formulario de contacto como motivo del mensaje. */
const PATHS = [
  {
    id: 'vida',
    image: '/camino-personas.webp',
    width: 960,
    height: 640,
    title: 'Quiero revisar algo en mi vida',
    text: 'Acompañamiento individual para quienes están revisando creencias, decisiones o estilos de vida que ya no les satisfacen.',
    cta: 'Escribir a Carlos',
    reason: 'Acompañamiento individual',
  },
  {
    id: 'equipo',
    image: '/camino-equipos.webp',
    width: 960,
    height: 640,
    title: 'Quiero trabajarlo con mi equipo',
    text: 'Consultoría para identificar y resolver los puntos de fricción en la organización y co-crear entornos laborales saludables.',
    cta: 'Pedir información',
    reason: 'Trabajo con mi equipo',
  },
  {
    id: 'hablar',
    image: '/carlos.webp',
    width: 1254,
    height: 1254,
    title: 'Quiero invitarte a hablar',
    text: 'Conferencias y talleres de pensamiento crítico. También podcasts, medios digitales, radio y televisión.',
    cta: 'Proponer una fecha',
    reason: 'Conferencia, taller o entrevista',
  },
]

/* Los paneles se abren al pasar el ratón, al tocarlos o con el teclado. */
function Paths({ onChoose }) {
  const [active, setActive] = useState('vida')

  return (
    <section className="paths" id="caminos">
      <h2>¿Qué te trae por aquí?</h2>
      <div className="paths-row">
        {PATHS.map(({ id, image, width, height, title, text, cta, reason }) => (
          <article
            key={id}
            className={`path path--${id}${active === id ? ' is-active' : ''}`}
            onPointerEnter={(event) => { if (event.pointerType === 'mouse') setActive(id) }}
          >
            <img src={image} alt="" width={width} height={height} loading="lazy" />
            <h3>
              <button
                type="button"
                className="path-open"
                aria-expanded={active === id}
                aria-controls={`camino-${id}`}
                onClick={() => setActive(id)}
                onFocus={(event) => { if (event.target.matches(':focus-visible')) setActive(id) }}
              >
                {title}
              </button>
            </h3>
            <div className="path-more" id={`camino-${id}`}>
              <div>
                <p>{text}</p>
                <a className="btn" href="#contacto" onClick={() => onChoose(reason)}>{cta}</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Paths
