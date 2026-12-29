'use client'

import { useEffect, useRef } from 'react'

type Vec = [number, number, number]
const { sin, cos } = Math
const rings = 204
const sides = 64
const radius = 0.73
const eye = 17
const shades = 32

function unit(x: number, y: number, z: number): Vec {
  const d = Math.hypot(x, y, z)
  return [x / d, y / d, z / d]
}

function dot([x, y, z]: Vec, v: Vec) {
  return x * v[0] + y * v[1] + z * v[2]
}

function cross(a: Vec, b: Vec): Vec {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ]
}

function trefoil() {
  // A circular cross-section in the plane normal to the curve's tangent.
  return Array.from({ length: rings }, (_, i) => {
    const t = (2 * Math.PI * i) / rings
    const center: Vec = [
      1.25 * (sin(t) + 2 * sin(2 * t)),
      cos(t) - 2 * cos(2 * t),
      -1.15 * sin(3 * t),
    ]
    const tangent = unit(
      1.25 * (cos(t) + 4 * cos(2 * t)),
      -sin(t) + 4 * sin(2 * t),
      -3.45 * cos(3 * t),
    )
    const u = unit(-tangent[1], tangent[0], 0)
    const v = cross(tangent, u)
    const points = Array.from({ length: sides }, (_, j) => {
      const a = (2 * Math.PI * j) / sides
      const normal = u.map((n, k) => n * cos(a) + v[k] * sin(a)) as Vec
      return { normal, x: 0, y: 0, visibility: 0, light: 0 }
    })
    return { center, points, x: 0, y: 0, z: 0 }
  })
}

type Ring = ReturnType<typeof trefoil>[number]
type Vertex = Ring['points'][number]

// Clip each wire against both its own silhouette and the nearer loops.
function wire(paths: Path2D[], a: Vertex, b: Vertex) {
  if (a.visibility <= 0 && b.visibility <= 0) return
  const path = paths[Math.round(((a.light + b.light) / 2) * (shades - 1))]
  if (a.visibility > 0 && b.visibility > 0) {
    path.moveTo(a.x, a.y)
    path.lineTo(b.x, b.y)
  } else {
    const t = a.visibility / (a.visibility - b.visibility)
    path.moveTo(a.x + t * (b.x - a.x), a.y + t * (b.y - a.y))
    const end = a.visibility > 0 ? a : b
    path.lineTo(end.x, end.y)
  }
}

