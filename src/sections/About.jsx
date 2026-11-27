import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Code2, Compass, Sparkles } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'

const focus = [
  { icon: Code2, title: 'Web development', copy: 'Learning to shape ideas into useful, responsive web experiences.' },
  { icon: Sparkles, title: 'AI & machine learning', copy: 'Exploring data, models, and practical ways to put AI to work.' },
  { icon: Compass, title: 'Always learning', copy: 'Growing through hands-on projects, collaboration, and curiosity.' },
]

export default function About() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="about" className="section-pad scroll-mt-20">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
            <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Learning by<br /><span className="serif-accent">making.</span></>} />
            <div className="about-bio">{profile.aboutBio.map((sentence) => <p key={sentence}>{sentence}</p>)}</div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="text-link mt-6">More on GitHub <ArrowUpRight size={15} /></a>
          </motion.div>
          <div className="focus-list">
            {focus.map(({ icon: Icon, title, copy }, index) => (
              <motion.article key={title} initial={reduceMotion ? false : { opacity: 0, x: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ delay: reduceMotion ? 0 : index * 0.08 }} className="focus-card">
                <div className="focus-icon"><Icon size={19} /></div>
                <div><h3>{title}</h3><p>{copy}</p></div>
                <span className="focus-number">0{index + 1}</span>
              </motion.article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
