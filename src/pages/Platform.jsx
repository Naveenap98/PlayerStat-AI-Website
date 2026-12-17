import { useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Lines, Reveal, ParallaxImg, Magnetic } from '../components/ui.jsx'
import { LineChart, Gauge, Pulse, Radar, RiskMatrix, Pitch, Spark } from '../components/charts.jsx'
import { PLAYERS } from '../data.js'

const riskTone = (r) => (r === 'High' ? 'bad' : r === 'Moderate' ? 'warn' : 'ok')
const fColor = (f) => (f > 55 ? '#ff4d4f' : f > 35 ? '#ffb020' : '#b8ff3c')

function Console() {
  const [i, setI] = useState(0)
  const p = PLAYERS[i]
  const wk = ['Sep 02', 'Sep 09', 'Sep 16', 'Sep 23', 'Sep 30']
  const sub = p.fatigue > 55
  const squad = PLAYERS.map((x) => ({ n: x.n, fatigue: x.fatigue, acwr: x.acwr }))
  return (
    <div className="console glass">
      <div className="console-top">
        <div className="row gap" style={{ alignItems: 'center' }}>
          <span className="pill ok"><i className="dot" />Live · sample data</span>
          <span className="mono mute">Squad readiness <b style={{ color: '#fff' }}>77%</b></span>
        </div>
        <div className="tabs">
          {PLAYERS.map((x, k) => (
            <button key={x.n} className={`tab ${k === i ? 'on' : ''}`} onClick={() => setI(k)}>
              {k === i && <motion.i layoutId="tabbg" className="bg" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span>{x.n} {x.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="console-grid">
        <div className="tile">
          <h4 className="mono mute">Fatigue index</h4>
          <Gauge key={p.n} value={p.fatigue} label={p.fatigue > 55 ? 'HIGH' : p.fatigue > 35 ? 'ELEVATED' : 'NORMAL'} color={fColor(p.fatigue)} />
          <div style={{ marginTop: 18 }}>
            <div className="kv"><span>Position</span><b>{p.pos}</b></div>
            <div className="kv"><span>Injury risk</span><span className={`pill ${riskTone(p.risk)}`}>{p.risk}</span></div>
            <div className="kv"><span>ACWR</span><b>{p.acwr.toFixed(2)}</b></div>
          </div>
        </div>

        <div className="tile">
          <h4 className="mono mute">Weekly training load — acute vs chronic</h4>
          <AnimatePresence mode="wait"><motion.div key={p.n} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <LineChart labels={wk} height={230} series={[{ data: p.acute, color: '#1e90ff' }, { data: p.load, color: '#b8ff3c' }]} />
          </motion.div></AnimatePresence>
          <div className="row gap mono mute" style={{ marginTop: 10 }}><span><b style={{ color: '#1e90ff' }}>●</b> Acute</span><span><b style={{ color: '#b8ff3c' }}>●</b> Chronic</span></div>
        </div>

        <div className="tile">
          <h4 className="mono mute">Heart rate · live</h4>
          <div className="big-num" style={{ marginBottom: 6 }}>{p.hr}<small className="mono mute"> bpm</small></div>
          <Pulse bpm={p.hr} color="#ff4d4f" height={70} />
          <div style={{ marginTop: 14 }}>
            <div className="kv"><span>HRV</span><b>{p.hrv} ms</b></div>
            <div className="kv"><span>Session RPE</span><b>{p.rpe.toFixed(1)}</b></div>
            <div className="kv"><span>TRIMP</span><b>{p.trimp}</b></div>
          </div>
        </div>

        <div className="tile">
          <h4 className="mono mute">Performance profile</h4>
          <Radar key={p.n} values={p.radar} labels={['Speed', 'Endurance', 'Agility', 'Power', 'Recovery']} />
        </div>

        <div className="tile">
          <h4 className="mono mute">Injury risk matrix · squad</h4>
          <RiskMatrix points={squad} />
        </div>

        <div className="tile">
          <h4 className="mono mute">Tactical shape</h4>
          <Pitch height={190} />
          <div className="row between" style={{ marginTop: 14 }}>
            <div><div className="mono mute" style={{ fontSize: 10 }}>Distance</div><b className="display" style={{ fontSize: 30 }}>{p.dist} m</b></div>
            <div><div className="mono mute" style={{ fontSize: 10 }}>HSR</div><b className="display" style={{ fontSize: 30 }}>{p.hsr} m</b></div>
          </div>
        </div>

        <div className="tile span2" style={{ background: sub ? 'rgba(255,77,79,0.09)' : 'rgba(30,144,255,0.07)', borderColor: sub ? 'rgba(255,77,79,0.35)' : 'rgba(30,144,255,0.3)' }}>
          <AnimatePresence mode="wait">
            <motion.div key={p.n} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="row between wrapx gap" style={{ alignItems: 'center' }}>
              <div>
                <span className={`pill ${sub ? 'bad' : 'info'}`}><i className="dot" />AI substitution insight</span>
                <div className="display d-md" style={{ marginTop: 14 }}>{sub ? <>Replace {p.n} {p.name}</> : <>Keep {p.n} {p.name} <span className="serif blue">on</span></>}</div>
              </div>
              <p className="lead" style={{ fontSize: 16, maxWidth: 360 }}>{sub ? 'Fatigue index has crossed the high threshold with an elevated load ratio. A fresher option is recommended.' : 'Fatigue and load are within a safe range. No replacement suggested right now.'}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

const FEATURES = [
  ['Team dashboard', 'Injury risk monitoring', 'See the injury risk of every player at a glance, so the coach can decide whom to replace.'],
  ['Sync', 'Data synchronisation', 'Player, team and performance data stays automatically synchronised across the whole platform.'],
  ['Access', 'Team management', 'Manage teams and control access with permissions for coaches and staff.'],
  ['Alerts', 'Alerts & notifications', 'G-force, crash, slowdown, fatigue, heart-rate spikes — and AI substitution recommendations.'],
]

export default function Platform() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  return (
    <>
      <section className="phero" ref={ref} style={{ paddingBottom: '6vh' }}>
        <motion.div style={{ y, position: 'absolute', inset: 0, opacity: 0.28, zIndex: 0 }}>
          <img src={`${import.meta.env.BASE_URL}img/huddle.jpg`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(1) contrast(1.2)' }} />
        </motion.div>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 40%, var(--ink))', zIndex: 1 }} />
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="crumb mono"><span className="eyebrow">The platform</span><span className="mute">Fig. 01 — Command center</span></div>
          <h1 className="display d-xxl">
            <Lines lines={['One screen.']} />
            <Lines lines={[<span className="outline">Every call.</span>]} delay={0.12} />
          </h1>
          <Reveal delay={0.5}><p className="lead" style={{ marginTop: 32 }}>Live coach decisions in a single, intuitive view. Select a player below — everything animates to their data.</p></Reveal>
        </div>
      </section>

      <Console />

      <section style={{ padding: '18vh var(--pad) 10vh' }}>
        <div className="row between wrapx" style={{ alignItems: 'flex-end', gap: 32, marginBottom: '8vh' }}>
          <Lines className="display d-xl" lines={['Built for', <span className="blue">the touchline.</span>]} />
          <p className="lead">Simple enough for quick adoption. Powerful enough for the final whistle.</p>
        </div>
        {FEATURES.map(([k, t, p], i) => (
          <Reveal key={t} delay={0.05}><div className="feat-row" data-hover>
            <span className="mono blue">0{i + 1} · {k}</span>
            <h3 className="display d-md">{t}</h3>
            <p className="lead" style={{ maxWidth: 'none' }}>{p}</p>
          </div></Reveal>
        ))}
        <div className="hr" />
      </section>

      <section style={{ padding: '4vh var(--pad) 16vh', display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }} className="plat-split">
        <ParallaxImg src={`${import.meta.env.BASE_URL}img/coach-kids.jpg`} style={{ aspectRatio: '16/10', borderRadius: 24 }} focus="60% 50%" />
        <div className="glass" style={{ padding: 36, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <span className="pill info" style={{ alignSelf: 'flex-start' }}>Intuitive</span>
          <div>
            <div className="display d-lg">Quick <span className="serif blue">adoption</span></div>
            <p className="lead" style={{ marginTop: 16 }}>From player to decision. An interface designed for quick adoption and effortless navigation.</p>
          </div>
          <Magnetic to="/contact">Book a walkthrough</Magnetic>
        </div>
      </section>
    </>
  )
}
