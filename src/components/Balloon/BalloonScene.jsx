import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import {
  BufferAttribute,
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  MathUtils,
  PMREMGenerator,
  Vector2,
  Vector3,
} from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const MOBILE = 800
// Altura a la que ya no se ve ni el globo ni el extremo del hilo.
const OFFSCREEN = 10
const KNOTS = 16
const STRING_STEPS = 48
const STRING_WIDTH = 0.017
const DARK_STRING = new Color('#14213d')
const LIGHT_STRING = new Color('#dde7f3')

const clamp = MathUtils.clamp

/* Perfil del globo: esfera estrechada hacia el nudo. */
const PROFILE = Array.from({ length: 49 }, (_, i) => {
  const angle = (i / 48) * Math.PI
  const y = -Math.cos(angle)
  const width = y < 0 ? 0.84 - 0.1 * y * y : 0.84
  return new Vector2(Math.max(0.0001, Math.sin(angle) * width), y * (y < 0 ? 1.12 : 1))
})

/*
  Ancla activa: la más centrada dentro de la sección que ocupa el centro de la
  pantalla. Si esa sección no tiene anclas, el globo se retira y no tapa nada.
*/
function findAnchor(anchors, viewportHeight, isMobile) {
  const middle = viewportHeight / 2
  let best = null
  let bestDistance = Infinity

  for (const { element, section, door } of anchors) {
    const bounds = section.getBoundingClientRect()
    if (bounds.top > middle || bounds.bottom <= middle) continue
    if (door && !isMobile && !door.classList.contains('is-active')) continue

    const rect = element.getBoundingClientRect()
    const distance = Math.abs(rect.top + rect.height / 2 - middle)
    if (distance < bestDistance) {
      bestDistance = distance
      best = { element, rect, door }
    }
  }
  return best
}

function useStudioLight() {
  const gl = useThree((state) => state.gl)
  const scene = useThree((state) => state.scene)

  useEffect(() => {
    const generator = new PMREMGenerator(gl)
    const room = new RoomEnvironment()
    const target = generator.fromScene(room, 0.04)
    scene.environment = target.texture
    scene.environmentIntensity = 0.8
    return () => {
      scene.environment = null
      target.dispose()
      room.dispose()
      generator.dispose()
    }
  }, [gl, scene])
}

