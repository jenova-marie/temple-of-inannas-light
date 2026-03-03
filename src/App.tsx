import { useEffect, useRef, useState } from 'react'
import splashImg from './splash.png'
import Calendar from './Calendar'
import Sanctuary from './Sanctuary'
import Gate from './Gate'
import Library from './Library'
import './App.css'

const TABS = [
  { id: 'sanctuary', label: 'Sanctuary' },
  { id: 'library', label: 'The Library' },
  { id: 'calendar', label: 'The Calendar' },
  { id: 'gate', label: 'The Gate' },
] as const

type TabId = typeof TABS[number]['id']

// ─── Inanna Eight-Pointed Star ────────────────────────────

function InannaStarSVG() {
  const S = 300
  const c = S / 2

  function starPoints(outerR: number, innerR: number) {
    const pts: string[] = []
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI / 8) - Math.PI / 2
      const r = i % 2 === 0 ? outerR : innerR
      pts.push(`${c + r * Math.cos(a)},${c + r * Math.sin(a)}`)
    }
    return pts.join(' ')
  }

  const layers = [
    { o: c * 0.90, i: c * 0.11, fill: '#1a2040', stroke: '#0a0e20', sw: 2.5 },
    { o: c * 0.77, i: c * 0.10, fill: '#6B82AA', stroke: '#4a5f88', sw: 1.5 },
    { o: c * 0.63, i: c * 0.09, fill: '#C08070', stroke: '#8a5040', sw: 1.5 },
    { o: c * 0.49, i: c * 0.08, fill: '#2a1414', stroke: '#150808', sw: 1 },
    { o: c * 0.35, i: c * 0.07, fill: '#C9A84C', stroke: '#907020', sw: 1 },
  ]

  return (
    <svg width="100%" height="100%" viewBox={`0 0 ${S} ${S}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <radialGradient id="sg-corona" cx="50%" cy="50%">
          <stop offset="0%"   stopColor="#FFF8DC" stopOpacity="0.95" />
          <stop offset="18%"  stopColor="#C9A84C" stopOpacity="0.65" />
          <stop offset="50%"  stopColor="#C9A84C" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sg-center" cx="50%" cy="50%">
          <stop offset="0%"   stopColor="#FFFACD" />
          <stop offset="50%"  stopColor="#FFD700" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C9A84C" stopOpacity="0.6" />
        </radialGradient>
        <filter id="sg-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
          <feComposite in="SourceGraphic" in2="b" operator="over" />
        </filter>
        <filter id="sg-softglow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="b" />
          <feComposite in="SourceGraphic" in2="b" operator="over" />
        </filter>
      </defs>

      {/* Outer corona halo */}
      <circle cx={c} cy={c} r={c * 0.96} fill="url(#sg-corona)" />

      {/* Star layers outside → in */}
      {layers.map((l, i) => (
        <polygon
          key={i}
          points={starPoints(l.o, l.i)}
          fill={l.fill}
          stroke={l.stroke}
          strokeWidth={l.sw}
          strokeLinejoin="round"
          filter={i >= 3 ? 'url(#sg-softglow)' : undefined}
        />
      ))}

      {/* Center glow */}
      <circle cx={c} cy={c} r={c * 0.12} fill="url(#sg-center)" filter="url(#sg-glow)" />
      <circle cx={c} cy={c} r={c * 0.065} fill="#FFF8DC" />
    </svg>
  )
}

// ─── Stellar Transition Overlay ───────────────────────────
// Sequence (times relative to when this component mounts):
//   0.0s  overlay fades in, star appears
//   0.3s  gold flood starts
//   0.8s  star fully visible, corona rings pulse
//   1.4s  blaze erupts — white corona expands from center
//   2.1s  screen is full white
//   2.1s+ parent sets fading=true → overlay opacity → 0 (0.8s)
//   2.9s  app visible through the dissipating light

function StellarTransition({ fading }: { fading: boolean }) {
  const ref = useRef<HTMLDivElement>(null)

  // Fade in on mount
  useEffect(() => {
    const el = ref.current
    if (!el) return
    el.style.opacity = '0'
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.transition = 'opacity 0.4s ease'
      el.style.opacity = '1'
    }))
  }, [])

  // Fade out when parent signals
  useEffect(() => {
    const el = ref.current
    if (!el || !fading) return
    el.style.transition = 'opacity 0.85s ease-in'
    el.style.opacity = '0'
  }, [fading])

  const sparkles = useRef(
    Array.from({ length: 60 }, (_, i) => ({
      x: `${(i * 41.3 + 9) % 100}%`,
      y: `${(i * 27.7 + 13) % 100}%`,
      size: 1 + (i % 3) * 1.3,
      dur:  0.6 + (i % 6) * 0.28,
      del:  (i % 8) * 0.25,
    }))
  ).current

  const starSize = typeof window !== 'undefined'
    ? Math.min(Math.min(window.innerWidth, window.innerHeight) * 0.62, 340)
    : 280

  return (
    <div ref={ref} style={{
      position: 'fixed', inset: 0, zIndex: 90,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden',
    }}>
      <style>{`
        @keyframes tc-gold-flood {
          0%   { opacity: 0; transform: scale(0.3); }
          50%  { opacity: 1; transform: scale(1); }
          100% { opacity: 0.92; transform: scale(1.3); }
        }
        @keyframes tc-star {
          0%   { opacity: 0; transform: scale(0.08) rotate(-60deg); }
          55%  { opacity: 1; transform: scale(1.08) rotate(16deg); }
          75%  { transform: scale(0.96) rotate(20.5deg); }
          100% { opacity: 1; transform: scale(1)    rotate(22.5deg); }
        }
        @keyframes tc-corona-ring {
          0%,100% { opacity: 0.1; transform: scale(1); }
          50%     { opacity: 0.4; transform: scale(1.05); }
        }
        @keyframes tc-sparkle {
          0%,100% { opacity: 0; transform: scale(0); }
          50%     { opacity: 1; transform: scale(1); }
        }
        @keyframes tc-blaze {
          0%   { clip-path: circle(0%   at 50% 50%); opacity: 0.6; }
          40%  { opacity: 1; }
          100% { clip-path: circle(160% at 50% 50%); opacity: 1; }
        }
      `}</style>

      {/* Dark base */}
      <div style={{ position: 'absolute', inset: 0, background: '#0d0a14' }} />

      {/* Warm gold radial flood */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, #C9A84C 0%, #7B4710 38%, #2a1005 62%, #0d0a14 84%)',
        animation: 'tc-gold-flood 1.8s cubic-bezier(0.4,0,0.2,1) 0.3s forwards',
        opacity: 0,
      }} />

      {/* Sparkle field */}
      {sparkles.map((s, i) => (
        <div key={i} style={{
          position: 'absolute', left: s.x, top: s.y,
          width: s.size, height: s.size,
          background: '#F5E6C8', borderRadius: '50%',
          boxShadow: `0 0 ${s.size * 3}px #C9A84C99`,
          animation: `tc-sparkle ${s.dur}s ease-in-out ${s.del}s infinite`,
          pointerEvents: 'none',
        }} />
      ))}

      {/* Corona rings */}
      {[0.80, 0.65, 0.52].map((scale, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: `${scale * 100}vmin`, height: `${scale * 100}vmin`,
          borderRadius: '50%',
          border: `${1.5 - i * 0.3}px solid rgba(201,168,76,${0.45 - i * 0.12})`,
          animation: `tc-corona-ring ${1.8 + i * 0.4}s ease-in-out ${0.5 + i * 0.2}s infinite`,
        }} />
      ))}

      {/* Star (behind blaze) */}
      <div style={{
        width: starSize, height: starSize,
        position: 'absolute', zIndex: 1,
        animation: 'tc-star 1.3s cubic-bezier(0.34,1.4,0.64,1) 0.05s forwards',
        filter: 'drop-shadow(0 0 24px rgba(201,168,76,0.7))',
      }}>
        <InannaStarSVG />
      </div>

      {/* White corona blaze — erupts from center, covers everything */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'radial-gradient(circle at 50% 50%, #FFFDE8 0%, #FFF3A0 20%, #C9A84C 50%, transparent 72%)',
        animation: 'tc-blaze 0.75s cubic-bezier(0.4,0,0.6,1) 1.45s both',
      }} />
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────

