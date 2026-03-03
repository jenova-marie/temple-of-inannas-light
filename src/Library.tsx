import { useState, useEffect, useRef } from "react";

const CATEGORIES = [
  {
    id: "hymns",
    title: "Hymns & Praises",
    sumerian: "zà-mí",
    symbol: "𒍣",
    color: "#C9A84C",
    accent: "#E8D48B",
    description: "The great hymns of exaltation — from Enheduanna's Nin-me-šára to the temple hymns of Ur. The oldest signed poetry in human history, composed in praise of the Queen of Heaven.",
    subcategories: ["Enheduanna's Hymns", "Temple Hymns of Sumer", "Akkadian Praise Songs", "Liturgical Hymns & Šu-ila Prayers", "Modern Devotional Hymns"],
    texts: [
      { title: "Nin-me-šára (The Exaltation of Inanna)", author: "Enheduanna, en-priestess of Ur", period: "c. 2285–2250 BCE", type: "Hymn", lines: 153, description: "The earliest known authored literary work in history. Enheduanna, daughter of Sargon of Akkad, calls upon Inanna in a crisis of political and spiritual exile, weaving personal anguish with cosmic theology.", excerpt: "Lady of all the divine powers, resplendent light, righteous woman clothed in radiance…", tags: ["Enheduanna", "Canonical", "Essential"] },
      { title: "In-nin šà-gur₄-ra (Inanna and Ebih)", author: "Enheduanna (attributed)", period: "c. 2285–2250 BCE", type: "Hymn", lines: 184, description: "Inanna's confrontation with Mount Ebih — a text of terrifying divine power. A crucial text for understanding Inanna's warrior aspect and the Sargonic syncretization.", excerpt: "Goddess of the fearsome divine powers, clad in terror, riding on the great divine powers…", tags: ["Enheduanna", "Warrior Aspect", "Theological"] },
      { title: "In-nin me-huš-a (Lady of the Fierce ME)", author: "Enheduanna", period: "c. 2285–2250 BCE", type: "Hymn", lines: 274, description: "The longest of Enheduanna's three major hymns. A vast cosmic portrait of Inanna across all her domains — love, war, justice, the stars, the storm.", excerpt: "Lady of the ME, Queen brighter than all the Anunna gods, you stand alone in glory…", tags: ["Enheduanna", "Canonical", "Comprehensive"] },
      { title: "Iddin-Dagan Hymn A", author: "Court poets of Isin", period: "c. 1974–1954 BCE", type: "Sacred Marriage Hymn", lines: 217, description: "A hymn for the Sacred Marriage rite at the Akitu festival, praising Inanna as both Evening and Morning Star and describing the king's ritual union with the goddess.", excerpt: "Great light, heavenly lioness, always speaking words of assent…", tags: ["Sacred Marriage", "Akitu", "Venus"] }
    ]
  },
  {
    id: "descent",
    title: "The Descent",
    sumerian: "Kur-nu-gi-a",
    symbol: "𒆳",
    color: "#6B4C3B",
    accent: "#A07B5E",
    description: "The literature of the Great Below — Inanna's descent through the seven gates, death upon the hook, and resurrection. The foundational myth of transformation through surrender.",
    subcategories: ["Sumerian Descent Texts", "Akkadian Ishtar's Descent", "Dumuzi's Dream", "Commentary & Theological Analysis", "The Galla-Demons"],
    texts: [
      { title: "Inanna's Descent to the Underworld", author: "Anonymous (Nippur tradition)", period: "c. 1900–1600 BCE", type: "Narrative Myth", lines: 415, description: "The full Sumerian account of Inanna's descent through seven gates, her death at the hands of Ereshkigal, and her resurrection through Enki's compassion. The central myth of the tradition.", excerpt: "From the Great Above she opened her ear to the Great Below…", tags: ["Canonical", "Essential", "Seven Gates"] },
      { title: "The Descent of Ishtar to the Underworld", author: "Anonymous (Babylonian)", period: "c. 1200–900 BCE", type: "Narrative Myth", lines: 138, description: "The Akkadian version — more compressed, with significant theological differences. Ishtar descends not with Inanna's deliberate sovereignty but with raw grief and fury.", excerpt: "To Kurnugi, land of no return, Ishtar daughter of Sin set her mind…", tags: ["Akkadian", "Comparative", "Essential"] },
      { title: "Dumuzi's Dream", author: "Anonymous", period: "c. 2000–1600 BCE", type: "Dream Narrative", lines: 262, description: "Dumuzi receives prophetic dreams of his own capture. His sister Geštinanna interprets them. A haunting text of foreknowledge, grief, and the futility of fleeing fate.", excerpt: "My heart plays a reed pipe of dirges for him on the plain…", tags: ["Dumuzi", "Dream Literature", "Geštinanna"] }
    ]
  },
  {
    id: "love",
    title: "Love & Sacred Union",
    sumerian: "ḫi-li",
    symbol: "𒄭",
    color: "#D4A0A0",
    accent: "#E8C4C4",
    description: "The poetry of sacred desire — the oldest love poetry in the world. The erotic as holy, the body as temple, the union of divine and human. Inanna's domain of passion and ecstasy.",
    subcategories: ["Sumerian Love Poetry", "Sacred Marriage", "The Courtship of Inanna & Dumuzi", "Erotic Incantations", "The Body as Sacred Text"],
    texts: [
      { title: "The Courtship of Inanna and Dumuzi", author: "Anonymous (Nippur/Ur tradition)", period: "c. 2100–1800 BCE", type: "Love Poetry Cycle", lines: 300, description: "A cycle of poems tracing the full arc of Inanna's courtship with the shepherd Dumuzi — from flirtation to desire to consummation to the Sacred Marriage that renews the world.", excerpt: "He has sprouted, he has burgeoned, he is lettuce planted by the water…", tags: ["Essential", "Love Poetry", "Sacred Marriage"] },
      { title: "Love Song of Šu-Suen", author: "Anonymous (court poetry of Ur III)", period: "c. 2037–2029 BCE", type: "Love Song", lines: 29, description: "Sung in the voice of Inanna herself to the king Šu-Suen. One of the most explicitly erotic texts from antiquity, performed as part of the Sacred Marriage ritual.", excerpt: "Bridegroom, dear to my heart, goodly is your beauty, honeysweet…", tags: ["Sacred Marriage", "Ur III", "Ritual"] },
      { title: "A balbale to Inanna (DI A)", author: "Anonymous", period: "c. 2000–1600 BCE", type: "Dialogue Poem", lines: 85, description: "A balbale — a literary dialogue — between Inanna and Dumuzi, playful and charged with double meaning.", excerpt: "My vulva, the horn, the Boat of Heaven, is full of eagerness like the young moon…", tags: ["Balbale", "Erotic", "Playful"] }
    ]
  },
  {
    id: "lamentations",
    title: "Lamentations",
    sumerian: "É-er₂",
    symbol: "𒊊",
    color: "#5D5D7B",
    accent: "#8B8BAA",
    description: "The theology of grief. City laments, funeral songs, weeping rites for Dumuzi. Sumer understood that lamentation is not weakness but sacred work — the sound that keeps the world from shattering in silence.",
    subcategories: ["Dumuzi Laments", "City Lamentations", "Ereshkigal's Grief", "Funeral & Ancestor Rites", "The Three Days of Darkness"],
    texts: [
      { title: "In the Desert by the Early Grass", author: "Anonymous", period: "c. 2000–1600 BCE", type: "Lamentation", lines: 87, description: "Inanna's raw lament for Dumuzi — she wanders the steppe searching for him, her grief reshaping the landscape.", excerpt: "Gone is my husband, my sweet husband. Gone is my love, my sweet love…", tags: ["Dumuzi", "Essential", "Grief"] },
      { title: "Lamentation over the Destruction of Ur", author: "Anonymous (Ur III aftermath)", period: "c. 2004–1950 BCE", type: "City Lamentation", lines: 436, description: "The goddess Ningal weeps for the fall of Ur. This lamentation shaped all subsequent Mesopotamian grief literature.", excerpt: "On that day, after the storm had carried out its destruction…", tags: ["City Lament", "Ur", "Ningal"] },
      { title: "The Wild Bull Who Has Lain Down", author: "Anonymous", period: "c. 2000–1600 BCE", type: "Lamentation", lines: 64, description: "A lamentation for Dumuzi performed during the three-day mourning period when the moon vanishes from the sky.", excerpt: "The wild bull who has lain down, lives no more…", tags: ["Dumuzi", "Lunar", "Ritual"] }
    ]
  },
  {
    id: "me",
    title: "The Divine Powers",
    sumerian: "ME",
    symbol: "𒈨",
    color: "#4A6FA5",
    accent: "#7B9EC8",
    description: "The ME — the divine powers, decrees, and arts of civilization. Inanna's daring journey to Eridu to claim them from Enki. Law, music, craftsmanship, truth, the descent itself — all are ME.",
    subcategories: ["Inanna and Enki", "The ME Lists", "Civilization as Divine Gift", "Temple Administration Texts", "The Arts & Crafts of the Gods"],
    texts: [
      { title: "Inanna and Enki: The Transfer of the Arts of Civilization", author: "Anonymous", period: "c. 1900–1600 BCE", type: "Narrative Myth", lines: 420, description: "Inanna travels to Eridu, drinks with Enki, and persuades him to give her the ME. She loads them onto the Boat of Heaven and carries them back to Uruk. A myth about audacity and the sacred right to power.", excerpt: "Inanna placed the ME, one by one, in the Boat of Heaven…", tags: ["Essential", "ME", "Eridu"] },
      { title: "Enmerkar and the Lord of Aratta", author: "Anonymous", period: "c. 2100–2000 BCE", type: "Epic Narrative", lines: 636, description: "An epic invoking Inanna's favor in a rivalry with Aratta. Contains the famous 'invention of writing' passage — the ME of the written word.", excerpt: "Because the messenger's mouth was too heavy, he could not repeat the message…", tags: ["Uruk", "Writing", "Enmerkar"] }
    ]
  },
  {
    id: "temple-teachings",
    title: "Temple Teachings",
    sumerian: "É-an-na",
    symbol: "𒂍",
    color: "#8DB580",
    accent: "#B5D4A8",
    description: "Teachings from the Temple of Inanna's Light — the living tradition as practiced today. The words of the High Priestess, theological reflections, and the ongoing work of listening to what the goddess speaks into the present.",
    subcategories: ["Words of the Entu", "Theological Reflections", "Ritual Instructions", "Seasonal Teachings", "Temple Correspondence"],
    texts: [
      { title: "On the Nature of Devotion", author: "Entu Siri Nin", period: "Contemporary", type: "Teaching", lines: null as number | null, description: "A foundational teaching on what it means to be devoted to Inanna in the modern world — not as reconstruction, but as living relationship with a living goddess.", excerpt: null as string | null, tags: ["Essential", "Foundational", "Siri Nin"] },
      { title: "The Seven Strippings: A Teaching on Surrender", author: "Entu Siri Nin", period: "Contemporary", type: "Teaching", lines: null as number | null, description: "An exploration of the seven gates of the Descent as a framework for spiritual transformation — what we must surrender, and what is returned to us changed.", excerpt: null as string | null, tags: ["Descent", "Transformation", "Practice"] }
    ]
  },
  {
    id: "ishtarite",
    title: "The Way of the Ishtarite",
    sumerian: "Kaskal",
    symbol: "𒑜",
    color: "#9B3B3B",
    accent: "#C86B6B",
    description: "The foundational text of the tradition, authored by High Priestess Entu Siri Nin. A comprehensive guide to the path of Inanna/Ishtar devotion — theology, practice, ethics, and the priestess way of life.",
    subcategories: ["Core Text", "Study Guides & Commentary", "Discussion Questions", "Reading Companions"],
    texts: [
      { title: "The Way of the Ishtarite", author: "Entu Siri Nin", period: "Contemporary", type: "Foundational Text", lines: null as number | null, description: "The primary text of the Temple of Inanna's Light. A work of theology, devotional instruction, and spiritual formation for those called to the path of Inanna/Ishtar.", excerpt: null as string | null, tags: ["Essential", "Foundational", "Siri Nin"] }
    ]
  },
  {
    id: "scholarly",
    title: "Scholarly Sources",
    sumerian: "Nam-kù-zu",
    symbol: "𒂆",
    color: "#4A7B8C",
    accent: "#7BAABB",
    description: "Academic translations, archaeological context, and cuneiform scholarship. Distinguishing authentic Sumerian sources from later Akkadian syncretized material. The intellectual foundation that keeps devotion honest.",
    subcategories: ["Key Translators & Scholars", "Archaeological Context", "Cuneiform Primer", "Sumerian vs. Akkadian: The Syncretization", "Annotated Bibliography"],
    texts: [
      { title: "Inanna, Queen of Heaven and Earth", author: "Diane Wolkstein & Samuel Noah Kramer", period: "1983", type: "Translation & Commentary", lines: null as number | null, description: "The most widely read English compilation of Inanna texts. Wolkstein's poetic rendering paired with Kramer's scholarly notes. Essential but read critically.", excerpt: null as string | null, tags: ["Reference", "Translations", "Accessible"] },
      { title: "The Electronic Text Corpus of Sumerian Literature (ETCSL)", author: "University of Oxford", period: "1998–2006", type: "Digital Archive", lines: null as number | null, description: "The primary digital repository of Sumerian literary texts with transliterations and translations. Invaluable for checking original sources.", excerpt: null as string | null, tags: ["Reference", "Cuneiform", "Archive"] },
      { title: "Inanna/Ishtar as a Figure of Controversy", author: "Rivkah Harris", period: "1991", type: "Scholarly Article", lines: null as number | null, description: "Harris's influential analysis of Inanna/Ishtar as a figure who systematically overturns binary categories — key for understanding the goddess's transgressive theological function.", excerpt: null as string | null, tags: ["Gender", "Theology", "Academic"] }
    ]
  },
  {
    id: "devotional",
    title: "Devotional Practice",
    sumerian: "Šu-ila",
    symbol: "𒋗",
    color: "#8B7BAA",
    accent: "#B5A8CC",
    description: "Guided meditations, ritual instructions, prayer companions, and practice guides. The bridge between reading and doing — where the words on the tablet become the fire on the altar.",
    subcategories: ["Morning & Evening Prayers", "Guided Meditations", "Ritual Instructions", "Altar Preparation", "Seasonal Practice Guides"],
    texts: [
      { title: "Morning Star Meditation", author: "Temple of Inanna's Light", period: "Contemporary", type: "Guided Meditation", lines: null as number | null, description: "A guided visualization for greeting Venus as the Morning Star — to be practiced in the pre-dawn hours, facing east.", excerpt: null as string | null, tags: ["Venus", "Morning", "Practice"] },
      { title: "A Guide to Kispum: Honoring the Ancestors", author: "Temple of Inanna's Light", period: "Contemporary", type: "Ritual Guide", lines: null as number | null, description: "Instructions for the kispum meal — the Mesopotamian ancestral offering. How to prepare the meal, set the place, speak the names, and pour the water.", excerpt: null as string | null, tags: ["Ancestors", "Ritual", "Practice"] },
      { title: "Seven Gates: A Descent Practice", author: "Temple of Inanna's Light", period: "Contemporary", type: "Contemplative Practice", lines: null as number | null, description: "A seven-day contemplative practice following Inanna through each gate of the underworld. Each day, the practitioner symbolically removes one thing they cling to.", excerpt: null as string | null, tags: ["Descent", "Seven Days", "Transformation"] }
    ]
  }
];

