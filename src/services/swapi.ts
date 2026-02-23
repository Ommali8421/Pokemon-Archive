export interface Person {
  id: number;
  name: string;
  height: number;
  mass: number;
  gender: string;
  homeworld: string;
  wiki: string;
  image: string;
  born: number;
  bornLocation: string;
  died: number;
  diedLocation: string;
  species: string;
  hairColor: string;
  eyeColor: string;
  skinColor: string;
  cybernetics: string;
  affiliations: string[];
  masters: string[];
  apprentices: string[];
  formerAffiliations: string[];
}

const BASE_URL = "https://rawcdn.githack.com/akabab/starwars-api/0.2.1/api";

export async function fetchAllCharacters(): Promise<Person[]> {
  const response = await fetch(`${BASE_URL}/all.json`);
  if (!response.ok) {
    throw new Error(`Failed to fetch characters: ${response.statusText}`);
  }
  return response.json();
}
