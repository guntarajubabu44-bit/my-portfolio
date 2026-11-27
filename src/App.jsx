import { lazy } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useTheme } from './context/ThemeProvider'
import DeferredSection from './components/DeferredSection'
import Header from './sections/Header'
import Hero from './sections/Hero'
import NotFound from './sections/NotFound'
import Footer from './sections/Footer'

const About = lazy(() => import('./sections/About'))
const Skills = lazy(() => import('./sections/Skills'))
const Projects = lazy(() => import('./sections/Projects'))
const Journey = lazy(() => import('./sections/Journey'))
const Contact = lazy(() => import('./sections/Contact'))

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const reduceMotion = useReducedMotion()
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')
  const homePaths = new Set(['/', '/index.html', base, `${base}/index.html`])

  if (!homePaths.has(path)) return <NotFound />

  return <><a href="#main" className="skip-link">Skip to content</a><Header theme={theme} onToggle={toggleTheme} /><motion.main id="main" initial={reduceMotion ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.35, ease: 'easeOut' }}><Hero /><DeferredSection id="about" variant="cards" Section={About} /><DeferredSection id="skills" variant="cards" Section={Skills} /><DeferredSection id="work" variant="cards" Section={Projects} /><DeferredSection id="journey" variant="timeline" Section={Journey} /><DeferredSection id="contact" variant="form" Section={Contact} /></motion.main><Footer /></>
}
