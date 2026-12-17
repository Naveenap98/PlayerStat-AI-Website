import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const smooth = (pts) => {
  // catmull-rom → bezier for premium soft curves
  let d = `M ${pts[0][0]} ${pts[0][1]}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C ${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${p2[0]} ${p2[1]}`
  }
  return d
}

/** Multi-series animated line/area chart */
export function LineChart({ series, labels, height = 220, max }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const W = 600, H = height, P = { l: 30, r: 10, t: 14, b: 26 }
  const all = series.flatMap((s) => s.data)
  const mx = max ?? Math.max(...all) * 1.15
  const X = (i, n) => P.l + (i / (n - 1)) * (W - P.l - P.r)
  const Y = (v) => H - P.b - (v / mx) * (H - P.t - P.b)
  const id = useRef('g' + Math.random().toString(36).slice(2, 7)).current
  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block', overflow: 'visible' }}>
      <defs>
        {series.map((s, i) => (
          <linearGradient id={`${id}${i}`} key={i} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={s.color} stopOpacity="0.35" /><stop offset="1" stopColor={s.color} stopOpacity="0" />
          </linearGradient>
        ))}
      </defs>
      {[0, 0.25, 0.5, 0.75, 1].map((t) => (
        <g key={t}>
          <line x1={P.l} x2={W - P.r} y1={Y(mx * t)} y2={Y(mx * t)} stroke="rgba(255,255,255,0.08)" strokeDasharray="2 5" />
          <text x={P.l - 8} y={Y(mx * t) + 3} textAnchor="end" fontSize="9" fill="#7d838d">{Math.round(mx * t)}</text>
        </g>
      ))}
      {labels.map((l, i) => (
        <text key={i} x={X(i, labels.length)} y={H - 6} textAnchor="middle" fontSize="9" fill="#7d838d">{l}</text>
      ))}
      {series.map((s, si) => {
        const pts = s.data.map((v, i) => [X(i, s.data.length), Y(v)])
        const d = smooth(pts)
        const area = `${d} L ${pts[pts.length - 1][0]} ${H - P.b} L ${pts[0][0]} ${H - P.b} Z`
        return (
          <g key={si}>
            <motion.path d={area} fill={`url(#${id}${si})`} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 1.6, delay: 0.5 + si * 0.2 }} />
            <motion.path d={d} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round"
              initial={{ pathLength: 0 }} animate={inView ? { pathLength: 1 } : {}} transition={{ duration: 1.8, ease: [0.65, 0, 0.35, 1], delay: si * 0.2 }} />
            {pts.map((p, i) => (
              <motion.circle key={i} cx={p[0]} cy={p[1]} r="3.5" fill="#0a0b0e" stroke={s.color} strokeWidth="2"
                initial={{ scale: 0 }} animate={inView ? { scale: 1 } : {}} transition={{ delay: 0.9 + i * 0.12 + si * 0.2, type: 'spring' }} />
            ))}
          </g>
        )
      })}
    </svg>
  )
}

/** Semi-circle gauge */
export function Gauge({ value, label, color = '#b8ff3c', size = 260 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: false, margin: '-10%' })
  const R = 100, C = Math.PI * R
  return (
    <div ref={ref} style={{ position: 'relative', width: size, maxWidth: '100%', margin: '0 auto' }}>
      <svg viewBox="0 0 240 140" width="100%">
        <path d="M 20 120 A 100 100 0 0 1 220 120" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="16" strokeLinecap="round" />
        <motion.path d="M 20 120 A 100 100 0 0 1 220 120" fill="none" stroke={color} strokeWidth="16" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: inView ? C * (1 - value / 100) : C }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} style={{ filter: `drop-shadow(0 0 10px ${color})` }} />
        {[0, 35, 55, 100].map((t) => {
          const a = Math.PI * (1 - t / 100)
          return <circle key={t} cx={120 + 100 * Math.cos(a)} cy={120 - 100 * Math.sin(a)} r="2" fill="rgba(255,255,255,0.5)" />
        })}
      </svg>
      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, textAlign: 'center' }}>
        <div className="big-num" style={{ color, fontSize: size * 0.3 }}>{Math.round(value)}</div>
        <div className="mono mute" style={{ marginTop: 6 }}>{label}</div>
      </div>
    </div>
  )
}