type Category = typeof CATEGORIES[number];
type Text = Category["texts"][number];

// ─── Components ──────────────────────────────────────────

function StarField({ count = 50 }: { count?: number }) {
  const stars = useRef(
    Array.from({ length: count }, () => ({
      x: Math.random() * 100, y: Math.random() * 100,
      size: Math.random() * 2 + 0.5, opacity: Math.random() * 0.5 + 0.15,
      delay: Math.random() * 5
    }))
  ).current;
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {stars.map((s, i) => (
        <div key={i} style={{
          position: "absolute", left: `${s.x}%`, top: `${s.y}%`,
          width: s.size, height: s.size, borderRadius: "50%",
          background: "#F5E6C8", opacity: s.opacity,
          animation: `twinkle ${2.5 + s.delay}s ease-in-out infinite alternate`,
          animationDelay: `${s.delay}s`
        }} />
      ))}
    </div>
  );
}

function EightPointedStar({ size = 16, color = "#C9A84C", style: sx = {} }: {
  size?: number; color?: string; style?: React.CSSProperties;
}) {
  const r = size / 2;
  const pts: string[] = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * 45 - 90) * (Math.PI / 180);
    pts.push(`${r + Math.cos(a) * r},${r + Math.sin(a) * r}`);
    const b = ((i * 45 + 22.5) - 90) * (Math.PI / 180);
    pts.push(`${r + Math.cos(b) * (r * 0.38)},${r + Math.sin(b) * (r * 0.38)}`);
  }
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={sx}>
      <polygon points={pts.join(" ")} fill={color} />
    </svg>
  );
}

