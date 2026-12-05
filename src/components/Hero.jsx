import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-scroll'
import { FaGithub, FaLinkedinIn, FaInstagram } from 'react-icons/fa'
import { HiArrowDown, HiArrowRight } from 'react-icons/hi'
import heroAvatar from '../assets/hero-avatar.jpg'
import './Hero.css'

const roles = [
  'Software Engineer @ Blue Yonder',
  'Full Stack Developer',
  'React.js & Node.js Engineer',
  'AI Agent API Builder',
]

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (!isDeleting && text === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && text === '') {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    } else {
      timeout = setTimeout(() => {
        setText(
          isDeleting
            ? currentRole.substring(0, text.length - 1)
            : currentRole.substring(0, text.length + 1)
        )
      }, isDeleting ? 40 : 75)
    }

    return () => clearTimeout(timeout)
  }, [text, isDeleting, roleIndex])

  const socialLinks = [
    { icon: <FaGithub />, href: 'https://github.com/Satyamg111', label: 'GitHub' },
    { icon: <FaLinkedinIn />, href: 'https://linkedin.com/in/satyam-gupta-4a513720b', label: 'LinkedIn' },
    { icon: <FaInstagram />, href: 'https://www.instagram.com/satyam_g._/', label: 'Instagram' },
  ]

  return (
    <section className="hero section" id="home">
      <div className="hero__container container">
        <motion.div
          className="hero__content"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__status">
            <span className="hero__status-dot" />
            <span>Software Engineer · Blue Yonder</span>
          </div>

          <h1 className="hero__name">
            Satyam <span className="hero__name-serif">Gupta</span>
          </h1>

          <div className="hero__role-wrapper">
            <span className="hero__role-prefix">&gt; </span>
            <span className="hero__role-text">{text}</span>
            <span className="hero__cursor">_</span>
          </div>

          <p className="hero__description">
            Building secure, real-time, and scalable web applications. Focused on
            React.js, Node.js, FastAPI, and high-reliability AI agent workflows.
          </p>

          <div className="hero__buttons">
            <Link to="projects" smooth={true} offset={-80} duration={500}>
              <button className="btn-primary" id="view-work-btn">
                View Selected Work <HiArrowRight />
              </button>
            </Link>
            <Link to="contact" smooth={true} offset={-80} duration={500}>
              <button className="btn-outline" id="contact-btn">
                Get In Touch
              </button>
            </Link>
          </div>

          <div className="hero__meta-row">
            <div className="hero__socials">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__social-link"
                  aria-label={social.label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <div className="hero__stat-pill">
              <span className="hero__stat-num">950+</span>
              <span className="hero__stat-label">DSA Solved</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__portrait-frame">
            <div className="hero__portrait-offset" />
            <div className="hero__portrait-card">
              <img
                src={heroAvatar}
                alt="Satyam Gupta working at his desk"
                className="hero__portrait-img"
                decoding="async"
              />
              <div className="hero__portrait-caption">
                <div>
                  <span className="hero__caption-title">Hyderabad, IN</span>
                  <span className="hero__caption-sub">MCA · NIT Warangal</span>
                </div>
                <span className="hero__caption-tag">Full Stack</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="hero__scroll-indicator">
        <Link to="about" smooth={true} offset={-80} duration={500} aria-label="Scroll to About">
          <HiArrowDown size={20} />
        </Link>
      </div>
    </section>
  )
}

export default Hero
