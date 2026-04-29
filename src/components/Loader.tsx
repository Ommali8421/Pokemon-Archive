import React from "react";

export const Loader: React.FC = () => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0 }}>
    <img
      src="/pokeball.webp"
      alt="Loading…"
      className="loader-ball"
    />
    <div className="loader-shadow" />
    <p className="loader-text">Loading Pokémon data…</p>
  </div>
);