function CategoryCard({ category, onClick, index }: {
  category: Category; onClick: () => void; index: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `${category.color}0a` : "transparent",
        border: `1px solid ${hovered ? `${category.color}33` : "#F5E6C811"}`,
        borderRadius: 12, padding: "18px 22px", cursor: "pointer",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        position: "relative", overflow: "hidden",
        animation: "fadeSlideIn 0.5s ease forwards",
        animationDelay: `${index * 0.06}s`, opacity: 0
      }}>
      <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 10,
          background: `${category.color}15`, border: `1px solid ${category.color}33`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 20, flexShrink: 0, transition: "all 0.3s ease",
          transform: hovered ? "scale(1.05)" : "scale(1)"
        }}>{category.symbol}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{
            margin: "0 0 2px 0", fontSize: 17, fontWeight: 600,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: hovered ? category.accent : "#F5E6C8",
            letterSpacing: "0.03em", transition: "color 0.3s ease"
          }}>{category.title}</h3>
          <div style={{
            fontSize: 12, color: `${category.color}aa`,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic", letterSpacing: "0.06em", marginBottom: 6
          }}>{category.sumerian}</div>
          <div style={{
            fontSize: 13, color: "#F5E6C899",
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            lineHeight: 1.6, display: "-webkit-box",
            WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden"
          }}>{category.description}</div>
          <div style={{
            marginTop: 8, display: "inline-flex", alignItems: "center", gap: 5,
            background: `${category.color}11`, border: `1px solid ${category.color}22`,
            borderRadius: 12, padding: "3px 10px", fontSize: 11,
            color: `${category.color}cc`, fontFamily: "'Cormorant Garamond', Georgia, serif",
            letterSpacing: "0.08em"
          }}>
            <EightPointedStar size={8} color={category.color} />
            {category.texts.length} {category.texts.length === 1 ? "text" : "texts"} · {category.subcategories.length} sections
          </div>
        </div>
        <div style={{
          color: hovered ? category.color : "#F5E6C833",
          fontSize: 18, transition: "all 0.3s ease", flexShrink: 0, marginTop: 4
        }}>›</div>
      </div>
    </div>
  );
}

