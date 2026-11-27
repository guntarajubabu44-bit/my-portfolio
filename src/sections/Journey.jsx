import { motion, useReducedMotion } from 'framer-motion'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import Stats from './Stats'
import { journeyTimeline } from '../data/journey'
import { education } from '../data/education'

export default function Journey() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="journey" className="section-pad scroll-mt-20">
      <Container>
        <SectionHeading eyebrow="LEARNING JOURNEY" title={<>Growth in<br /><span className="serif-accent">progress.</span></>}>
          A snapshot of practice so far, alongside learning and project work that is still taking shape.
        </SectionHeading>
        <Stats />
        <motion.article className="education-card" initial={reduceMotion ? false : { opacity: 0, y: 12 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45 }}>
          <div className="education-card-label"><span className="eyebrow">EDUCATION</span><span className="education-mark" aria-hidden="true">B.Tech</span></div>
          <div>
            <h3>{education.degree}</h3>
            <p className="education-field">{education.field}</p>
            <p className="education-institution">{education.institution}</p>
            <p className="education-affiliation">{education.affiliation}</p>
          </div>
        </motion.article>
        <div className="journey-timeline-wrap">
          <div className="journey-timeline-heading"><p className="eyebrow">MILESTONES</p><span>Dates and details can be filled in as the journey continues.</span></div>
          <ol className="journey-timeline">
            {journeyTimeline.map((item, index) => (
              <motion.li key={`${item.title}-${index}`} className="timeline-item" initial={reduceMotion ? false : { opacity: 0, x: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ delay: Math.min(index, 4) * 0.07 }}>
                <span className="timeline-marker" aria-hidden="true" />
                <div className="timeline-content">
                  <div className="timeline-meta"><span className="timeline-type">{item.type}</span><span className="timeline-date">{item.date}</span></div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  )
}
