import { lazy, Suspense, useEffect, useState } from 'react'
import BalloonBoundary from './BalloonBoundary'
import './Balloon.css'

const BalloonScene = lazy(() => import('./BalloonScene'))

function supportsWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return Boolean(gl)
  } catch {
    return false
  }
}

/*
  Globo decorativo fijo sobre la página. Viaja hacia los elementos con la clase
  `balloon-anchor` (ver BalloonScene). Se carga después del contenido para no
  retrasarlo; si el 3D no está disponible, la página funciona igual sin él.
*/
function Balloon({ released }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const start = () => setReady(supportsWebGL())
    if (window.requestIdleCallback) {
      const id = window.requestIdleCallback(start, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(start, 300)
    return () => clearTimeout(id)
  }, [])

  if (!ready) return null

  return (
    <div className="balloon-layer" aria-hidden="true">
      <BalloonBoundary>
        <Suspense fallback={null}>
          <BalloonScene released={released} />
        </Suspense>
      </BalloonBoundary>
    </div>
  )
}

export default Balloon