function TextCard({ text, category, index, onSelect }: {
  text: Text; category: Category; index: number; onSelect: (t: Text) => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div onClick={() => onSelect(text)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? `${category.color}0c` : "#F5E6C806",
        border: `1px solid ${hovered ? `${category.color}33` : "#F5E6C80d"}`,
        borderRadius: 10, padding: "16px 20px", cursor: "pointer",
        transition: "all 0.3s ease", animation: "fadeSlideIn 0.4s ease forwards",
        animationDelay: `${index * 0.08}s`, opacity: 0
      }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12, marginBottom: 6 }}>
        <div>
          <h4 style={{
            margin: "0 0 3px 0", fontSize: 16, fontWeight: 600,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            color: "#F5E6C8", letterSpacing: "0.02em", lineHeight: 1.3
          }}>{text.title}</h4>
          <div style={{
            fontSize: 12, color: "#F5E6C877",
            fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic"
          }}>{text.author} · {text.period}</div>
        </div>
        <div style={{
          background: `${category.color}20`, color: category.color,
          fontSize: 10, padding: "3px 8px", borderRadius: 6,
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          letterSpacing: "0.08em", textTransform: "uppercase",
          whiteSpace: "nowrap", flexShrink: 0
        }}>{text.type}</div>
      </div>
      <div style={{
        fontSize: 13, color: "#F5E6C8aa",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        lineHeight: 1.65, marginBottom: 10
      }}>{text.description}</div>
      {text.excerpt && (
        <div style={{
          background: `${category.color}0a`, borderLeft: `2px solid ${category.color}44`,
          padding: "10px 14px", borderRadius: "0 6px 6px 0",
          marginBottom: 10, fontSize: 13, color: "#F5E6C8cc",
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontStyle: "italic", lineHeight: 1.7
        }}>"{text.excerpt}"</div>
      )}
      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
        {text.tags.map((tag, ti) => (
          <span key={ti} style={{
            background: "#F5E6C808", border: "1px solid #F5E6C815",
            color: "#F5E6C877", fontSize: 10, padding: "2px 8px",
            borderRadius: 10, fontFamily: "'Cormorant Garamond', Georgia, serif",
            letterSpacing: "0.06em"
          }}>{tag}</span>
        ))}
        {text.lines && (
          <span style={{
            color: "#F5E6C844", fontSize: 10, padding: "2px 4px",
            fontFamily: "'Cormorant Garamond', Georgia, serif"
          }}>· {text.lines} lines</span>
        )}
      </div>
    </div>
  );
}

