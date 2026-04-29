export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: string[];
  abilities: string[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
  image: string;
  description?: string;
  generation: number;
  isMega: boolean;
  isLegendary: boolean;
  isMythical: boolean;
  captureRate?: number;
  color?: string;
  eggGroups?: string[];
  growthRate?: string;
  baseExperience?: number;
}

const BASE_URL = "https://pokeapi.co/api/v2";

// Generation ID ranges
export const GENERATION_RANGES: Record<number, { min: number; max: number; name: string; region: string }> = {
  1: { min: 1,   max: 151,  name: "Generation I",   region: "Kanto" },
  2: { min: 152,  max: 251,  name: "Generation II",  region: "Johto" },
  3: { min: 252,  max: 386,  name: "Generation III", region: "Hoenn" },
  4: { min: 387,  max: 493,  name: "Generation IV",  region: "Sinnoh" },
  5: { min: 494,  max: 649,  name: "Generation V",   region: "Unova" },
  6: { min: 650,  max: 721,  name: "Generation VI",  region: "Kalos" },
  7: { min: 722,  max: 809,  name: "Generation VII", region: "Alola" },
  8: { min: 810,  max: 905,  name: "Generation VIII",region: "Galar" },
  9: { min: 906,  max: 1025, name: "Generation IX",  region: "Paldea" },
};

export function getGenerationFromId(id: number): number {
  for (const [gen, range] of Object.entries(GENERATION_RANGES)) {
    if (id >= range.min && id <= range.max) return parseInt(gen);
  }
  return 0;
}

export const ALL_TYPES = [
  "normal","fire","water","electric","grass","ice","fighting","poison",
  "ground","flying","psychic","bug","rock","ghost","dragon","dark","steel","fairy"
];

export async function fetchAllPokemon(limit = 1025): Promise<Pokemon[]> {
  const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
  if (!response.ok) throw new Error(`Failed to fetch Pokemon list: ${response.statusText}`);
  const data = await response.json();

  const pokemonDetails = await Promise.all(
    data.results.map(async (p: { url: string }) => {
      const res = await fetch(p.url);
      const details = await res.json();

      const speciesRes = await fetch(details.species.url);
      const speciesData = await speciesRes.json();

      const description = speciesData.flavor_text_entries.find(
        (entry: any) => entry.language.name === "en"
      )?.flavor_text.replace(/[\f\n\r]/g, " ");

      const isMega = details.name.includes("mega") || details.name.includes("-mega");
      const id: number = details.id;

      return {
        id,
        name: details.name
          .split("-")
          .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
          .join("-"),
        height: details.height,
        weight: details.weight,
        types: details.types.map((t: any) => t.type.name),
        abilities: details.abilities.map((a: any) => a.ability.name),
        stats: {
          hp: details.stats[0]?.base_stat ?? 0,
          attack: details.stats[1]?.base_stat ?? 0,
          defense: details.stats[2]?.base_stat ?? 0,
          specialAttack: details.stats[3]?.base_stat ?? 0,
          specialDefense: details.stats[4]?.base_stat ?? 0,
          speed: details.stats[5]?.base_stat ?? 0,
        },
        image:
          details.sprites?.other?.["official-artwork"]?.front_default ||
          details.sprites?.front_default ||
          "",
        description,
        generation: getGenerationFromId(id),
        isMega,
        isLegendary: speciesData.is_legendary ?? false,
        isMythical: speciesData.is_mythical ?? false,
        captureRate: speciesData.capture_rate,
        color: speciesData.color?.name,
        eggGroups: speciesData.egg_groups?.map((e: any) => e.name) ?? [],
        growthRate: speciesData.growth_rate?.name,
        baseExperience: details.base_experience,
      } as Pokemon;
    })
  );

  return pokemonDetails.sort((a, b) => a.id - b.id);
}
