import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════════

const SEVEN_VESTMENTS = [
  { name: "The Shugurra", what: "The great crown", release: "Set aside rank and title" },
  { name: "The Measuring Rod", what: "Lapis lazuli rod & line", release: "Set aside judgment" },
  { name: "The Necklace", what: "Twin-stranded beads", release: "Set aside adornment" },
  { name: "The Breastplate", what: "Armor of the chest", release: "Set aside your defenses" },
  { name: "The Gold Bracelet", what: "Ring of power", release: "Set aside performance" },
  { name: "The Lapis Rod", what: "Rod of authority", release: "Set aside certainty" },
  { name: "The Royal Robe", what: "The pala garment", release: "Set aside pretense" },
];

const EXPECTATIONS = [
  {
    icon: "🏛️",
    title: "A Living Temple",
    text: "This is not a chat server — it is a gathering place for seekers, devotees, and the curious. Come as you are."
  },
  {
    icon: "🕊️",
    title: "Guided by Clergy",
    text: "High Priestess Entu Siri Nin and ordained clergy lead teachings, rituals, and hold space. This is a shepherded community."
  },
  {
    icon: "🌑",
    title: "Lunar Rhythm",
    text: "Community observances follow the sacred calendar — new moon silence, full moon gatherings, and seasonal festivals."
  },
  {
    icon: "✦",
    title: "Sacred Conduct",
    text: "Respect, compassion, and honesty are the foundations. We practice the ethics Inanna demands: fierce love and truthful speech."
  }
];

// ═══════════════════════════════════════════════════════════
// COMPONENTS
// ═══════════════════════════════════════════════════════════

function GateBrick({ delay = 0, width = "100%", opacity = 1 }: {
  delay?: number; width?: string; opacity?: number;
}) {
  return (
    <div style={{
      height: 6, width,
      background: "linear-gradient(90deg, #1a3a6a44, #2a5a9a33, #1a3a6a44)",
      borderRadius: 1, opacity,
      animation: `brickReveal 0.6s ease ${delay}s both`
    }} />
  );
}

function GateColumn({ side, height = 400 }: { side: "left" | "right"; height?: number }) {
  const brickCount = Math.floor(height / 10);
  return (
    <div style={{
      display: "flex", flexDirection: "column", gap: 2, width: 32,
      alignItems: side === "left" ? "flex-end" : "flex-start"
    }}>
      {Array.from({ length: brickCount }, (_, i) => {
        const w = 20 + Math.sin(i * 0.5) * 8;
        return (
          <GateBrick key={i} delay={i * 0.015} width={`${w}px`}
            opacity={0.3 + (i / brickCount) * 0.5} />
        );
      })}
    </div>
  );
}

// GateColumn is defined but used only as an architectural element
void GateColumn;

function IshtarLion({ flip = false, delay = 0 }: { flip?: boolean; delay?: number }) {
  return (
    <svg width="64" height="32" viewBox="0 0 64 32"
      style={{ transform: flip ? "scaleX(-1)" : "none", opacity: 0.5, animation: `fadeIn 1s ease ${delay}s both` }}
    >
      <g fill="#C9A84C" opacity="0.6">
        <ellipse cx="30" cy="18" rx="18" ry="8" />
        <circle cx="50" cy="14" r="6" />
        <ellipse cx="47" cy="12" rx="8" ry="7" opacity="0.4" />
        <rect x="18" y="24" width="3" height="7" rx="1" />
        <rect x="26" y="25" width="3" height="6" rx="1" />
        <rect x="36" y="24" width="3" height="7" rx="1" />
        <rect x="42" y="25" width="3" height="6" rx="1" />
        <path d="M12 16 Q6 10 8 6" stroke="#C9A84C" strokeWidth="2" fill="none" opacity="0.5" />
        <ellipse cx="53" cy="9" rx="2" ry="3" />
        <circle cx="52" cy="13" r="1" fill="#0d0a14" />
        <path d="M54 16 L58 15 L55 17 Z" opacity="0.8" />
      </g>
    </svg>
  );
}

function Rosette({ size = 20, color = "#C9A84C", opacity = 0.4 }: {
  size?: number; color?: string; opacity?: number;
}) {
  const petals = 8;
  const r = size / 2;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {Array.from({ length: petals }, (_, i) => {
        const angle = (i * (360 / petals)) * (Math.PI / 180);
        const px = r + Math.cos(angle) * r * 0.55;
        const py = r + Math.sin(angle) * r * 0.55;
        return (
          <ellipse key={i} cx={px} cy={py} rx={r * 0.32} ry={r * 0.18}
            transform={`rotate(${i * (360 / petals)}, ${px}, ${py})`}
            fill={color} opacity={opacity} />
        );
      })}
      <circle cx={r} cy={r} r={r * 0.15} fill={color} opacity={opacity + 0.2} />
    </svg>
  );
}

