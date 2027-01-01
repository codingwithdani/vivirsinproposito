import DrawnLine from '../DrawnLine/DrawnLine'
import { TANGLE } from '../../drawings'
import './AboutMe.css'

function AboutMe() {
  return (
    <section className="about" id="sobre-mi">
      <DrawnLine className="about-tangle" viewBox="0 0 560 530" path={TANGLE} duration={6500} />
      <div className="about-text">
        <h2>Una mirada crítica desde la experiencia</h2>
        <p>
          Trabajé gran parte de mi vida en entornos muy exigentes, donde el desgaste emocional podía volverse rutina.
        </p>
        <p>
          Allí vi cómo normalizamos formas sutiles de violencia para demostrar nuestro valor o cumplir las expectativas de los demás.
        </p>
        <p className="about-question">
          ¿Vale la pena ese costo por una versión idealizada de nosotros mismos?
        </p>
      </div>
    </section>
  )
}

export default AboutMe
