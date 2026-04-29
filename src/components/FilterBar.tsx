import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Filter, X, ChevronDown } from "lucide-react";
import { ALL_TYPES, GENERATION_RANGES } from "../services/pokeapi";
import { getTypeColor } from "../lib/colors";
import { cn } from "../lib/utils";

export interface FilterState {
  types: string[];
  generation: number | null;
  isMega: boolean | null;
  isLegendary: boolean | null;
  isMythical: boolean | null;
  sortBy: "id" | "name" | "hp" | "attack" | "speed";
}

export const defaultFilters: FilterState = {
  types: [],
  generation: null,
  isMega: null,
  isLegendary: null,
  isMythical: null,
  sortBy: "id",
};

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (f: FilterState) => void;
  totalCount: number;
  filteredCount: number;
}

const TYPE_EMOJI: Record<string, string> = {
  normal:"⬜", fire:"🔥", water:"💧", electric:"⚡", grass:"🌿", ice:"❄️",
  fighting:"🥊", poison:"☠️", ground:"🌍", flying:"🦅", psychic:"🔮",
  bug:"🐛", rock:"🪨", ghost:"👻", dragon:"🐉", dark:"🌑", steel:"⚙️", fairy:"🧚",
};

export const FilterBar: React.FC<FilterBarProps> = ({ filters, onFilterChange, totalCount, filteredCount }) => {
  const [open, setOpen] = React.useState(false);

  const activeCount =
    filters.types.length +
    (filters.generation !== null ? 1 : 0) +
    (filters.isMega !== null ? 1 : 0) +
    (filters.isLegendary !== null ? 1 : 0) +
    (filters.isMythical !== null ? 1 : 0);

  const toggle = (key: keyof FilterState, value: any) => {
    if (key === "types") {
      const current = filters.types;
      const newTypes = current.includes(value) ? current.filter(t => t !== value) : [...current, value];
      onFilterChange({ ...filters, types: newTypes });
    } else {
      onFilterChange({ ...filters, [key]: filters[key] === value ? null : value });
    }
  };

  const reset = () => onFilterChange({ ...defaultFilters });

  const btnBase: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 6,
    padding: "7px 14px", borderRadius: 10,
    fontSize: 13, fontWeight: 600, cursor: "pointer",
    border: "1px solid var(--border-2)",
    background: "var(--surface-2)", color: "var(--text)",
    transition: "all 0.2s",
  };
  const btnActive: React.CSSProperties = {
    ...btnBase, background: "var(--red)", color: "white", borderColor: "transparent",
  };

  return (
    <div>
      {/* ── Top row ── */}
      <div style={{ display:"flex", flexWrap:"wrap", alignItems:"center", gap:8, marginBottom: open ? 0 : 0 }}>
        {/* Filter toggle */}
        <button
          style={activeCount > 0 || open ? btnActive : btnBase}
          onClick={() => setOpen(o => !o)}
        >
          <Filter size={14} />
          Filters
          {activeCount > 0 && (
            <span style={{ background:"white", color:"var(--red)", fontSize:10, fontWeight:800, borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center", justifyContent:"center" }}>
              {activeCount}
            </span>
          )}
          <ChevronDown size={14} style={{ transition:"transform 0.2s", transform: open ? "rotate(180deg)" : "rotate(0deg)" }} />
        </button>

        {/* Sort */}
        <div style={{ display:"flex", alignItems:"center", gap:6 }}>
          <span style={{ fontSize:12, color:"var(--text-muted)" }}>Sort:</span>
          <select
            value={filters.sortBy}
            onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value as FilterState["sortBy"] })}
            style={{
              background:"var(--surface-2)", border:"1px solid var(--border-2)",
              color:"var(--text)", fontSize:13, borderRadius:10,
              padding:"7px 12px", outline:"none", cursor:"pointer",
            }}
          >
            <option value="id">By ID</option>
            <option value="name">By Name</option>
            <option value="hp">By HP</option>
            <option value="attack">By Attack</option>
            <option value="speed">By Speed</option>
          </select>
        </div>

        {/* Active chips */}
        {filters.generation !== null && (
          <Chip label={GENERATION_RANGES[filters.generation]?.region ?? `Gen ${filters.generation}`} onRemove={() => toggle("generation", filters.generation)} />
        )}
        {filters.isMega === true && <Chip label="✨ Mega" onRemove={() => toggle("isMega", true)} />}
        {filters.isLegendary === true && <Chip label="🌟 Legendary" onRemove={() => toggle("isLegendary", true)} />}
        {filters.isMythical === true && <Chip label="💫 Mythical" onRemove={() => toggle("isMythical", true)} />}
        {filters.types.map(t => (
          <Chip key={t} label={`${TYPE_EMOJI[t] ?? ""} ${t}`} onRemove={() => toggle("types", t)} accent={getTypeColor(t).accent} />
        ))}

        {activeCount > 0 && (
          <button onClick={reset} style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"var(--text-faint)", background:"none", border:"none", cursor:"pointer" }}>
            <X size={12} /> Clear all
          </button>
        )}

        {/* Count */}
        <span style={{ marginLeft:"auto", fontSize:12, color:"var(--text-faint)" }}>
          <span style={{ color:"var(--text)", fontWeight:600 }}>{filteredCount}</span> / {totalCount} Pokémon
        </span>
      </div>

      {/* ── Expandable panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="filter-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            style={{ overflow: "hidden", marginTop: 10 }}
          >
            <div className="filter-panel" style={{ display:"grid", gap:20, gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))" }}>

              {/* Types */}
              <div>
                <p style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", color:"var(--text-faint)", marginBottom:8 }}>Type</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:5 }}>
                  {ALL_TYPES.map(type => {
                    const tc = getTypeColor(type);
                    const active = filters.types.includes(type);
                    return (
                      <button
                        key={type}
                        onClick={() => toggle("types", type)}
                        className={`filter-type-btn ${active ? 'active ' + tc.accent : ''}`}
                      >
                        {TYPE_EMOJI[type]} {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Generation */}
              <div>
                <p style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", color:"var(--text-faint)", marginBottom:8 }}>Region</p>
                <div style={{ display:"flex", flexDirection:"column", gap:4 }}>
                  {Object.entries(GENERATION_RANGES).map(([gen, info]) => {
                    const g = parseInt(gen);
                    const active = filters.generation === g;
                    return (
                      <button
                        key={gen}
                        onClick={() => toggle("generation", g)}
                        className={`filter-region-btn ${active ? 'active' : ''}`}
                      >
                        <span>{info.region}</span>
                        <span style={{ fontSize:10, opacity:0.6 }}>Gen {gen} · #{info.min}–#{info.max}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Special */}
              <div>
                <p style={{ fontSize:10, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", color:"var(--text-faint)", marginBottom:8 }}>Special</p>
                <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
                  {[
                    { key:"isMega" as const,      label:"✨ Mega",        desc:"Mega-evolved forms", color:"#3b82f6" },
                    { key:"isLegendary" as const,  label:"🌟 Legendary",   desc:"Rare legendary Pokémon", color:"#eab308" },
                    { key:"isMythical" as const,   label:"💫 Mythical",    desc:"Mythical event Pokémon", color:"#a855f7" },
                  ].map(({ key, label, desc, color }) => {
                    const active = filters[key] === true;
                    return (
                      <button
                        key={key}
                        onClick={() => toggle(key, true)}
                        className="filter-special-btn"
                        style={{
                          borderColor: active ? color : undefined,
                          background: active ? color + "18" : undefined,
                          color: active ? color : undefined,
                        }}
                      >
                        <span style={{ fontSize:13, fontWeight:700 }}>{label}</span>
                        <span style={{ fontSize:11, opacity:0.6, marginTop:1 }}>{desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Chip: React.FC<{ label: string; onRemove: () => void; accent?: string }> = ({ label, onRemove, accent }) => (
  <span
    className={accent}
    style={{
      display:"inline-flex", alignItems:"center", gap:4,
      padding:"4px 10px", borderRadius:9999,
      fontSize:11, fontWeight:700, color:"white",
      background: accent ? undefined : "var(--surface-2)",
    }}
  >
    {label}
    <button onClick={(e) => { e.stopPropagation(); onRemove(); }} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", opacity:0.7 }}>
      <X size={11} color="white" />
    </button>
  </span>
);
