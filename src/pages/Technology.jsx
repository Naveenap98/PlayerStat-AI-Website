import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Lines, Reveal, ParallaxImg, Magnetic, Marquee } from '../components/ui.jsx'
import { Pulse } from '../components/charts.jsx'

function AnchorViz() {
  const anchors = [[40, 40], [360, 40], [40, 220], [360, 220]]
  const pods = [[120, 90], [230, 150], [290, 80], [170, 190]]
  return (
    <svg viewBox="0 0 400 260" width="100%" style={{ display: 'block' }}>
      <rect x="40" y="40" width="320" height="180" fill="rgba(30,144,255,0.05)" stroke="rgba(255,255,255,0.25)" strokeDasharray="4 6" />
      <line x1="200" y1="40" x2="200" y2="220" stroke="rgba(255,255,255,0.15)" /><circle cx="200" cy="130" r="26" fill="none" stroke="rgba(255,255,255,0.15)" />
      {pods.map(([x, y], pi) => anchors.map(([ax, ay], ai) => (
        <motion.line key={`${pi}-${ai}`} x1={ax} y1={ay} x2={x} y2={y} stroke="#1e90ff" strokeWidth="1" strokeOpacity="0.4"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, delay: 0.3 + pi * 0.15 + ai * 0.08 }} />
      )))}
      {pods.map(([x, y], i) => (
        <g key={i}>
          <motion.circle cx={x} cy={y} fill="none" stroke="#1e90ff" initial={{ r: 4, opacity: 0.8 }} animate={{ r: 34, opacity: 0 }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.55, ease: 'easeOut' }} />
          <circle cx={x} cy={y} r="5" fill="#fff" />
        </g>
      ))}
      {anchors.map(([x, y], i) => (
        <g key={i}><rect x={x - 9} y={y - 9} width="18" height="18" rx="4" fill="#0a0b0e" stroke="#fff" /><rect x={x - 3} y={y - 3} width="6" height="6" rx="1" fill="#1e90ff" /></g>
      ))}
      <text x="40" y="256" fontSize="9" fill="#7d838d">4 ANCHORS · LIVE POSITIONING (ILLUSTRATION)</text>
    </svg>
  )
}