function App() {
  const [splashFade,    setSplashFade]    = useState(false)
  const [splashGone,   setSplashGone]    = useState(false)
  const [showTrans,    setShowTrans]     = useState(false)
  const [transFading,  setTransFading]   = useState(false)
  const [transGone,    setTransGone]     = useState(false)
  const [activeTab,    setActiveTab]     = useState<TabId>('sanctuary')

  useEffect(() => {
    // t=2800 splash fades + transition appears simultaneously
    const t1 = setTimeout(() => { setSplashFade(true); setShowTrans(true) }, 2800)
    // t=3500 splash removed from DOM
    const t2 = setTimeout(() => setSplashGone(true), 3500)
    // t=5000 = 2800+2200ms — blaze peaks right as we start fading out
    const t3 = setTimeout(() => setTransFading(true), 5000)
    // t=5900 transition DOM cleanup
    const t4 = setTimeout(() => setTransGone(true), 5900)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4) }
  }, [])

  return (
    <>
      {/* App always rendered underneath */}
      <div className="app">
        <nav className="tabs">
          {TABS.map(tab => (
            <button
              key={tab.id}
              className={`tabs__btn${activeTab === tab.id ? ' tabs__btn--active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <main className="tab-content">
          {activeTab === 'sanctuary' && <div className="tab-panel"><Sanctuary /></div>}
          {activeTab === 'library'   && <div className="tab-panel"><Library /></div>}
          {activeTab === 'calendar'  && <div className="tab-panel"><Calendar /></div>}
          {activeTab === 'gate'      && <div className="tab-panel"><Gate /></div>}
        </main>
      </div>

      {/* Stellar transition overlay */}
      {showTrans && !transGone && (
        <StellarTransition fading={transFading} />
      )}

      {/* Splash on top */}
      {!splashGone && (
        <div className={`splash${splashFade ? ' splash--fade' : ''}`}>
          <img src={splashImg} alt="Inanna" className="splash__img" />
        </div>
      )}
    </>
  )
}

export default App
