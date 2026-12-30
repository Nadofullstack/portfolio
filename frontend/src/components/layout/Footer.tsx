import { profile } from '../../data/profile'
import './Footer.css'

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {year} {profile.name}</p>
      </div>
    </footer>
  )
}

export default Footer
