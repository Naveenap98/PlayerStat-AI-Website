import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion'
import Lenis from 'lenis'
import { NAV } from '../data.js'
import { Lines } from './ui.jsx'

export let lenis = null

export function useSmoothScroll() {
  useEffect(() => {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true })
    let raf
    const loop = (t) => { lenis.raf(t); raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); lenis.destroy(); lenis = null }
  }, [])
}

export function Preloader({ done }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    let v = 0
    const id = setInterval(() => {
      v += Math.random() * 11 + 4
      if (v >= 100) { v = 100; clearInterval(id); setTimeout(done, 350) }
      setN(Math.floor(v))
    }, 70)
    return () => clearInterval(id)
  }, [])
  return (
    <motion.div className="preloader" exit={{ clipPath: 'inset(0 0 100% 0)' }} initial={{ clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}>
      <motion.img src={`${import.meta.env.BASE_URL}img/logo-white.png`} alt="PlayerStat AI" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} />
      <div className="count">{String(n).padStart(2, '0')}<span className="blue">%</span></div>
      <div className="bar" style={{ width: n + '%' }} />
    </motion.div>
  )
}

export function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 }), sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  const [big, setBig] = useState(false)
  useEffect(() => {
    const m = (e) => { x.set(e.clientX); y.set(e.clientY) }
    const over = (e) => setBig(!!e.target.closest('a,button,[data-hover],input,textarea,select,.alert-item,.pillar,.tab'))
    window.addEventListener('mousemove', m); window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', m); window.removeEventListener('mouseover', over) }
  }, [])
  return <motion.div className="cursor" style={{ x: sx, y: sy }} animate={{ scale: big ? 3.4 : 1 }} transition={{ type: 'spring', stiffness: 300, damping: 24 }} />
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [hide, setHide] = useState(false)
  const [hover, setHover] = useState(null)
  const loc = useLocation()
  useEffect(() => { setOpen(false) }, [loc.pathname])
  useEffect(() => {
    let last = 0
    const s = () => { const y = window.scrollY; setHide(y > last && y > 240); last = y }
    window.addEventListener('scroll', s, { passive: true })
    return () => window.removeEventListener('scroll', s)
  }, [])
  useEffect(() => { open ? lenis?.stop() : lenis?.start() }, [open])
  const cur = NAV.find((n) => n.to === hover) || NAV.find((n) => n.to === loc.pathname) || NAV[0]
  return (
    <>
      <header className={`nav ${hide && !open ? 'hide' : ''} ${open ? 'menu-open' : ''}`}>
        <Link to="/" className="brand" aria-label="PlayerStat AI home" style={{ position: 'relative', zIndex: 101 }}><img src={`${import.meta.env.BASE_URL}img/logo-white.png`} alt="PlayerStat AI" /></Link>
        <div className="nav-right" style={{ position: 'relative', zIndex: 101 }}>
          <Link to="/contact" className="nav-pill cta" data-hover>Request demo</Link>
          <button className="nav-pill glass menu-btn" style={{ borderRadius: 999 }} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
            <span>{open ? 'Close' : 'Menu'}</span><i className="burger" />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div className="overlay" initial={{ clipPath: 'circle(0% at 95% 4%)' }} animate={{ clipPath: 'circle(150% at 95% 4%)' }} exit={{ clipPath: 'circle(0% at 95% 4%)' }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
            <nav className="overlay-links" onMouseLeave={() => setHover(null)}>
              {NAV.map((n, i) => (
                <motion.div key={n.to} initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.35 + i * 0.07, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
                  <Link to={n.to} className={`ol ${loc.pathname === n.to ? 'active' : ''}`} onMouseEnter={() => setHover(n.to)}>
                    <span className="n">0{i + 1}</span><span className="t">{n.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="overlay-side">
              <AnimatePresence mode="popLayout">
                <motion.img key={cur.img} src={cur.img} alt="" initial={{ opacity: 0, scale: 1.15 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} />
              </AnimatePresence>
              <div className="meta mono"><span>{cur.sub}</span><span className="blue">↗</span></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

/** Cinematic wipe. Exit: blades rise from below and cover the page (label flashes).
 *  Enter: blades start covering, then lift away to reveal the new page. */
export function PageWipe({ label }) {
  const blades = [0, 1, 2, 3, 4]
  return (
    <>
      <div className="curtain" aria-hidden>
        {blades.map((i) => (
          <motion.i key={'x' + i} style={{ position: 'absolute', top: 0, bottom: 0, left: `${i * 20}%`, width: '20.2%', flex: 'none', background: i % 2 ? '#242428' : '#1e90ff' }}
            initial={{ y: '100%' }} animate={{ y: '100%' }} exit={{ y: '0%' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: i * 0.05 }} />
        ))}
        {blades.map((i) => (
          <motion.i key={'e' + i} style={{ position: 'absolute', top: 0, bottom: 0, left: `${i * 20}%`, width: '20.2%', flex: 'none', background: i % 2 ? '#242428' : '#1e90ff' }}
            initial={{ y: '0%' }} animate={{ y: '-100%' }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.15 + i * 0.06 }} />
        ))}
      </div>
      <motion.div className="curtain-label" initial={{ opacity: 1 }} animate={{ opacity: 0 }} exit={{ opacity: 1 }}
        transition={{ duration: 0.35, delay: 0.1 }}>
        <div className="display d-xl" style={{ color: '#fff' }}>{label}</div>
      </motion.div>
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <img src={`${import.meta.env.BASE_URL}img/logo-white.png`} alt="PlayerStat AI" style={{ height: 26, marginBottom: 24 }} />
          <p className="lead" style={{ fontSize: 17 }}>Non-intrusive player tracking with real-time AI insights. Built for every team — not just the elite.</p>
        </div>
        <div><div className="mono mute" style={{ marginBottom: 14 }}>Explore</div>{NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}</div>
        <div><div className="mono mute" style={{ marginBottom: 14 }}>Contact</div><a href="mailto:sales@playerstat.ai">sales@playerstat.ai</a><a href="tel:+91987654321">+91 987654321</a><a href="https://www.playerstat.ai">www.playerstat.ai</a></div>
        <div><div className="mono mute" style={{ marginBottom: 14 }}>System</div><a>Player Module</a><a>Anchor</a><a>Base Station</a></div>
      </div>
      <div className="footer-word display">PlayerStat AI</div>
      <div className="footer-bar mono mute"><span>© 2026 PlayerStat AI™</span><span>Data empowers coaches. Decisions define the game.</span></div>
    </footer>
  )
}
