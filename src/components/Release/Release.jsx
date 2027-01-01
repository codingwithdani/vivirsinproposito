import { useState } from 'react'
import { SMALL_TANGLE, TIED_BALLOON, TIED_BALLOON_FILL } from '../../drawings'
import './Release.css'

/* Globo atado a un enredo. Al soltarlo, sube y el enredo se queda abajo. */
function Release() {
  const [released, setReleased] = useState(false)

  return (
    <section className={`release${released ? ' is-released' : ''}`} id="soltar">
      <svg className="release-balloon drawing" viewBox="0 0 320 560" strokeWidth="2.6" aria-hidden="true">
        <path className="drawing-red" d={TIED_BALLOON_FILL} />
        <path d={TIED_BALLOON} />
      </svg>
      <svg className="release-tangle drawing" viewBox="0 0 320 300" strokeWidth="2.6" aria-hidden="true">
        <path d={SMALL_TANGLE} />
      </svg>
      <div className="release-content">
        <h2 aria-live="polite">{released ? 'Ya está. No pasó nada malo.' : '¿Listo para soltar la presión?'}</h2>
        <p><em>Vivir sin Propósito</em> está disponible en formato físico y digital.</p>
        <div className="btn-row">
          <a className="btn" href="https://amzn.to/3Sxyw8P" target="_blank" rel="sponsored noopener noreferrer">Comprar en Amazon</a>
          <button type="button" className="link" onClick={() => setReleased((value) => !value)}>
            {released ? 'Traer el globo de vuelta' : 'Soltar el globo'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Release
