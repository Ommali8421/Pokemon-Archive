import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getCharacterId(url: string): string {
  const match = url.match(/\/(\d+)\/$/);
  return match ? match[1] : "";
}
