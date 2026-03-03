import { useState, useEffect, useRef } from "react";

const MONTHS = [
  {
    num: 1,
    akkadian: "Nisannu",
    sumerian: "Barag-zag-gar",
    approx: "Mar – Apr",
    season: "Spring Equinox",
    theme: "Sacred New Year",
    mythCycle: "Inanna Enthroned",
    mythDesc: "The Queen of Heaven stands in full radiance. The Sacred Marriage (Hieros Gamos) unites heaven and earth. Inanna bestows kingship and fertility upon the land.",
    festivals: [
      "Akitu (New Year Festival, 12 days)",
      "Sacred Marriage rite",
      "King's humiliation & renewal",
      "Shu-ila prayers at full moon"
    ],
    practices: "Light all lamps. Recite hymns to Inanna as Queen. Set intentions for the sacred year. Offer first fruits of barley.",
    lunarNote: "Full moon of Nisannu falls on the spring equinox — day and night in perfect balance.",
    color: "#C9A84C"
  },
  {
    num: 2,
    akkadian: "Ayaru",
    sumerian: "Gu₄-si-sá",
    approx: "Apr – May",
    season: "Late Spring",
    theme: "Strength & Cultivation",
    mythCycle: "Inanna's Gifts",
    mythDesc: "Inanna journeys to Eridu and receives the ME — the divine powers of civilization — from Enki. She carries them triumphantly back to Uruk, blessing the earth with abundance.",
    festivals: [
      "Festival of Ninurta (defender of spring waters)",
      "Athletic competitions",
      "Shu-ila prayers at full moon"
    ],
    practices: "Tend gardens and growing things. Study a craft or skill in honor of the ME. Make offerings of water and grain.",
    lunarNote: "The flood recedes and wet earth is ready for cultivation — Ninurta's victory over Asag.",
    color: "#8DB580"
  },
  {
    num: 3,
    akkadian: "Simanu",
    sumerian: "Sig₄-a",
    approx: "May – Jun",
    season: "Early Summer",
    theme: "Love & Evening Star",
    mythCycle: "Venus as Evening Star",
    mythDesc: "Inanna shines as the brilliant Evening Star over the western horizon. She is the goddess of desire, ecstasy, and the liminal dusk — the threshold between day and night.",
    festivals: [
      "Love poetry recitations",
      "Offerings at twilight",
      "Shu-ila prayers at full moon"
    ],
    practices: "Watch for Venus in the evening sky. Read Sumerian love poetry. Anoint yourself with fragrant oil. Honor desire as sacred.",
    lunarNote: "Long days of light. Venus hangs radiant in the west after sunset.",
    color: "#D4A0A0"
  },
  {
    num: 4,
    akkadian: "Du'ūzu",
    sumerian: "Šu-numun",
    approx: "Jun – Jul",
    season: "Summer Solstice",
    theme: "The Mourning of Dumuzi",
    mythCycle: "The Descent Begins",
    mythDesc: "Inanna fixes upon Dumuzi the eye of death. The shepherd-king is seized by the galla-demons. Three days of lamentation mark the moon's disappearance. The land begins to wither.",
    festivals: [
      "Three-day lamentation for Dumuzi (dark moon)",
      "Weeping rites at the gate",
      "Summer solstice observance"
    ],
    practices: "Sit with grief. Light no celebratory fires. Chant lamentation hymns. Reflect on what must be surrendered.",
    lunarNote: "At month's end, when the moon vanishes, the three-day lamentation begins — Dumuzi goes below.",
    color: "#6B4C3B"
  },
  {
    num: 5,
    akkadian: "Abu",
    sumerian: "Izi-izi-gar",
    approx: "Jul – Aug",
    season: "High Summer",
    theme: "The Feast of Ghosts",
    mythCycle: "In the Great Below",
    mythDesc: "Inanna hangs upon the hook in Ereshkigal's realm — a corpse. The world above stills. No bull mounts the cow, no man approaches the maiden. All eros ceases. The ancestors walk close.",
    festivals: [
      "Feast of Abu (Feast of Ghosts)",
      "Hunt of Ishtar and Anat",
      "Feast of Dumuzi (1st–3rd)",
      "Sizkur-Gula offerings"
    ],
    practices: "Honor the dead. Prepare a kispum meal for ancestors. Sit in silence and heat. Contemplate what is suspended, what awaits resurrection.",
    lunarNote: "The hottest month. Fires burn for the spirits. The veil between worlds thins in the scorching air.",
    color: "#8B4513"
  },
  {
    num: 6,
    akkadian: "Ulūlu",
    sumerian: "Kin-dInanna",
    approx: "Aug – Sep",
    season: "Late Summer",
    theme: "Purification of Inanna",
    mythCycle: "Ereshkigal's Grief",
    mythDesc: "Enki fashions the kurgarra and the galatur from the dirt beneath his fingernails. They descend, bearing the food and water of life. They witness Ereshkigal's suffering and mirror her pain with compassion.",
    festivals: [
      "Feast of Kin-Inanna (purification of Ishtar)",
      "Akitu of Ishtar of Arbela",
      "Honor historical en-priestesses",
      "Sizkur-Gula offerings"
    ],
    practices: "Practice radical compassion. Sit with another's suffering without trying to fix it. Purify your altar and sacred space. Offer lapis lazuli or blue stones.",
    lunarNote: "The Sumerian name itself — Kin-dInanna — means 'Task of Inanna.' This is her month of purification.",
    color: "#4A6FA5"
  },
  {
    num: 7,
    akkadian: "Tašrītu",
    sumerian: "Du₆-kù",
    approx: "Sep – Oct",
    season: "Autumn Equinox",
    theme: "The Return",
    mythCycle: "Ascending the Seven Gates",
    mythDesc: "Sixty drops of the water of life are sprinkled upon Inanna's corpse. She rises. Gate by gate she ascends, and at each gate her vestments are restored — her crown, her lapis beads, her breastplate, her robe of power.",
    festivals: [
      "Autumn Akitu Festival",
      "Equinox observance",
      "Shu-ila prayers at full moon"
    ],
    practices: "Reclaim what was surrendered. Dress in your finest. Adorn yourself with intention. Celebrate resurrection and the return of power.",
    lunarNote: "The second equinox — balance returns. The year turns toward darkness, but Inanna has returned in glory.",
    color: "#C9A84C"
  },
  {
    num: 8,
    akkadian: "Araḫsamna",
    sumerian: "Apin-du₈-a",
    approx: "Oct – Nov",
    season: "Early Autumn",
    theme: "Judgment & Ancestors",
    mythCycle: "The Galla-Demons' Demand",
    mythDesc: "The Annuna decree: none rise from the underworld unmarked. The galla-demons follow Inanna, seeking a substitute. She spares Ninshubur, spares Shara, spares Lulal — but Dumuzi, who did not mourn, is given over.",
    festivals: [
      "Kispum ancestral rites (dark moon)",
      "Memorial feasts for departed loved ones",
      "Lamentation hymns at first quarter"
    ],
    practices: "Take account of loyalties. Who mourned for you when you were in the underworld? Honor the faithful. Release the disloyal with clarity, not malice.",
    lunarNote: "The plowing month. Seeds go into dark earth. The dead are honored as the world darkens.",
    color: "#7B6B5D"
  },
  {
    num: 9,
    akkadian: "Kislīmu",
    sumerian: "Gan-gan-è",
    approx: "Nov – Dec",
    season: "Late Autumn",
    theme: "Lamentations",
    mythCycle: "Geshtinanna's Sacrifice",
    mythDesc: "Dumuzi's sister Geshtinanna offers herself to take his place for half the year. The decree is set: six months above, six months below. The balance of grief and love is established forever.",
    festivals: [
      "Lamentation hymns at first quarter moon",
      "Sizkur-Gula offerings at full moon",
      "Kispum ancestral rites"
    ],
    practices: "Contemplate sacrifice freely given. Read the lamentations. Light a candle for those who carry burdens on your behalf. Practice gratitude for unseen devotion.",
    lunarNote: "Cold approaches. The fields rest. Lamentation hymns echo through the darkening days.",
    color: "#5D5D7B"
  },
  {
    num: 10,
    akkadian: "Ṭebētu",
    sumerian: "Ab-ba-è",
    approx: "Dec – Jan",
    season: "Winter Solstice",
    theme: "Awakening of Ishtar",
    mythCycle: "The Dark Night & Fire",
    mythDesc: "At the deepest darkness, Ishtar awakens. The Fire Festival of Uruk blazes against the longest night. Venus, invisible for weeks, reappears as the Morning Star — reborn in the east.",
    festivals: [
      "Babylonian Winter Solstice",
      "Awakening of Ishtar",
      "Fire Festival of Uruk",
      "Hunt of Ishtar",
      "Nabru-divinations"
    ],
    practices: "Build a fire or light many candles. Stay awake through the longest night if you can. Watch for Venus as the Morning Star at dawn. Perform divination for the coming year.",
    lunarNote: "The solstice. Ishtar awakens. The fire burns against the dark. Venus rises in the east.",
    color: "#9B3B3B"
  },
  {
    num: 11,
    akkadian: "Šabāṭu",
    sumerian: "Zíz-a",
    approx: "Jan – Feb",
    season: "Deep Winter",
    theme: "Purification & Emmer",
    mythCycle: "Morning Star Rising",
    mythDesc: "Inanna blazes as the Morning Star, climbing higher each dawn. She is the warrior goddess now — fierce, purified, burning bright in the cold sky. The world is cleansed by winter's austerity.",
    festivals: [
      "Brazier Festival",
      "Sizkur-Gula offerings",
      "Nabru-divinations",
      "Shu-ila prayers"
    ],
    practices: "Purify and cleanse — body, home, altar. Fast if you are able. Rise before dawn to greet Venus. Offer emmer wheat or barley.",
    lunarNote: "Šabāṭu — cognate with 'Sabbath' and the Sapattum, the sacred rest of the full moon.",
    color: "#4A7B8C"
  },
  {
    num: 12,
    akkadian: "Addaru",
    sumerian: "Še-gur₁₀-ku₅",
    approx: "Feb – Mar",
    season: "Late Winter",
    theme: "Endings & Preparation",
    mythCycle: "The Threshold",
    mythDesc: "The sacred year draws to its close. Inanna stands at the threshold between what was and what will be. The barley ripens. The cycle prepares to turn. Everything is ending. Everything is about to begin.",
    festivals: [
      "Buru-mash harvest feast at full moon",
      "Shu-ila prayers",
      "Kispum ancestral rites at dark moon",
      "Preparation for Akitu"
    ],
    practices: "Complete unfinished work. Settle debts — material and spiritual. Prepare offerings for the New Year. Reflect on the full cycle of death and rebirth you have traveled.",
    lunarNote: "The last month. When the calendar slips from the seasons, Addaru II is intercalated to restore harmony.",
    color: "#6B8C6B"
  },
  {
    num: 13,
    akkadian: "Addaru II",
    sumerian: "Dirig",
    approx: "Intercalary",
    season: "Between Years",
    theme: "Restoration of Harmony",
    mythCycle: "Outside of Time",
    mythDesc: "The intercalary month exists outside the regular sacred cycle — a gift of additional time when heaven and earth have drifted apart. It is liminal space, belonging to no fixed season, sacred precisely because it restores balance.",
    festivals: [
      "No fixed festivals — a month of personal devotion",
      "Additional kispum rites if desired",
      "Contemplative practice"
    ],
    practices: "Use this time for deep personal work. This month has no liturgical obligations — it is pure grace. Meditate, create, rest. Let the world realign.",
    lunarNote: "Inserted 6 times in the 19-year Metonic cycle (years 3, 6, 8, 11, 14, 19) to keep the lunar and solar calendars in harmony.",
    color: "#8B7BAA"
  }
];

