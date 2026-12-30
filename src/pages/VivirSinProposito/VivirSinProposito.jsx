import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Header from '../../components/Header/Header'
import Footer from '../../components/Footer/Footer'
import LetGo from '../../components/LetGo/LetGo'
import Balloon from '../../components/Balloon/Balloon'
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
  const [released, setReleased] = useState(false)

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
      <main>
        <section className="vsp-hero">
          <div className="vsp-hero-content">
            <h1>¿Y si la presión de tener un Propósito es, precisamente, lo que te impide vivir?</h1>
            <p>
              Desde que somos pequeños, el mundo nos dice que necesitamos un Propósito. Una misión. Un legado. Y si no lo tienes, algo está mal en ti.
            </p>
            <div className="btn-row">
              <a className="btn" href={AMAZON_URL} target="_blank" rel="noopener noreferrer">Comprar en Amazon</a>
              <Link className="btn btn--line" to="/#contacto">Contactar al autor</Link>
            </div>
          </div>
          <div className="vsp-cover">
            <img src="/VivirSinProposito-v2.webp" alt="Portada del libro Vivir sin Propósito" width="1000" height="1600" fetchPriority="high" />
            <div className="balloon-anchor" />
          </div>
        </section>

        <section className="vsp-idea">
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

        <section className="vsp-quote">
          <blockquote>
            ¿Qué pasa si el problema no eres tú, sino la pregunta que te han enseñado a hacerte?
          </blockquote>
          <div className="balloon-anchor" data-light="" />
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
            <a href="https://www.tiktok.com/@ladivinalectora/video/7509219865564122373" target="_blank" rel="noopener noreferrer">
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

        <section className="vsp-press">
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

        <LetGo released={released} onToggle={() => setReleased((value) => !value)} alwaysBuy />
      </main>
      <Balloon released={released} />
      <Footer />
    </>
  )
}

export default VivirSinProposito
