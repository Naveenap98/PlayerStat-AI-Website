import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from 'framer-motion'
import { Lines, Reveal, ParallaxImg, Counter, Magnetic, ScrollWords } from '../components/ui.jsx'
import { Pulse, Spark } from '../components/charts.jsx'
import { PILLARS, ALERTS } from '../data.js'

function Hero({ ready }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const ty = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const hy = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const op = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const onMove = (e) => { mx.set((e.clientX / innerWidth - 0.5) * 2); my.set((e.clientY / innerHeight - 0.5) * 2) }
  const hx1 = useTransform(mx, (v) => v * -18), hy1 = useTransform(my, (v) => v * -12)
  const hx2 = useTransform(mx, (v) => v * 26), hy2 = useTransform(my, (v) => v * 18)
  const d = 0.2
  return (
    <section className="hero" ref={ref} onMouseMove={onMove}>
      <motion.div className="hero-bg" style={{ y: ty }}><motion.img src={`${import.meta.env.BASE_URL}img/match.jpg`} alt="" style={{ scale }} /></motion.div>
      <div className="hero-shade" />

      <motion.div className="hero-hud glass" style={{ x: hx1, y: hy1, opacity: op }} initial={{ opacity: 0, y: 40 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.1, duration: 1.2 }}>
        <div className="hud-row"><span className="mono mute">#9 John · Forward</span><span className="pill ok"><i className="dot" />Normal</span></div>
        <div className="row between" style={{ alignItems: 'flex-end', margin: '16px 0 6px' }}>
          <div><div className="mono mute">Fatigue index</div><div className="big-num" style={{ color: 'var(--lime)' }}>18</div></div>
          <div style={{ textAlign: 'right' }}><div className="mono mute">Heart rate</div><div className="display" style={{ fontSize: 44 }}>156<small className="mono mute"> bpm</small></div></div>
        </div>
        <Pulse bpm={156} color="#1e90ff" height={56} />
      </motion.div>

      <motion.div className="hero-hud two glass" style={{ x: hx2, y: hy2, opacity: op }} initial={{ opacity: 0, y: 40 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.35, duration: 1.2 }}>
        <span className="pill info"><i className="dot" />AI suggestion</span>
        <div className="display" style={{ fontSize: 34, margin: '12px 0 4px', lineHeight: 0.95 }}>Sub #9 → #14</div>
        <div className="mono mute" style={{ fontSize: 10 }}>Fatigue trending high · 74'</div>
      </motion.div>

      <motion.div style={{ y: hy, opacity: op }}>
        <motion.div className="mono eyebrow" initial={{ opacity: 0 }} animate={ready ? { opacity: 1 } : {}} transition={{ delay: d }} style={{ marginBottom: 28 }}>Football performance intelligence</motion.div>
        <h1 className="display d-xxl" aria-label="Non-intrusive player tracking with real-time AI insights — on-device, offline, and yours to own.">
          <Lines lines={['Non-intrusive player tracking']} delay={d} when={ready} />
          <Lines lines={[<>with real-time <span className="blue">AI insights</span> —</>]} delay={d + 0.12} when={ready} />
          <Lines lines={[<span className="outline">on-device, offline,</span>]} delay={d + 0.24} when={ready} />
          <Lines lines={[<>and yours to own<span className="blue">.</span></>]} delay={d + 0.36} when={ready} />
        </h1>
        <div className="hero-meta">
          <Reveal when={ready} delay={0.9}><p className="lead">Data empowers coaches. Decisions define the game.</p></Reveal>
          <Reveal when={ready} delay={1.1}><div className="row gap wrapx" style={{ alignItems: 'center' }}>
            <Magnetic to="/contact">Book a demo</Magnetic>
            <Magnetic to="/technology" className="btn ghost">Explore the system</Magnetic>
          </div></Reveal>
          <div className="scroll-cue mono mute"><i />Scroll</div>
        </div>
      </motion.div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="manifesto">
      <div className="mono eyebrow" style={{ marginBottom: 40 }}>01 — Our belief</div>
      <div className="manifesto-grid">
        <ScrollWords className="display" text="Sports tech should be accessible to everyone, not just elite athletes." />
        <ParallaxImg src={`${import.meta.env.BASE_URL}img/volley.jpg`} className="manifesto-img" focus="50% 30%" speed={10} />
      </div>
    </section>
  )
}

