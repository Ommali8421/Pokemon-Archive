import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Ruler, Weight, Shield, Sword, Zap, Heart, Activity, Star, Egg, TrendingUp } from "lucide-react";
import { Pokemon, GENERATION_RANGES } from "../services/pokeapi";
import { getTypeColor } from "../lib/colors";
import { cn } from "../lib/utils";

interface CharacterModalProps {
  person: Pokemon;
  onClose: () => void;
}

type Tab = "stats" | "about" | "training";

const TABS: Tab[] = ["stats", "about", "training"];

export function CharacterModal({ person, onClose }: CharacterModalProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [tab, setTab] = useState<Tab>("stats");
  const colors = getTypeColor(person.types[0]);
  const genInfo = GENERATION_RANGES[person.generation];

  const stats = [
    { label: "HP",      value: person.stats.hp,             icon: Heart,    pct: (person.stats.hp / 255) * 100,             clr: "#ef4444" },
    { label: "Attack",  value: person.stats.attack,          icon: Sword,    pct: (person.stats.attack / 180) * 100,         clr: "#f97316" },
    { label: "Defense", value: person.stats.defense,         icon: Shield,   pct: (person.stats.defense / 230) * 100,        clr: "#eab308" },
    { label: "Sp. Atk", value: person.stats.specialAttack,  icon: Zap,      pct: (person.stats.specialAttack / 180) * 100,  clr: "#3b82f6" },
    { label: "Sp. Def", value: person.stats.specialDefense, icon: Activity, pct: (person.stats.specialDefense / 230) * 100, clr: "#22c55e" },
    { label: "Speed",   value: person.stats.speed,           icon: Activity, pct: (person.stats.speed / 200) * 100,          clr: "#ec4899" },
  ];
  const totalBST = stats.reduce((s, st) => s + st.value, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.72)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 24 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        className="poke-modal relative w-full max-w-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full p-2 transition-all"
          style={{ background: "rgba(255,255,255,0.1)", color: "var(--text-muted)" }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
        >
          <X size={18} />
        </button>

        {/* ── Hero ── */}
        <div
          className={cn("relative overflow-hidden rounded-t-3xl flex flex-col items-center justify-center pt-10 pb-6", colors.bg)}
          style={{ minHeight: 220 }}
        >
          {/* decorative circles */}
          <div style={{ position:"absolute", bottom:-40, right:-40, width:140, height:140, borderRadius:"50%", background:"rgba(255,255,255,0.06)", pointerEvents:"none" }} />
          <div style={{ position:"absolute", top:-30, left:-30, width:100, height:100, borderRadius:"50%", background:"rgba(0,0,0,0.08)", pointerEvents:"none" }} />

          {!imageLoaded && (
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ width:40, height:40, borderRadius:"50%", border:"3px solid rgba(255,255,255,0.2)", borderTopColor:"rgba(255,255,255,0.7)", animation:"pokespin 0.9s linear infinite" }} />
            </div>
          )}
          <img
            src={person.image}
            alt={person.name}
            onLoad={() => setImageLoaded(true)}
            style={{
              height: 160, width: "auto", objectFit: "contain",
              filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.35))",
              opacity: imageLoaded ? 1 : 0,
              transition: "opacity 0.5s ease",
              position: "relative", zIndex: 1
            }}
          />

          {/* Name / ID / types row */}
          <div className="w-full px-6 pt-4 pb-1 flex items-end justify-between gap-3" style={{ zIndex: 2 }}>
            <div>
              <span className={colors.text} style={{ fontSize: 11, fontFamily: "monospace", opacity: 0.7 }}>
                #{person.id.toString().padStart(4, "0")}
              </span>
              <h2 className={colors.text} style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.2 }}>{person.name}</h2>
              {genInfo && (
                <span className={colors.text} style={{ fontSize: 11, opacity: 0.65 }}>
                  {genInfo.region} · Gen {person.generation}
                </span>
              )}
            </div>
            <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
              <div style={{ display:"flex", gap:4, flexWrap:"wrap", justifyContent:"flex-end" }}>
                {person.types.map((type) => (
                  <span key={type} className={cn("poke-type-pill", getTypeColor(type).accent)} style={{ fontSize: 10, padding: "3px 10px" }}>
                    {type}
                  </span>
                ))}
              </div>
              <div style={{ display:"flex", gap:3, flexWrap:"wrap", justifyContent:"flex-end" }}>
                {person.isLegendary && (
                  <span className="poke-badge" style={{ background:"rgba(234,179,8,0.9)" }}><Star size={8} /> Legendary</span>
                )}
                {person.isMythical && (
                  <span className="poke-badge" style={{ background:"rgba(168,85,247,0.9)" }}><Zap size={8} /> Mythical</span>
                )}
                {person.isMega && (
                  <span className="poke-badge" style={{ background:"rgba(59,130,246,0.9)" }}>✨ Mega</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Tabs ── */}
        <div className="poke-modal-tab-bar">
          {TABS.map((t) => (
            <button key={t} className={`poke-modal-tab ${tab === t ? "active" : ""}`} onClick={() => setTab(t)}>
              {t}
              {tab === t && (
                <motion.div
                  layoutId="modal-underline"
                  className={cn("poke-modal-tab-underline", colors.accent)}
                />
              )}
            </button>
          ))}
        </div>

        {/* ── Tab content ── */}
        <div style={{ padding: "20px 24px 28px" }}>
          <AnimatePresence mode="wait">

            {/* STATS */}
            {tab === "stats" && (
              <motion.div key="stats" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:5 }}>
                      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                        <stat.icon size={13} style={{ color: stat.clr }} />
                        <span style={{ fontSize:13, color:"var(--text-muted)" }}>{stat.label}</span>
                      </div>
                      <span style={{ fontSize:13, fontWeight:700, color:"var(--text)" }}>{stat.value}</span>
                    </div>
                    <div className="poke-stat-bar-bg">
                      <motion.div
                        className="poke-stat-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, stat.pct)}%` }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        style={{ background: stat.clr }}
                      />
                    </div>
                  </div>
                ))}
                <div style={{ marginTop:8, paddingTop:10, borderTop:"1px solid var(--border)", display:"flex", justifyContent:"space-between" }}>
                  <span style={{ fontSize:13, color:"var(--text-muted)" }}>Base Stat Total</span>
                  <span style={{ fontSize:13, fontWeight:800, color:"var(--text)" }}>{totalBST}</span>
                </div>
              </motion.div>
            )}

            {/* ABOUT */}
            {tab === "about" && (
              <motion.div key="about" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }} style={{ display:"flex", flexDirection:"column", gap:16 }}>
                <p style={{ fontSize:13, lineHeight:1.7, color:"var(--text-muted)" }}>
                  {person.description || "No description available."}
                </p>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                  {[
                    { icon: Ruler,  label: "Height", value: `${(person.height/10).toFixed(1)} m` },
                    { icon: Weight, label: "Weight", value: `${(person.weight/10).toFixed(1)} kg` },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="poke-info-chip">
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <Icon size={13} style={{ color:"var(--text-faint)" }} />
                        <span className="poke-info-chip-label">{label}</span>
                      </div>
                      <span className="poke-info-chip-value">{value}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p style={{ fontSize:11, textTransform:"uppercase", letterSpacing:"0.06em", color:"var(--text-faint)", marginBottom:8 }}>Abilities</p>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {person.abilities.map((a) => (
                      <span key={a} className="poke-info-chip" style={{ padding:"5px 10px", borderRadius:8 }}>
                        <span className="poke-info-chip-value" style={{ fontSize:12 }}>{a.replace(/-/g, " ")}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TRAINING */}
            {tab === "training" && (
              <motion.div key="training" initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                  {[
                    { icon: Star,       label: "Capture Rate",    value: person.captureRate !== undefined ? `${person.captureRate}/255` : "—" },
                    { icon: TrendingUp, label: "Base Experience", value: person.baseExperience ?? "—" },
                    { icon: Egg,        label: "Egg Groups",      value: person.eggGroups?.map(e => e.replace(/-/g," ")).join(", ") || "—" },
                    { icon: Activity,   label: "Growth Rate",     value: person.growthRate?.replace(/-/g," ") || "—" },
                    { icon: Star,       label: "Color",           value: person.color ? person.color.charAt(0).toUpperCase() + person.color.slice(1) : "—" },
                    { icon: Activity,   label: "Generation",      value: genInfo ? `${genInfo.region} (Gen ${person.generation})` : "—" },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="poke-info-chip">
                      <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                        <Icon size={12} style={{ color:"var(--text-faint)" }} />
                        <span className="poke-info-chip-label">{label}</span>
                      </div>
                      <span className="poke-info-chip-value">{String(value)}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
