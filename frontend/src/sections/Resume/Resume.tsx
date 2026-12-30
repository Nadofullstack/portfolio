import SectionTitle from '../../components/ui/SectionTitle'
import Button from '../../components/ui/Button'
import Reveal from '../../components/animations/Reveal'
import { profile } from '../../data/profile'
import './Resume.css'

function Resume() {
  return (
    <section id="cv" className="section resume">
      <div className="container resume__inner">
        <SectionTitle title="CV" subtitle="Mon parcours en détail" />
        <Reveal className="resume__actions">
          <Button href={profile.cvUrl} download>
            Télécharger mon CV (PDF)
          </Button>
          <Button href={profile.cvUrl} variant="outline">
            Ouvrir dans le navigateur
          </Button>
        </Reveal>
      </div>
    </section>
  )
}

export default Resume