function Pillars() {
  const trackRef = useRef(null)
  const barRef = useRef(null)
  const posRef = useRef(0)
  const lastSetRef = useRef(0)
  const offsetRef = useRef(0)
  const touchingRef = useRef(false)
  const cards = [...PILLARS, ...PILLARS]

  const slide = (dir) => {
    const el = trackRef.current
    const card = el?.querySelector('.pillar')
    const step = (card ? card.offsetWidth : 340) + 18
    offsetRef.current += dir * step
  }

  useEffect(() => {
    const el = trackRef.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let last = performance.now()

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const first = el.children[0]
      const dup = el.children[PILLARS.length]
      const half = first && dup ? dup.offsetLeft - first.offsetLeft : el.scrollWidth / 2
      if (half > 0) {
        if (!touchingRef.current) {
          if (Math.abs(el.scrollLeft - lastSetRef.current) > 2) {
            posRef.current = el.scrollLeft
          }
          if (!reduced) {
            posRef.current += 85 * dt
          }
          if (Math.abs(offsetRef.current) > 0.5) {
            const d = offsetRef.current * Math.min(1, dt * 8)
            posRef.current += d
            offsetRef.current -= d
          } else {
            offsetRef.current = 0
          }
          posRef.current = ((posRef.current % half) + half) % half
          el.scrollLeft = posRef.current
          lastSetRef.current = el.scrollLeft
        } else {
          posRef.current = el.scrollLeft % half
          lastSetRef.current = el.scrollLeft
        }
        if (barRef.current) {
          const ratio = (posRef.current % half) / half
          barRef.current.style.transform = `scaleX(${Math.max(0.08, ratio)})`
        }
      }
      raf = requestAnimationFrame(step)
    }

    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <section className="hscroll">
      <div className="hscroll-head wrapx">
        <div>
          <div className="mono eyebrow" style={{ marginBottom: 16 }}>02 — The approach</div>
          <Lines className="display d-md" lines={['A smarter, simpler', <><span className="serif blue" style={{ fontSize: '0.92em' }}>approach</span> to sports</>]} />
        </div>
        <div className="carousel-side">
          <p className="lead" style={{ maxWidth: 300 }}>Six principles behind every decision we make.</p>
          <div className="carousel-nav" aria-label="Carousel controls">
            <button type="button" className="carousel-btn glass" onClick={() => slide(-1)} aria-label="Previous principle">←</button>
            <button type="button" className="carousel-btn glass" onClick={() => slide(1)} aria-label="Next principle">→</button>
          </div>
        </div>
      </div>
      <div
        className="hscroll-track"
        ref={trackRef}
        onTouchStart={() => { touchingRef.current = true }}
        onTouchEnd={() => { touchingRef.current = false }}
      >
        {cards.map((p, idx) => (
          <article className="pillar glass" key={`${p.n}-${idx}`} data-hover aria-hidden={idx >= PILLARS.length || undefined}>
            <div className="glow" />
            <div className="no">{p.n}</div>
            <div><h3>{p.t}</h3><p>{p.p}</p></div>
          </article>
        ))}
      </div>
      <div className="progress"><i ref={barRef} style={{ transform: 'scaleX(0.08)' }} /></div>
    </section>
  )
}

function PodSection() {
  const rx = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 })
  const ry = useSpring(useMotionValue(0), { stiffness: 120, damping: 14 })
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 18)
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14)
  }
  const reset = () => { rx.set(0); ry.set(0) }
  return (
    <section className="podsec">
      <div className="podsec-grid">
        <div>
          <div className="mono eyebrow" style={{ marginBottom: 28 }}>03 — Player module</div>
          <Lines className="display d-lg" lines={['Small enough', 'to forget.', <span className="outline">Smart enough</span>, 'to matter.']} />
          <Reveal delay={0.2}><p className="lead" style={{ marginTop: 32 }}>A compact module worn by athletes during sessions and matches, collecting physical metrics like heart rate and positioning — without getting in the way of the game.</p></Reveal>
          <div className="spec-list">
            {[['Collects', 'Heart rate · Positioning'], ['Worn during', 'Training & matches'], ['Purpose', 'Train the fatigue model'], ['Processing', 'Base station · offline']].map(([a, b], i) => (
              <Reveal key={a} delay={i * 0.08} y={20}><div className="spec"><span className="mute">{a}</span><b>{b}</b></div></Reveal>
            ))}
          </div>
          <div style={{ marginTop: 40 }}><Magnetic to="/technology">See the hardware</Magnetic></div>
        </div>
        <div className="pod-stage" onMouseMove={move} onMouseLeave={reset}>
          <motion.div className="pod-card" style={{ rotateX: rx, rotateY: ry }} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}>
            <img src={`${import.meta.env.BASE_URL}img/pod-front.jpg`} alt="PlayerStat player module" />
            <div className="pod-tag glass" style={{ left: 20, top: 20 }}><div className="mono mute" style={{ fontSize: 9 }}>Signal</div><div className="mono" style={{ color: 'var(--lime)' }}>● Locked</div></div>
            <div className="pod-tag glass" style={{ right: 20, bottom: 20 }}><div className="mono mute" style={{ fontSize: 9 }}>Heart rate</div><div className="display" style={{ fontSize: 30 }}>156 bpm</div></div>
          </motion.div>
          <p className="mono mute" style={{ textAlign: 'center', marginTop: 20 }}>Move your cursor to tilt</p>
        </div>
      </div>
    </section>
  )
}

