import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaLock } from 'react-icons/fa'
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress,
  SiSocketdotio, SiMysql, SiJsonwebtokens, SiFastapi
} from 'react-icons/si'
import './Projects.css'

const techIcons = {
  'React.js': <SiReact />,
  'Node.js': <SiNodedotjs />,
  MongoDB: <SiMongodb />,
  'Express.js': <SiExpress />,
  'Socket.IO': <SiSocketdotio />,
  MySQL: <SiMysql />,
  JWT: <SiJsonwebtokens />,
  bcrypt: <FaLock />,
  FastAPI: <SiFastapi />,
}

const projects = [
  {
    index: '01',
    category: 'Real-Time Web App',
    title: 'Chat App — MERN',
    description:
      'A full-stack real-time chat application built with the MERN stack and Chakra UI. Features Socket.IO messaging, JWT authentication, group chats, and bcrypt password encryption.',
    tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Socket.IO', 'JWT'],
    github: 'https://github.com/Satyamg111/Chat-app-MERN',
    live: 'https://chat-app-mern-chi.vercel.app/',
    highlights: [
      'Real-time bidirectional messaging via WebSockets',
      'JWT-based authentication & protected routes',
      'Password hashing with bcrypt',
    ],
  },
  {
    index: '02',
    category: 'Enterprise CRUD',
    title: 'Store Management System',
    description:
      'A role-based store management system with separate admin and customer interfaces for inventory control, product browsing, cart management, and checkout backed by MySQL.',
    tech: ['Java', 'JDBC', 'MySQL'],
    github: 'https://github.com/Satyamg111',
    live: '#',
    highlights: [
      'Role-based access control (Admin / Customer)',
      'Normalized MySQL database schema',
      'Full CRUD inventory management',
    ],
  },
  {
    index: '03',
    category: 'AI Agent & Portfolio',
    title: 'Portfolio & Resume AI',
    description:
      'Personal portfolio featuring an AI-powered streaming chatbot that answers visitor queries from resume context using LangGraph orchestration and FastAPI.',
    tech: ['React.js', 'FastAPI'],
    github: 'https://github.com/Satyamg111/Satyam-Portfolio',
    live: 'https://satyam-portfolio-mu-kohl.vercel.app/',
    highlights: [
      'FastAPI SSE streaming backend with OpenRouter routing',
      'Context-grounded RAG workflow via LangGraph',
      'Deployed across Vercel and Render',
    ],
  },
]

const filters = ['All', 'React.js', 'Node.js', 'MongoDB', 'MySQL']

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.tech.includes(activeFilter))

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const openProject = (project) => {
    const url = project.live !== '#' ? project.live : project.github
    if (url && url !== '#') {
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <section className="projects section" id="projects" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A curated selection of production builds, full-stack systems, and AI experiments.
          </p>
        </motion.div>

        <motion.div
          className="projects__filters"
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {filters.map((filter) => (
            <button
              key={filter}
              className={`projects__filter-btn ${activeFilter === filter ? 'projects__filter-btn--active' : ''}`}
              onClick={() => setActiveFilter(filter)}
              id={`filter-${filter.toLowerCase().replace('.', '')}`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        <motion.div
          className="projects__grid"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          layout
        >
          {filtered.map((project) => (
            <motion.div
              key={project.title}
              className="project-card glass-card"
              variants={cardVariants}
              layout
              onClick={() => openProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openProject(project)
                }
              }}
              role="link"
              tabIndex={0}
              aria-label={`Open ${project.title}`}
            >
              <div className="project-card__top">
                <div className="project-card__meta">
                  <span className="project-card__index">{project.index}</span>
                  <span className="project-card__category">{project.category}</span>
                </div>
                <div className="project-card__links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                    aria-label={`${project.title} GitHub`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <FaGithub />
                  </a>
                  {project.live !== '#' && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__link"
                      aria-label={`${project.title} Live Demo`}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>

              <div className="project-card__body">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.description}</p>

                {project.highlights && (
                  <ul className="project-card__highlights">
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                )}

                <div className="project-card__tech">
                  {project.tech.map((t) => (
                    <span key={t} className="project-card__tech-tag">
                      {techIcons[t]} {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
