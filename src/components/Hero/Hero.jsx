import './Hero.css'

function Hero() {
  return (
    <section className="hero dark">
      <img className="hero-portrait" src="/carlos-retrato.webp" alt="Carlos A. Aguilera (Malavé)" width="960" height="952" fetchPriority="high" />
      <div className="hero-content">
        <h1>Desafía tus creencias. Explora nuevas formas de vivir.</h1>
        <p>Soy Carlos A. Aguilera (Malavé), psicólogo, autor y conferencista. Exploro las ideas que influyen en nuestra forma de pensar, decidir y vivir.</p>
        <div className="btn-row">
          <a className="btn" href="#libros">Descubre mis libros</a>
          <a className="link" href="#sobre-mi">Conoce al autor</a>
        </div>
      </div>
    </section>
  )
}

export default Hero
