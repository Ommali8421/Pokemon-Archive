import { motion } from "motion/react";
import React, { useState } from "react";
import { Person } from "../services/swapi";
import { getSpeciesColor } from "../lib/colors";
import { cn } from "../lib/utils";

interface CharacterCardProps {
  person: Person;
  onClick: (person: Person) => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ person, onClick }) => {
  const colors = getSpeciesColor(person.species);
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  // Use API image, fallback to picsum if it fails
  const imageUrl = imageError 
    ? `https://picsum.photos/seed/${encodeURIComponent(person.name)}/400/300`
    : person.image;

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "group cursor-pointer overflow-hidden rounded-xl border-2 shadow-sm transition-all hover:shadow-xl",
        colors.bg,
        colors.border
      )}
      onClick={() => onClick(person)}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-200">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gray-300 dark:bg-gray-700" />
        )}
        <img
          src={imageUrl}
          alt={person.name}
          className={cn(
            "h-full w-full object-cover transition-all duration-700 group-hover:scale-110",
            imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          )}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 transition-opacity group-hover:opacity-80" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <h3 className="text-xl font-bold text-white drop-shadow-md">{person.name}</h3>
        </div>
      </div>
      <div className={cn("p-4", colors.text)}>
        <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                {person.gender || "Unknown"}
            </span>
            <div className={cn("h-2 w-2 rounded-full", colors.accent)} />
        </div>
      </div>
    </motion.div>
  );
};
