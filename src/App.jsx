import { useEffect, useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useSmoothScroll, Preloader, Cursor, Nav, PageWipe, Footer, lenis } from './components/Shell.jsx'
import Home from './pages/Home.jsx'
import Technology from './pages/Technology.jsx'
import Platform from './pages/Platform.jsx'
import Why from './pages/Why.jsx'
import Contact from './pages/Contact.jsx'

const LABELS = { '/': 'Home', '/technology': 'Technology', '/platform': 'Platform', '/why': 'Why us', '/contact': 'Contact' }

export default function App() {
  useSmoothScroll()
  const loc = useLocation()
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()
  const sp = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <>
      <div className="grain" />
      <Cursor />
      <AnimatePresence>{loading && <Preloader key="pre" done={() => setLoading(false)} />}</AnimatePresence>
      <motion.div style={{ scaleX: sp, transformOrigin: '0 0', position: 'fixed', top: 0, left: 0, right: 0, height: 2, background: 'var(--blue)', zIndex: 120 }} />
      <Nav />
      <AnimatePresence mode="wait" onExitComplete={() => { window.scrollTo(0, 0); lenis?.scrollTo(0, { immediate: true }) }}>
        <motion.main key={loc.pathname} initial={{}} animate={{}} exit={{}}>
          <Routes location={loc}>
            <Route path="/" element={<Home ready={!loading} />} />
            <Route path="/technology" element={<Technology />} />
            <Route path="/platform" element={<Platform />} />
            <Route path="/why" element={<Why />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          <Footer />
          <PageWipe key={'w' + loc.pathname} label={LABELS[loc.pathname]} />
        </motion.main>
      </AnimatePresence>
    </>
  )
}
