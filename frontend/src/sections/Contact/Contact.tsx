import { motion } from 'motion/react'
import SectionTitle from '../../components/ui/SectionTitle'
import { fadeUp, stagger, viewportOnce } from '../../components/animations/variants'
import { profile } from '../../data/profile'
import './Contact.css'

function Contact() {
  const links = [
    { label: 'E-mail', text: profile.email, href: `mailto:${profile.email}` },
    { label: 'GitHub', text: profile.github.replace('https://', ''), href: profile.github },
    { label: 'LinkedIn', text: profile.linkedin.replace('https://www.', ''), href: profile.linkedin },
  ].filter((link) => link.text) // masque les liens non renseignés

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle title="Contact" subtitle="Un projet, une question ? Écrivez-moi, je réponds rapidement." />
        <motion.ul
          className="contact__list"
          variants={stagger()}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          {links.map((link) => (
            <motion.li key={link.label} variants={fadeUp}>
              <span>{link.label}</span>
              <a
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
              >
                {link.text}
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

export default Contact