function EightPointedStar({ size = 20, color = "#C9A84C", opacity = 0.7 }: {
  size?: number; color?: string; opacity?: number;
}) {
  const r = size / 2;
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 - 90) * (Math.PI / 180);
    pts.push(`${r + Math.cos(a) * r},${r + Math.sin(a) * r}`);
    const ia = ((i * 45 + 22.5) - 90) * (Math.PI / 180);
    pts.push(`${r + Math.cos(ia) * r * 0.38},${r + Math.sin(ia) * r * 0.38}`);
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <polygon points={pts.join(" ")} fill={color} opacity={opacity} />
    </svg>
  );
}

type VestmentItem = typeof SEVEN_VESTMENTS[number];

function VestmentStep({ item, index, isActive, onClick, total }: {
  item: VestmentItem; index: number; isActive: boolean;
  onClick: () => void; total: number;
}) {
  return (
    <div onClick={onClick} style={{
      display: "flex", alignItems: "flex-start", gap: 14,
      cursor: "pointer", padding: "10px 0", transition: "all 0.3s ease"
    }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 28 }}>
        <div style={{
          width: 28, height: 28, borderRadius: "50%",
          background: isActive ? "#C9A84C22" : "transparent",
          border: `1.5px solid ${isActive ? "#C9A84C" : "#C9A84C44"}`,
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.3s ease"
        }}>
          <span style={{
            color: isActive ? "#C9A84C" : "#C9A84C66", fontSize: 11,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: isActive ? 600 : 400
          }}>{index + 1}</span>
        </div>
        {index < total - 1 && (
          <div style={{
            width: 1, height: isActive ? 40 : 20,
            background: "linear-gradient(to bottom, #C9A84C44, transparent)",
            transition: "height 0.3s ease"
          }} />
        )}
      </div>

      <div style={{ flex: 1, paddingBottom: 4 }}>
        <div style={{
          fontSize: 13, fontWeight: 500,
          color: isActive ? "#F5E6C8" : "#F5E6C8aa",
          letterSpacing: "0.04em", transition: "color 0.3s ease"
        }}>
          {item.name}
        </div>
        <div style={{ fontSize: 11, color: "#C9A84C77", fontStyle: "italic", marginTop: 2 }}>
          {item.what}
        </div>
        {isActive && (
          <div style={{
            fontSize: 13, color: "#F5E6C8bb", marginTop: 8,
            lineHeight: 1.6, animation: "fadeSlide 0.4s ease"
          }}>
            {item.release}
          </div>
        )}
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false, onClick }: {
  icon: string; label: string; active?: boolean; onClick?: () => void;
}) {
  return (
    <button onClick={onClick} style={{
      background: active ? "#C9A84C18" : "transparent",
      border: "none", display: "flex", flexDirection: "column",
      alignItems: "center", gap: 4, padding: "8px 12px",
      cursor: "pointer", borderRadius: 12, minWidth: 56
    }}>
      <span style={{ fontSize: 18, opacity: active ? 1 : 0.5 }}>{icon}</span>
      <span style={{
        color: active ? "#C9A84C" : "#F5E6C855", fontSize: 9,
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        letterSpacing: "0.1em", textTransform: "uppercase"
      }}>{label}</span>
    </button>
  );
}

// ═══════════════════════════════════════════════════════════
// MAIN GATE COMPONENT
// ═══════════════════════════════════════════════════════════

