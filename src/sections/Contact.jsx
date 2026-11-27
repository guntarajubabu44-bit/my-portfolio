import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, Linkedin, Mail, Send } from 'lucide-react'
import Container from '../components/Container'
import { profile } from '../data/profile'

const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || ''

function isPlaceholder(value) {
  return value.startsWith('{{TODO:')
}

export default function Contact() {
  const [submitting, setSubmitting] = useState(false)
  const [toast, setToast] = useState(null)
  const reduceMotion = useReducedMotion()
  const hasEmail = !isPlaceholder(profile.email)
  const hasLinkedin = !isPlaceholder(profile.linkedin)

  useEffect(() => {
    if (!toast) return undefined
    const timer = window.setTimeout(() => setToast(null), 6500)
    return () => window.clearTimeout(timer)
  }, [toast])

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    if (!formEndpoint) {
      setToast({ type: 'error', message: 'The contact form is not connected yet. Add your Formspree endpoint in .env.local.' })
      return
    }

    setSubmitting(true)
    setToast(null)
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch(formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok || result?.errors?.length) {
        throw new Error(result?.errors?.map((item) => item.message).join(' ') || 'Message could not be sent. Please try again.')
      }
      form.reset()
      setToast({ type: 'success', message: 'Thanks for reaching out. Your message was sent.' })
    } catch (error) {
      setToast({ type: 'error', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="contact" className="contact-section scroll-mt-20">
      <Container>
        <motion.div className="contact-box" initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.5 }}>
          <div className="contact-orb" />
          <div className="contact-layout">
            <div className="contact-intro">
              <p className="eyebrow">HAVE A PROJECT OR AN IDEA?</p>
              <h2>Let’s make<br /><span className="serif-accent">something useful.</span></h2>
              <p className="contact-copy">I’m always glad to connect, learn, and talk about building something together.</p>
              <div className="contact-social-list" aria-label="Social links">
                <a href={profile.github} target="_blank" rel="noreferrer" className="contact-social"><Github size={16} /> GitHub <span>View profile</span><ArrowUpRight size={13} /></a>
                {hasLinkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-social"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a> : <span className="contact-social"><Linkedin size={16} /> LinkedIn <span>{profile.linkedin}</span></span>}
                {hasEmail ? <a href={`mailto:${profile.email}`} className="contact-social"><Mail size={16} /> Email <span>{profile.email}</span></a> : <span className="contact-social"><Mail size={16} /> Email <span>{profile.email}</span></span>}
              </div>
            </div>

            <div className="contact-form-wrap">
              <div className="contact-form-heading"><h3>Send a message</h3><p>Fields marked with * are required.</p></div>
              {toast && <div className={`contact-toast contact-toast-${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'} aria-live={toast.type === 'error' ? 'assertive' : 'polite'} aria-atomic="true">{toast.message}</div>}
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form-row">
                  <label className="contact-field"><span>Name *</span><input name="name" type="text" autoComplete="name" minLength="2" maxLength="100" required placeholder="Your name" /></label>
                  <label className="contact-field"><span>Email *</span><input name="email" type="email" autoComplete="email" maxLength="254" required placeholder="you@example.com" /></label>
                </div>
                <label className="contact-field"><span>Subject</span><input name="subject" type="text" maxLength="150" placeholder="What would you like to discuss?" /></label>
                <label className="contact-field"><span>Message *</span><textarea name="message" rows="5" minLength="10" maxLength="5000" required placeholder="Write your message..." /></label>
                <button type="submit" className="button contact-submit" disabled={submitting}>{submitting ? 'Sending…' : 'Send message'} <Send size={15} /></button>
              </form>
              {!formEndpoint && <p className="form-config-note">Form setup: {'{{TODO: configure VITE_FORMSPREE_ENDPOINT}}'}</p>}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