/** Live heart-rate trace (ECG-style) */
export function Pulse({ bpm = 156, color = '#ff4d4f', height = 70 }) {
  const [t, setT] = useState(0)
  useEffect(() => {
    let raf, last = performance.now()
    const loop = (n) => { setT((x) => x + (n - last) * 0.12); last = n; raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  const pts = []
  const period = 6000 / bpm * 10
  for (let x = 0; x <= 300; x += 2) {
    const ph = (((x + t) % period) + period) % period / period
    let y = 0
    if (ph > 0.1 && ph < 0.18) y = -6 * Math.sin((ph - 0.1) / 0.08 * Math.PI)
    if (ph > 0.3 && ph < 0.34) y = 5 * ((ph - 0.3) / 0.04)
    if (ph >= 0.34 && ph < 0.38) y = 5 - 38 * ((ph - 0.34) / 0.04)
    if (ph >= 0.38 && ph < 0.42) y = -33 + 46 * ((ph - 0.38) / 0.04)
    if (ph >= 0.42 && ph < 0.46) y = 13 - 13 * ((ph - 0.42) / 0.04)
    if (ph > 0.6 && ph < 0.72) y = -9 * Math.sin((ph - 0.6) / 0.12 * Math.PI)
    pts.push(`${x},${height / 2 + y}`)
  }
  return (
    <svg viewBox={`0 0 300 ${height}`} width="100%" height={height} style={{ display: 'block' }}>
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
    </svg>
  )
}

/** Radar of 5 axes */
export function Radar({ values, labels, color = '#1e90ff', size = 240 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-10%' })
  const n = values.length, c = 100, r = 74
  const pt = (i, v) => { const a = (Math.PI * 2 * i) / n - Math.PI / 2; return [c + Math.cos(a) * r * v, c + Math.sin(a) * r * v] }
  const poly = (f) => values.map((v, i) => pt(i, v * f).join(',')).join(' ')
  return (
    <svg ref={ref} viewBox="0 0 200 200" width={size} style={{ maxWidth: '100%', display: 'block', margin: '0 auto' }}>
      {[0.25, 0.5, 0.75, 1].map((k) => (
        <polygon key={k} points={values.map((_, i) => pt(i, k).join(',')).join(' ')} fill="none" stroke="rgba(255,255,255,0.1)" />
      ))}
      {values.map((_, i) => <line key={i} x1={c} y1={c} x2={pt(i, 1)[0]} y2={pt(i, 1)[1]} stroke="rgba(255,255,255,0.08)" />)}
      <motion.polygon points={poly(1)} fill={color} fillOpacity="0.25" stroke={color} strokeWidth="2"
        initial={{ scale: 0, opacity: 0 }} animate={inView ? { scale: 1, opacity: 1 } : {}} style={{ transformOrigin: '100px 100px' }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} key={values.join()} />
      {labels.map((l, i) => { const [x, y] = pt(i, 1.2); return <text key={i} x={x} y={y + 3} textAnchor="middle" fontSize="7.5" fill="#9aa1ad">{l}</text> })}
    </svg>
  )
}

/** Injury-risk scatter: fatigue vs load ratio */
export function RiskMatrix({ points }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const W = 320, H = 200
  return (
    <svg ref={ref} viewBox={`0 0 ${W} ${H}`} width="100%" style={{ display: 'block' }}>
      <rect x="170" y="10" width="140" height="80" fill="rgba(255,77,79,0.08)" />
      <rect x="30" y="10" width="140" height="80" fill="rgba(255,176,32,0.05)" />
      <line x1="170" x2="170" y1="10" y2="170" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 4" />
      <line x1="30" x2="310" y1="90" y2="90" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 4" />
      <text x="304" y="22" textAnchor="end" fontSize="8" fill="#ff4d4f">HIGH RISK</text>
      <text x="36" y="164" fontSize="8" fill="#7d838d">UNDERLOAD</text>
      <text x="170" y="190" textAnchor="middle" fontSize="8" fill="#7d838d">ACUTE : CHRONIC →</text>
      {points.map((p, i) => {
        const x = 30 + (p.acwr / 2) * 280, y = 170 - (p.fatigue / 100) * 160
        const col = p.fatigue > 55 ? '#ff4d4f' : p.fatigue > 35 ? '#ffb020' : '#b8ff3c'
        return (
          <motion.g key={i} initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.3 + i * 0.07, type: 'spring' }} style={{ transformOrigin: `${x}px ${y}px` }}>
            <circle cx={x} cy={y} r="9" fill={col} opacity="0.18" />
            <circle cx={x} cy={y} r="4" fill={col} />
            <text x={x + 8} y={y - 7} fontSize="7.5" fill="#cfd3da">{p.n}</text>
          </motion.g>
        )
      })}
    </svg>
  )
}

/** Football pitch with moving player positions & heat trails */
export function Pitch({ players = 8, height = 260, accent = '#1e90ff' }) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let raf
    const loop = (t) => { setTick(t / 1000); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])
  const base = [[40, 100], [100, 50], [100, 150], [150, 70], [150, 130], [210, 40], [210, 100], [210, 160]].slice(0, players)
  return (
    <svg viewBox="0 0 340 200" width="100%" height={height} style={{ display: 'block', borderRadius: 14, background: 'linear-gradient(180deg,#0f2a1c,#0b1f15)' }}>
      <g stroke="rgba(255,255,255,0.25)" fill="none" strokeWidth="1">
        <rect x="10" y="10" width="320" height="180" rx="2" />
        <line x1="170" y1="10" x2="170" y2="190" />
        <circle cx="170" cy="100" r="26" />
        <rect x="10" y="55" width="44" height="90" /><rect x="286" y="55" width="44" height="90" />
        <rect x="10" y="78" width="16" height="44" /><rect x="314" y="78" width="16" height="44" />
      </g>
      {base.map(([x, y], i) => {
        const px = x + Math.sin(tick * 0.8 + i * 1.7) * 18 + 10
        const py = y + Math.cos(tick * 0.6 + i * 2.3) * 14 - 8
        return (
          <g key={i}>
            <circle cx={px} cy={py} r="22" fill={accent} opacity="0.1" />
            <circle cx={px} cy={py} r="9" fill={accent} opacity="0.22" />
            <circle cx={px} cy={py} r="4.2" fill="#fff" />
          </g>
        )
      })}
    </svg>
  )
}

/** tiny sparkline */
export function Spark({ data, color = '#1e90ff', h = 36 }) {
  const w = 120
  const mx = Math.max(...data), mn = Math.min(...data)
  const pts = data.map((v, i) => [(i / (data.length - 1)) * w, h - 4 - ((v - mn) / (mx - mn || 1)) * (h - 8)])
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
      <motion.path d={smooth(pts)} fill="none" stroke={color} strokeWidth="2" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4 }} />
    </svg>
  )
}
