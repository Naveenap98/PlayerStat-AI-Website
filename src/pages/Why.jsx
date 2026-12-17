import { useRef, useState, useEffect } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { Lines, Reveal, ParallaxImg, Magnetic, ScrollWords } from '../components/ui.jsx'

const PROBLEMS = [
  ['High costs', 'Expensive technology puts performance insights out of reach for many teams.'],
  ['Complex infrastructure', 'Requires large-scale infrastructure and dedicated setups.'],
  ['Internet dependency', 'Relies heavily on constant internet connectivity.'],
  ['Steep learning curve', 'Complex systems make adoption and everyday use difficult.'],
  ['Restrictive terms', 'Restrictive terms & conditions limit how you use your own data.'],
]
const ANSWERS = [
  ['Cost efficiency', 'Affordable engineering for every team.'],
  ['Easy deployment', 'A simple 3-step setup.'],
  ['Fully offline', 'On-device AI and ML, no connection needed.'],
  ['Intuitive experience', 'Quick adoption, effortless navigation.'],
  ['Complete ownership', 'Buy it. Own it. No recurring dependencies.'],
]

function Problem({ t, d, i }) {
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' })
  const [struck, setStruck] = useState(false)
  useEffect(() => { if (inView) setStruck(true) }, [inView])
  return (
    <div ref={ref} className={`prob ${struck ? 'struck' : ''}`}>
      <span className="mono" style={{ color: 'var(--red)' }}>0{i + 1}</span>
      <div><div className="t">{t}</div><p className="lead" style={{ marginTop: 10, fontSize: 15 }}>{d}</p></div>
    </div>
  )
}

export default function Why() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  return (
    <>
      <section ref={ref} style={{ minHeight: '100svh', display: 'grid', alignContent: 'end', padding: '18vh var(--pad) 8vh', overflow: 'hidden', background: 'radial-gradient(60% 50% at 20% 80%, rgba(30,144,255,0.25), transparent), var(--ink)' }}>
        <div className="mono eyebrow" style={{ marginBottom: 32 }}>Why PlayerStat</div>
        <motion.div style={{ x, whiteSpace: 'nowrap' }}>
          <div className="display" style={{ fontSize: 'clamp(90px, 22vw, 420px)' }}>Sports tech</div>
        </motion.div>
        <div className="row between wrapx" style={{ alignItems: 'flex-end', marginTop: 24, gap: 40 }}>
          <Lines className="display d-xl" lines={['for everyone,', <span className="outline">not just elite.</span>]} delay={0.2} />
          <Reveal delay={0.8}><p className="lead">Advanced performance insight has been locked behind budgets and infrastructure. We’re opening it up.</p></Reveal>
        </div>
      </section>

      <section className="why-split">
        <div className="why-left">
          <div className="why-bgimg"><img src={`${import.meta.env.BASE_URL}img/keeper.jpg`} alt="" style={{ objectPosition: '50% 30%' }} /></div>
          <div className="why-content">
            <div className="mono eyebrow" style={{ color: 'var(--red)', marginBottom: 24 }}>The challenge</div>
            <Lines className="display d-lg" lines={['What limits', 'performance']} />
            <div style={{ marginTop: '8vh' }}>{PROBLEMS.map(([t, d], i) => <Problem key={t} t={t} d={d} i={i} />)}</div>
          </div>
        </div>
        <div className="why-right">
          <div className="why-content">
            <div className="mono eyebrow" style={{ marginBottom: 24 }}>The approach</div>
            <Lines className="display d-lg" lines={['A smarter,', <span className="blue">simpler way</span>]} />
            <div style={{ marginTop: '8vh' }}>
              {ANSWERS.map(([t, d], i) => (
                <Reveal key={t} delay={0.05}><div className="sol"><span className="chk">✓</span><div><div className="t">{t}</div><p className="lead" style={{ marginTop: 10, fontSize: 15 }}>{d}</p></div></div></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="versus">
        <ParallaxImg src={`${import.meta.env.BASE_URL}img/keeper.jpg`} className="vs-img" focus="50% 25%" />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="mono eyebrow" style={{ marginBottom: 24 }}>06 — Fatigue analysis</div>
          <ScrollWords className="display d-md" text="Analyse workload, movement and performance indicators to spot the signs of fatigue before they cost you the game." />
        </div>
        <ParallaxImg src={`${import.meta.env.BASE_URL}img/team.jpg`} className="vs-img" focus="48% 50%" style={{ marginTop: '12vh' }} />
      </section>

      <section style={{ padding: '6vh var(--pad) 18vh', textAlign: 'center' }}>
        <Lines className="display d-xxl" lines={['Buy it.', <span className="blue">Own it.</span>]} />
        <Reveal delay={0.2}><p className="lead" style={{ margin: '28px auto 40px' }}>No restrictive terms. No unnecessary limitations. No recurring dependencies.</p></Reveal>
        <Magnetic to="/contact">Talk to sales</Magnetic>
      </section>
    </>
  )
}