const LUNAR_PHASES = [
  { name: "New Moon", icon: "🌑", day: 1, desc: "Month begins — first visible crescent at sunset" },
  { name: "Waxing Crescent", icon: "🌒", day: 4, desc: "Growth, intention-setting" },
  { name: "First Quarter", icon: "🌓", day: 7, desc: "Lamentation hymns, reflection" },
  { name: "Waxing Gibbous", icon: "🌔", day: 11, desc: "Building toward fullness" },
  { name: "Full Moon (Sapattum)", icon: "🌕", day: 15, desc: "Šapattum — sacred rest, Sizkur-Gula offerings" },
  { name: "Waning Gibbous", icon: "🌖", day: 19, desc: "Release, gratitude" },
  { name: "Last Quarter", icon: "🌗", day: 22, desc: "Turning inward" },
  { name: "Waning Crescent", icon: "🌘", day: 26, desc: "Kispum rites — honoring ancestors" },
  { name: "Dark Moon", icon: "⚫", day: 29, desc: "Three days of darkness — the moon in the underworld" }
];

function StarField({ count = 60 }: { count?: number }) {
  const stars = useRef(
    Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      delay: Math.random() * 4
    }))
  ).current;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {stars.map((s, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            borderRadius: "50%",
            background: "#F5E6C8",
            opacity: s.opacity,
            animation: `twinkle ${2 + s.delay}s ease-in-out infinite alternate`,
            animationDelay: `${s.delay}s`
          }}
        />
      ))}
    </div>
  );
}

