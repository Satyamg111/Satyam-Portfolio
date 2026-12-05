import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FaCode, FaServer, FaPalette, FaRocket } from 'react-icons/fa'
import './About.css'

const highlights = [
  {
    icon: <FaCode />,
    title: 'Frontend Architecture',
    desc: 'Responsive, accessible UIs in React with clean state and smooth motion.',
  },
  {
    icon: <FaServer />,
    title: 'Backend & APIs',
    desc: 'Scalable Node.js, Express, and FastAPI services built for low latency.',
  },
  {
    icon: <FaPalette />,
    title: 'Product Craft',
    desc: 'Thoughtful typography, clear hierarchy, and intentional interactions.',
  },
  {
    icon: <FaRocket />,
    title: 'Performance',
    desc: 'Query optimization, caching, and render tuning for production apps.',
  },
]

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="about section" id="about" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">About</span>
          <h2 className="section-title">Engineering with craft &amp; clarity</h2>
          <p className="section-subtitle">
            Get to know who I am, what I build, and how I approach problems.
          </p>
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__text-block"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="about__visual-card glass-card">
              <div className="about__code-header">
                <div className="about__code-dots">
                  <span className="about__dot" />
                  <span className="about__dot" />
                  <span className="about__dot" />
                </div>
                <span className="about__code-filename">profile.ts</span>
              </div>
              <pre className="about__code-content">
                {`const engineer = {
  name: "Satyam Gupta",
  role: "Software Engineer",
  company: "Blue Yonder",
  education: "MCA @ NIT Warangal",
  focus: [
    "React.js",
    "Node.js & Express",
    "FastAPI & AI Agents",
    "DSA (950+ solved)"
  ],
  location: "Hyderabad, India"
};`}
              </pre>
            </div>
          </motion.div>

          <motion.div
            className="about__info"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.18 }}
          >
            <p className="about__description">
              I'm a <span className="gradient-text">Software Engineer</span> at Blue Yonder
              building secure, real-time, and scalable web applications across
              React.js, Node.js, and FastAPI. I focus on shipping reliable features
              and measurable performance improvements in production systems.
            </p>
            <p className="about__description">
              With an MCA from NIT Warangal and a strong foundation in data structures
              and algorithms (500+ problems on LeetCode, 450+ on GeeksforGeeks), I care
              deeply about clean architecture and responsive user experiences.
            </p>

            <div className="about__cta">
              <a
                href="https://drive.google.com/file/d/1Qnv14abFxGnrpZd5kWwXn6uqRxOjiEZI/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                id="about-resume-btn"
              >
                Download CV ↗
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="about__highlights"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          {highlights.map((item) => (
            <motion.div
              key={item.title}
              className="about__highlight glass-card"
              variants={itemVariants}
            >
              <div className="about__highlight-icon">{item.icon}</div>
              <h3 className="about__highlight-title">{item.title}</h3>
              <p className="about__highlight-desc">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
