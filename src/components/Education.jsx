import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaReact, FaNodeJs, FaGitAlt, FaJava,
  FaDatabase, FaPython
} from 'react-icons/fa'
import {
  SiJavascript, SiTypescript, SiMongodb, SiExpress,
  SiMysql, SiSocketdotio, SiCplusplus, SiFastapi
} from 'react-icons/si'
import { GrOracle } from 'react-icons/gr'
import { HiAcademicCap, HiBriefcase } from 'react-icons/hi'
import './Education.css'

const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    field: 'Computer Science',
    school: 'National Institute of Technology, Warangal',
    year: '2022 – 2025',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    field: 'Computer Science',
    school: 'Devi Ahilya Vishwavidyalaya, Indore',
    year: '2018 – 2021',
  },
  {
    degree: 'Higher Secondary School (XII)',
    school: 'Board of Secondary Education, Madhya Pradesh',
    year: '2017 – 2018',
  },
  {
    degree: 'High School (X)',
    school: 'Board of Secondary Education, Madhya Pradesh',
    year: '2015 – 2016',
  },
]

const experience = [
  {
    role: 'Software Engineer',
    company: 'Blue Yonder',
    location: 'Hyderabad, Telangana',
    year: 'Aug 2026 – Present',
    points: [
      'Developed and maintained scalable backend services using Node.js and Express.js for enterprise supply chain solutions.',
      'Integrated internal services into the backend ecosystem, enabling seamless data exchange across platforms and improving system interoperability.',
    ],
  },
  {
    role: 'Associate Software Engineer',
    company: 'Blue Yonder',
    location: 'Hyderabad, Telangana',
    year: 'July 2025 – July 2026',
    points: [
      'Designed and developed REST APIs to integrate AI agents for dynamic task execution and real-time response handling.',
      'Extended an existing agent orchestration platform by integrating new agents based on business requirements, leveraging FastAPI for high-performance async execution.',
      'Redesigned core UI components, reducing render time and improving page responsiveness by 25%.',
      'Reduced API response time by 30% through query optimization and caching strategies.',
    ],
  },
  {
    role: 'SDE Intern',
    company: 'Blue Yonder',
    location: 'Hyderabad, Telangana',
    year: 'Jan 2025 – June 2025',
    points: [
      'Resolved critical defects in a production web application, improving stability and user experience.',
      'Utilized Jira to effectively manage and prioritize tasks, progress, and ensure timely delivery of bug fixes and performance improvements.',
      'Documented resolved issues and optimization strategies to ensure knowledge transfer and code maintainability.',
    ],
  },
]

const skillCategories = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', icon: <SiJavascript />, level: 90 },
      { name: 'TypeScript', icon: <SiTypescript />, level: 78 },
      { name: 'Python', icon: <FaPython />, level: 75 },
      { name: 'Java', icon: <FaJava />, level: 80 },
      { name: 'C++', icon: <SiCplusplus />, level: 75 },
      { name: 'SQL', icon: <FaDatabase />, level: 82 },
    ],
  },
  {
    title: 'Frameworks & Libraries',
    skills: [
      { name: 'React.js', icon: <FaReact />, level: 92 },
      { name: 'Node.js', icon: <FaNodeJs />, level: 85 },
      { name: 'Express.js', icon: <SiExpress />, level: 85 },
      { name: 'FastAPI', icon: <SiFastapi />, level: 80 },
      { name: 'Socket.IO', icon: <SiSocketdotio />, level: 78 },
    ],
  },
  {
    title: 'Databases & Tools',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, level: 82 },
      { name: 'MySQL', icon: <SiMysql />, level: 80 },
      { name: 'OracleDB', icon: <GrOracle />, level: 70 },
      { name: 'Git', icon: <FaGitAlt />, level: 88 },
    ],
  },
]

const Education = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <section className="education section" id="education" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Experience &amp; Background</span>
          <h2 className="section-title">Career, education &amp; stack</h2>
          <p className="section-subtitle">
            My professional trajectory, academic foundation, and core technical tools.
          </p>
        </motion.div>

        {/* Experience Section */}
        <motion.div
          className="education__experience-section"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
        >
          <h3 className="education__section-heading">
            <HiBriefcase /> Work Experience
          </h3>
          <div className="timeline">
            {experience.map((item, index) => (
              <motion.div
                key={index}
                className="timeline__item"
                variants={itemVariants}
              >
                <div className="timeline__marker" aria-hidden="true" />
                <div className="timeline__content glass-card">
                  <div className="timeline__top">
                    <div>
                      <h4 className="timeline__degree">{item.role}</h4>
                      <p className="timeline__field">
                        {item.company} · <span className="timeline__location">{item.location}</span>
                      </p>
                    </div>
                    <span className="timeline__year">{item.year}</span>
                  </div>
                  <ul className="timeline__points">
                    {item.points && item.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="education__layout">
          {/* Education Timeline */}
          <motion.div
            className="education__timeline"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            <h3 className="education__section-heading">
              <HiAcademicCap /> Education
            </h3>
            <div className="timeline">
              {education.map((item, index) => (
                <motion.div
                  key={index}
                  className="timeline__item"
                  variants={itemVariants}
                >
                  <div className="timeline__marker" aria-hidden="true" />
                  <div className="timeline__content glass-card">
                    <span className="timeline__year">{item.year}</span>
                    <h4 className="timeline__degree">{item.degree}</h4>
                    {item.field && <p className="timeline__field">{item.field}</p>}
                    <p className="timeline__school">{item.school}</p>
                    {item.grade && <span className="timeline__grade">{item.grade}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            className="education__skills"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
          >
            {skillCategories.map((category) => (
              <motion.div
                key={category.title}
                className="skills__category"
                variants={itemVariants}
              >
                <h3 className="education__section-heading">{category.title}</h3>
                <div className="skills__grid">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      className="skill-card glass-card"
                      variants={itemVariants}
                    >
                      <div className="skill-card__head">
                        <span className="skill-card__icon">{skill.icon}</span>
                        <span className="skill-card__name">{skill.name}</span>
                        <span className="skill-card__level">{skill.level}%</span>
                      </div>
                      <div className="skill-card__bar">
                        <motion.div
                          className="skill-card__bar-fill"
                          initial={{ width: 0 }}
                          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Education
