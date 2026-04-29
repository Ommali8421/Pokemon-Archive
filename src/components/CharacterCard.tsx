import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pokemon } from "../services/pokeapi";
import { getTypeColor } from "../lib/colors";
import { Star, Zap } from "lucide-react";

interface CharacterCardProps {
  person: Pokemon;
  onClick: (person: Pokemon) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ person, onClick }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const mainType = person.types[0];
  const colors = getTypeColor(mainType);

  const totalStats =
    person.stats.hp + person.stats.attack + person.stats.defense +
    person.stats.specialAttack + person.stats.specialDefense + person.stats.speed;

  const bstPct = Math.min(100, Math.round((totalStats / 720) * 100));

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      className="poke-card"
      onClick={() => onClick(person)}
    >
      {/* ── Image area ── */}
      <div className={`poke-card-image-wrap ${colors.bg}`}>
        {/* Pokéball watermark */}
        <div className="poke-card-ball" />

        {/* ID */}
        <span className="poke-card-id">#{person.id.toString().padStart(4, "0")}</span>

        {/* Special badges */}
        {(person.isLegendary || person.isMythical || person.isMega) && (
          <div className="poke-card-badges">
            {person.isLegendary && (
              <span className="poke-badge" style={{ background: "rgba(234,179,8,0.9)" }}>
                <Star size={8} /> Legendary
              </span>
            )}
            {person.isMythical && (
              <span className="poke-badge" style={{ background: "rgba(168,85,247,0.9)" }}>
                <Zap size={8} /> Mythical
              </span>
            )}
            {person.isMega && (
              <span className="poke-badge" style={{ background: "rgba(59,130,246,0.9)" }}>
                ✨ Mega
              </span>
            )}
          </div>
        )}

        {/* Pokémon image */}
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div style={{
              width: 32, height: 32, borderRadius: "50%",
              border: "3px solid rgba(255,255,255,0.2)",
              borderTopColor: "rgba(255,255,255,0.7)",
              animation: "pokespin 0.9s linear infinite"
            }} />
          </div>
        )}
        <img
          src={person.image}
          alt={person.name}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
          style={{ opacity: imageLoaded ? 1 : 0, transition: "opacity 0.4s ease" }}
        />
      </div>

      {/* ── Info area ── */}
      <div className="poke-card-body">
        {/* Name */}
        <div className="poke-card-name">{person.name}</div>

        {/* Type pills */}
        <div className="poke-card-types">
          {person.types.map((type) => {
            const tc = getTypeColor(type);
            return (
              <span key={type} className={`poke-type-pill ${tc.accent}`}>
                {type}
              </span>
            );
          })}
        </div>

        {/* BST bar */}
        <div className="poke-card-bst">
          <div className="poke-card-bst-label">
            <span>Base Total</span>
            <span style={{ color: "var(--text-muted)", fontWeight: 600 }}>{totalStats}</span>
          </div>
          <div className="poke-card-bst-bar">
            <div
              className={`poke-card-bst-fill ${colors.accent}`}
              style={{ width: `${bstPct}%` }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};
