import { useEffect, useState } from 'react'
import { ArrowUp, Download, Github, Linkedin, Mail } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import Container from '../components/Container'
import { profile } from '../data/profile'

function isPlaceholder(value) {
  return value.startsWith('{{TODO:')
}

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const reduceMotion = useReducedMotion()
  const hasResume = !isPlaceholder(profile.resume)
  const hasLinkedin = !isPlaceholder(profile.linkedin)
  const hasEmail = !isPlaceholder(profile.email)

  useEffect(() => {
    const updateVisibility = () => setShowBackToTop(window.scrollY > 420)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <footer className="site-footer">
      <Container className="footer-inner">
        <div className="footer-topline">
          <a href="#home" className="brand" aria-label="Gunta Raju Babu home"><span className="brand-mark">R</span><span>raju<span className="brand-dot">.</span></span></a>
          <div className="footer-links" aria-label="Social links">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={16} /></a>
            {hasLinkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={16} /></a> : <span className="footer-link-placeholder" title={profile.linkedin} aria-label={`LinkedIn ${profile.linkedin}`}><Linkedin size={16} /></span>}
            {hasEmail ? <a href={`mailto:${profile.email}`} aria-label="Send email"><Mail size={16} /></a> : <span className="footer-link-placeholder" title={profile.email} aria-label={`Email ${profile.email}`}><Mail size={16} /></span>}
          </div>
        </div>
        <div className="footer-bottomline">
          <p>© {new Date().getFullYear()} {profile.name}. Learning in public.</p>
          {hasResume ? <a href={profile.resume} download className="footer-resume"><Download size={14} /> Download Resume</a> : <button type="button" className="footer-resume footer-resume-disabled" disabled title={profile.resume}><Download size={14} /> Download Resume <small>{'{{TODO}}'}</small></button>}
          <span className="footer-location">{profile.location}</span>
        </div>
      </Container>
      {showBackToTop && <button type="button" className="back-top-fab" aria-label="Back to top" title="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })}><ArrowUp size={19} /></button>}
    </footer>
  )
}
