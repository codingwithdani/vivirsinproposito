import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import Release from '../../components/Release/Release'
import DrawnLine from '../../components/DrawnLine/DrawnLine'
import { LOOSE_BALLOON, LOOSE_BALLOON_FILL, QUESTION, QUESTION_BALLOON_FILL, STAIRS } from '../../drawings'
import { META } from './meta'
import './VivirSinProposito.css'

const AMAZON_URL = 'https://amzn.to/3Sxyw8P'

const CONTENTS = [
  {
    title: 'Cuestiona los mandatos culturales',
    text: 'Descubre cómo el discurso del éxito y el significado opera como una trampa invisible que muchos no logran ver hasta que el agotamiento los detiene.',
  },
  {
    title: 'Nuevas formas de habitar tu vida',
    text: 'Explora la aceptación y la presencia como alternativas reales al ciclo de metas y frustraciones que caracteriza la vida moderna.',
  },
  {
    title: 'Personajes icónicos como espejos',
    text: 'Reconócete en historias que conoces, pero vistas desde un ángulo que nunca habías considerado. La cultura popular como herramienta de autoconocimiento.',
  },
  {
    title: 'Un diálogo que abre posibilidades',
    text: 'No es un manual de instrucciones. Es una conversación honesta que invita a pensar, sentir y, sobre todo, a decidir qué quieres hacer con tu propia existencia.',
  },
]

function VivirSinProposito() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Helmet>
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
        <link rel="canonical" href={META.url} />
        <meta property="og:type" content="book" />
        <meta property="og:url" content={META.url} />
        <meta property="og:title" content={META.title} />
        <meta property="og:description" content={META.description} />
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
      <main>
        <section className="vsp-hero dark">
          <div className="vsp-hero-content">
            <h1>¿Y si la presión de tener un Propósito es, precisamente, lo que te impide vivir?</h1>
            <p>
              Desde que somos pequeños, el mundo nos dice que necesitamos un Propósito. Una misión. Un legado. Y si no lo tienes, algo está mal en ti.
            </p>
            <div className="btn-row">
              <a className="btn" href={AMAZON_URL} target="_blank" rel="noopener noreferrer">Comprar en Amazon</a>
              <Link className="link" to="/#contacto">Contactar al autor</Link>
            </div>
          </div>
          <div className="vsp-cover">
            <img src="/VivirSinProposito-v2.webp" alt="Portada del libro Vivir sin Propósito" width="1000" height="1600" fetchPriority="high" />
            <svg className="vsp-balloon drawing" viewBox="0 90 200 560" strokeWidth="2.4" aria-hidden="true">
              <path className="drawing-red" d={LOOSE_BALLOON_FILL} />
              <path d={LOOSE_BALLOON} />
            </svg>
          </div>
        </section>

        <section className="vsp-idea">
          <DrawnLine className="vsp-stairs" viewBox="0 0 1440 360" path={STAIRS} duration={5000} />
          <h2>Este libro propone algo diferente</h2>
          <div>
            <p className="vsp-idea-lead">
              La búsqueda constante de sentido puede ser, paradójicamente, lo que más nos aleja de vivir.
            </p>
            <p>
              No es un llamado a la pasividad ni al nihilismo. Es una invitación a explorar qué ocurre cuando soltamos la presión de tener que ser «Alguien».
            </p>
            <p>
              A través de personajes icónicos de la cultura popular, reflexiones filosóficas y psicología aplicada, Carlos A. Aguilera (Malavé) construye un diálogo íntimo que abre posibilidades en lugar de cerrarlas.
            </p>
          </div>
        </section>

        <section className="vsp-quote dark">
          <blockquote>
            ¿Qué pasa si el problema no eres tú, sino la pregunta que te han enseñado a hacerte?
          </blockquote>
          <svg className="vsp-question drawing" viewBox="40 0 270 640" strokeWidth="2.6" aria-hidden="true">
            <path className="drawing-red" d={QUESTION_BALLOON_FILL} />
            <path d={QUESTION} />
          </svg>
        </section>

        <section className="vsp-inside">
          <div className="vsp-review">
            <h2>Una lectora lo cuenta</h2>
            {/* En localhost TikTok limita las peticiones y puede mostrar «Mira este vídeo en TikTok». */}
            <iframe
              src="https://www.tiktok.com/player/v1/7509219865564122373?rel=0"
              className="vsp-tiktok"
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              loading="lazy"
              title="Reseña de Vivir sin Propósito por @ladivinalectora"
            />
            <a className="link" href="https://www.tiktok.com/@ladivinalectora/video/7509219865564122373" target="_blank" rel="noopener noreferrer">
              Ver la reseña en TikTok
            </a>
          </div>
          <div className="vsp-contents">
            <h2>Qué vas a encontrar</h2>
            <ul>
              {CONTENTS.map(({ title, text }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <a className="btn" href={AMAZON_URL} target="_blank" rel="noopener noreferrer">Quiero el libro</a>
          </div>
        </section>

        <section className="vsp-press dark">
          <figure>
            <blockquote>
              «Un texto tan riguroso como cercano, que se rehúsa a simplificar la complejidad de lo humano.»
            </blockquote>
            <figcaption>Jorge Gómez Jiménez, <cite>Letralia, Tierra de Letras</cite></figcaption>
          </figure>
          <a className="btn btn--line" href="https://letralia.com/entrevistas/2025/10/05/malave/" target="_blank" rel="noopener noreferrer">
            Leer la entrevista completa
          </a>
        </section>

        <Release />
      </main>
      <Footer />
    </>
  )
}

export default VivirSinProposito
