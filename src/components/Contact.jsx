import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FaPaperPlane, FaMapMarkerAlt, FaEnvelope, FaPhone,
  FaGithub, FaLinkedinIn, FaInstagram
} from 'react-icons/fa'
import './Contact.css'

const contactInfo = [
  { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Hyderabad, India' },
  { icon: <FaEnvelope />, label: 'Email', value: 'satyam97102@gmail.com' },
  { icon: <FaPhone />, label: 'Phone', value: '+91-7610397102' },
]

const socialLinks = [
  { icon: <FaGithub />, href: 'https://github.com/Satyamg111', label: 'GitHub' },
  { icon: <FaLinkedinIn />, href: 'https://linkedin.com/in/satyam-gupta-4a513720b', label: 'LinkedIn' },
  { icon: <FaInstagram />, href: 'https://www.instagram.com/satyam_g._/', label: 'Instagram' },
]

const Contact = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [sending, setSending] = useState(false)
  const timersRef = useRef([])

  useEffect(() => {
    const timers = timersRef.current
    return () => timers.forEach((id) => clearTimeout(id))
  }, [])

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setSending(true)
    const sendTimer = setTimeout(() => {
      setSending(false)
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      const statusTimer = setTimeout(() => setStatus(null), 5000)
      timersRef.current.push(statusTimer)
    }, 1500)
    timersRef.current.push(sendTimer)
  }

  return (
    <section className="contact section" id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-kicker">Contact</span>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Have a project in mind, an engineering role, or just want to say hi? Let's connect.
          </p>
        </motion.div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <h3 className="contact__info-title">Let's build something together.</h3>
            <p className="contact__info-desc">
              Feel free to reach out for collaborations, opportunities, or a
              conversation about full-stack systems and AI agents.
            </p>

            <div className="contact__info-list">
              {contactInfo.map((item) => (
                <div key={item.label} className="contact__info-item">
                  <div className="contact__info-icon">{item.icon}</div>
                  <div>
                    <span className="contact__info-label">{item.label}</span>
                    <span className="contact__info-value">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact__socials">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__social-link"
                  aria-label={social.label}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.96 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.18 }}
            id="contact-form"
          >
            <div className={`contact__field ${errors.name ? 'contact__field--error' : ''}`}>
              <label htmlFor="contact-name" className="contact__label">
                Your Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="contact__input"
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </div>

            <div className={`contact__field ${errors.email ? 'contact__field--error' : ''}`}>
              <label htmlFor="contact-email" className="contact__label">
                Your Email
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@example.com"
                className="contact__input"
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </div>

            <div className={`contact__field ${errors.message ? 'contact__field--error' : ''}`}>
              <label htmlFor="contact-message" className="contact__label">
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className="contact__textarea"
                rows="5"
              />
              {errors.message && <span className="contact__error">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="btn-primary contact__submit"
              disabled={sending}
              id="submit-btn"
            >
              {sending ? (
                <span className="contact__spinner" />
              ) : (
                <>
                  Send Message <FaPaperPlane />
                </>
              )}
            </button>

            {status === 'success' && (
              <div className="contact__toast contact__toast--success">
                Message sent successfully! I'll get back to you soon.
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
