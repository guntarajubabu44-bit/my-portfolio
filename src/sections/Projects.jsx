import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Github, Layers3, Star, X } from 'lucide-react'
import Container from '../components/Container'
import SectionHeading from '../components/SectionHeading'
import { profile } from '../data/profile'
import { useGithubRepos } from '../hooks/useGithubRepos'

const filters = ['All', 'Full-Stack', 'AI-ML', 'Hackathon', 'Collaboration']
const detailFields = [
  ['Features', 'features'],
  ['Problem', 'problem'],
  ['Solution', 'solution'],
  ['My Role', 'role'],
  ['Tech Stack', 'stack'],
  ['Learnings', 'learnings'],
]

function isPlaceholder(value) {
  return typeof value !== 'string' || value.startsWith('{{TODO:') || value === '{{TODO}}'
}

function formatUpdatedAt(value) {
  if (isPlaceholder(value)) return value || '{{TODO: GitHub update date}}'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '{{TODO: GitHub update date}}'
  return new Intl.DateTimeFormat('en', { year: 'numeric', month: 'short', day: 'numeric' }).format(date)
}

function ProjectArtwork({ project }) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasImage = !isPlaceholder(project.image) && !imageFailed

  return (
    <div className="project-artwork">
      {hasImage ? (
        <img src={project.image} alt={`${project.name} project screenshot`} loading="lazy" decoding="async" onError={() => setImageFailed(true)} />
      ) : (
        <div className="project-art-placeholder">
          <Layers3 size={26} aria-hidden="true" />
          <span>{project.name}</span>
          <small>{'{{TODO: add screenshot}}'}</small>
        </div>
      )}
      <span className="project-art-index" aria-hidden="true">{project.language}</span>
    </div>
  )
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null)
  const githubUrl = project.githubUrl || project.github

  useEffect(() => {
    if (dialogRef.current && !dialogRef.current.open) dialogRef.current.showModal()
  }, [])

  return (
    <dialog ref={dialogRef} className="project-dialog" aria-labelledby="project-dialog-title" onClose={onClose}>
      <div className="project-dialog-inner">
        <div className="project-dialog-header">
          <div><p className="eyebrow">PROJECT DETAILS</p><h2 id="project-dialog-title">{project.name}</h2></div>
          <button type="button" className="icon-button" aria-label="Close project details" onClick={() => dialogRef.current?.close()}><X size={18} /></button>
        </div>
        <p className="project-dialog-description">{project.description}</p>
        <div className="project-detail-list">
          {detailFields.map(([label, field]) => (
            <section className="project-detail-row" key={field}>
              <h3>{label}</h3>
              <p>{project[field]}</p>
            </section>
          ))}
        </div>
        <div className="project-dialog-actions">
          {!isPlaceholder(githubUrl) && <a className="button button-quiet" href={githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={14} /></a>}
          {!isPlaceholder(project.live) && <a className="button" href={project.live} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14} /></a>}
        </div>
      </div>
    </dialog>
  )
}

function ProjectActions({ project }) {
  const githubUrl = project.githubUrl || project.github

  return (
    <div className="project-actions">
      {isPlaceholder(githubUrl) ? (
        <button type="button" className="project-action project-action-disabled" disabled aria-label={`GitHub link for ${project.name} not provided`} title={githubUrl}><Github size={14} /> GitHub <small>TODO</small></button>
      ) : (
        <a className="project-action" href={githubUrl} target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={13} /></a>
      )}
      {isPlaceholder(project.live) ? (
        <button type="button" className="project-action project-action-disabled" disabled aria-label={`Live project link for ${project.name} not provided`} title={project.live}>Live <small>TODO</small></button>
      ) : (
        <a className="project-action" href={project.live} target="_blank" rel="noreferrer">Live <ArrowUpRight size={13} /></a>
      )}
    </div>
  )
}

