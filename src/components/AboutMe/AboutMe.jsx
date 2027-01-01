import DrawnLine from '../DrawnLine/DrawnLine'
import { TANGLE } from '../../drawings'
import './AboutMe.css'

function AboutMe() {
  return (
    <section className="about" id="sobre-mi">
      <DrawnLine className="about-tangle" viewBox="0 0 560 530" path={TANGLE} duration={6500} />
      <div className="about-text">
        <h2>Una mirada crítica construida desde la experiencia</h2>
        <p>
          Trabajé muchos años en entornos muy exigentes, como la industria petrolera, donde diseñé programas de prevención psicosocial y me especialicé en violencia y acoso laboral. También he sido consultor y capacitador para empresas de todo México, y subdirector regional en Qualitas.
        </p>
        <p>
          En ese camino vi cómo normalizamos formas sutiles de violencia para demostrar nuestro valor.
        </p>
        <p className="about-question">
          ¿Vale la pena asumir ese costo para mantener una versión idealizada de nosotros mismos?
        </p>
      </div>
    </section>
  )
}

export default AboutMe
