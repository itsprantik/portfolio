import type { Project } from '../types/project'

const FLOW_Y = [18, 30, 42, 54, 66, 78]
const NODES: [number, number][] = [
  [12, 70], [40, 30], [78, 55], [110, 20], [148, 48], [55, 84], [118, 82],
]

export default function ProjectPoster({ project }: { project: Project }) {
  const { kind, title, accent, image } = project
  const root = '@container relative h-full w-full overflow-hidden'

  if (image) return <img src={image} alt="" className="h-full w-full object-cover" />

  if (kind === 'neuron')
    return (
      <div className={`${root} bg-[#05080d]`}>
        <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" aria-hidden>
          <path
            d="M12 70 L40 30 L78 55 L110 20 L148 48 M40 30 L55 84 L78 55 L118 82 L148 48 M110 20 L118 82"
            stroke={accent}
            strokeOpacity=".35"
            strokeWidth=".4"
            fill="none"
          />
          {NODES.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill={accent} />
          ))}
        </svg>
        <p
          className="absolute bottom-[7%] left-[5%] font-display text-[11cqw] leading-none"
          style={{ color: accent }}
        >
          {title}
        </p>
      </div>
    )

  if (kind === 'codesos')
    return (
      <div className={`${root} bg-[#0b0f14]`}>
        <div
          className="absolute top-[8%] left-[5%] font-mono text-[2.2cqw] leading-[1.7]"
          style={{ color: accent }}
        >
          <p>&gt; arch base</p>
          <p>&gt; custom desktop shell</p>
          <p>&gt; developer-focused</p>
        </div>
        <p className="absolute right-[5%] bottom-[7%] font-display text-[11cqw] leading-none text-paper">
          {title}
        </p>
      </div>
    )

  if (kind === 'aero')
    return (
      <div className={`${root} bg-[#e9eef2]`}>
        <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" aria-hidden>
          {FLOW_Y.map((y, i) => {
            const f = Math.max(0, 1 - Math.abs(y - 48) / 40)
            return (
              <path
                key={y}
                d={`M0 ${y} C40 ${y}, 55 ${y - 16 * f}, 80 ${y - 16 * f} S125 ${y}, 160 ${y}`}
                stroke={i % 2 ? '#111' : accent}
                strokeWidth=".7"
                fill="none"
              />
            )
          })}
          <ellipse cx="80" cy="50" rx="20" ry="6" fill="#111" />
        </svg>
        <p className="absolute bottom-[7%] left-[5%] font-display text-[11cqw] leading-none text-ink">
          {title}
        </p>
      </div>
    )

  if (kind === 'object')
    return (
      <div className={`${root} bg-[#efe3cc]`}>
        <p className="absolute -top-[10%] -right-[3%] font-display text-[75cqw] leading-none text-ink">
          Ö
        </p>
        <p className="absolute bottom-[7%] left-[5%] font-display text-[8cqw] leading-none text-ink">
          {title}
        </p>
      </div>
    )

  return (
    <div className={root} style={{ background: accent }}>
      <p className="absolute bottom-[7%] left-[5%] font-display text-[10cqw] leading-none text-paper">
        {title}
      </p>
    </div>
  )
}