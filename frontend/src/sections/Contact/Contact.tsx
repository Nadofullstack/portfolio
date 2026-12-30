import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import SectionHeader from '../../components/ui/SectionHeader'
import { fadeUp, stagger, viewportOnce } from '../../components/animations/variants'
import { GithubIcon, LinkedinIcon, MailIcon, MapPinIcon } from '../../components/ui/icons'
import { profile } from '../../data/profile'
import ContactForm from './ContactForm'
import './Contact.css'

interface InfoItem {
  label: string
  value: string
  href?: string
  icon: ReactNode
}

function Contact() {
  const infos: InfoItem[] = [
    { label: 'E-mail', value: profile.email, href: `mailto:${profile.email}`, icon: <MailIcon /> },
    { label: 'Localisation', value: profile.location, icon: <MapPinIcon /> },
    { label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github, icon: <GithubIcon /> },
    { label: 'LinkedIn', value: profile.linkedin.replace('https://www.', ''), href: profile.linkedin, icon: <LinkedinIcon /> },
  ].filter((info) => info.value) // masque les infos non renseignées

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <SectionHeader
          badge="Me contacter"
          title="Parlons de votre"
          highlight="projet"
          subtitle="Un site, une application, une idée ? Je suis disponible pour des missions et des collaborations."
        />

        <motion.div
          className="contact__layout"
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {/* Colonne de gauche : coordonnées + disponibilité */}
          <motion.div className="contact__aside" variants={fadeUp}>
            <div className="contact__card">
              <h3>Discutons de votre projet</h3>
              <ul className="contact__infos">
                {infos.map((info) => {
                  const content = (
                    <>
                      <span className="contact__icon">{info.icon}</span>
                      <span className="contact__text">
                        <span className="contact__label">{info.label}</span>
                        <span className="contact__value">{info.value}</span>
                      </span>
                    </>
                  )
                  return (
                    <li key={info.label}>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="contact__info"
                          target={info.href.startsWith('mailto:') ? undefined : '_blank'}
                          rel="noreferrer"
                        >
                          {content}
                        </a>
                      ) : (
                        <div className="contact__info">{content}</div>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="contact__availability">
              <span className="contact__dot" aria-hidden="true" />
              {profile.availability}
            </div>
          </motion.div>

          {/* Colonne de droite : formulaire */}
          <motion.div variants={fadeUp}>
            <ContactForm />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
