import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, useSpring, useMotionValue, animate } from 'framer-motion'
import { Link } from 'react-router-dom'

export const EASE = [0.16, 1, 0.3, 1]

/** Masked line-by-line headline reveal. lines = array of strings or JSX */
export function Lines({ lines, className = '', delay = 0, stagger = 0.09, as: Tag = 'div', once = true, when }) {
  const ref = useRef(null)
  const seen = useInView(ref, { once, margin: '-8% 0px' })
  const inView = when === undefined ? seen : when
  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span className="line-mask" key={i}>
          <motion.span
            initial={{ y: '112%', rotate: 2 }}
            animate={inView ? { y: '0%', rotate: 0 } : {}}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * stagger }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

/** Generic fade/slide reveal */
export function Reveal({ children, delay = 0, y = 40, className = '', style, as = 'div', when }) {
  const M = motion[as]
  const trig = when === undefined ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-4% 0px' } } : { animate: when ? { opacity: 1, y: 0 } : {} }
  return (
    <M
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      {...trig}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </M>
  )
}

/** Image in a frame with scroll parallax + clip reveal */
export function ParallaxImg({ src, alt = '', className = '', style, tone = true, speed = 12, focus = 'center', children }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`-${speed}%`, `${speed}%`])
  return (
    <motion.div
      ref={ref}
      className={`frame ${tone ? 'tone' : ''} ${className}`}
      style={style}
      initial={{ clipPath: 'inset(12% 8% 12% 8% round 24px)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)' }}
      viewport={{ once: true, margin: '-5% 0px' }}
      transition={{ duration: 1.4, ease: EASE }}
    >
      <motion.img src={src} alt={alt} style={{ y, objectPosition: focus, marginTop: '-9%' }} loading="lazy" />
      {children}
    </motion.div>
  )
}

/** Animated number */
export function Counter({ to, decimals = 0, suffix = '', prefix = '', duration = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration, ease: EASE, onUpdate: (x) => setV(x) })
    return () => c.stop()
  }, [inView, to, duration])
  return <span ref={ref}>{prefix}{v.toFixed(decimals)}{suffix}</span>
}

/** Magnetic CTA button/link */
export function Magnetic({ to, href, children, className = 'btn', onClick }) {
  const ref = useRef(null)
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.28)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.4)
  }
  const reset = () => { x.set(0); y.set(0) }
  const inner = (<>{children}<span className="arr">→</span></>)
  const props = { className, onMouseMove: move, onMouseLeave: reset, 'data-hover': true, onClick }
  return (
    <motion.span style={{ x, y, display: 'inline-block' }} ref={ref}>
      {to ? <Link to={to} {...props}>{inner}</Link> : href ? <a href={href} {...props}>{inner}</a> : <button {...props}>{inner}</button>}
    </motion.span>
  )
}

export function Marquee({ items }) {
  const list = [...items, ...items]
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">{list.map((t, i) => <span key={i}>{t}</span>)}</div>
    </div>
  )
}

export function SectionLabel({ n, children }) {
  return <div className="mono eyebrow">{n && <span>{n}</span>}{children}</div>
}

/** Word-by-word scroll fill paragraph */
export function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.4'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const s = i / words.length
        const e = s + 1 / words.length
        return <Word key={i} p={scrollYProgress} range={[s, e]}>{w}</Word>
      })}
    </p>
  )
}
function Word({ children, p, range }) {
  const o = useTransform(p, range, [0.14, 1])
  const c = useTransform(p, range, ['#5a6270', '#fafafa'])
  return <motion.span className="w" style={{ opacity: o, color: c }}>{children}</motion.span>
}
