import './AboutMe.css'

function AboutMe() {
  return (
    <section className="about" id="sobre-mi">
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
      <figure className="about-figure">
        <div className="about-photo">
          <img src="/carlos.webp" alt="Carlos A. Aguilera (Malavé) hablando en una conferencia" width="1254" height="1254" loading="lazy" />
        </div>
        <figcaption>Carlos A. Aguilera (Malavé), psicólogo, autor y conferencista</figcaption>
        <div className="balloon-anchor" data-light="" />
      </figure>
    </section>
  )
}

export default AboutMe
