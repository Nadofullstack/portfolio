import { motion } from 'motion/react'

// Couleurs de « coloration syntaxique »
type Tone = 'accent' | 'cyan' | 'light' | 'amber'

interface Snippet {
  code: string
  tone: Tone
  /** Position en % de la largeur / hauteur */
  x: number
  y: number
  /** 1 = proche (grand, net, rapide) … 3 = lointain (petit, flou, lent) */
  depth: 1 | 2 | 3
}

// Bouts de code tirés de ton stack ; ajoute-en ou modifie-les librement
const snippets: Snippet[] = [
  { code: 'const app = express()', tone: 'accent', x: 58, y: 12, depth: 1 },
  { code: '<Hero ready={true} />', tone: 'cyan', x: 78, y: 26, depth: 2 },
  { code: "Route::get('/projets', ...)", tone: 'amber', x: 62, y: 44, depth: 1 },
  { code: 'SELECT * FROM clients;', tone: 'light', x: 84, y: 58, depth: 3 },
  { code: 'npm run dev', tone: 'accent', x: 70, y: 72, depth: 2 },
  { code: 'docker compose up -d', tone: 'cyan', x: 55, y: 86, depth: 3 },
  { code: 'git commit -m "✨ feat"', tone: 'amber', x: 86, y: 88, depth: 2 },
  { code: 'useState<Project[]>([])', tone: 'light', x: 88, y: 8, depth: 3 },
  { code: 'db.projets.find({})', tone: 'accent', x: 40, y: 6, depth: 3 },
  { code: 'export default App', tone: 'cyan', x: 6, y: 90, depth: 3 },
  { code: 'php artisan serve', tone: 'light', x: 30, y: 94, depth: 2 },
  { code: '{ }', tone: 'accent', x: 48, y: 30, depth: 2 },
  { code: '</>', tone: 'cyan', x: 92, y: 40, depth: 1 },
  { code: '=>', tone: 'amber', x: 50, y: 62, depth: 3 },
]

// Réglages selon la profondeur
const depthStyle = {
  1: { size: 1, blur: 0, opacity: 0.55, travel: 60, duration: 9 },
  2: { size: 0.85, blur: 1, opacity: 0.35, travel: 40, duration: 13 },
  3: { size: 0.72, blur: 2, opacity: 0.22, travel: 25, duration: 18 },
}

function CodeBackground() {
  return (
    <div className="code-bg" aria-hidden="true">
      <span className="code-bg__grid" />

      {/* Halos lumineux qui dérivent doucement */}
      <motion.span
        className="code-bg__glow code-bg__glow--a"
        animate={{ x: [0, 80, -40, 0], y: [0, -60, 40, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="code-bg__glow code-bg__glow--b"
        animate={{ x: [0, -70, 50, 0], y: [0, 50, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bouts de code flottants */}
      {snippets.map((s, i) => {
        const d = depthStyle[s.depth]
        return (
          <motion.code
            key={s.code}
            className={`code-bg__snippet code-bg__snippet--${s.tone}`}
            style={{
              // à droite, on ancre par le bord droit pour ne pas déborder de l'écran
              ...(s.x > 70 ? { right: `${100 - s.x}%` } : { left: `${s.x}%` }),
              top: `${s.y}%`,
              fontSize: `${d.size}rem`,
              filter: d.blur ? `blur(${d.blur}px)` : undefined,
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, d.opacity, d.opacity * 0.5, d.opacity],
              y: [0, -d.travel, 0],
              x: [0, i % 2 ? 12 : -12, 0],
            }}
            transition={{
              opacity: { duration: d.duration, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
              y: { duration: d.duration, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
              x: { duration: d.duration * 1.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
            }}
          >
            {s.code}
          </motion.code>
        )
      })}

      {/* Une ligne qui « s'écrit » avec un curseur clignotant */}
      <code className="code-bg__typing">
        <span className="code-bg__typing-text">créerProjet(&#123; client: &apos;vous&apos; &#125;)</span>
        <span className="code-bg__caret" />
      </code>
    </div>
  )
}

export default CodeBackground