type Month = typeof MONTHS[number];

function WheelSegment({ month, index, total, isSelected, onClick, radius }: {
  month: Month;
  index: number;
  total: number;
  isSelected: boolean;
  onClick: () => void;
  radius: number;
}) {
  const angle = (index / total) * 360 - 90;
  const segAngle = 360 / total;
  const midAngle = angle + segAngle / 2;
  const midRad = (midAngle * Math.PI) / 180;

  const labelR = radius * 0.72;
  const lx = Math.cos(midRad) * labelR;
  const ly = Math.sin(midRad) * labelR;

  const numR = radius * 0.92;
  const nx = Math.cos(midRad) * numR;
  const ny = Math.sin(midRad) * numR;

  const innerR = radius * 0.38;
  const outerR = radius * 0.98;

  const a1 = (angle * Math.PI) / 180;
  const a2 = ((angle + segAngle) * Math.PI) / 180;

  const x1o = Math.cos(a1) * outerR;
  const y1o = Math.sin(a1) * outerR;
  const x2o = Math.cos(a2) * outerR;
  const y2o = Math.sin(a2) * outerR;
  const x1i = Math.cos(a1) * innerR;
  const y1i = Math.sin(a1) * innerR;
  const x2i = Math.cos(a2) * innerR;
  const y2i = Math.sin(a2) * innerR;

  const largeArc = segAngle > 180 ? 1 : 0;
  const path = `M ${x1i} ${y1i} L ${x1o} ${y1o} A ${outerR} ${outerR} 0 ${largeArc} 1 ${x2o} ${y2o} L ${x2i} ${y2i} A ${innerR} ${innerR} 0 ${largeArc} 0 ${x1i} ${y1i}`;

  const textRotation = midAngle > 90 && midAngle < 270 ? midAngle + 180 : midAngle;

  return (
    <g onClick={onClick} style={{ cursor: "pointer" }}>
      <path
        d={path}
        fill={isSelected ? month.color : `${month.color}55`}
        stroke={isSelected ? "#F5E6C8" : "#F5E6C833"}
        strokeWidth={isSelected ? 2 : 0.5}
        style={{
          transition: "all 0.4s ease",
          filter: isSelected ? "brightness(1.3) drop-shadow(0 0 8px rgba(245,230,200,0.3))" : "none"
        }}
      />
      <text
        x={lx}
        y={ly}
        textAnchor="middle"
        dominantBaseline="central"
        fill={isSelected ? "#1a1424" : "#F5E6C8"}
        fontSize={radius < 200 ? 7 : 9}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        fontWeight={isSelected ? 700 : 400}
        transform={`rotate(${textRotation}, ${lx}, ${ly})`}
        style={{ transition: "all 0.3s ease", letterSpacing: "0.05em" }}
      >
        {month.akkadian}
      </text>
      <text
        x={nx}
        y={ny}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#F5E6C8"
        fontSize={radius < 200 ? 6 : 7}
        fontFamily="'Cormorant Garamond', Georgia, serif"
        opacity={0.6}
        transform={`rotate(${textRotation}, ${nx}, ${ny})`}
      >
        {month.num <= 12 ? month.approx : "✧"}
      </text>
    </g>
  );
}

