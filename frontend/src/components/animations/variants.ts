import type { Variants } from 'motion/react'

// Un élément qui apparaît en montant légèrement
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// Un conteneur qui fait apparaître ses enfants les uns après les autres
export const stagger = (delay = 0.12, delayChildren = 0): Variants => ({
  hidden: {},
  visible: { transition: { staggerChildren: delay, delayChildren } },
})

// Se déclenche une seule fois, quand 20 % de l'élément est visible
export const viewportOnce = { once: true, amount: 0.2 }
