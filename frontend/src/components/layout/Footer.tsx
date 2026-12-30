import type { ReactNode } from 'react'
import { navLinks } from '../../data/navigation'
import { profile } from '../../data/profile'
import {
  ArrowUpRightIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
} from '../ui/icons'
import './Footer.css'

const year = new Date().getFullYear()

// Réseaux sociaux : affichés seulement s'ils sont renseignés dans profile.ts
const socials: { label: string; href: string; icon: ReactNode }[] = [
  { label: 'GitHub', href: profile.github, icon: <GithubIcon width={18} height={18} /> },
  { label: 'LinkedIn', href: profile.linkedin, icon: <LinkedinIcon width={18} height={18} /> },
  { label: 'E-mail', href: `mailto:${profile.email}`, icon: <MailIcon width={18} height={18} /> },
].filter((s) => s.href && s.href !== 'mailto:')

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        {/* Colonne 1 : présentation */}
        <div className="footer__brand">
          <a href="#accueil" className="footer__name">
            {profile.name}
          </a>
          <p>{profile.footerText}</p>
          <ul className="footer__socials">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Colonne 2 : navigation */}
        <nav aria-label="Pied de page">
          <h3 className="footer__title">Navigation</h3>
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Colonne 3 : contact */}
        <div>
          <h3 className="footer__title">Contact</h3>
          <ul className="footer__links footer__contact">
            <li>
              <MailIcon width={16} height={16} />
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            </li>
            {profile.location && (
              <li>
                <MapPinIcon width={16} height={16} />
                <span>{profile.location}</span>
              </li>
            )}
            <li>
              <a href="#contact" className="footer__cta">
                Envoyer un message <ArrowUpRightIcon width={14} height={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>© {year} {profile.name}. Tous droits réservés.</p>
        <a href="#accueil">Retour en haut ↑</a>
      </div>
    </footer>
  )
}

export default Footer
