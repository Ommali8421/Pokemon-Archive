export interface SpeciesColor {
  bg: string;
  border: string;
  text: string;
  accent: string;
}

export const SPECIES_COLORS: Record<string, SpeciesColor> = {
  "human": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-900", accent: "bg-blue-500" },
  "droid": { bg: "bg-zinc-50", border: "border-zinc-200", text: "text-zinc-900", accent: "bg-zinc-500" },
  "wookiee": { bg: "bg-amber-50", border: "border-amber-200", text: "text-amber-900", accent: "bg-amber-500" },
  "rodian": { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-900", accent: "bg-emerald-500" },
  "hutt": { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-900", accent: "bg-orange-500" },
  "yoda's species": { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-900", accent: "bg-purple-500" },
  "default": { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-900", accent: "bg-slate-500" },
};

export function getSpeciesColor(species: string | undefined): SpeciesColor {
  if (!species) return SPECIES_COLORS["default"];
  
  const normalizedSpecies = species.toLowerCase();
  return SPECIES_COLORS[normalizedSpecies] || SPECIES_COLORS["default"];
}
