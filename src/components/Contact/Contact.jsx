import { useForm, ValidationError } from '@formspree/react'
import { SPEECH_BUBBLES } from '../../drawings'
import './Contact.css'

/* reason: el camino elegido en «¿Qué te trae por aquí?». Se envía con el mensaje. */
function Contact({ reason }) {
  const [state, handleSubmit] = useForm('xrevqaky')

  return (
    <section className="contact dark" id="contacto">
      <svg className="contact-drawing drawing" viewBox="0 0 200 200" strokeWidth="0.95" aria-hidden="true">
        <path d={SPEECH_BUBBLES} />
      </svg>
      <h2>¿Hablamos?</h2>

      {state.succeeded ? (
        <p className="form-success" role="status">¡Gracias por tu mensaje! Te responderé pronto.</p>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name">Nombre</label>
            <input type="text" id="name" name="name" autoComplete="name" required />
            <ValidationError field="name" errors={state.errors} className="form-error" />
          </div>

          <div>
            <label htmlFor="email">Correo electrónico</label>
            <input type="email" id="email" name="email" autoComplete="email" required />
            <ValidationError field="email" errors={state.errors} className="form-error" />
          </div>

          <div className="form-wide">
            <label htmlFor="company">Empresa (opcional)</label>
            <input type="text" id="company" name="company" autoComplete="organization" />
          </div>

          <div className="form-wide">
            <label htmlFor="message">Mensaje</label>
            <textarea id="message" name="message" rows="2" required />
            <ValidationError field="message" errors={state.errors} className="form-error" />
          </div>

          <p className="form-wide form-reason" aria-live="polite">{reason && `Motivo: ${reason}.`}</p>
          {reason && <input type="hidden" name="motivo" value={reason} />}

          <ValidationError errors={state.errors} className="form-error form-wide" />

          <div className="form-wide btn-row">
            <button type="submit" className="btn" disabled={state.submitting}>
              {state.submitting ? 'Enviando...' : 'Enviar mensaje'}
            </button>
            <p>Tu información es confidencial y nunca será compartida.</p>
          </div>
        </form>
      )}
    </section>
  )
}

export default Contact
