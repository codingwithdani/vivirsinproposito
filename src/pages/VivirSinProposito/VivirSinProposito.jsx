import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import './VivirSinProposito.css'

function VivirSinProposito() {
  const navigate = useNavigate()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>Vivir sin Propósito — Carlos A. Aguilera (Malavé)</title>
        <meta name="description" content="¿Y si la presión de tener un propósito es lo que te impide vivir? Un libro que cuestiona el mandato del éxito a través de filosofía, psicología y cultura popular." />
        <link rel="canonical" href="https://www.malaveautor.com/vivir-sin-proposito" />
        <meta property="og:type" content="book" />
        <meta property="og:url" content="https://www.malaveautor.com/vivir-sin-proposito" />
        <meta property="og:title" content="Vivir sin Propósito — Carlos A. Aguilera (Malavé)" />
        <meta property="og:description" content="¿Y si la presión de tener un propósito es lo que te impide vivir? Un libro que cuestiona el mandato del éxito a través de filosofía, psicología y cultura popular." />
<script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "Vivir sin Propósito",
          "url": "https://www.malaveautor.com/vivir-sin-proposito",
          "description": "¿Y si la presión de tener un propósito es lo que te impide vivir?",
          "breadcrumb": {
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Inicio", "item": "https://www.malaveautor.com/" },
              { "@type": "ListItem", "position": 2, "name": "Vivir sin Propósito", "item": "https://www.malaveautor.com/vivir-sin-proposito" }
            ]
          }
        })}</script>
      </Helmet>
      <Header />
      <main className="vsp-page">

        {/* Hero del libro */}
        <section className="vsp-hero">
          <div className="vsp-hero-container">
            <div className="vsp-hero-image">
              <div className="vsp-badge">NUEVO</div>
              <picture>
                <source srcSet="/VivirSinProposito-v2.webp" type="image/webp" />
                <img src="/VivirSinProposito-v2.jpg" alt="Portada del libro Vivir sin Propósito" />
              </picture>
            </div>

            <div className="vsp-hero-content">
              <p className="vsp-category">DESARROLLO PERSONAL · FILOSOFÍA DE VIDA</p>
              <h1 className="vsp-title">
                ¿Y si la presión de tener un Propósito es, precisamente, lo que te impide vivir?
              </h1>

              <div className="vsp-summary">
                <p>Desde que somos pequeños, el mundo nos dice que necesitamos un Propósito. Una misión. Un legado. Y si no lo tienes, algo está mal en ti.</p>
                <p>Este libro propone algo diferente: que esa búsqueda constante de sentido puede ser, paradójicamente, lo que más nos aleja de vivir. No es un llamado a la pasividad ni al nihilismo. Es una invitación a explorar qué ocurre cuando soltamos la presión de tener que ser "Alguien".</p>
                <p>A través de personajes icónicos de la cultura popular, reflexiones filosóficas y psicología aplicada, Carlos A. Aguilera (Malavé) construye un diálogo íntimo que abre posibilidades en lugar de cerrarlas.</p>
              </div>

              <p className="vsp-author">Carlos A. Aguilera (Malavé)</p>
              <div className="vsp-cta-group">
                <a
                  href="https://amzn.to/3Sxyw8P"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vsp-btn-primary"
                >
                  Comprar en Amazon
                </a>
                <button className="vsp-btn-secondary" onClick={() => navigate('/#contacto')}>
                  Contactar al autor
                </button>
              </div>
            </div>
          </div>
        </section>

                {/* Cita destacada */}
        <section className="vsp-quote">
          <div className="vsp-section-container">
            <blockquote className="vsp-blockquote">
              "¿Qué pasa si el problema no eres tú, sino la pregunta que te han enseñado a hacerte?"
            </blockquote>
            <p className="vsp-quote-author">— Carlos A. Aguilera (Malavé)</p>
          </div>
        </section>

        {/* De qué trata */}
        {/* <section className="vsp-about">
          <div className="vsp-section-container">
            <p className="vsp-label">DE QUÉ TRATA</p>
            <h2 className="vsp-section-title">Un libro que desafía lo que creemos saber sobre la felicidad</h2>
            <div className="vsp-about-grid">
              <p>
                Desde que somos pequeños, el mundo nos dice que necesitamos un Propósito. Una misión. Un legado. Y si no lo tienes, algo está mal en ti.
              </p>
              <p>
                Este libro propone algo diferente: que esa búsqueda constante de sentido puede ser, paradójicamente, lo que más nos aleja de vivir. No es un llamado a la pasividad ni al nihilismo. Es una invitación a explorar qué ocurre cuando soltamos la presión de tener que ser alguien.
              </p>
              <p>
                A través de personajes icónicos de la cultura popular, reflexiones filosóficas y psicología aplicada, Carlos A. Aguilera (Malavé) construye un diálogo íntimo que abre posibilidades en lugar de cerrarlas.
              </p>
            </div>
          </div>
        </section> */}



        {/* Para quién es */}
        {/* <section className="vsp-audience">
          <div className="vsp-section-container">
            <p className="vsp-label">¿PARA QUIÉN ES?</p>
            <h2 className="vsp-section-title">Este libro es para ti si...</h2>
            <div className="vsp-audience-list">
              <div className="vsp-audience-item">Sientes que deberías tener más claro "para qué estás aquí"</div>
              <div className="vsp-audience-item">El éxito te llega, pero la satisfacción no</div>
              <div className="vsp-audience-item">Te cansas de vivir según expectativas que no elegiste</div>
              <div className="vsp-audience-item">Buscas una lectura que te piense, no que te tranquilice</div>
              <div className="vsp-audience-item">Quieres explorar tu vida con curiosidad en lugar de con urgencia</div>
            </div>
          </div>
        </section> */}

        {/* Reseñas */}
        <section className="vsp-reviews">
          <div className="vsp-section-container">
            <p className="vsp-label">RESEÑAS</p>
            <h2 className="vsp-section-title">Lo que dicen los lectores</h2>
            <div className="vsp-reviews-layout">
              <div className="vsp-tiktok">
                {/* En localhost TikTok limita las peticiones y puede mostrar «Mira este vídeo en TikTok». */}
                <iframe
                  src="https://www.tiktok.com/player/v1/7509219865564122373?rel=0"
                  className="vsp-tiktok-embed"
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                  title="Reseña de Vivir sin Propósito por @ladivinalectora"
                />
                <a
                  href="https://www.tiktok.com/@ladivinalectora/video/7509219865564122373"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver la reseña en TikTok
                </a>
              </div>
              <div className="vsp-reviews-content">
                <div className="vsp-review-point">
                  <div className="vsp-review-number">01</div>
                  <div>
                    <h3>Cuestiona los mandatos culturales</h3>
                    <p>Descubre cómo el discurso del éxito y el significado opera como una trampa invisible que muchos no logran ver hasta que el agotamiento los detiene.</p>
                  </div>
                </div>
                <div className="vsp-review-point">
                  <div className="vsp-review-number">02</div>
                  <div>
                    <h3>Nuevas formas de habitar tu vida</h3>
                    <p>Explora la aceptación y la presencia como alternativas reales al ciclo de metas y frustraciones que caracteriza la vida moderna.</p>
                  </div>
                </div>
                <div className="vsp-review-point">
                  <div className="vsp-review-number">03</div>
                  <div>
                    <h3>Personajes icónicos como espejos</h3>
                    <p>Reconócete en historias que conoces, pero vistas desde un ángulo que nunca habías considerado. La cultura popular como herramienta de autoconocimiento.</p>
                  </div>
                </div>
                <div className="vsp-review-point">
                  <div className="vsp-review-number">04</div>
                  <div>
                    <h3>Un diálogo que abre posibilidades</h3>
                    <p>No es un manual de instrucciones. Es una conversación honesta que invita a pensar, sentir y, sobre todo, a decidir qué quieres hacer con tu propia existencia.</p>
                  </div>
                </div>
                <a
                  href="https://amzn.to/3Sxyw8P"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="vsp-btn-primary vsp-reviews-cta"
                >
                  ¡Quiero el libro!
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Entrevista en prensa */}
        <section className="vsp-press-quote">
          <div className="vsp-section-container">
            <blockquote className="vsp-press-blockquote">
              "Un texto tan riguroso como cercano, que se rehúsa a simplificar la complejidad de lo humano."
            </blockquote>
            <p className="vsp-press-source">— Jorge Gómez Jiménez · <em>Letralia, Tierra de Letras</em></p>
            <a
              href="https://letralia.com/entrevistas/2025/10/05/malave/"
              target="_blank"
              rel="noopener noreferrer"
              className="vsp-press-link"
            >
              Leer entrevista completa
            </a>
          </div>
        </section>

        {/* CTA final */}
        <section className="vsp-final-cta">
          <div className="vsp-section-container">
            <h2 className="vsp-final-title">¿Listo para soltar la presión?</h2>
            <p className="vsp-final-description">
              Disponible en formato físico y digital.
            </p>
            <a
              href="https://amzn.to/3Sxyw8P"
              target="_blank"
              rel="noopener noreferrer"
              className="vsp-btn-primary vsp-btn-large"
            >
              Consigue tu ejemplar
            </a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}

export default VivirSinProposito
