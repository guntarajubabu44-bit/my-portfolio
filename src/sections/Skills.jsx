import { motion, useReducedMotion } from 'framer-motion'
import { BrainCircuit, Code2, Database, Server, Wrench } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { skillGroups } from '../data/skills'

const groupIcons = {
  Frontend: Code2,
  Backend: Server,
  Database,
  'AI/ML': BrainCircuit,
  Tools: Wrench,
}

export default function Skills() {
  const reduceMotion = useReducedMotion()
  return (
    <section id="skills" className="section-pad section-tint scroll-mt-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="SKILLS & LEARNING" title={<>Tools I’m<br /><span className="serif-accent">working with.</span></>}>
            A snapshot of the technologies I’m learning and working with.
          </SectionHeading>
          <span className="skills-note mb-10"><span /> Still learning, always</span>
        </div>
        <div className="skill-groups">
          {skillGroups.map(({ name, skills }, groupIndex) => {
            const Icon = groupIcons[name]
            return (
              <motion.article key={name} className="skill-group-card" initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: reduceMotion ? 0 : groupIndex * 0.07 }}>
                <h3 className="skill-group-title"><span className="skill-group-icon"><Icon size={17} aria-hidden="true" /></span>{name}</h3>
                <div className="skill-chips">
                  {skills.map((skill, skillIndex) => (
                    <motion.span key={skill} className="skill-chip" initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }} whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ delay: reduceMotion ? 0 : groupIndex * 0.07 + skillIndex * 0.035 }}>
                      <Icon size={13} aria-hidden="true" />{skill}
                    </motion.span>
                  ))}
                </div>
              </motion.article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
