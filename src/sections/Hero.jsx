import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Download, Github, MapPin } from 'lucide-react'
import Container from '../components/Container'
import { profile } from '../data/profile'

const typedLine = 'MERN Developer | AI/ML Learner | AAROHAN AI Fellow 2026'
const profilePhotos = import.meta.glob('../assets/profile.jpg', { eager: true, query: '?url', import: 'default' })
const profilePhoto = Object.values(profilePhotos)[0]

function TypingLine() {
  const [count, setCount] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (reduceMotion) return undefined
    const complete = count === typedLine.length
    const empty = count === 0
    const delay = complete && !deleting ? 1500 : empty && deleting ? 450 : deleting ? 22 : 48
    const timer = window.setTimeout(() => {
      if (complete && !deleting) setDeleting(true)
      else if (empty && deleting) setDeleting(false)
      else setCount((current) => current + (deleting ? -1 : 1))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [count, deleting, reduceMotion])

  return (
    <p className="typing-line">
      <span className="sr-only">{typedLine}</span><span aria-hidden="true">{reduceMotion ? typedLine : typedLine.slice(0, count)}</span>{!reduceMotion && <span className="typing-cursor" aria-hidden="true" />}
    </p>
  )
}

export default function Hero() {
  const [photoFailed, setPhotoFailed] = useState(false)
  const hasResume = !profile.resume.startsWith('{{TODO:')
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="hero-section scroll-mt-24">
      <motion.div className="hero-glow hero-glow-one" aria-hidden="true" animate={reduceMotion ? {} : { x: [0, 18, 0], y: [0, -14, 0] }} transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }} />
      <motion.div className="hero-glow hero-glow-two" aria-hidden="true" animate={reduceMotion ? {} : { x: [0, -13, 0], y: [0, 15, 0] }} transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }} />
      <Container className="relative grid min-h-[660px] items-center gap-12 py-16 lg:grid-cols-[1.15fr_.85fr] lg:py-20">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.65, ease: 'easeOut' }} className="relative z-10">
          <div className="availability"><span className="availability-dot" /> MERN Stack Developer · AI/ML learner</div>
          <p className="eyebrow mt-8">HELLO, I’M</p>
          <h1 className="hero-title hero-name">{profile.name}</h1>
          <TypingLine />
          <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">Building my foundation in full-stack development while learning AI and machine learning.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#work" className="button">View Projects <ArrowDown size={16} /></a>
            {hasResume ? <a href={profile.resume} download className="button button-quiet"><Download size={16} /> Download Resume</a> : <button type="button" className="button button-quiet resume-placeholder" disabled title={profile.resume}><Download size={16} /> Download Resume <span className="resume-todo">{'{{TODO}}'}</span></button>}
            <a href={profile.github} target="_blank" rel="noreferrer" className="button button-quiet"><Github size={17} /> GitHub <ArrowUpRight size={15} /></a>
          </div>
          <div className="mt-8 flex items-center gap-2 text-sm text-muted"><MapPin size={15} className="text-accent" />{profile.location}</div>
        </motion.div>
        <motion.div initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.15 }} className="profile-photo-frame">
          <div className="photo-frame-grid" aria-hidden="true" />
          {!photoFailed && profilePhoto && <img src={profilePhoto} alt={`Profile photo of ${profile.name}`} className="profile-photo" onError={() => setPhotoFailed(true)} />}
          {(photoFailed || !profilePhoto) && <div className="profile-photo-placeholder"><span className="photo-placeholder-mark">GR</span><span>{'{{TODO: add src/assets/profile.jpg}}'}</span></div>}
          <div className="photo-caption"><span className="availability-dot" /> PROFILE PHOTO</div>
          <span className="photo-corner photo-corner-one" aria-hidden="true" />
          <span className="photo-corner photo-corner-two" aria-hidden="true" />
        </motion.div>
      </Container>
      <div className="hero-bottom"><Container className="flex flex-wrap items-center justify-between gap-5 py-5"><p className="font-mono text-[10px] uppercase tracking-[.18em] text-muted">Currently learning & building</p><span className="hero-batch">AAROHAN AI FELLOWSHIP · 2026</span></Container></div>
    </section>
  )
}
