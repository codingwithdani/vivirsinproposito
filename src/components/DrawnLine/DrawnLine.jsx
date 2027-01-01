import { useEffect, useRef } from 'react'

const STEP = 10

/* Dibujo de una línea que se traza solo, una vez, cuando entra en pantalla. */
function DrawnLine({ className, viewBox, path: d, duration }) {
  const svg = useRef(null)
  const line = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const path = line.current
    let animation
    path.style.strokeDasharray = '1 2'
    path.style.strokeDashoffset = 1

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      // La línea sigue más allá de la pantalla: se anima solo el tramo que se ve.
      const length = path.getTotalLength()
      const box = svg.current.getBoundingClientRect()
      const scale = svg.current.viewBox.baseVal.width / box.width
      const left = -box.left * scale
      const right = (window.innerWidth - box.left) * scale
      let from = 0
      let to = length
      while (from < length && path.getPointAtLength(from).x < left) from += STEP
      while (to > from && path.getPointAtLength(to).x > right) to -= STEP

      animation = path.animate(
        [{ strokeDashoffset: 1 - from / length }, { strokeDashoffset: 1 - to / length }],
        { duration, easing: 'cubic-bezier(.45, .05, .35, 1)' },
      )
      animation.onfinish = () => { path.style.strokeDasharray = 'none' }
    }, { threshold: 0.4 })
    observer.observe(svg.current)

    return () => {
      observer.disconnect()
      animation?.cancel()
    }
  }, [duration])

  return (
    <svg ref={svg} className={`${className} drawing`} viewBox={viewBox} strokeWidth="2.6" aria-hidden="true">
      <path ref={line} pathLength="1" d={d} />
    </svg>
  )
}

export default DrawnLine