function TextDetail({ text, category, onBack }: {
  text: Text; category: Category; onBack: () => void;
}) {
  return (
    <div style={{ animation: "fadeSlideIn 0.4s ease forwards" }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: category.color,
        fontSize: 13, fontFamily: "'Cormorant Garamond', Georgia, serif",
        cursor: "pointer", padding: "4px 0", marginBottom: 20,
        letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6, opacity: 0.8
      }}>← Back to {category.title}</button>
      <div style={{
        background: "linear-gradient(135deg, #1a1424dd 0%, #0d1b2add 100%)",
        border: `1px solid ${category.color}33`, borderRadius: 14,
        padding: "32px 36px", backdropFilter: "blur(12px)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
          <span style={{
            background: `${category.color}20`, color: category.color,
            fontSize: 10, padding: "3px 10px", borderRadius: 6,
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            letterSpacing: "0.1em", textTransform: "uppercase"
          }}>{text.type}</span>
          {text.lines && <span style={{ color: "#F5E6C855", fontSize: 11, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>{text.lines} lines</span>}
        </div>
        <h2 style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: 28, fontWeight: 300, color: "#F5E6C8",
          margin: "0 0 4px 0", letterSpacing: "0.04em", lineHeight: 1.3
        }}>{text.title}</h2>
        <div style={{ fontSize: 14, color: category.color, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", marginBottom: 4 }}>{text.author}</div>
        <div style={{ fontSize: 12, color: "#F5E6C855", fontFamily: "'Cormorant Garamond', Georgia, serif", marginBottom: 24, letterSpacing: "0.06em" }}>{text.period}</div>
        <div style={{ fontSize: 15, color: "#F5E6C8cc", fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.8, marginBottom: 24 }}>{text.description}</div>
        {text.excerpt && (
          <div style={{
            background: `${category.color}0c`, borderLeft: `3px solid ${category.color}66`,
            padding: "18px 22px", borderRadius: "0 10px 10px 0", marginBottom: 24
          }}>
            <div style={{ color: `${category.color}aa`, fontSize: 10, fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>✦ Opening Lines</div>
            <div style={{ fontSize: 16, color: "#F5E6C8dd", fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", lineHeight: 1.8 }}>"{text.excerpt}"</div>
          </div>
        )}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {text.tags.map((tag, i) => (
            <span key={i} style={{
              background: `${category.color}15`, border: `1px solid ${category.color}25`,
              color: `${category.color}dd`, fontSize: 11, padding: "4px 12px",
              borderRadius: 12, fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.06em"
            }}>{tag}</span>
          ))}
        </div>
        <div style={{ marginTop: 28, padding: "20px 24px", background: "#F5E6C806", borderRadius: 10, border: "1px solid #F5E6C80d", textAlign: "center" }}>
          <EightPointedStar size={20} color="#C9A84C44" style={{ margin: "0 auto 10px", display: "block" }} />
          <div style={{ color: "#F5E6C855", fontSize: 13, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic", lineHeight: 1.6 }}>
            Full text will be available here upon content integration.<br />The tablet awaits its scribe.
          </div>
        </div>
      </div>
    </div>
  );
}

function CategoryDetail({ category, onBack }: { category: Category; onBack: () => void }) {
  const [selectedText, setSelectedText] = useState<Text | null>(null);

  if (selectedText) {
    return <TextDetail text={selectedText} category={category} onBack={() => setSelectedText(null)} />;
  }

  return (
    <div style={{ animation: "fadeSlideIn 0.4s ease forwards" }}>
      <button onClick={onBack} style={{
        background: "none", border: "none", color: "#C9A84C",
        fontSize: 13, fontFamily: "'Cormorant Garamond', Georgia, serif",
        cursor: "pointer", padding: "4px 0", marginBottom: 20,
        letterSpacing: "0.08em", display: "flex", alignItems: "center", gap: 6, opacity: 0.8
      }}>← Back to Library</button>
      <div style={{
        background: `linear-gradient(135deg, ${category.color}12 0%, ${category.color}06 100%)`,
        border: `1px solid ${category.color}33`, borderRadius: 14,
        padding: "28px 32px", marginBottom: 24, position: "relative", overflow: "hidden"
      }}>
        <div style={{ position: "absolute", right: 24, top: "50%", transform: "translateY(-50%)", fontSize: 80, opacity: 0.06, pointerEvents: "none" }}>{category.symbol}</div>
        <div style={{ fontSize: 11, color: `${category.color}99`, fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 6 }}>✦ {category.sumerian} ✦</div>
        <h2 style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 30, fontWeight: 300, color: "#F5E6C8", margin: "0 0 8px 0", letterSpacing: "0.05em" }}>{category.title}</h2>
        <div style={{ fontSize: 14, color: "#F5E6C8aa", fontFamily: "'Cormorant Garamond', Georgia, serif", lineHeight: 1.7, maxWidth: 500 }}>{category.description}</div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
        {category.subcategories.map((sub, i) => (
          <div key={i} style={{
            background: `${category.color}10`, border: `1px solid ${category.color}22`,
            borderRadius: 16, padding: "5px 14px", fontSize: 12,
            color: `${category.color}cc`, fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.04em"
          }}>{sub}</div>
        ))}
      </div>
      <div style={{ fontSize: 11, color: "#F5E6C855", fontFamily: "'Cormorant Garamond', Georgia, serif", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Texts & Sources</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {category.texts.map((text, i) => (
          <TextCard key={i} text={text} category={category} index={i} onSelect={setSelectedText} />
        ))}
      </div>
      <div style={{ textAlign: "center", padding: "24px 0 8px", color: "#F5E6C833", fontSize: 12, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: "italic" }}>
        More texts will be added as the Library grows
      </div>
    </div>
  );
}

function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ position: "relative", marginBottom: 20 }}>
      <input type="text" value={value} onChange={(e) => onChange(e.target.value)}
        placeholder="Search texts, authors, themes…"
        style={{
          width: "100%", background: "#F5E6C808", border: "1px solid #F5E6C818",
          borderRadius: 10, padding: "12px 16px 12px 40px", color: "#F5E6C8",
          fontSize: 14, fontFamily: "'Cormorant Garamond', Georgia, serif",
          outline: "none", letterSpacing: "0.04em", transition: "border-color 0.3s ease", boxSizing: "border-box"
        }}
        onFocus={(e) => (e.target.style.borderColor = "#C9A84C44")}
        onBlur={(e) => (e.target.style.borderColor = "#F5E6C818")}
      />
      <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: "#F5E6C844", fontSize: 15, pointerEvents: "none" }}>○</span>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────

export default function Library() {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [containerWidth, setContainerWidth] = useState(700);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const measure = () => {
      if (containerRef.current) setContainerWidth(containerRef.current.offsetWidth);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const filteredCategories = searchQuery.trim()
    ? CATEGORIES.filter(cat => {
        const q = searchQuery.toLowerCase();
        return cat.title.toLowerCase().includes(q) || cat.description.toLowerCase().includes(q) ||
          cat.sumerian.toLowerCase().includes(q) ||
          cat.texts.some(t =>
            t.title.toLowerCase().includes(q) || t.author.toLowerCase().includes(q) ||
            t.description.toLowerCase().includes(q) ||
            t.tags.some(tag => tag.toLowerCase().includes(q)));
      })
    : CATEGORIES;

  const totalTexts = CATEGORIES.reduce((sum, c) => sum + c.texts.length, 0);

  return (
    <div ref={containerRef} style={{
      minHeight: "100%",
      background: "linear-gradient(160deg, #0d0a14 0%, #0d1b2a 40%, #1a1424 100%)",
      color: "#F5E6C8", fontFamily: "'Cormorant Garamond', Georgia, serif",
      position: "relative", overflow: "hidden"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&display=swap');
        @keyframes twinkle { 0% { opacity: 0.1; } 100% { opacity: 0.65; } }
        @keyframes fadeSlideIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #C9A84C22; border-radius: 3px; }
        input::placeholder { color: #F5E6C844; }
      `}</style>

      <StarField />

      <div style={{ position: "relative", zIndex: 1, padding: "32px 20px 48px" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ color: "#C9A84C", fontSize: 11, letterSpacing: "0.35em", textTransform: "uppercase", marginBottom: 8, opacity: 0.7 }}>
            ✦ The Temple of Inanna's Light ✦
          </div>
          <h1 style={{
            fontSize: containerWidth < 500 ? 28 : 40, fontWeight: 300,
            margin: "0 0 4px 0", letterSpacing: "0.08em",
            background: "linear-gradient(135deg, #F5E6C8, #C9A84C)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>The Library</h1>
          <div style={{ color: "#F5E6C866", fontSize: 15, fontStyle: "italic", letterSpacing: "0.1em", marginBottom: 4 }}>Sacred Texts & Sources</div>
          <div style={{ color: "#F5E6C844", fontSize: 12, letterSpacing: "0.08em" }}>{CATEGORIES.length} collections · {totalTexts} texts</div>
        </div>

        <div style={{ textAlign: "center", margin: "0 auto 28px", maxWidth: 480, padding: "16px 24px", background: "linear-gradient(135deg, #C9A84C06, transparent)", borderRadius: 10, border: "1px solid #C9A84C15" }}>
          <div style={{ color: "#F5E6C8aa", fontSize: 14, fontStyle: "italic", lineHeight: 1.8, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            "The true temple is built of knowledge carried forward —<br />each tablet a lamp against the dark."
          </div>
          <div style={{ color: "#C9A84C77", fontSize: 11, marginTop: 6, letterSpacing: "0.1em" }}>— Temple Proverb</div>
        </div>

        {activeCategory === null ? (
          <>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {filteredCategories.map((cat, i) => (
                <CategoryCard key={cat.id} category={cat}
                  onClick={() => { setActiveCategory(cat); setSearchQuery(""); }}
                  index={i} />
              ))}
            </div>
            {filteredCategories.length === 0 && (
              <div style={{ textAlign: "center", padding: "40px 0", color: "#F5E6C855", fontSize: 14, fontStyle: "italic" }}>
                No texts found for "{searchQuery}"
              </div>
            )}
            <div style={{ textAlign: "center", marginTop: 36, padding: "20px 0", borderTop: "1px solid #C9A84C15" }}>
              <div style={{ color: "#C9A84C66", fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 8 }}>A Note on Sources</div>
              <div style={{ color: "#F5E6C866", fontSize: 12, lineHeight: 1.7, maxWidth: 480, margin: "0 auto", fontStyle: "italic" }}>
                The Library distinguishes between authentic Sumerian sources, later Akkadian syncretized material, and contemporary Temple teachings. Each text is marked with its period and provenance. Devotion and scholarship walk the same path here.
              </div>
            </div>
          </>
        ) : (
          <CategoryDetail category={activeCategory} onBack={() => setActiveCategory(null)} />
        )}

        <div style={{ textAlign: "center", marginTop: 28, color: "#F5E6C828", fontSize: 11, fontStyle: "italic", letterSpacing: "0.1em" }}>
          É-an-na · House of Heaven<br />Inanna-zami — "Inanna be praised"
        </div>
      </div>
    </div>
  );
}
