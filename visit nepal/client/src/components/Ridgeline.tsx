import { useEffect, useRef, useState } from 'react'

// Real summit elevations (metres). Order = left-to-right position on the divider.
const PEAKS = [
  { name: 'Dhaulagiri I', elevation: 8167 },
  { name: 'Annapurna I', elevation: 8091 },
  { name: 'Manaslu', elevation: 8163 },
  { name: 'Makalu', elevation: 8485 },
  { name: 'Lhotse', elevation: 8516 },
  { name: 'Everest', elevation: 8849 },
  { name: 'Kanchenjunga', elevation: 8586 },
]

const WIDTH = 1200
const HEIGHT = 160
const BASE_Y = HEIGHT - 8
const MIN_ELEV = 7800
const MAX_ELEV = 8849

function toY(elevation: number) {
  const t = (elevation - MIN_ELEV) / (MAX_ELEV - MIN_ELEV)
  return BASE_Y - t * (HEIGHT - 40)
}

export default function Ridgeline({ className = '' }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [drawn, setDrawn] = useState(false)

  const step = WIDTH / (PEAKS.length - 1)
  const points = PEAKS.map((p, i) => ({ ...p, x: i * step, y: toY(p.elevation) }))
  const d = `M0,${BASE_Y} ` + points.map((p) => `L${p.x},${p.y}`).join(' ') + ` L${WIDTH},${BASE_Y}`

  useEffect(() => {
    const el = pathRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setDrawn(true)
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      className={`w-full h-auto ${className}`}
      preserveAspectRatio="none"
      role="img"
      aria-label="Skyline of Nepal's eight-thousand-metre peaks, from Dhaulagiri to Kanchenjunga"
    >
      <path
        ref={pathRef}
        d={d}
        fill="none"
        stroke="#C99A3C"
        strokeWidth={2}
        strokeLinejoin="round"
        pathLength={1}
        style={{
          strokeDasharray: 1,
          strokeDashoffset: drawn ? 0 : 1,
          transition: 'stroke-dashoffset 1.8s ease-out',
        }}
      />
      {points.map((p, i) => (
        <g
          key={p.name}
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
          className="cursor-default"
        >
          <circle cx={p.x} cy={p.y} r={hovered === i ? 5 : 3} fill="#C99A3C" />
          {hovered === i && (
            <text
              x={p.x}
              y={p.y - 12}
              textAnchor="middle"
              fill="#FAFBF9"
              fontSize={13}
              fontFamily="IBM Plex Mono, monospace"
            >
              {p.name} · {p.elevation.toLocaleString()}m
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}
