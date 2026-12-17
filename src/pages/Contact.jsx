import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lines, Reveal } from '../components/ui.jsx'

export default function Contact() {
  const [f, setF] = useState({ name: '', email: '', team: '', topic: 'Request a demo', msg: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const body = `Name: ${f.name}\nTeam: ${f.team}\nEmail: ${f.email}\n\n${f.msg}`
    window.location.href = `mailto:sales@playerstat.ai?subject=${encodeURIComponent(f.topic)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <section className="contact">
      <div>
        <div className="mono eyebrow" style={{ marginBottom: 32 }}>Contact</div>
        <Lines className="display d-xl" lines={['Let’s talk', <span className="outline">football.</span>]} />
        <div style={{ marginTop: '10vh' }}>
          <div className="mono mute" style={{ marginBottom: 14 }}>Email</div>
          <a className="mail-big" href="mailto:sales@playerstat.ai" data-hover>sales@<br />playerstat.ai</a>
        </div>
        <div className="row gap wrapx" style={{ marginTop: '8vh', gap: 56 }}>
          <div><div className="mono mute" style={{ marginBottom: 8 }}>Call</div><a href="tel:+91987654321" className="display d-sm" data-hover>+91 987654321</a></div>
          <div><div className="mono mute" style={{ marginBottom: 8 }}>Web</div><a href="https://www.playerstat.ai" className="display d-sm" data-hover>playerstat.ai</a></div>
        </div>
      </div>
      <Reveal delay={0.3}>
        <form className="glass" onSubmit={submit} style={{ padding: 'clamp(24px,3vw,48px)' }}>
          <div className="display d-md" style={{ marginBottom: 24 }}>Tell us about <span className="serif blue">your team</span></div>
          <div className="field"><input required placeholder=" " value={f.name} onChange={set('name')} /><label>Your name</label></div>
          <div className="field"><input required type="email" placeholder=" " value={f.email} onChange={set('email')} /><label>Email</label></div>
          <div className="field"><input placeholder=" " value={f.team} onChange={set('team')} /><label>Team / club</label></div>
          <div className="field"><select value={f.topic} onChange={set('topic')}><option>Request a demo</option><option>Pricing</option><option>Technical question</option><option>Partnership</option></select><label>I’d like to</label></div>
          <div className="field"><textarea rows="3" placeholder=" " value={f.msg} onChange={set('msg')} /><label>Message</label></div>
          <button className="btn" type="submit" data-hover style={{ marginTop: 12 }}>{sent ? 'Opening your email app…' : 'Send message'}<span className="arr">→</span></button>
        </form>
      </Reveal>
    </section>
  )
}