function render(
  ctx: CanvasRenderingContext2D,
  mesh: Ring[],
  time: number,
  light: boolean,
) {
  const pitch = 0.14 + 0.13 * sin(time * 0.31)
  const yaw = -0.04 + 0.16 * sin(time * 0.24)
  const roll = -0.19 + 0.14 * sin(time * 0.19)
  const right: Vec = [cos(yaw) * cos(roll), -cos(yaw) * sin(roll), sin(yaw)]
  const down: Vec = [
    cos(pitch) * sin(roll) + sin(pitch) * sin(yaw) * cos(roll),
    cos(pitch) * cos(roll) - sin(pitch) * sin(yaw) * sin(roll),
    -sin(pitch) * cos(yaw),
  ]
  const front = cross(right, down)
  for (const ring of mesh) {
    ring.x = dot(ring.center, right)
    ring.y = dot(ring.center, down)
    ring.z = dot(ring.center, front)
  }

  let left = Infinity,
    top = Infinity,
    bottom = -Infinity,
    farRight = -Infinity
  const nearby: Ring[] = []
  for (let i = 0; i < rings; i++) {
    const ring = mesh[i]
    nearby.length = 0
    // Approximate the swept tube with overlapping spheres. Reject distant
    // loops once per ring before testing the individual camera rays.
    for (let j = 10; j <= rings - 10; j++) {
      const other = mesh[(i + j) % rings]
      if (other.z < ring.z - radius) continue
      if ((other.x - ring.x) ** 2 + (other.y - ring.y) ** 2 < 9)
        nearby.push(other)
    }

    for (const p of ring.points) {
      const nx = dot(p.normal, right)
      const ny = dot(p.normal, down)
      const nz = dot(p.normal, front)
      const x = ring.x + radius * nx
      const y = ring.y + radius * ny
      const z = ring.z + radius * nz
      const dz = z - eye
      p.x = (-eye * x) / dz
      p.y = (-eye * y) / dz
      left = Math.min(left, p.x)
      farRight = Math.max(farRight, p.x)
      top = Math.min(top, p.y)
      bottom = Math.max(bottom, p.y)

      const facing = -(nx * x + ny * y + nz * dz) / eye
      let clearance = 1
      if (facing > -0.14) {
        const lengthSq = x * x + y * y + dz * dz
        for (const other of nearby) {
          const t =
            (other.x * x + other.y * y + (other.z - eye) * dz) / lengthSq
          if (t >= 1) continue
          const dx = other.x - t * x
          const dy = other.y - t * y
          const depth = other.z - eye - t * dz
          clearance = Math.min(
            clearance,
            dx * dx + dy * dy + depth * depth - radius * radius,
          )
        }
      }
      p.visibility = Math.min(facing, clearance)
      const key = Math.max(0, -0.46 * nx - 0.72 * ny + 0.52 * nz)
      const rim = Math.max(0, 1 - Math.abs(facing)) ** 3
      const shadow = 0.42 + 0.58 * Math.max(0, clearance)
      p.light = Math.min(
        1,
        Math.max(0, (0.33 + 0.16 * z + 0.48 * key + 0.31 * rim) * shadow),
      )
    }
  }

  const { width, height } = ctx.canvas
  const scale =
    0.96 * Math.min(width / (farRight - left), height / (bottom - top))
  ctx.resetTransform()
  ctx.clearRect(0, 0, width, height)
  ctx.translate(width / 2, height / 2)
  ctx.scale(scale, scale)
  ctx.translate(-(farRight + left) / 2, -(bottom + top) / 2)
  ctx.lineCap = 'round'
  const ribs = Array.from({ length: shades }, () => new Path2D())
  const rails = Array.from({ length: shades }, () => new Path2D())
  for (let i = 0; i < rings; i++) {
    const row = mesh[i].points
    const next = mesh[(i + 1) % rings].points
    for (let j = 0; j < sides; j++) {
      wire(ribs, row[j], row[(j + 1) % sides])
      if (j % 2 === 0) wire(rails, row[j], next[j])
    }
  }
  for (let i = 0; i < shades; i++) {
    const k = i / (shades - 1)
    ctx.strokeStyle = light
      ? `rgb(${132 + 110 * k}, ${34 + 53 * k}, 4)`
      : `rgb(${113 + 142 * Math.min(1, k * 1.55)}, ${27 + 93 * k}, ${2 + 35 * k ** 3})`
    ctx.globalAlpha = 0.35 + 0.27 * k
    ctx.lineWidth = 0.012
    ctx.stroke(rails[i])
    ctx.globalAlpha = 1
    ctx.lineWidth = 0.019 + 0.006 * k
    ctx.stroke(ribs[i])
  }
}

export function Knot() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let mesh: Ring[] | undefined
    let visible = false
    let frame = 0
    let previous = 0
    let elapsed = 0
    let light = false
    function draw(now: number) {
      if (!ctx) return
      if (!previous || now - previous >= 1000 / 30 - 1) {
        if (previous) elapsed += Math.min(100, now - previous) / 1000
        previous = now
        mesh ??= trefoil()
        render(ctx, mesh, elapsed, light)
      }
      if (!motion.matches) frame = requestAnimationFrame(draw)
    }
    const refresh = () => {
      cancelAnimationFrame(frame)
      previous = 0
      if (!visible || document.hidden) return
      const ratio = Math.min(Math.max(devicePixelRatio, 1.5), 2)
      const w = Math.round(canvas.clientWidth * ratio)
      const h = Math.round(canvas.clientHeight * ratio)
      if (!w || !h) return
      if (canvas.width !== w) canvas.width = w
      if (canvas.height !== h) canvas.height = h
      light = !!canvas.closest('.light')
      frame = requestAnimationFrame(draw)
    }
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    const size = new ResizeObserver(refresh)
    const theme = new MutationObserver(refresh)
    for (let el = canvas.parentElement; el; el = el.parentElement) {
      theme.observe(el, { attributeFilter: ['class'] })
    }
    view.observe(canvas)
    size.observe(canvas)
    document.addEventListener('visibilitychange', refresh)
    motion.addEventListener('change', refresh)
    return () => {
      cancelAnimationFrame(frame)
      view.disconnect()
      size.disconnect()
      theme.disconnect()
      document.removeEventListener('visibilitychange', refresh)
      motion.removeEventListener('change', refresh)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ display: 'block', width: '100%', height: '100%' }}
    />
  )
}
