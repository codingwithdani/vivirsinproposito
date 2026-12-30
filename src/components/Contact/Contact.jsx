import { useForm, ValidationError } from '@formspree/react'
import './Contact.css'

function Contact() {
  const [state, handleSubmit] = useForm('xrevqaky')

  return (
    <section className="contact" id="contacto">
      <div className="contact-container">
        <div className="contact-info">
          <h2 className="contact-title">¿Hablamos?</h2>
          <p className="contact-description">
            Ya sea para contratar una conferencia, adquirir un libro o
            explorar una colaboración, estoy para escucharte.
          </p>

          <dl className="contact-methods">
            <div>
              <dt>Disponibilidad</dt>
              <dd>México, presencial y remoto</dd>
            </div>
            <div>
              <dt>Instagram</dt>
              <dd>
                <a href="https://www.instagram.com/malaveautor" target="_blank" rel="noopener noreferrer">@malaveautor</a>
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href="https://www.linkedin.com/in/aguileracarlos/" target="_blank" rel="noopener noreferrer">aguileracarlos</a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="contact-form-wrapper">
          {state.succeeded ? (
            <div className="form-success" role="status">
              <p>¡Gracias por tu mensaje! Te responderé pronto.</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nombre</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Tu nombre completo"
                    required
                  />
                  <ValidationError field="name" errors={state.errors} className="form-error" />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Empresa (opcional)</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    autoComplete="organization"
                    placeholder="Nombre de tu empresa"
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">Correo electrónico</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  required
                />
                <ValidationError field="email" errors={state.errors} className="form-error" />
              </div>


              <div className="form-group">
                <label htmlFor="message">Mensaje</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Cuéntame de qué trata tu proyecto o necesidad..."
                  required
                ></textarea>
                <ValidationError field="message" errors={state.errors} className="form-error" />
              </div>

              <ValidationError errors={state.errors} className="form-error" />

              <button type="submit" className="btn form-submit" disabled={state.submitting}>
                {state.submitting ? 'Enviando...' : 'Enviar mensaje'}
              </button>

              <p className="form-privacy">
                Tu información es confidencial y nunca será compartida.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact
