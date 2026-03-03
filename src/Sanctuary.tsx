import { useState, useEffect, useRef, useMemo } from "react";

// ═══════════════════════════════════════════════════════════
// SACRED DATA
// ═══════════════════════════════════════════════════════════

const LITURGICAL_MONTHS = [
  { num: 1, akkadian: "Nisannu", theme: "Sacred New Year", mythCycle: "Inanna Enthroned", approx: [3, 4], color: "#C9A84C", season: "Spring Equinox" },
  { num: 2, akkadian: "Ayaru", theme: "Strength & Cultivation", mythCycle: "Inanna's Gifts", approx: [4, 5], color: "#8DB580", season: "Late Spring" },
  { num: 3, akkadian: "Simanu", theme: "Love & Evening Star", mythCycle: "Venus as Evening Star", approx: [5, 6], color: "#D4A0A0", season: "Early Summer" },
  { num: 4, akkadian: "Du'ūzu", theme: "The Mourning of Dumuzi", mythCycle: "The Descent Begins", approx: [6, 7], color: "#6B4C3B", season: "Summer Solstice" },
  { num: 5, akkadian: "Abu", theme: "The Feast of Ghosts", mythCycle: "In the Great Below", approx: [7, 8], color: "#8B4513", season: "High Summer" },
  { num: 6, akkadian: "Ulūlu", theme: "Purification of Inanna", mythCycle: "Ereshkigal's Grief", approx: [8, 9], color: "#4A6FA5", season: "Late Summer" },
  { num: 7, akkadian: "Tašrītu", theme: "The Return", mythCycle: "Ascending the Seven Gates", approx: [9, 10], color: "#C9A84C", season: "Autumn Equinox" },
  { num: 8, akkadian: "Araḫsamna", theme: "Judgment & Ancestors", mythCycle: "The Galla-Demons' Demand", approx: [10, 11], color: "#7B6B5D", season: "Early Autumn" },
  { num: 9, akkadian: "Kislīmu", theme: "Lamentations", mythCycle: "Geshtinanna's Sacrifice", approx: [11, 12], color: "#5D5D7B", season: "Late Autumn" },
  { num: 10, akkadian: "Ṭebētu", theme: "Awakening of Ishtar", mythCycle: "The Dark Night & Fire", approx: [12, 1], color: "#9B3B3B", season: "Winter Solstice" },
  { num: 11, akkadian: "Šabāṭu", theme: "Purification & Emmer", mythCycle: "Morning Star Rising", approx: [1, 2], color: "#4A7B8C", season: "Deep Winter" },
  { num: 12, akkadian: "Addaru", theme: "Endings & Preparation", mythCycle: "The Threshold", approx: [2, 3], color: "#6B8C6B", season: "Late Winter" },
];

const FLAMES_OF_THE_DAY = [
  { text: "Let your light be unapologetic today. Inanna did not dim herself for the comfort of lesser gods.", intention: "Radiance" },
  { text: "What must be surrendered before you can descend? Name it. Set it at the gate.", intention: "Release" },
  { text: "The kurgarra and galatur saved Inanna not with power, but with witness. Today, simply be present to another's pain.", intention: "Compassion" },
  { text: "Inanna adorned herself before her descent — not in vanity, but in sovereignty. Dress today as the version of yourself you are becoming.", intention: "Sovereignty" },
  { text: "Dumuzi did not mourn. Notice today who celebrates your absence and who weeps for your return.", intention: "Discernment" },
  { text: "Geshtinanna descended willingly. There is a love so fierce it walks into the dark for you. Honor that love today.", intention: "Devotion" },
  { text: "The me — the sacred powers of civilization — were won through daring, not through permission. What will you claim today?", intention: "Courage" },
  { text: "Ereshkigal screamed in labor and in grief. Sometimes healing begins not with silence, but with the full-throated cry.", intention: "Expression" },
  { text: "Each gate stripped something from the Queen of Heaven. What if loss is not punishment but initiation?", intention: "Surrender" },
  { text: "Venus disappears for sixty days and returns transformed. You are allowed to vanish. You are allowed to return changed.", intention: "Transformation" },
  { text: "The Sapattum — the sacred rest of the full moon. Not every day demands action. Some days demand stillness.", intention: "Rest" },
  { text: "Inanna sat upon Ereshkigal's throne. To truly know power, you must also know the place where power means nothing.", intention: "Humility" },
  { text: "Ninshubur waited at the gate for three days. Faithfulness is not dramatic — it is simply not leaving.", intention: "Loyalty" },
  { text: "The water of life was sprinkled sixty times. Resurrection is not a single moment. It is patient, repeated tending.", intention: "Patience" },
  { text: "Inanna is both the Morning Star and the Evening Star. You do not have to choose one face. You contain the whole sky.", intention: "Wholeness" },
  { text: "At the Akitu, even the king kneels. If tears come, let them — they are a sign that the land will flourish.", intention: "Vulnerability" },
  { text: "The lapis lazuli measuring rod was among Inanna's vestments. Justice is adornment. Fairness is beauty.", intention: "Justice" },
  { text: "Before the flood, Enki whispered to the wall. Truth finds its way, even when it cannot speak directly.", intention: "Truth" },
  { text: "The fields of Uruk thrived because Inanna loved them fiercely. What in your life needs your fierce attention today?", intention: "Tending" },
  { text: "From the Great Above she opened her ear to the Great Below. Listening — truly listening — is an act of divine courage.", intention: "Listening" },
  { text: "The eight-pointed star marks every threshold. You are always arriving. You are always at the gate.", intention: "Presence" },
  { text: "Inanna's crown was the first thing removed, and the last thing restored. What you lose first, you reclaim last. Trust the order.", intention: "Trust" },
  { text: "The kispum meal feeds the beloved dead. Set a place at your table for those who shaped you and have gone.", intention: "Remembrance" },
  { text: "None rise from the underworld unmarked. Your scars are not shame — they are proof you made the journey.", intention: "Integration" },
  { text: "Inanna took the me from Enki while he was generous with drink. Sometimes grace arrives in unexpected vessels.", intention: "Receptivity" },
  { text: "The galla-demons could not be bargained with. Some truths simply must be faced. Face one today.", intention: "Honesty" },
  { text: "At twilight, Venus appears — neither day nor night, but the space between. Inhabit the liminal today without rushing to resolve it.", intention: "Liminality" },
  { text: "Inanna wept for Dumuzi after she condemned him. Complexity is not contradiction. You can feel many things at once.", intention: "Complexity" },
  { text: "The reed doorpost is Inanna's symbol — the threshold between inside and outside, known and unknown. Stand there a moment.", intention: "Threshold" },
  { text: "Enki created help from the dirt beneath his fingernails. The smallest, most overlooked part of you may carry the remedy.", intention: "Resourcefulness" },
  { text: "Inanna-zami. Inanna be praised. Begin and end with praise today — not for what you've done, but for what you are.", intention: "Praise" },
];

const HYMN_EXCERPTS = [
  { text: "Lady of the evening, I sing your praises.", source: "Enheduanna, Hymn to Inanna" },
  { text: "She stirs confusion and chaos against those who are disobedient to her.", source: "Inanna and Ebih" },
  { text: "From the Great Above she opened her ear to the Great Below.", source: "Descent of Inanna" },
  { text: "My lady looks in sweet wonder from heaven.", source: "A Hymn to Inanna" },
  { text: "In the first days, in the very first days, in the first nights, in the very first nights.", source: "Inanna and the Huluppu Tree" },
  { text: "The young woman, as great as the heroes, excelling all the rulers.", source: "Hymn to Inanna as Ninegala" },
  { text: "She changes the right side into the left side. She changes the left side into the right side.", source: "Inanna and the me" },
  { text: "Holy Inanna was given the me by Enki — the art of lovemaking, the art of the hero.", source: "Inanna and Enki" },
  { text: "The Lady of the Evening is radiant on the horizon.", source: "Venus Hymn of Ammi-ditana" },
  { text: "To destroy, to create, to tear out, to establish are yours, Inanna.", source: "The Exaltation of Inanna" },
];

// ═══════════════════════════════════════════════════════════
// MOON & TIME CALCULATIONS
// ═══════════════════════════════════════════════════════════

function getMoonPhase(date: Date) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  let c = 0, e = 0;
  if (month < 3) { c = year - 1; e = month + 12; } else { c = year; e = month; }
  const jd = Math.floor(365.25 * (c + 4716)) + Math.floor(30.6001 * (e + 1)) + day - 1524.5;
  const daysSinceNew = (jd - 2451549.5) % 29.53058867;
  const normalizedPhase = daysSinceNew / 29.53058867;
  const phase = normalizedPhase < 0 ? normalizedPhase + 1 : normalizedPhase;
  const dayOfCycle = Math.floor(phase * 29.53);

  let phaseName: string, phaseIcon: string, phaseDesc: string;
  if (phase < 0.0338) { phaseName = "New Moon"; phaseIcon = "🌑"; phaseDesc = "The moon rests in the underworld"; }
  else if (phase < 0.25) { phaseName = "Waxing Crescent"; phaseIcon = "🌒"; phaseDesc = "First light returns — set intentions"; }
  else if (phase < 0.30) { phaseName = "First Quarter"; phaseIcon = "🌓"; phaseDesc = "Lamentation hymns, reflection"; }
  else if (phase < 0.48) { phaseName = "Waxing Gibbous"; phaseIcon = "🌔"; phaseDesc = "Building toward the Sapattum"; }
  else if (phase < 0.55) { phaseName = "Full Moon"; phaseIcon = "🌕"; phaseDesc = "Sapattum — the sacred rest"; }
  else if (phase < 0.75) { phaseName = "Waning Gibbous"; phaseIcon = "🌖"; phaseDesc = "Release and gratitude"; }
  else if (phase < 0.80) { phaseName = "Last Quarter"; phaseIcon = "🌗"; phaseDesc = "Turning inward"; }
  else if (phase < 0.96) { phaseName = "Waning Crescent"; phaseIcon = "🌘"; phaseDesc = "Kispum — honor the ancestors"; }
  else { phaseName = "Dark Moon"; phaseIcon = "⚫"; phaseDesc = "Three days of darkness"; }

  return { phase, dayOfCycle, phaseName, phaseIcon, phaseDesc, illumination: Math.round((1 - Math.cos(phase * 2 * Math.PI)) / 2 * 100) };
}

function getCurrentLiturgicalMonth(date: Date) {
  const m = date.getMonth() + 1;
  const idx = LITURGICAL_MONTHS.findIndex(lm => {
    if (lm.approx[0] <= lm.approx[1]) return m >= lm.approx[0] && m <= lm.approx[1];
    return m >= lm.approx[0] || m <= lm.approx[1];
  });
  return LITURGICAL_MONTHS[idx >= 0 ? idx : 0];
}

function getTimeOfDay(date: Date) {
  const h = date.getHours();
  if (h >= 4 && h < 7) return { period: "dawn", label: "Before Dawn", venusAspect: "Morning Star", gradient: ["#1a1424", "#2d1f3d", "#4a3060", "#8b5e83", "#c9a84c33"] };
  if (h >= 7 && h < 12) return { period: "morning", label: "Morning", venusAspect: "Morning Star", gradient: ["#1a1424", "#1e2a3a", "#2d4a5a", "#c9a84c22"] };
  if (h >= 12 && h < 17) return { period: "afternoon", label: "Afternoon", venusAspect: null as string | null, gradient: ["#0d1b2a", "#1a2940", "#243850"] };
  if (h >= 17 && h < 20) return { period: "dusk", label: "Twilight", venusAspect: "Evening Star", gradient: ["#1a1424", "#2d1836", "#4a2040", "#8b4060", "#c9a84c22"] };
  return { period: "night", label: "Night", venusAspect: "Evening Star", gradient: ["#0a0810", "#0d0f1a", "#0d1b2a"] };
}

function getDailyIndex(date: Date, arrayLength: number) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  return dayOfYear % arrayLength;
}

// ═══════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════

function FlickeringFlame({ size = 40, intensity = 1 }: { size?: number; intensity?: number }) {
  return (
    <div style={{ position: "relative", width: size, height: size * 1.6, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
      <div style={{
        position: "absolute", bottom: 0,
        width: size * 0.15, height: size * 0.3,
        background: "linear-gradient(to top, #6B4C3B, #C9A84C44)",
        borderRadius: "0 0 2px 2px"
      }} />
      <div style={{
        position: "absolute", bottom: size * 0.2,
        width: size * 0.55, height: size * 1.1,
        background: `radial-gradient(ellipse at 50% 80%, #C9A84C${Math.round(intensity * 200).toString(16).padStart(2, '0')}, #F5E6C8${Math.round(intensity * 120).toString(16).padStart(2, '0')}, transparent 70%)`,
        borderRadius: "50% 50% 30% 30%",
        animation: "flameOuter 3s ease-in-out infinite alternate",
        filter: `blur(${size * 0.04}px)`
      }} />
      <div style={{
        position: "absolute", bottom: size * 0.25,
        width: size * 0.3, height: size * 0.8,
        background: `radial-gradient(ellipse at 50% 75%, #F5E6C8ee, #C9A84Ccc, transparent 70%)`,
        borderRadius: "50% 50% 30% 30%",
        animation: "flameInner 2s ease-in-out infinite alternate",
        filter: `blur(${size * 0.02}px)`
      }} />
      <div style={{
        position: "absolute", bottom: size * 0.35,
        width: size * 0.12, height: size * 0.45,
        background: "radial-gradient(ellipse at 50% 70%, #ffffffdd, #F5E6C8aa, transparent 70%)",
        borderRadius: "50% 50% 30% 30%",
        animation: "flameCore 1.5s ease-in-out infinite alternate"
      }} />
      <div style={{
        position: "absolute", bottom: size * 0.1,
        width: size * 1.4, height: size * 0.6,
        background: `radial-gradient(ellipse, #C9A84C18, transparent 60%)`,
        borderRadius: "50%",
        animation: "glowPulse 3s ease-in-out infinite alternate"
      }} />
    </div>
  );
}

function MoonVisualization({ phase, size = 120 }: { phase: number; size?: number }) {
  const illumination = (1 - Math.cos(phase * 2 * Math.PI)) / 2;
  const isWaxing = phase < 0.5;
  const shadowX = isWaxing
    ? size * 0.5 * (1 - illumination * 2)
    : -size * 0.5 * (1 - (1 - illumination) * 2);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <defs>
        <radialGradient id="moonGlow">
          <stop offset="0%" stopColor="#F5E6C8" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F5E6C8" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="moonSurface" cx="40%" cy="40%">
          <stop offset="0%" stopColor="#F5E6C8" />
          <stop offset="60%" stopColor="#DDD0B3" />
          <stop offset="100%" stopColor="#BBA880" />
        </radialGradient>
        <clipPath id="moonClip">
          <circle cx={size / 2} cy={size / 2} r={size * 0.32} />
        </clipPath>
      </defs>
      <circle cx={size / 2} cy={size / 2} r={size * 0.48} fill="url(#moonGlow)" />
      <circle cx={size / 2} cy={size / 2} r={size * 0.32} fill="url(#moonSurface)" opacity="0.95" />
      <g clipPath="url(#moonClip)">
        <ellipse cx={size / 2 + shadowX} cy={size / 2} rx={size * 0.34} ry={size * 0.34} fill="#0d0a14" opacity="0.92" />
      </g>
    </svg>
  );
}

function EightPointedStar({ size = 24, color = "#C9A84C", opacity = 1, style = {} }: {
  size?: number; color?: string; opacity?: number; style?: React.CSSProperties;
}) {
  const r = size / 2;
  const cx = r, cy = r;
  const points: string[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i * 45 - 90) * (Math.PI / 180);
    points.push(`${cx + Math.cos(angle) * r},${cy + Math.sin(angle) * r}`);
    const inner = ((i * 45 + 22.5) - 90) * (Math.PI / 180);
    points.push(`${cx + Math.cos(inner) * (r * 0.38)},${cy + Math.sin(inner) * (r * 0.38)}`);
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={style}>
      <polygon points={points.join(" ")} fill={color} opacity={opacity} />
    </svg>
  );
}

function NavItem({ icon, label, active = false, onClick }: {
  icon: string; label: string; active?: boolean; onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        background: active ? "#C9A84C18" : "transparent",
        border: "none",
        display: "flex", flexDirection: "column", alignItems: "center",
        gap: 4, padding: "8px 12px", cursor: "pointer",
        borderRadius: 12, transition: "all 0.3s ease", minWidth: 56
      }}
    >
      <span style={{ fontSize: 18, opacity: active ? 1 : 0.5 }}>{icon}</span>
      <span style={{
        color: active ? "#C9A84C" : "#F5E6C855",
        fontSize: 9, fontFamily: "'Cormorant Garamond', Georgia, serif",
        letterSpacing: "0.1em", textTransform: "uppercase"
      }}>{label}</span>
    </button>
  );
}

function SectionDivider({ symbol = "✦" }: { symbol?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0", padding: "0 20px" }}>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #C9A84C33)" }} />
      <span style={{ color: "#C9A84C44", fontSize: 10 }}>{symbol}</span>
      <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, #C9A84C33)" }} />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MAIN SANCTUARY COMPONENT
// ═══════════════════════════════════════════════════════════

export default function Sanctuary() {
  const [now, setNow] = useState(new Date());
  const [flameRevealed, setFlameRevealed] = useState(false);
  const [hymnExpanded, setHymnExpanded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(400);

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) setWidth(containerRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setFlameRevealed(true), 800);
    return () => clearTimeout(t);
  }, []);

  const moon = useMemo(() => getMoonPhase(now), [now.toDateString()]);
  const liturgical = useMemo(() => getCurrentLiturgicalMonth(now), [now.getMonth()]);
  const timeOfDay = useMemo(() => getTimeOfDay(now), [now.getHours()]);
  const dailyFlame = useMemo(() => FLAMES_OF_THE_DAY[getDailyIndex(now, FLAMES_OF_THE_DAY.length)], [now.toDateString()]);
  const dailyHymn = useMemo(() => HYMN_EXCERPTS[getDailyIndex(now, HYMN_EXCERPTS.length)], [now.toDateString()]);

  const isMobile = width < 480;
  const dateStr = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100%",
        background: `linear-gradient(180deg, ${timeOfDay.gradient.join(", ")})`,
        color: "#F5E6C8",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
        @keyframes flameOuter {
          0% { transform: scaleX(1) scaleY(1) translateY(0); }
          33% { transform: scaleX(0.92) scaleY(1.04) translateY(-1px); }
          66% { transform: scaleX(1.05) scaleY(0.97) translateY(1px); }
          100% { transform: scaleX(0.95) scaleY(1.06) translateY(-2px); }
        }
        @keyframes flameInner {
          0% { transform: scaleX(1) scaleY(1) translateY(0); }
          50% { transform: scaleX(0.88) scaleY(1.08) translateY(-2px); }
          100% { transform: scaleX(1.06) scaleY(0.94) translateY(0); }
        }
        @keyframes flameCore {
          0% { transform: scaleY(1) translateY(0); }
          50% { transform: scaleY(1.15) translateY(-2px); }
          100% { transform: scaleY(0.9) translateY(1px); }
        }
        @keyframes glowPulse {
          0% { opacity: 0.6; }
          100% { opacity: 1; }
        }
        @keyframes gentleFloat {
          0% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
          100% { transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
      `}</style>

      {/* ─── Ambient star field ─── */}
      {Array.from({ length: 40 }, (_, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${(i * 37 + 13) % 100}%`,
          top: `${(i * 23 + 7) % 100}%`,
          width: i % 3 === 0 ? 2 : 1,
          height: i % 3 === 0 ? 2 : 1,
          borderRadius: "50%",
          background: "#F5E6C8",
          opacity: 0.15 + (i % 5) * 0.05,
          animation: `breathe ${3 + (i % 4)}s ease-in-out infinite`,
          animationDelay: `${(i * 0.3) % 4}s`,
          pointerEvents: "none"
        }} />
      ))}

      {/* ─── Top status bar ─── */}
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "16px 24px 0", position: "relative", zIndex: 2
      }}>
        <span style={{ color: "#F5E6C855", fontSize: 10, letterSpacing: "0.15em", textTransform: "uppercase" }}>
          {timeOfDay.label}
        </span>
        <span style={{ color: "#F5E6C855", fontSize: 10, letterSpacing: "0.1em" }}>
          {now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
        </span>
      </div>

      {/* ─── Temple header ─── */}
      <div style={{
        textAlign: "center", padding: "20px 24px 0",
        position: "relative", zIndex: 2, animation: "fadeUp 1s ease"
      }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 8 }}>
          <EightPointedStar size={20} color="#C9A84C" opacity={0.6} />
        </div>
        <div style={{
          fontSize: 10, letterSpacing: "0.4em", textTransform: "uppercase",
          color: "#C9A84C88", marginBottom: 4
        }}>
          The Temple of
        </div>
        <h1 style={{
          fontSize: isMobile ? 26 : 30, fontWeight: 300,
          letterSpacing: "0.12em", margin: 0,
          background: "linear-gradient(135deg, #F5E6C8 0%, #C9A84C 50%, #F5E6C8 100%)",
          backgroundSize: "200% auto",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          animation: "shimmer 8s linear infinite"
        }}>
          Inanna's Light
        </h1>
        <div style={{ fontSize: 11, color: "#F5E6C844", letterSpacing: "0.2em", marginTop: 2 }}>
          {dateStr}
        </div>
      </div>

      {/* ─── Moon + Liturgical Season ─── */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        padding: "24px 24px 0", position: "relative", zIndex: 2,
        animation: "fadeUp 1.2s ease"
      }}>
        <div style={{ animation: "gentleFloat 6s ease-in-out infinite" }}>
          <MoonVisualization phase={moon.phase} size={isMobile ? 100 : 120} />
        </div>

        <div style={{ textAlign: "center", marginTop: 12 }}>
          <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: "0.08em", color: "#F5E6C8" }}>
            {moon.phaseIcon} {moon.phaseName}
          </div>
          <div style={{ fontSize: 12, color: "#F5E6C877", fontStyle: "italic", marginTop: 4 }}>
            {moon.phaseDesc}
          </div>
          <div style={{ fontSize: 11, color: "#F5E6C844", marginTop: 4 }}>
            {moon.illumination}% illuminated · Day {moon.dayOfCycle} of lunation
          </div>
        </div>

        {timeOfDay.venusAspect && (
          <div style={{
            marginTop: 12, padding: "5px 16px",
            background: "#C9A84C0D", border: "1px solid #C9A84C22",
            borderRadius: 20, fontSize: 10, letterSpacing: "0.15em",
            color: "#C9A84C99", textTransform: "uppercase"
          }}>
            ✦ Venus as {timeOfDay.venusAspect} ✦
          </div>
        )}
      </div>

      {/* ─── Liturgical Month Banner ─── */}
      <div style={{
        margin: "24px 20px 0", padding: "16px 20px",
        background: `linear-gradient(135deg, ${liturgical.color}15, ${liturgical.color}08)`,
        border: `1px solid ${liturgical.color}33`, borderRadius: 14,
        position: "relative", zIndex: 2, animation: "fadeUp 1.4s ease"
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{
              fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase",
              color: `${liturgical.color}cc`, marginBottom: 4
            }}>
              Month of {liturgical.akkadian}
            </div>
            <div style={{ fontSize: 18, fontWeight: 400, letterSpacing: "0.04em", color: "#F5E6C8" }}>
              {liturgical.theme}
            </div>
          </div>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: `${liturgical.color}22`, border: `1px solid ${liturgical.color}44`,
            display: "flex", alignItems: "center", justifyContent: "center"
          }}>
            <span style={{ color: liturgical.color, fontSize: 10, fontWeight: 600 }}>{liturgical.num}</span>
          </div>
        </div>
        <div style={{ fontSize: 12, color: "#F5E6C866", fontStyle: "italic", marginTop: 8 }}>
          {liturgical.mythCycle} · {liturgical.season}
        </div>
      </div>

      <SectionDivider />

      {/* ─── Flame of the Day ─── */}
      <div style={{
        padding: "0 20px", position: "relative", zIndex: 2,
        animation: flameRevealed ? "fadeUp 1.6s ease" : "none",
        opacity: flameRevealed ? 1 : 0, transition: "opacity 0.6s ease"
      }}>
        <div style={{
          background: "linear-gradient(135deg, #1a1424cc, #0d1b2acc)",
          border: "1px solid #C9A84C22", borderRadius: 16,
          padding: "24px 24px 20px", backdropFilter: "blur(12px)",
          position: "relative", overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)",
            width: 200, height: 100,
            background: "radial-gradient(ellipse, #C9A84C0A, transparent 70%)",
            pointerEvents: "none"
          }} />

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 16 }}>
            <FlickeringFlame size={isMobile ? 32 : 38} />
            <div style={{
              fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase",
              color: "#C9A84C", marginTop: 12
            }}>
              Flame of the Day
            </div>
          </div>

          <div style={{
            fontSize: isMobile ? 15 : 17, fontWeight: 300, lineHeight: 1.8,
            color: "#F5E6C8dd", textAlign: "center", fontStyle: "italic", padding: "0 8px"
          }}>
            "{dailyFlame.text}"
          </div>

          <div style={{ display: "flex", justifyContent: "center", marginTop: 16 }}>
            <div style={{
              padding: "6px 20px", background: "#C9A84C12",
              border: "1px solid #C9A84C33", borderRadius: 20,
              fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9A84Ccc"
            }}>
              Today's Intention: {dailyFlame.intention}
            </div>
          </div>
        </div>
      </div>

      <SectionDivider symbol="☽" />

      {/* ─── Hymn Excerpt ─── */}
      <div
        onClick={() => setHymnExpanded(!hymnExpanded)}
        style={{
          margin: "0 20px", padding: "18px 22px",
          background: "#F5E6C806", border: "1px solid #F5E6C811",
          borderRadius: 14, cursor: "pointer", position: "relative", zIndex: 2,
          transition: "all 0.3s ease", animation: "fadeUp 1.8s ease"
        }}
      >
        <div style={{
          fontSize: 10, letterSpacing: "0.25em", textTransform: "uppercase",
          color: "#F5E6C855", marginBottom: 10
        }}>
          𝕆 From the Sacred Texts
        </div>
        <div style={{ fontSize: isMobile ? 14 : 16, fontStyle: "italic", color: "#F5E6C8bb", lineHeight: 1.7 }}>
          "{dailyHymn.text}"
        </div>
        <div style={{ fontSize: 11, color: "#C9A84C88", marginTop: 8, textAlign: "right" }}>
          — {dailyHymn.source}
        </div>

        {hymnExpanded && (
          <div style={{
            marginTop: 14, paddingTop: 14,
            borderTop: "1px solid #F5E6C811", animation: "fadeIn 0.3s ease"
          }}>
            <div style={{ fontSize: 12, color: "#F5E6C866", lineHeight: 1.7 }}>
              These words have been sung for over four thousand years.
              Enheduanna, the first known author in human history, was a high priestess
              of Inanna who composed hymns still echoing across the millennia.
              Sit with these words as the ancients did — not as text to read, but as
              breath to inhabit.
            </div>
          </div>
        )}
      </div>

      <SectionDivider symbol="✧" />

      {/* ─── Quick devotional actions ─── */}
      <div style={{
        padding: "0 20px", display: "grid", gridTemplateColumns: "1fr 1fr",
        gap: 10, position: "relative", zIndex: 2, animation: "fadeUp 2s ease"
      }}>
        {[
          { icon: "🕯️", label: "Light a\nVirtual Flame", desc: "Candle ritual" },
          { icon: "📜", label: "Today's\nReading", desc: "Sermon & teaching" },
          { icon: "☽", label: "Lunar\nCalendar", desc: "Sacred year" },
          { icon: "🕊️", label: "Enter the\nCommunity", desc: "Join the Temple" },
        ].map((item, i) => (
          <button key={i} style={{
            background: "linear-gradient(135deg, #F5E6C808, #F5E6C804)",
            border: "1px solid #F5E6C811", borderRadius: 14,
            padding: "18px 14px", cursor: "pointer",
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 8, transition: "all 0.3s ease"
          }}>
            <span style={{ fontSize: 24 }}>{item.icon}</span>
            <span style={{
              color: "#F5E6C8cc", fontSize: 12,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              textAlign: "center", lineHeight: 1.3, letterSpacing: "0.05em",
              whiteSpace: "pre-line"
            }}>{item.label}</span>
            <span style={{
              color: "#F5E6C833", fontSize: 9,
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              letterSpacing: "0.1em"
            }}>{item.desc}</span>
          </button>
        ))}
      </div>

      {/* ─── Upcoming observance ─── */}
      <div style={{
        margin: "24px 20px 0", padding: "14px 18px",
        background: "#C9A84C08", borderLeft: "2px solid #C9A84C33",
        borderRadius: "0 10px 10px 0", position: "relative", zIndex: 2,
        animation: "fadeUp 2.2s ease"
      }}>
        <div style={{
          fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase",
          color: "#C9A84C77", marginBottom: 6
        }}>
          Next Observance
        </div>
        <div style={{ fontSize: 14, color: "#F5E6C8cc" }}>
          {moon.phase < 0.48 ? (
            <><span style={{ color: "#C9A84C" }}>Sapattum</span> — Full Moon sacred rest & Sizkur-Gula offerings</>
          ) : moon.phase < 0.85 ? (
            <><span style={{ color: "#C9A84C" }}>Kispum</span> — Dark moon ancestral rites & remembrance</>
          ) : (
            <><span style={{ color: "#C9A84C" }}>New Crescent</span> — Watch the western horizon at sunset for the month's first light</>
          )}
        </div>
      </div>

      {/* ─── Footer blessing ─── */}
      <div style={{ textAlign: "center", padding: "32px 24px 40px", position: "relative", zIndex: 2 }}>
        <div style={{ color: "#F5E6C822", fontSize: 10, letterSpacing: "0.2em", fontStyle: "italic" }}>
          Inanna-zami
        </div>
      </div>

      {/* ─── Bottom Navigation (internal, within Sanctuary tab) ─── */}
      <div style={{
        borderTop: "1px solid #C9A84C11",
        background: "linear-gradient(to top, #0d0a14 60%, #0d0a14cc 80%, transparent)",
        padding: "16px 12px",
        display: "flex", justifyContent: "space-around", alignItems: "center",
        position: "relative", zIndex: 10
      }}>
        <NavItem icon="✦" label="Sanctuary" active />
        <NavItem icon="📜" label="Teachings" />
        <NavItem icon="☽" label="Calendar" />
        <NavItem icon="🕊️" label="Community" />
        <NavItem icon="☄️" label="Offerings" />
      </div>
    </div>
  );
}
