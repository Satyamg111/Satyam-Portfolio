import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-scroll'
import { HiMenuAlt3, HiX, HiColorSwatch } from 'react-icons/hi'
import './Navbar.css'

const navLinks = [
  { to: 'home', label: 'Home' },
  { to: 'about', label: 'About' },
  { to: 'education', label: 'Experience' },
  { to: 'projects', label: 'Work' },
  { to: 'contact', label: 'Contact' },
]

const themes = [
  { id: 'dark', name: 'Obsidian', color: '#e89b48' },
  { id: 'light', name: 'Paper', color: '#c2592b' },
  { id: 'dracula', name: 'Graphite', color: '#6fd3a7' },
  { id: 'ocean', name: 'Slate', color: '#60a5fa' },
  { id: 'sunset', name: 'Espresso', color: '#f2845c' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'dark'
    } catch {
      return 'dark'
    }
  })
  const themeRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (themeRef.current && !themeRef.current.contains(event.target)) {
        setThemeDropdownOpen(false)
      }
    }
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setThemeDropdownOpen(false)
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [theme])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`} id="navbar">
      <div className="navbar__container container">
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="navbar__logo"
          onClick={closeMenu}
        >
          <span className="navbar__logo-mark">SG</span>
          <span className="navbar__logo-text">satyam.dev</span>
        </Link>

        <div className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              className="navbar__link"
              activeClass="navbar__link--active"
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://drive.google.com/file/d/1Qnv14abFxGnrpZd5kWwXn6uqRxOjiEZI/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline navbar__resume-btn"
          >
            Resume ↗
          </a>
        </div>

        <div className="navbar__actions">
          <div className="navbar__theme-wrapper" ref={themeRef}>
            <button
              className="navbar__theme-toggle"
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              aria-label="Toggle theme"
              aria-expanded={themeDropdownOpen}
            >
              <HiColorSwatch size={20} />
            </button>
            {themeDropdownOpen && (
              <div className="navbar__theme-menu" role="menu">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    role="menuitem"
                    className={`navbar__theme-option ${theme === t.id ? 'navbar__theme-option--active' : ''}`}
                    onClick={() => {
                      setTheme(t.id)
                      setThemeDropdownOpen(false)
                    }}
                  >
                    <span
                      className="navbar__theme-swatch"
                      style={{ background: t.color }}
                    />
                    <span>{t.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <button
            className="navbar__toggle"
            onClick={toggleMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            id="nav-toggle"
          >
            {menuOpen ? <HiX size={24} /> : <HiMenuAlt3 size={24} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