function createString() {
  const geometry = new BufferGeometry()
  const positions = new BufferAttribute(new Float32Array((STRING_STEPS + 1) * 2 * 3), 3)
  const index = []
  for (let i = 0; i < STRING_STEPS; i++) {
    const a = i * 2
    index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
  geometry.setAttribute('position', positions)
  geometry.setIndex(index)

  const knots = Array.from({ length: KNOTS }, () => new Vector3())
  return {
    geometry,
    positions,
    knots,
    previous: knots.map((knot) => knot.clone()),
    curve: new CatmullRomCurve3(knots),
  }
}

function hangStraight(string, top, segment) {
  string.knots.forEach((knot, i) => {
    knot.set(top.x, top.y - i * segment, 0)
    string.previous[i].copy(knot)
  })
}

const step = new Vector3()

function simulateString(string, top, segment, time, dt) {
  const { knots, previous } = string

  for (let i = 1; i < KNOTS; i++) {
    step.subVectors(knots[i], previous[i]).multiplyScalar(0.95)
    previous[i].copy(knots[i])
    knots[i].add(step)
    knots[i].y -= 16 * dt * dt
    knots[i].x += (Math.sin(time * 1.6 + i * 0.55) * 0.0006 * i) / 4
  }

  for (let pass = 0; pass < 14; pass++) {
    knots[0].copy(top)
    for (let i = 1; i < KNOTS; i++) {
      step.subVectors(knots[i], knots[i - 1])
      const length = step.length() || 1
      const error = (length - segment) / length
      if (i > 1) {
        knots[i - 1].addScaledVector(step, 0.5 * error)
        knots[i].addScaledVector(step, -0.5 * error)
      } else {
        knots[i].addScaledVector(step, -error)
      }
    }
  }
}

const point = new Vector3()
const next = new Vector3()

function drawString({ curve, positions }) {
  curve.getPoint(0, point)
  let sideX = 1
  let sideY = 0
  for (let i = 0; i <= STRING_STEPS; i++) {
    if (i < STRING_STEPS) {
      curve.getPoint((i + 1) / STRING_STEPS, next)
      const dx = next.x - point.x
      const dy = next.y - point.y
      const length = Math.hypot(dx, dy) || 1
      sideX = (-dy / length) * STRING_WIDTH
      sideY = (dx / length) * STRING_WIDTH
    }
    positions.setXYZ(i * 2, point.x - sideX, point.y - sideY, point.z)
    positions.setXYZ(i * 2 + 1, point.x + sideX, point.y + sideY, point.z)
    point.copy(next)
  }
  positions.needsUpdate = true
}

function FloatingBalloon({ released }) {
  const rig = useRef(null)
  const balloon = useRef(null)
  const stringMaterial = useRef(null)
  const string = useMemo(createString, [])
  const sim = useRef(null)

  useStudioLight()

  useEffect(() => {
    const anchors = [...document.querySelectorAll('.balloon-anchor')].map((element) => ({
      element,
      section: element.closest('section'),
      door: element.closest('.path'),
    }))
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    sim.current = {
      anchors,
      motion,
      started: false,
      time: 0,
      velocity: new Vector3(),
      goal: new Vector3(),
      away: new Vector3(),
      top: new Vector3(),
      pointer: null,
    }

    // Solo el ratón aparta el globo: en táctil se movería al hacer scroll.
    const onMove = (event) => {
      if (event.pointerType === 'mouse') sim.current.pointer = { x: event.clientX, y: event.clientY }
    }
    const onLeave = () => {
      sim.current.pointer = null
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  useEffect(() => () => string.geometry.dispose(), [string])

  // Al traerlo de vuelta no debe conservar la velocidad con la que se fue.
  useEffect(() => {
    sim.current?.velocity.set(0, 0, 0)
  }, [released])

  useFrame(({ size, viewport }, delta) => {
    const s = sim.current
    if (!s || !balloon.current) return

    const dt = Math.min(delta, 0.033)
    s.time += dt
    const calm = s.motion.matches
    const isMobile = size.width < MOBILE
    const unit = viewport.height / size.height
    const toX = (px) => (px - size.width / 2) * unit
    const toY = (px) => -(px - size.height / 2) * unit

    const anchor = findAnchor(s.anchors, size.height, isMobile)
    const visible = anchor && !(released && calm)
    const { goal, velocity, away, top } = s
    const position = balloon.current.position

    if (anchor) {
      const { rect, element } = anchor
      const limit = isMobile ? 6 : 3
      goal.set(
        toX(rect.left + rect.width / 2),
        clamp(toY(rect.top + rect.height / 2) + (isMobile ? 0.3 : 0.7), -limit, limit),
        0,
      )
      if (!calm) {
        goal.x += Math.sin(s.time * 0.55) * 0.12
        goal.y += Math.sin(s.time * 0.9) * 0.14
      }
      stringMaterial.current.color.lerp(
        'light' in element.dataset ? LIGHT_STRING : DARK_STRING,
        calm ? 1 : 0.1,
      )
    } else {
      goal.set(position.x, OFFSCREEN, 0)
    }

    const scale = (isMobile ? 0.62 : clamp(size.width / 1200, 0.65, 1.05)) * (anchor?.door ? 0.86 : 1)
    const segment = 0.15 * scale * (isMobile ? 0.6 : 1)
    balloon.current.scale.setScalar(scale)

    const placeTop = () =>
      top.set(0, -1.24 * scale, 0).applyEuler(balloon.current.rotation).add(position)

    // Con movimiento reducido el globo aparece quieto en su sitio.
    if (calm) {
      rig.current.visible = Boolean(visible)
      position.copy(goal)
      balloon.current.rotation.set(0.1, 0, 0)
      hangStraight(string, placeTop(), segment)
      drawString(string)
      s.started = true
      return
    }

    if (!s.started) {
      position.set(goal.x, anchor ? -7 : OFFSCREEN, 0)
      hangStraight(string, placeTop(), segment)
      s.started = true
    }

    if (released) {
      velocity.y += 5 * dt
      velocity.x += Math.sin(s.time * 2) * dt * 1.5
      if (position.y > OFFSCREEN + 1) velocity.set(0, 0, 0)
    } else {
      velocity.addScaledVector(goal.sub(position), 7 * dt)
      if (s.pointer) {
        away.set(position.x - toX(s.pointer.x), position.y - toY(s.pointer.y), 0)
        const distance = away.length()
        if (distance < 2.1) velocity.addScaledVector(away.normalize(), (2.1 - distance) * 16 * dt)
      }
      velocity.multiplyScalar(Math.exp(-2.6 * dt))
    }

    position.addScaledVector(velocity, dt)
    balloon.current.rotation.set(0.1, 0, clamp(-velocity.x * 0.13, -0.5, 0.5))

    rig.current.visible = position.y < OFFSCREEN - 0.5
    simulateString(string, placeTop(), segment, s.time, dt)
    drawString(string)
  })

  return (
    <group ref={rig}>
      <group ref={balloon} position={[0, -OFFSCREEN, 0]}>
        <mesh>
          <latheGeometry args={[PROFILE, 72]} />
          <meshPhysicalMaterial color="#d0161e" roughness={0.22} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
        <mesh position={[0, -1.18, 0]}>
          <coneGeometry args={[0.11, 0.17, 20]} />
          <meshPhysicalMaterial color="#d0161e" roughness={0.22} clearcoat={1} clearcoatRoughness={0.08} />
        </mesh>
      </group>
      <mesh geometry={string.geometry} frustumCulled={false}>
        <meshBasicMaterial ref={stringMaterial} color="#14213d" side={DoubleSide} />
      </mesh>
    </group>
  )
}

function BalloonScene({ released }) {
  return (
    <Canvas
      flat
      dpr={[1, 2]}
      camera={{ fov: 30, position: [0, 0, 20] }}
      resize={{ scroll: false }}
      style={{ pointerEvents: 'none' }}
    >
      <directionalLight position={[-4, 6, 9]} intensity={1.7} />
      <FloatingBalloon released={released} />
    </Canvas>
  )
}

export default BalloonScene
