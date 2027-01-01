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
          Gran parte de mi trayectoria laboral transcurrió en entornos altamente exigentes, donde el desgaste emocional podía convertirse en parte de la rutina.
        </p>
        <p>
          Esta experiencia me permitió observar cómo muchas personas normalizamos formas sutiles de violencia para demostrar nuestro valor o sostener las expectativas de los demás.
        </p>
        <p className="about-question">
          ¿Vale la pena asumir ese costo para mantener una versión idealizada de nosotros mismos?
        </p>
      </div>
    </section>
  )
}

export default AboutMe
