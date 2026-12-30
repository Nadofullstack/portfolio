import { useState } from 'react'
import { motion } from 'motion/react'
import { navLinks } from '../../data/navigation'
import './Header.css'

interface HeaderProps {
  /** Passe à true à la fin de l'intro */
  ready: boolean
}

function Header({ ready }: HeaderProps) {
  const [open, setOpen] = useState(false)

  return (
    <motion.header
      className="header"
      initial={{ y: '-100%' }}
      animate={{ y: ready ? 0 : '-100%' }}
      transition={{ duration: 0.6, delay: 0.5, ease: 'easeOut' }}
    >
      <div className="container header__inner">
        <a href="#accueil" className="header__logo">
          Nadège<span>.</span>
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        <nav className={`header__nav ${open ? 'is-open' : ''}`}>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}

export default Header