function Flow() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.7'] })
  const steps = [
    ['Wear the pod', 'Wear the Player module during training sessions. It collects heart rate and positioning data on every rep.'],
    ['Anchors listen', 'Anchors receive each pod’s signal across the pitch, building a precise picture of movement and workload.'],
    ['Base station thinks', 'A powerful processing unit compiles the data and runs the AI and ML models to predict fatigue during live matches.'],
  ]
  return (
    <section className="flow" ref={ref}>
      <div className="row between wrapx" style={{ alignItems: 'flex-end', gap: 40 }}>
        <div>
          <div className="mono eyebrow" style={{ marginBottom: 24 }}>04 — How it works</div>
          <Lines className="display d-xl" lines={['Three steps.', <span className="blue">No servers.</span>]} />
        </div>
        <p className="lead">The more data the system trains on, the more accurate its predictions become.</p>
      </div>
      <div className="flow-grid">
        <div className="flow-line"><motion.i style={{ scaleX: scrollYProgress }} /></div>
        {steps.map(([t, p], i) => (
          <div className="step" key={t}>
            <motion.div className="node" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.25, type: 'spring' }}>0{i + 1}</motion.div>
            <Reveal delay={i * 0.12}><h3 className="display d-sm">{t}</h3><p className="lead" style={{ fontSize: 16 }}>{p}</p></Reveal>
          </div>
        ))}
      </div>
    </section>
  )
}

function Unlock() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const sc = useTransform(scrollYProgress, [0, 0.5, 1], [1.25, 1.05, 1])
  return (
    <section ref={ref} className="unlock-sec">
      <motion.img src={`${import.meta.env.BASE_URL}img/tackle.jpg`} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', scale: sc, filter: 'grayscale(0.3) brightness(0.5) contrast(1.1)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, var(--ink), transparent 25%, transparent 75%, var(--ink)), radial-gradient(70% 60% at 50% 50%, rgba(10,11,14,0.45), transparent)' }} />
      <div className="wrap" style={{ position: 'relative', textAlign: 'center' }}>
        <Reveal>
          <div className="display d-lg" style={{ color: '#8cc4ff' }}>Unlock your game.</div>
        </Reveal>
        <Reveal delay={0.12}>
          <div className="display d-xl" style={{ marginTop: 12 }}>
            You Get Better <span className="outline">at Optimising.</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Alerts() {
  const [i, setI] = useState(3)
  const a = ALERTS[i]
  return (
    <section className="alerts">
      <div className="row between wrapx" style={{ alignItems: 'flex-end', gap: 32 }}>
        <div>
          <div className="mono eyebrow" style={{ marginBottom: 24 }}>05 — Alerts &amp; notifications</div>
          <Lines className="display d-xl" lines={['Know before', <span className="outline">it happens.</span>]} />
        </div>
        <p className="lead">Six real-time signals that put the right call in the coach’s hands.</p>
      </div>
      <div className="alerts-grid">
        <div>
          {ALERTS.map((x, k) => (
            <Reveal key={x.t} delay={k * 0.06} y={24}>
              <div className={`alert-item ${k === i ? 'on' : ''}`} onMouseEnter={() => setI(k)} onClick={() => setI(k)}>
                <span className="n">0{k + 1}</span><span className="t">{x.t}</span>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="alert-panel glass">
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} style={{ display: 'contents' }}>
              <div className="hud-row"><span className={`pill ${a.tone}`}><i className="dot" />{a.tag}</span><span className="mono mute">{a.who}</span></div>
              <div>
                <div className="big" style={{ color: a.tone === 'bad' ? 'var(--red)' : a.tone === 'warn' ? 'var(--amber)' : 'var(--blue)', fontSize: a.big.length > 5 ? 'clamp(60px,8vw,130px)' : undefined }}>{a.big}</div>
                <p className="lead" style={{ marginTop: 20 }}>{a.d}</p>
              </div>
              <div className="mono mute">Sample notification · PlayerStat AI</div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const items = [
    [<Counter to={3} />, 'Step setup'], [<Counter to={0} />, 'Internet required'],
    [<><Counter to={100} /><span className="blue">%</span></>, 'Yours to own'], [<Counter to={6} />, 'Live alert types'],
  ]
  return (
    <div className="stats">
      {items.map(([v, l], i) => (
        <Reveal key={l} className="stat" delay={i * 0.08}><div className="v">{v}</div><div className="mono mute" style={{ marginTop: 14 }}>{l}</div></Reveal>
      ))}
    </div>
  )
}

function CTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section className="cta-sec" ref={ref}>
      <motion.div className="cta-bg" style={{ y }}><img src={`${import.meta.env.BASE_URL}img/grass.jpg`} alt="" /></motion.div>
      <div>
        <div className="mono eyebrow" style={{ marginBottom: 32 }}>Ready when you are</div>
        <Lines className="display d-xxl" lines={['Own your', <span className="outline">edge.</span>]} />
        <Reveal delay={0.3}><p className="lead" style={{ margin: '32px auto 40px' }}>Buy it. Own it. See how PlayerStat AI fits your squad.</p></Reveal>
        <Magnetic to="/contact">Request a demo</Magnetic>
      </div>
    </section>
  )
}

export default function Home({ ready }) {
  return (
    <>
      <Hero ready={ready} />
      <Manifesto />
      <Pillars />
      <PodSection />
      <Flow />
      <Unlock />
      <Alerts />
      <Stats />
      <CTA />
    </>
  )
}