function EightPointedStar({ cx, cy, r, fill = "#C9A84C", opacity = 1 }: {
  cx: number; cy: number; r: number; fill?: string; opacity?: number;
}) {
  const points: string[] = [];
  for (let i = 0; i < 8; i++) {
    const angle = (i * 45 - 90) * (Math.PI / 180);
    const outerX = cx + Math.cos(angle) * r;
    const outerY = cy + Math.sin(angle) * r;
    points.push(`${outerX},${outerY}`);
    const innerAngle = ((i * 45 + 22.5) - 90) * (Math.PI / 180);
    const innerX = cx + Math.cos(innerAngle) * (r * 0.38);
    const innerY = cy + Math.sin(innerAngle) * (r * 0.38);
    points.push(`${innerX},${innerY}`);
  }
  return <polygon points={points.join(" ")} fill={fill} opacity={opacity} />;
}

function MonthDetail({ month, onClose }: { month: Month; onClose: () => void }) {
  return (
    <div style={{
      background: "linear-gradient(135deg, #1a1424ee 0%, #0d1b2aee 100%)",
      border: "1px solid #C9A84C44",
      borderRadius: 12,
      padding: "28px 32px",
      maxWidth: 600,
      margin: "0 auto",
      position: "relative",
      backdropFilter: "blur(12px)"
    }}>
      <button
        onClick={onClose}
        style={{
          position: "absolute", top: 12, right: 16,
          background: "none", border: "none", color: "#F5E6C8",
          fontSize: 22, cursor: "pointer", opacity: 0.7
        }}
      >×</button>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
        <span style={{
          background: month.color,
          width: 10, height: 10, borderRadius: "50%", display: "inline-block",
          boxShadow: `0 0 8px ${month.color}`
        }} />
        <span style={{
          color: "#F5E6C877", fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase"
        }}>
          Month {month.num} · {month.approx}
        </span>
      </div>

      <h2 style={{
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        color: "#F5E6C8", fontSize: 32, fontWeight: 300,
        margin: "0 0 2px 0", letterSpacing: "0.04em"
      }}>
        {month.akkadian}
      </h2>
      <div style={{
        color: "#F5E6C877", fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontSize: 14, marginBottom: 20, fontStyle: "italic"
      }}>
        Sumerian: {month.sumerian} · {month.season}
      </div>

      <div style={{
        background: `${month.color}15`,
        borderLeft: `3px solid ${month.color}88`,
        padding: "14px 18px",
        borderRadius: "0 8px 8px 0",
        marginBottom: 20
      }}>
        <div style={{
          color: month.color, fontSize: 11,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.2em", textTransform: "uppercase",
          marginBottom: 6
        }}>
          ✦ {month.mythCycle}
        </div>
        <div style={{
          color: "#F5E6C8cc", fontSize: 14,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          lineHeight: 1.7
        }}>
          {month.mythDesc}
        </div>
      </div>

      <div style={{ marginBottom: 18 }}>
        <div style={{
          color: "#C9A84C", fontSize: 11,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.2em", textTransform: "uppercase",
          marginBottom: 8
        }}>Festivals & Observances</div>
        {month.festivals.map((f, i) => (
          <div key={i} style={{
            color: "#F5E6C8bb", fontSize: 13,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            padding: "3px 0 3px 16px",
            position: "relative"
          }}>
            <span style={{
              position: "absolute", left: 0, top: 5,
              color: month.color, fontSize: 8
            }}>✦</span>
            {f}
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 18 }}>
        <div style={{
          color: "#C9A84C", fontSize: 11,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.2em", textTransform: "uppercase",
          marginBottom: 8
        }}>Devotional Practice</div>
        <div style={{
          color: "#F5E6C8bb", fontSize: 13,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          lineHeight: 1.7
        }}>{month.practices}</div>
      </div>

      <div style={{
        background: "#F5E6C808",
        borderRadius: 8,
        padding: "12px 16px"
      }}>
        <div style={{
          color: "#F5E6C855", fontSize: 11,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 4
        }}>☽ Lunar Note</div>
        <div style={{
          color: "#F5E6C899", fontSize: 13,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic", lineHeight: 1.6
        }}>{month.lunarNote}</div>
      </div>
    </div>
  );
}

function LunarPhaseBar() {
  return (
    <div style={{
      display: "flex", justifyContent: "center",
      gap: 6, flexWrap: "wrap", padding: "16px 0"
    }}>
      {LUNAR_PHASES.map((p, i) => (
        <div key={i} style={{
          display: "flex", flexDirection: "column",
          alignItems: "center", gap: 4, minWidth: 64
        }}>
          <span style={{ fontSize: 20 }}>{p.icon}</span>
          <span style={{
            color: "#F5E6C8", fontSize: 9,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            textAlign: "center", lineHeight: 1.3,
            letterSpacing: "0.05em"
          }}>{p.name}</span>
          <span style={{
            color: "#F5E6C855", fontSize: 8,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            textAlign: "center", maxWidth: 70
          }}>Day {p.day}</span>
        </div>
      ))}
    </div>
  );
}

export default function Calendar() {
  const [selected, setSelected] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState("wheel");
  const [containerWidth, setContainerWidth] = useState(600);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.offsetWidth);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const wheelSize = Math.min(containerWidth - 40, 560);
  const radius = wheelSize / 2;

  return (
    <div
      ref={containerRef}
      style={{
        minHeight: "100%",
        background: "linear-gradient(160deg, #0d0a14 0%, #0d1b2a 40%, #1a1424 100%)",
        color: "#F5E6C8",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        position: "relative",
        overflow: "hidden"
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&display=swap');
        @keyframes twinkle {
          0% { opacity: 0.15; }
          100% { opacity: 0.7; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <StarField />

      <div style={{ position: "relative", zIndex: 1, padding: "32px 20px 40px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{
            color: "#C9A84C",
            fontSize: 11,
            letterSpacing: "0.35em",
            textTransform: "uppercase",
            marginBottom: 8,
            opacity: 0.7
          }}>
            ✦ A Liturgical Calendar of ✦
          </div>
          <h1 style={{
            fontSize: containerWidth < 500 ? 28 : 40,
            fontWeight: 300,
            margin: "0 0 4px 0",
            letterSpacing: "0.08em",
            background: "linear-gradient(135deg, #F5E6C8, #C9A84C)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            The Sacred Year of Inanna
          </h1>
          <div style={{
            color: "#F5E6C866",
            fontSize: 14,
            fontStyle: "italic",
            letterSpacing: "0.1em"
          }}>
            Thirteen Lunations · From Nisannu to Addaru
          </div>
        </div>

        {/* View Toggle */}
        <div style={{
          display: "flex", justifyContent: "center",
          gap: 8, margin: "20px 0 16px"
        }}>
          {["wheel", "list"].map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                background: viewMode === mode ? "#C9A84C22" : "transparent",
                border: `1px solid ${viewMode === mode ? "#C9A84C55" : "#F5E6C822"}`,
                color: viewMode === mode ? "#C9A84C" : "#F5E6C866",
                padding: "6px 18px",
                borderRadius: 20,
                cursor: "pointer",
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: 13,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                transition: "all 0.3s ease"
              }}
            >
              {mode === "wheel" ? "☽ Wheel" : "☰ Months"}
            </button>
          ))}
        </div>

        {viewMode === "wheel" ? (
          <>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <svg
                width={wheelSize}
                height={wheelSize}
                viewBox={`${-radius} ${-radius} ${wheelSize} ${wheelSize}`}
                style={{ overflow: "visible" }}
              >
                <circle cx={0} cy={0} r={radius * 0.99} fill="none" stroke="#C9A84C22" strokeWidth={1} />
                <circle cx={0} cy={0} r={radius * 0.37} fill="none" stroke="#C9A84C22" strokeWidth={1} />

                {MONTHS.map((m, i) => (
                  <WheelSegment
                    key={m.num}
                    month={m}
                    index={i}
                    total={MONTHS.length}
                    isSelected={selected === i}
                    onClick={() => setSelected(selected === i ? null : i)}
                    radius={radius}
                  />
                ))}

                <circle cx={0} cy={0} r={radius * 0.34} fill="#0d0a14" />
                <circle cx={0} cy={0} r={radius * 0.34} fill="url(#centerGlow)" />
                <EightPointedStar cx={0} cy={0} r={radius * 0.12} fill="#C9A84C" opacity={0.8} />
                <text x={0} y={radius * 0.2} textAnchor="middle" fill="#F5E6C8"
                  fontSize={radius < 200 ? 7 : 9}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.15em" opacity={0.6}>
                  INANNA
                </text>
                <text x={0} y={radius * 0.2 + (radius < 200 ? 10 : 13)} textAnchor="middle"
                  fill="#F5E6C8" fontSize={radius < 200 ? 5 : 6}
                  fontFamily="'Cormorant Garamond', Georgia, serif"
                  letterSpacing="0.2em" opacity={0.4}>
                  QUEEN OF HEAVEN
                </text>

                <defs>
                  <radialGradient id="centerGlow">
                    <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
                  </radialGradient>
                </defs>
              </svg>
            </div>

            {selected === null && (
              <div style={{
                textAlign: "center", color: "#F5E6C844", fontSize: 13,
                fontStyle: "italic", marginBottom: 16, animation: "fadeIn 0.5s ease"
              }}>
                Select a month on the wheel to explore its mysteries
              </div>
            )}

            {selected !== null && (
              <div style={{ animation: "fadeIn 0.4s ease" }}>
                <MonthDetail month={MONTHS[selected]} onClose={() => setSelected(null)} />
              </div>
            )}
          </>
        ) : (
          <div style={{ maxWidth: 640, margin: "0 auto" }}>
            {MONTHS.map((m, i) => (
              <div
                key={m.num}
                onClick={() => setSelected(selected === i ? null : i)}
                style={{
                  background: selected === i ? `${m.color}15` : "transparent",
                  border: `1px solid ${selected === i ? `${m.color}44` : "#F5E6C811"}`,
                  borderRadius: 10,
                  padding: "14px 20px",
                  marginBottom: 8,
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{
                      background: m.color, width: 8, height: 8, borderRadius: "50%",
                      display: "inline-block", boxShadow: `0 0 6px ${m.color}66`
                    }} />
                    <div>
                      <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: "0.04em" }}>{m.akkadian}</span>
                      <span style={{ color: "#F5E6C855", fontSize: 12, marginLeft: 10 }}>{m.approx}</span>
                    </div>
                  </div>
                  <span style={{ color: m.color, fontSize: 11, letterSpacing: "0.1em", opacity: 0.8 }}>
                    {m.mythCycle}
                  </span>
                </div>

                {selected === i && (
                  <div style={{ marginTop: 16, animation: "fadeIn 0.3s ease" }}>
                    <MonthDetail month={m} onClose={() => setSelected(null)} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Lunar Phase Reference */}
        <div style={{
          maxWidth: 640, margin: "32px auto 0",
          borderTop: "1px solid #C9A84C22", paddingTop: 20
        }}>
          <div style={{
            textAlign: "center", color: "#C9A84C", fontSize: 11,
            letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: 4
          }}>
            ☽ Monthly Lunar Observances ☾
          </div>
          <div style={{
            textAlign: "center", color: "#F5E6C844", fontSize: 12,
            fontStyle: "italic", marginBottom: 12
          }}>
            Each lunation follows the same sacred rhythm
          </div>
          <LunarPhaseBar />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
            {LUNAR_PHASES.filter(p => [1, 7, 15, 26, 29].includes(p.day)).map((p, i) => (
              <div key={i} style={{ background: "#F5E6C808", borderRadius: 8, padding: "8px 12px" }}>
                <span style={{ fontSize: 14, marginRight: 6 }}>{p.icon}</span>
                <span style={{ color: "#C9A84C", fontSize: 11, fontWeight: 600 }}>{p.name}</span>
                <div style={{ color: "#F5E6C877", fontSize: 11, marginTop: 2, marginLeft: 22 }}>{p.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Venus Cycle Note */}
        <div style={{
          maxWidth: 640, margin: "28px auto 0",
          background: "linear-gradient(135deg, #C9A84C08, #4A6FA508)",
          border: "1px solid #C9A84C22", borderRadius: 10, padding: "18px 24px"
        }}>
          <div style={{
            color: "#C9A84C", fontSize: 11, letterSpacing: "0.25em",
            textTransform: "uppercase", marginBottom: 8
          }}>
            ✦ Venus · The Star of Inanna ✦
          </div>
          <div style={{ color: "#F5E6C8bb", fontSize: 13, lineHeight: 1.7 }}>
            Inanna is Venus — the only planet visible as both the Evening Star (western sky at dusk)
            and the Morning Star (eastern sky at dawn). Her disappearance from the sky for approximately
            60 days mirrors the Descent: Venus vanishes below the horizon, conjuncts the Sun in
            the underworld, and is reborn. The seven gates of the Descent correspond to Venus-Moon
            conjunctions visible across seven consecutive months. Watch for Venus to know where
            Inanna walks.
          </div>
        </div>

        {/* Footer */}
        <div style={{
          textAlign: "center", marginTop: 32,
          color: "#F5E6C833", fontSize: 11, fontStyle: "italic", letterSpacing: "0.1em"
        }}>
          Based on the Standard Babylonian (Nippur) Calendar · Synthesized from historical and liturgical sources
          <br />
          Inanna-zami — "Inanna be praised"
        </div>
      </div>
    </div>
  );
}
