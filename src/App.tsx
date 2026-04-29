import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, ChevronDown, Sun, Moon } from "lucide-react";
import { Pokemon, fetchAllPokemon } from "./services/pokeapi";
import { CharacterCard } from "./components/CharacterCard";
import { CharacterModal } from "./components/CharacterModal";
import { Loader } from "./components/Loader";
import { FilterBar, FilterState, defaultFilters } from "./components/FilterBar";
import { useDebounce } from "./hooks/useDebounce";
import { useTheme } from "./context/ThemeContext";

const ITEMS_PER_PAGE = 32;

export default function App() {
  const { theme, toggle } = useTheme();
  const [allPokemon, setAllPokemon]       = useState<Pokemon[]>([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState<string | null>(null);
  const [visibleCount, setVisibleCount]   = useState(ITEMS_PER_PAGE);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [retryTrigger, setRetryTrigger]   = useState(0);
  const [searchQuery, setSearchQuery]     = useState("");
  const [filters, setFilters]             = useState<FilterState>(defaultFilters);

  const debouncedSearch = useDebounce(searchQuery, 300);

  useEffect(() => { setVisibleCount(ITEMS_PER_PAGE); }, [debouncedSearch, filters]);

  useEffect(() => {
    let mounted = true;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchAllPokemon();
        if (mounted) setAllPokemon(data);
      } catch {
        if (mounted) setError("Failed to load Pokémon. Please check your connection and try again.");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    load();
    return () => { mounted = false; };
  }, [retryTrigger]);

  const filteredPokemon = useMemo(() => {
    let list = [...allPokemon];

    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.id.toString().includes(q) ||
        p.types.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filters.types.length > 0)
      list = list.filter(p => filters.types.every(t => p.types.includes(t)));

    if (filters.generation !== null)
      list = list.filter(p => p.generation === filters.generation);

    if (filters.isMega === true)      list = list.filter(p => p.isMega);
    if (filters.isLegendary === true) list = list.filter(p => p.isLegendary);
    if (filters.isMythical === true)  list = list.filter(p => p.isMythical);

    switch (filters.sortBy) {
      case "name":    list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "hp":      list.sort((a, b) => b.stats.hp - a.stats.hp); break;
      case "attack":  list.sort((a, b) => b.stats.attack - a.stats.attack); break;
      case "speed":   list.sort((a, b) => b.stats.speed - a.stats.speed); break;
      default:        list.sort((a, b) => a.id - b.id);
    }

    return list;
  }, [allPokemon, debouncedSearch, filters]);

  const currentPokemon = useMemo(() => filteredPokemon.slice(0, visibleCount), [filteredPokemon, visibleCount]);
  const hasMore = visibleCount < filteredPokemon.length;

  return (
    <div style={{ minHeight: "100vh" }}>

      {/* ── Header ── */}
      <header className="poke-header">
        <div style={{ maxWidth: 1400, margin: "0 auto", display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>

          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <img src="/pokeball.webp" alt="Pokéball Logo" className="logo-ball" />
            <h1 style={{ fontSize: 18, fontWeight: 800, color: "var(--text)", letterSpacing: "-0.01em" }}>
              Pokémon <span style={{ color: "var(--red)" }}>Archive</span>
            </h1>
          </div>

          {/* Search */}
          <div style={{ position: "relative", flex: 1, minWidth: 160 }}>
            <Search size={15} style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--text-faint)", pointerEvents: "none" }} />
            <input
              className="poke-search"
              type="text"
              placeholder="Search by name, ID, or type…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Count pill */}
          {!loading && (
            <div style={{
              flexShrink: 0, padding: "5px 12px", borderRadius: 9999,
              background: "var(--surface-2)", border: "1px solid var(--border)",
              fontSize: 12, color: "var(--text-muted)", display: "flex", gap: 4
            }}>
              <span style={{ fontWeight: 700, color: "var(--text)" }}>{allPokemon.length}</span> Pokémon
            </div>
          )}

          {/* Dark/Light toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={toggle}
            style={{
              flexShrink: 0, width: 38, height: 38, borderRadius: "50%",
              background: "var(--surface-2)", border: "1px solid var(--border-2)",
              display: "flex", alignItems: "center", justifyContent: "center",
              cursor: "pointer", color: "var(--text)", transition: "background 0.2s",
            }}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            <AnimatePresence mode="wait">
              {theme === "dark" ? (
                <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Sun size={16} />
                </motion.div>
              ) : (
                <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                  <Moon size={16} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "24px 20px" }}>
        {loading && allPokemon.length === 0 ? (
          <div style={{ height: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Loader />
          </div>
        ) : error ? (
          <div style={{ height: "60vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, textAlign: "center" }}>
            <p style={{ fontSize: 18, color: "var(--red)" }}>{error}</p>
            <button
              onClick={() => setRetryTrigger(p => p + 1)}
              style={{
                padding: "10px 24px", borderRadius: 12, border: "none",
                background: "var(--red)", color: "white", fontWeight: 700, fontSize: 14,
                cursor: "pointer", boxShadow: "0 4px 16px var(--red-glow)",
              }}
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            {/* Filters */}
            <div style={{ marginBottom: 20 }}>
              <FilterBar
                filters={filters}
                onFilterChange={setFilters}
                totalCount={allPokemon.length}
                filteredCount={filteredPokemon.length}
              />
            </div>

            {/* Grid */}
            <motion.div
              layout
              style={{
                display: "grid",
                gap: 14,
                gridTemplateColumns: "repeat(auto-fill, minmax(170px, 1fr))",
              }}
            >
              <AnimatePresence mode="popLayout">
                {currentPokemon.map((p) => (
                  <CharacterCard key={p.id} person={p} onClick={setSelectedPokemon} />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Empty state */}
            {filteredPokemon.length === 0 && (
              <div style={{ padding: "80px 0", textAlign: "center" }}>
                <p style={{ fontSize: 48, marginBottom: 12 }}>🔍</p>
                <p style={{ fontSize: 16, color: "var(--text-muted)" }}>No Pokémon match your filters.</p>
                <button
                  onClick={() => { setFilters(defaultFilters); setSearchQuery(""); }}
                  style={{ marginTop: 12, background: "none", border: "none", color: "var(--red)", fontSize: 13, cursor: "pointer", textDecoration: "underline" }}
                >
                  Clear all filters
                </button>
              </div>
            )}

            {/* Load more */}
            {hasMore && (
              <div style={{ marginTop: 40, display: "flex", justifyContent: "center" }}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setVisibleCount(p => p + ITEMS_PER_PAGE)}
                  style={{
                    display: "flex", alignItems: "center", gap: 8,
                    padding: "12px 32px", borderRadius: 14,
                    background: "var(--surface-2)", border: "1px solid var(--border-2)",
                    color: "var(--text)", fontSize: 14, fontWeight: 600, cursor: "pointer",
                    boxShadow: "0 4px 20px var(--shadow)",
                  }}
                >
                  Load More Pokémon
                  <ChevronDown size={16} style={{ transition: "transform 0.2s" }} />
                </motion.button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Modal */}
      <AnimatePresence>
        {selectedPokemon && (
          <CharacterModal person={selectedPokemon} onClose={() => setSelectedPokemon(null)} />
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer style={{ marginTop: 60, borderTop: "1px solid var(--border)", padding: "24px 20px", textAlign: "center", fontSize: 12, color: "var(--text-faint)" }}>
        © 2025 Pokémon Archive · Data from <span style={{ color: "var(--text-muted)" }}>PokéAPI</span>
      </footer>
    </div>
  );
}
