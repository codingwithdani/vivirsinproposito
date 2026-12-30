import './Services.css'

const SERVICES = [
  {
    title: 'Conferencias y experiencias',
    description: 'Espacios de pensamiento crítico que desafían audiencias.',
  },
  {
    title: 'Consultoría organizacional',
    description: 'Acompañamiento estratégico para identificar grietas en la organización y co-crear entornos laborales saludables.',
  },
  {
    title: 'Medios y colaboraciones',
    description: 'Especialista disponible para podcasts, medios digitales, radio y televisión.',
  },
  {
    title: 'Libros, programas y experiencias',
    description: 'Diseño espacios de aprendizaje y reflexión colectiva que combinan teoría con práctica.',
  },
]

function Services() {
  return (
    <section className="services" id="conferencias">
      <div className="services-intro">
        <h2>Lleva el cambio a tu vida y a tu organización</h2>
        <p>Conferencias y talleres diseñados para generar impacto.</p>
        <a className="btn btn--light" href="#contacto">Solicitar información</a>
      </div>
      <ul className="services-list">
        {SERVICES.map(({ title, description }) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Services
