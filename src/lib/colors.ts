export interface TypeColor {
  bg: string;
  border: string;
  text: string;
  accent: string;
}

export const POKEMON_TYPE_COLORS: Record<string, TypeColor> = {
  normal: { bg: "bg-slate-100", border: "border-slate-300", text: "text-slate-900", accent: "bg-slate-500" },
  fire: { bg: "bg-orange-100", border: "border-orange-300", text: "text-orange-900", accent: "bg-orange-500" },
  water: { bg: "bg-blue-100", border: "border-blue-300", text: "text-blue-900", accent: "bg-blue-500" },
  electric: { bg: "bg-yellow-100", border: "border-yellow-300", text: "text-yellow-900", accent: "bg-yellow-500" },
  grass: { bg: "bg-green-100", border: "border-green-300", text: "text-green-900", accent: "bg-green-500" },
  ice: { bg: "bg-cyan-100", border: "border-cyan-300", text: "text-cyan-900", accent: "bg-cyan-500" },
  fighting: { bg: "bg-red-100", border: "border-red-300", text: "text-red-900", accent: "bg-red-500" },
  poison: { bg: "bg-purple-100", border: "border-purple-300", text: "text-purple-900", accent: "bg-purple-500" },
  ground: { bg: "bg-amber-100", border: "border-amber-300", text: "text-amber-900", accent: "bg-amber-500" },
  flying: { bg: "bg-indigo-100", border: "border-indigo-300", text: "text-indigo-900", accent: "bg-indigo-500" },
  psychic: { bg: "bg-pink-100", border: "border-pink-300", text: "text-pink-900", accent: "bg-pink-500" },
  bug: { bg: "bg-lime-100", border: "border-lime-300", text: "text-lime-900", accent: "bg-lime-500" },
  rock: { bg: "bg-stone-100", border: "border-stone-300", text: "text-stone-900", accent: "bg-stone-500" },
  ghost: { bg: "bg-violet-100", border: "border-violet-300", text: "text-violet-900", accent: "bg-violet-500" },
  dragon: { bg: "bg-blue-200", border: "border-blue-400", text: "text-blue-950", accent: "bg-blue-600" },
  dark: { bg: "bg-gray-200", border: "border-gray-400", text: "text-gray-950", accent: "bg-gray-600" },
  steel: { bg: "bg-zinc-100", border: "border-zinc-300", text: "text-zinc-900", accent: "bg-zinc-500" },
  fairy: { bg: "bg-rose-100", border: "border-rose-300", text: "text-rose-900", accent: "bg-rose-500" },
  default: { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-900", accent: "bg-slate-500" },
};

export function getTypeColor(type: string | undefined): TypeColor {
  if (!type) return POKEMON_TYPE_COLORS["default"];
  
  const normalizedType = type.toLowerCase();
  return POKEMON_TYPE_COLORS[normalizedType] || POKEMON_TYPE_COLORS["default"];
}