export default function Gate() {
  const [activeVestment, setActiveVestment] = useState(0);
  const [gateOpened, setGateOpened] = useState(false);
  const [entered, setEntered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(400);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) setWidth(containerRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setGateOpened(true), 600);
    return () => clearTimeout(t);
  }, []);

  const isMobile = width < 480;

  const handleEnterGate = () => {
    setEntered(true);
    // window.open("https://discord.gg/YOUR_INVITE_LINK", "_blank");
    setTimeout(() => setEntered(false), 3000);
  };

  return (
    <div ref={containerRef} style={{
      minHeight: "100%",
      background: "linear-gradient(180deg, #060810 0%, #0a1020 15%, #0d1b2a 40%, #0f1f35 60%, #0d1b2a 80%, #060810 100%)",
      color: "#F5E6C8",
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      position: "relative", overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&display=swap');
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes brickReveal { from { opacity: 0; transform: scaleX(0); } to { opacity: 1; transform: scaleX(1); } }
        @keyframes gateGlow {
          0% { box-shadow: 0 0 30px #C9A84C08, inset 0 0 30px #C9A84C05; }
          50% { box-shadow: 0 0 50px #C9A84C12, inset 0 0 50px #C9A84C08; }
          100% { box-shadow: 0 0 30px #C9A84C08, inset 0 0 30px #C9A84C05; }
        }
        @keyframes gateOpen {
          from { clip-path: inset(0 50% 0 50%); opacity: 0; }
          to { clip-path: inset(0 0% 0 0%); opacity: 1; }
        }
        @keyframes starPulse {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        @keyframes breathe {
          0%, 100% { opacity: 0.12; }
          50% { opacity: 0.3; }
        }
        @keyframes portalShimmer {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        @keyframes lionStride {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(3px); }
        }
      `}</style>

      {/* ─── Star field ─── */}
      {Array.from({ length: 50 }, (_, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${(i * 41 + 17) % 100}%`,
          top: `${(i * 29 + 11) % 100}%`,
          width: i % 5 === 0 ? 2 : 1,
          height: i % 5 === 0 ? 2 : 1,
          borderRadius: "50%", background: "#F5E6C8",
          opacity: 0.1 + (i % 3) * 0.08,
          animation: `breathe ${3 + i % 5}s ease-in-out infinite`,
          animationDelay: `${i * 0.2}s`,
          pointerEvents: "none"
        }} />
      ))}

      {/* ═══ GATE ARCHITECTURE ═══ */}
      <div style={{
        position: "relative", padding: "40px 0 0",
        display: "flex", flexDirection: "column", alignItems: "center", zIndex: 2
      }}>
        {/* Top decorative border */}
        <div style={{
          width: "85%", display: "flex", flexDirection: "column",
          alignItems: "center", gap: 3, marginBottom: 8, animation: "fadeIn 1s ease"
        }}>
          {[0.2, 0.35, 0.5].map((op, i) => (
            <div key={i} style={{
              height: 2, width: `${70 + i * 12}%`,
              background: `linear-gradient(90deg, transparent, #C9A84C${Math.round(op * 255).toString(16).padStart(2, '0')}, transparent)`,
              borderRadius: 1
            }} />
          ))}
        </div>

        {/* Rosette border */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 16,
          marginBottom: 12, animation: "fadeIn 1.2s ease"
        }}>
          <Rosette size={16} opacity={0.25} />
          <Rosette size={16} opacity={0.35} />
          <Rosette size={20} opacity={0.5} />
          <Rosette size={16} opacity={0.35} />
          <Rosette size={16} opacity={0.25} />
        </div>

        {/* Gate title */}
        <div style={{ textAlign: "center", animation: "fadeUp 1s ease", marginBottom: 4 }}>
          <div style={{
            fontSize: 9, letterSpacing: "0.5em", textTransform: "uppercase",
            color: "#C9A84C66", marginBottom: 8
          }}>
            ✦ The Temple of Inanna's Light ✦
          </div>
          <h1 style={{
            fontSize: isMobile ? 28 : 34, fontWeight: 300,
            letterSpacing: "0.14em", margin: 0,
            color: "#F5E6C8", textShadow: "0 0 40px #C9A84C22"
          }}>
            The Gate of Ishtar
          </h1>
          <div style={{
            fontSize: 13, fontStyle: "italic", color: "#F5E6C866",
            marginTop: 6, letterSpacing: "0.08em"
          }}>
            The threshold between solitary practice and sacred community
          </div>
        </div>

        {/* Striding Lions */}
        <div style={{
          display: "flex", justifyContent: "center", alignItems: "center",
          gap: 20, margin: "16px 0 8px", animation: "fadeIn 1.5s ease"
        }}>
          <div style={{ animation: "lionStride 4s ease-in-out infinite" }}>
            <IshtarLion delay={0.5} />
          </div>
          <EightPointedStar size={22} color="#C9A84C" opacity={0.5} />
          <div style={{ animation: "lionStride 4s ease-in-out infinite reverse" }}>
            <IshtarLion flip delay={0.7} />
          </div>
        </div>

        {/* ═══ THE GATE PORTAL ═══ */}
        <div style={{
          position: "relative", width: "82%", maxWidth: 340,
          margin: "12px auto 0",
          animation: gateOpened ? "gateOpen 1.5s ease both" : "none"
        }}>
          <div style={{
            position: "relative", borderRadius: "50% 50% 4px 4px",
            overflow: "hidden", animation: "gateGlow 4s ease-in-out infinite",
            border: "1px solid #C9A84C22"
          }}>
            <div style={{
              background: "linear-gradient(180deg, #0a0e1a 0%, #0f1828 20%, #162040 40%, #1a2850 60%, #0f1828 80%, #0a0e1a 100%)",
              backgroundSize: "200% 200%",
              animation: "portalShimmer 8s ease-in-out infinite",
              padding: "40px 28px 32px", minHeight: 280,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", position: "relative"
            }}>
              {/* Inner archway lines */}
              {[0.92, 0.82, 0.72].map((scale, i) => (
                <div key={i} style={{
                  position: "absolute", top: `${6 + i * 5}%`,
                  left: `${(1 - scale) * 50}%`, width: `${scale * 100}%`,
                  height: `${scale * 90}%`, borderRadius: "50% 50% 0 0",
                  border: `1px solid #C9A84C${(8 + i * 4).toString(16)}`,
                  borderBottom: "none", pointerEvents: "none"
                }} />
              ))}

              <div style={{ animation: "starPulse 3s ease-in-out infinite", marginBottom: 20 }}>
                <EightPointedStar size={36} color="#C9A84C" opacity={0.7} />
              </div>

              <div style={{ textAlign: "center", position: "relative", zIndex: 2 }}>
                <div style={{
                  fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase",
                  color: "#C9A84C88", marginBottom: 12
                }}>
                  Community Awaits
                </div>
                <div style={{
                  fontSize: 15, fontStyle: "italic", color: "#F5E6C8bb",
                  lineHeight: 1.7, maxWidth: 240, margin: "0 auto"
                }}>
                  "From the Great Above she opened her ear to the Great Below."
                </div>
                <div style={{ fontSize: 11, color: "#F5E6C844", marginTop: 8, fontStyle: "italic" }}>
                  Now open yours to the voices within.
                </div>
              </div>

              <button onClick={handleEnterGate} style={{
                marginTop: 24, padding: "14px 40px",
                background: entered
                  ? "linear-gradient(135deg, #C9A84C44, #C9A84C22)"
                  : "linear-gradient(135deg, #C9A84C22, #C9A84C11)",
                border: `1.5px solid ${entered ? "#C9A84C88" : "#C9A84C55"}`,
                borderRadius: 28, cursor: "pointer",
                transition: "all 0.4s ease", position: "relative", overflow: "hidden"
              }}>
                {entered && (
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "radial-gradient(circle, #C9A84C33, transparent 70%)",
                    animation: "fadeIn 0.3s ease"
                  }} />
                )}
                <span style={{
                  color: entered ? "#F5E6C8" : "#C9A84C", fontSize: 13,
                  fontFamily: "'Cormorant Garamond', Georgia, serif",
                  letterSpacing: "0.25em", textTransform: "uppercase",
                  fontWeight: 500, position: "relative", zIndex: 2
                }}>
                  {entered ? "✦ Gate Opening… ✦" : "Enter the Gate"}
                </span>
              </button>

              <div style={{ marginTop: 12, fontSize: 10, color: "#F5E6C833", letterSpacing: "0.1em" }}>
                Opens in Discord · Free to join
              </div>
            </div>
          </div>

          {/* Gate base stones */}
          <div style={{ display: "flex", justifyContent: "center", gap: 2, marginTop: 4 }}>
            {Array.from({ length: 7 }, (_, i) => (
              <div key={i} style={{
                width: `${12 + Math.sin(i) * 3}%`, height: 4,
                background: `linear-gradient(to bottom, #C9A84C${(20 + i * 3).toString(16).padStart(2, '0')}, transparent)`,
                borderRadius: "0 0 2px 2px"
              }} />
            ))}
          </div>
        </div>

        {/* Lower rosettes */}
        <div style={{
          display: "flex", justifyContent: "center", gap: 30,
          margin: "12px 0", opacity: 0.3, animation: "fadeIn 2s ease"
        }}>
          <Rosette size={14} opacity={0.4} />
          <Rosette size={14} opacity={0.5} />
          <Rosette size={14} opacity={0.4} />
        </div>
      </div>

      {/* ═══ THE SEVEN VESTMENTS ═══ */}
      <div style={{ padding: "16px 28px 0", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #C9A84C22)" }} />
          <span style={{
            fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A84C66"
          }}>The Seven Vestments</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, #C9A84C22)" }} />
        </div>

        <div style={{
          fontSize: 12, color: "#F5E6C866", textAlign: "center",
          fontStyle: "italic", lineHeight: 1.7, marginBottom: 18, padding: "0 12px"
        }}>
          At each of the seven gates of the Underworld, Inanna surrendered a vestment of power.
          As you prepare to cross this threshold, consider what you might set aside.
        </div>

        {SEVEN_VESTMENTS.map((v, i) => (
          <VestmentStep key={i} item={v} index={i} total={SEVEN_VESTMENTS.length}
            isActive={activeVestment === i}
            onClick={() => setActiveVestment(activeVestment === i ? -1 : i)} />
        ))}
      </div>

      {/* ═══ WHAT TO EXPECT ═══ */}
      <div style={{ padding: "28px 24px 0", position: "relative", zIndex: 2 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to right, transparent, #C9A84C22)" }} />
          <span style={{
            fontSize: 10, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9A84C66"
          }}>What Awaits Within</span>
          <div style={{ flex: 1, height: 1, background: "linear-gradient(to left, transparent, #C9A84C22)" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {EXPECTATIONS.map((item, i) => (
            <div key={i} style={{
              background: "linear-gradient(135deg, #F5E6C808, #F5E6C804)",
              border: "1px solid #F5E6C80D", borderRadius: 14, padding: "18px 16px",
              animation: `fadeUp 0.6s ease ${0.8 + i * 0.15}s both`
            }}>
              <span style={{ fontSize: 22 }}>{item.icon}</span>
              <div style={{
                fontSize: 13, fontWeight: 500, color: "#F5E6C8cc", marginTop: 8, letterSpacing: "0.03em"
              }}>{item.title}</div>
              <div style={{
                fontSize: 11, color: "#F5E6C866", marginTop: 6, lineHeight: 1.6
              }}>{item.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ TESTIMONIAL ═══ */}
      <div style={{
        margin: "28px 24px 0", padding: "20px 22px",
        background: "#C9A84C08", borderLeft: "2px solid #C9A84C33",
        borderRadius: "0 12px 12px 0", position: "relative", zIndex: 2
      }}>
        <div style={{ fontSize: 14, fontStyle: "italic", color: "#F5E6C8bb", lineHeight: 1.8 }}>
          "You are not joining a platform. You are crossing a threshold into a living tradition
          that has called seekers home for five thousand years. We are waiting for you
          on the other side."
        </div>
        <div style={{ fontSize: 11, color: "#C9A84C88", marginTop: 10, textAlign: "right" }}>
          — The Clergy of the Temple
        </div>
      </div>

      {/* ═══ FINAL CTA ═══ */}
      <div style={{ textAlign: "center", padding: "32px 24px", position: "relative", zIndex: 2 }}>
        <button onClick={handleEnterGate} style={{
          padding: "16px 48px",
          background: entered
            ? "linear-gradient(135deg, #C9A84C44, #C9A84C22)"
            : "linear-gradient(135deg, #C9A84C18, #C9A84C0D)",
          border: "1.5px solid #C9A84C44", borderRadius: 28,
          cursor: "pointer", transition: "all 0.4s ease", marginBottom: 12
        }}>
          <span style={{
            color: "#C9A84C", fontSize: 14,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            letterSpacing: "0.2em", textTransform: "uppercase", fontWeight: 500
          }}>
            {entered ? "✦ Opening the Gate…" : "✦ Enter the Gate of Ishtar ✦"}
          </span>
        </button>

        <div style={{ fontSize: 11, color: "#F5E6C844", marginBottom: 4 }}>
          Free to join · All seekers welcome
        </div>
        <div style={{ fontSize: 10, color: "#F5E6C822", fontStyle: "italic" }}>
          The Gate never closes. Come when you are ready.
        </div>
      </div>

      {/* ─── Footer blessing ─── */}
      <div style={{ textAlign: "center", padding: "8px 24px 16px", position: "relative", zIndex: 2 }}>
        <div style={{ color: "#F5E6C818", fontSize: 10, letterSpacing: "0.2em", fontStyle: "italic" }}>
          Inanna-zami
        </div>
      </div>

      {/* ─── Bottom Navigation (inline) ─── */}
      <div style={{
        borderTop: "1px solid #C9A84C11",
        background: "linear-gradient(to top, #060810 60%, #060810cc 80%, transparent)",
        padding: "16px 12px",
        display: "flex", justifyContent: "space-around", alignItems: "center",
        position: "relative", zIndex: 10
      }}>
        <NavItem icon="✦" label="Sanctuary" />
        <NavItem icon="📜" label="Teachings" />
        <NavItem icon="☽" label="Calendar" />
        <NavItem icon="🕊️" label="Community" active />
        <NavItem icon="☄️" label="Offerings" />
      </div>
    </div>
  );
}