function ProjectCard({ project, index, featured, onDetails }) {
  const reduceMotion = useReducedMotion()
  const teamProject = project.collaboration || project.isFork
  const tags = project.techTags?.length ? project.techTags : [project.language].filter(Boolean)

  return (
    <motion.article className={`project-card project-card-v2 ${featured ? 'project-card-featured' : ''}`} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ delay: reduceMotion ? 0 : Math.min(index % 3, 2) * 0.07 }}>
      <ProjectArtwork project={project} />
      <div className="project-card-content">
        <div className="project-badges">
          {featured && <span className="project-badge project-badge-featured">Featured</span>}
          {project.category && !isPlaceholder(project.category) && !(teamProject && project.category === 'Collaboration') && <span className="project-badge">{project.category}</span>}
          {teamProject && <span className="project-badge project-badge-team">Team / Collaboration</span>}
        </div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <div className="project-tech-tags" aria-label="Technologies">{tags.map((tag) => <span className="project-tech-tag" key={tag}>{tag}</span>)}</div>
        <div className="project-repo-meta">
          <span><Star size={12} aria-hidden="true" /> {Number.isFinite(project.stars) ? project.stars : project.stars || '{{TODO: GitHub star count}}'}</span>
          <span><CalendarDays size={12} aria-hidden="true" /> {formatUpdatedAt(project.updatedAt)}</span>
        </div>
        <div className="project-card-footer">
          <ProjectActions project={project} />
          <button type="button" className="project-detail-trigger" onClick={() => onDetails(project)} aria-label={`View details for ${project.name}`}>Details <ArrowUpRight size={14} /></button>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const { repos: projects, isLoading } = useGithubRepos()
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const filteredProjects = projects.filter((project) => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'Collaboration') return project.collaboration || project.isFork
    return project.category === activeFilter
  })
  const featuredProjects = filteredProjects.filter((project) => project.featured).sort((a, b) => a.featuredOrder - b.featuredOrder)
  const otherProjects = filteredProjects.filter((project) => !project.featured)

  return (
    <section id="work" className="section-pad section-tint scroll-mt-20">
      <Container>
        <div className="projects-heading-row">
          <SectionHeading eyebrow="SELECTED PROJECTS" title={<>Made while<br /><span className="serif-accent">figuring it out.</span></>}>
            Projects from my GitHub, including my own work and collaborations.
          </SectionHeading>
          <a href={profile.github} target="_blank" rel="noreferrer" className="text-link projects-all-link">All repositories <ArrowUpRight size={15} /></a>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button key={filter} type="button" className={`project-filter ${activeFilter === filter ? 'project-filter-active' : ''}`} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>
          ))}
        </div>

        {isLoading ? (
          <div className="project-loading" role="status" aria-live="polite" aria-busy="true">
            <span className="sr-only">Loading public GitHub repositories</span>
            <div className="project-grid" aria-hidden="true">{Array.from({ length: 6 }, (_, index) => <div className="project-skeleton" key={index}><span /><div><i /><i /><b /><i /></div></div>)}</div>
          </div>
        ) : <>
        {featuredProjects.length > 0 && (
          <div className="featured-projects">
            <div className="project-group-heading"><p className="eyebrow">FEATURED</p><span>Selected projects</span></div>
            <div className="featured-project-grid">{featuredProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} featured onDetails={setSelectedProject} />)}</div>
          </div>
        )}

        {otherProjects.length > 0 && (
          <div className="other-projects">
            {featuredProjects.length > 0 && <div className="project-group-heading"><p className="eyebrow">MORE PROJECTS</p><span>Practice and collaboration</span></div>}
            <div className="project-grid">{otherProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} onDetails={setSelectedProject} />)}</div>
          </div>
        )}

        {filteredProjects.length === 0 && <div className="projects-empty"><p>No projects are assigned to this category yet.</p><span>Add the category to a project in <code>src/data/projects.js</code> when confirmed.</span></div>}
        </>}
      </Container>
      {selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </section>
  )
}
