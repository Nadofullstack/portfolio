import type { ReactNode } from 'react'
import './Button.css'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  /** Télécharge le fichier au lieu de l'ouvrir */
  download?: boolean
}

function Button({ href, children, variant = 'primary', download }: ButtonProps) {
  return (
    <a href={href} className={`btn btn--${variant}`} download={download || undefined}>
      {children}
    </a>
  )
}

export default Button
