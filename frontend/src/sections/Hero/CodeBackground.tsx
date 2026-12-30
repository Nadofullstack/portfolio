import { motion } from 'motion/react'

// Couleurs de « coloration syntaxique »
type Tone = 'green' | 'violet' | 'cyan'

interface Snippet {
  code: string
  tone: Tone
  /** Position en % de la largeur / hauteur */
  x: number
  y: number
  /** 1 = proche (plus visible) … 3 = lointain (petit, flou, très discret) */
  depth: 1 | 2 | 3
}

// Bouts de code tirés de ton stack, placés autour du texte central.
// Ajoute-en ou modifie-les librement.
const snippets: Snippet[] = [
  { code: 'docker compose up --build', tone: 'cyan', x: 62, y: 4, depth: 2 },
  { code: 'SELECT * FROM projets WHERE client = vous;', tone: 'green', x: 74, y: 16, depth: 1 },
  { code: 'const app = express();', tone: 'violet', x: 4, y: 12, depth: 2 },
  { code: "Route::get('/projets', [ProjetController::class, 'index']);", tone: 'green', x: 3, y: 30, depth: 3 },
  { code: 'return passion + rigueur;', tone: 'green', x: 72, y: 36, depth: 2 },
  { code: 'git push origin main', tone: 'violet', x: 86, y: 50, depth: 1 },
  { code: "const stack = ['React', 'Vue', 'Laravel'];", tone: 'green', x: 6, y: 66, depth: 1 },
  { code: 'npm run build', tone: 'cyan', x: 18, y: 50, depth: 3 },
  { code: 'useState<Project[]>([])', tone: 'violet', x: 78, y: 70, depth: 2 },
  { code: 'db.clients.insertOne({ satisfait: true })', tone: 'green', x: 66, y: 88, depth: 3 },
  { code: 'php artisan migrate', tone: 'cyan', x: 10, y: 88, depth: 2 },
  { code: '}', tone: 'violet', x: 75, y: 46, depth: 3 },
]

const depthStyle = {
  1: { size: 0.82, blur: 0, opacity: 0.5, travel: 18, duration: 10 },
  2: { size: 0.76, blur: 0.5, opacity: 0.32, travel: 12, duration: 14 },
  3: { size: 0.7, blur: 1.2, opacity: 0.2, travel: 8, duration: 18 },
}

// Traits de lumière qui tombent (position en %, durée, délai)
const rain = [
  { x: 8, d: 7, delay: 0 },
  { x: 19, d: 11, delay: 3 },
  { x: 31, d: 9, delay: 6 },
  { x: 44, d: 13, delay: 1.5 },
  { x: 57, d: 8, delay: 4.5 },
  { x: 68, d: 12, delay: 2 },
  { x: 79, d: 9.5, delay: 7 },
  { x: 91, d: 10.5, delay: 5 },
]

function CodeBackground() {
  return (
    <div className="code-bg" aria-hidden="true">
      {/* Colonnes verticales fines */}
      <span className="code-bg__columns" />

      {/* Traits de lumière qui tombent */}
      {rain.map((r) => (
        <span
          key={r.x}
          className="code-bg__rain"
          style={{ left: `${r.x}%`, animationDuration: `${r.d}s`, animationDelay: `${r.delay}s` }}
        />
      ))}

      {/* Halos violets qui dérivent doucement */}
      <motion.span
        className="code-bg__glow code-bg__glow--a"
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.span
        className="code-bg__glow code-bg__glow--b"
        animate={{ x: [0, -50, 40, 0], y: [0, 40, -20, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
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
              ...(s.x > 60 ? { right: `${Math.max(2, 100 - s.x - 14)}%` } : { left: `${s.x}%` }),
              top: `${s.y}%`,
              fontSize: `${d.size}rem`,
              filter: d.blur ? `blur(${d.blur}px)` : undefined,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, d.opacity, d.opacity * 0.45, d.opacity], y: [0, -d.travel, 0] }}
            transition={{ duration: d.duration, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
          >
            {s.code}
          </motion.code>
        )
      })}

      {/* Assombrit les bords pour concentrer le regard au centre */}
      <span className="code-bg__vignette" />
    </div>
  )
}

export default CodeBackground
