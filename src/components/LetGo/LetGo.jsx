import './LetGo.css'

/* alwaysBuy: el botón de compra se ve desde el principio, no solo al soltar el globo. */
function LetGo({ released, onToggle, alwaysBuy = false }) {
  const showBuy = released || alwaysBuy

  return (
    <section className="let-go" id="soltar">
      <div className="let-go-content">
        <div aria-live="polite">
          <h2>{released ? 'Ya está. No pasó nada malo.' : '¿Listo para soltar la presión?'}</h2>
          <p><em>Vivir sin Propósito</em> está disponible en formato físico y digital.</p>
        </div>
        <div className="btn-row">
          {showBuy && (
            <a className="btn" href="https://amzn.to/3Sxyw8P" target="_blank" rel="noopener noreferrer">
              Comprar en Amazon
            </a>
          )}
          <button type="button" className={showBuy ? 'btn btn--line' : 'btn'} onClick={onToggle}>
            {released ? 'Traer el globo de vuelta' : 'Soltar el globo'}
          </button>
        </div>
      </div>
      <div className="balloon-anchor" />
    </section>
  )
}

export default LetGo