export default function Technology() {
  const hero = useRef(null)
  const { scrollYProgress } = useScroll({ target: hero, offset: ['start start', 'end start'] })
  const mx = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const t1 = useTransform(scrollYProgress, [0, 1], ['0%', '-14%'])
  return (
    <>
      <section className="tech-hero" ref={hero}>
        <motion.div className="macro" style={{ y: mx }}><img src={`${import.meta.env.BASE_URL}img/pods-macro.jpg`} alt="Player modules" /></motion.div>
        <div className="mono eyebrow" style={{ marginBottom: 28, position: 'relative', zIndex: 2 }}>The system — three parts, one pipeline</div>
        <motion.div style={{ y: t1 }}>
          <h1 className="display d-xxl">
            <Lines lines={['Pod.']} />
            <Lines lines={[<span className="outline">Anchor.</span>]} delay={0.1} />
            <Lines lines={[<span className="blue">Base.</span>]} delay={0.2} />
          </h1>
        </motion.div>
        <Reveal delay={0.7}><p className="lead" style={{ marginTop: 36 }}>Wearable pod, anchor and base station — an affordable stack that collects, compiles and learns from your players, entirely on your own hardware.</p></Reveal>
      </section>

      {/* 01 POD */}
      <section className="tech-row" style={{ background: 'var(--ink)' }}>
        <div className="num outline">01</div>
        <div style={{ gridColumn: '4 / 9' }}>
          <div className="mono eyebrow" style={{ marginBottom: 24 }}>Player module</div>
          <Lines className="display d-lg" lines={['Compact.', 'Worn.', <span className="blue">Forgotten.</span>]} />
          <Reveal delay={0.2}><p className="lead" style={{ marginTop: 28 }}>Worn by athletes during sessions and matches, collecting physical metrics like heart rate and positioning.</p></Reveal>
          <div className="callouts">
            <Reveal className="callout"><b>Heart rate</b><span className="mono mute">Continuous capture</span></Reveal>
            <Reveal className="callout" delay={0.1}><b>Positioning</b><span className="mono mute">Anchor-referenced</span></Reveal>
          </div>
          <Reveal delay={0.2}><div className="glass" style={{ marginTop: 20, padding: 20 }}><div className="hud-row"><span className="mono mute">Live trace · sample</span><span className="pill bad"><i className="dot" />156 bpm</span></div><Pulse bpm={156} color="#ff4d4f" height={60} /></div></Reveal>
        </div>
        <div style={{ gridColumn: '10 / 13' }}>
          <ParallaxImg src={`${import.meta.env.BASE_URL}img/hand-pod.jpg`} focus="50% 40%" style={{ aspectRatio: '3/4', borderRadius: 24 }} tone={false} speed={8} />
        </div>
      </section>

      {/* How to use */}
      <section className="wrap" style={{ paddingBottom: '14vh' }}>
        <div className="glass" style={{ padding: 'clamp(28px,4vw,64px)', display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '5vw', alignItems: 'center' }}>
          <div className="display d-md">How to <span className="serif blue">use</span></div>
          <p className="lead" style={{ maxWidth: 'none', fontSize: 'clamp(20px,2vw,30px)', color: '#fff' }}>Wear the Player module during your training sessions to collect data. We then use that data to predict fatigue levels during a live match.</p>
        </div>
      </section>

      {/* 02 ANCHOR */}
      <section className="tech-row" style={{ background: 'linear-gradient(180deg, var(--ink), var(--slate) 120%)' }}>
        <div style={{ gridColumn: '1 / 7' }}>
          <Reveal><div className="glass" style={{ padding: 28 }}><AnchorViz /></div></Reveal>
        </div>
        <div style={{ gridColumn: '8 / 13' }}>
          <div className="num outline" style={{ fontSize: 'clamp(100px,14vw,240px)', lineHeight: 0.75, fontFamily: 'var(--display)', fontWeight: 900 }}>02</div>
          <div className="mono eyebrow" style={{ margin: '24px 0' }}>Anchor</div>
          <Lines className="display d-lg" lines={['Listen to', <span className="outline">the pitch.</span>]} />
          <Reveal delay={0.2}><p className="lead" style={{ marginTop: 28 }}>Anchors placed around the field receive every pod’s signal, giving the system the positional context it needs for movement and workload analysis. The more data to train on, the more accurate the predictions get.</p></Reveal>
        </div>
      </section>

      {/* 03 BASE */}
      <section className="light tech-row" style={{ background: 'var(--paper)' }}>
        <div style={{ gridColumn: '1 / 6' }}>
          <div className="display" style={{ fontSize: 'clamp(100px,14vw,240px)', lineHeight: 0.75, fontWeight: 900 }}><span className="outline-dark">03</span></div>
          <div className="mono eyebrow" style={{ margin: '24px 0' }}>Base station</div>
          <Lines className="display d-lg" lines={['The brain.', <span className="blue">In a case.</span>]} />
          <Reveal delay={0.2}><p className="lead" style={{ marginTop: 28 }}>A powerful processing unit that receives and compiles data to run AI and ML algorithms — rugged, portable, and ready on any pitch, with no connection required.</p></Reveal>
          <div className="callouts">
            <Reveal className="callout"><b>Receives</b><span className="mono mute">All pods &amp; anchors</span></Reveal>
            <Reveal className="callout" delay={0.1}><b>Runs AI</b><span className="mono mute">On-device ML</span></Reveal>
          </div>
        </div>
        <div style={{ gridColumn: '7 / 13' }}>
          <Reveal><div className="case-panel"><img src={`${import.meta.env.BASE_URL}img/case-full.webp`} alt="Base station with player modules" /></div></Reveal>
        </div>
      </section>

      {/* ML */}
      <section style={{ padding: '16vh var(--pad)' }}>
        <div className="row between wrapx" style={{ alignItems: 'flex-end', marginBottom: '8vh', gap: 32 }}>
          <div><div className="mono eyebrow" style={{ marginBottom: 24 }}>Analysis of the data</div><Lines className="display d-xl" lines={['Intelligence,', <span className="outline">offline.</span>]} /></div>
        </div>
        <div className="ml3">
          {[
            ['Offline ML processing', 'On-device machine learning models analyse player data without requiring an internet connection.', 'OFFLINE'],
            ['Player-specific fatigue prediction', 'ML models predict and assign individual fatigue levels to each player.', 'PER PLAYER'],
            ['Injury risk prevention', 'Detect early risk patterns and help coaches prevent long-term injuries.', 'EARLY WARNING'],
          ].map(([t, p, tag], i) => (
            <Reveal key={t} delay={i * 0.12}>
              <div className="glass ml-card" data-hover>
                <span className="pill info" style={{ alignSelf: 'flex-start' }}>{tag}</span>
                <div>
                  <div className="display" style={{ fontSize: 'clamp(110px,10vw,160px)', lineHeight: 0.8, color: 'transparent', WebkitTextStroke: '1.5px rgba(255,255,255,0.3)', marginBottom: 20 }}>0{i + 1}</div>
                  <h3 className="display d-sm" style={{ marginBottom: 12 }}>{t}</h3><p className="lead" style={{ fontSize: 16 }}>{p}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Marquee items={['Wear', 'Collect', 'Compile', 'Predict', 'Decide']} />

      {/* SETUP */}
      <section className="light" style={{ padding: '16vh var(--pad)' }}>
        <div className="mono eyebrow" style={{ marginBottom: 24 }}>Easy deployment</div>
        <Lines className="display d-xl" lines={['Up and running', <span className="blue">in 3 steps.</span>]} />
        <div className="setup3" style={{ marginTop: '10vh' }}>
          {[['Place anchors', 'Position the anchors around your pitch.'], ['Power the base', 'Switch on the base station — it works offline from the first minute.'], ['Wear the pods', 'Players wear their modules and the data starts flowing.']].map(([t, p], i) => (
            <Reveal key={t} delay={i * 0.12}><div className="mono blue">0{i + 1}</div><h3 className="display d-md" style={{ margin: '16px 0 12px' }}>{t}</h3><p className="lead">{p}</p></Reveal>
          ))}
        </div>
        <div style={{ marginTop: '10vh', display: 'flex', justifyContent: 'center' }}><Magnetic to="/platform">See the platform</Magnetic></div>
      </section>
    </>
  )
}
