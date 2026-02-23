import { useState } from "react";
import { motion } from "motion/react";
import { X, Ruler, Weight, Globe, Users, Shield, Sword } from "lucide-react";
import { Person } from "../services/swapi";

interface CharacterModalProps {
  person: Person;
  onClose: () => void;
}

export function CharacterModal({ person, onClose }: CharacterModalProps) {
  const [imageError, setImageError] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageUrl = imageError 
    ? `https://picsum.photos/seed/${encodeURIComponent(person.name)}/800/400`
    : person.image;

  const formatValue = (value: string | number | undefined | null, unit: string = "") => {
    if (value === undefined || value === null || value === "") return "N/A";
    return `${value}${unit}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-gray-900"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-white/20 p-2 text-gray-500 backdrop-blur-md transition-colors hover:bg-white/40 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative h-64 w-full overflow-hidden bg-gray-100 sm:h-80">
          {!imageLoaded && (
            <div className="absolute inset-0 animate-pulse bg-gray-300 dark:bg-gray-700" />
          )}
          <img
            src={imageUrl}
            alt={person.name}
            className={`h-full w-full object-cover object-top transition-opacity duration-700 ${
              imageLoaded ? "opacity-100" : "opacity-0"
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">{person.name}</h2>
            <div className="mt-2 flex items-center gap-2 text-gray-300">
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
                Born: {formatValue(person.born)}
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 text-sm font-medium backdrop-blur-sm">
                Died: {formatValue(person.died)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Personal Details</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                  <Ruler className="h-5 w-5 text-blue-500" />
                  <span>Height: {formatValue(person.height, "m")}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                  <Weight className="h-5 w-5 text-green-500" />
                  <span>Mass: {formatValue(person.mass, "kg")}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                  <Globe className="h-5 w-5 text-purple-500" />
                  <span>Homeworld: {formatValue(person.homeworld)}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600 dark:text-gray-300">
                  <Users className="h-5 w-5 text-orange-500" />
                  <span className="capitalize">Species: {formatValue(person.species)}</span>
                </div>
              </div>

              <div className="pt-4">
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Shield className="h-5 w-5 text-blue-500" />
                  Affiliations
                </h3>
                {person.affiliations && person.affiliations.length > 0 ? (
                  <ul className="list-inside list-disc space-y-1 text-gray-600 dark:text-gray-300">
                    {person.affiliations.map((affiliation, index) => (
                      <li key={index}>{affiliation}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-500 italic">No affiliations recorded</p>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="mb-3 text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                  <Sword className="h-5 w-5 text-red-500" />
                  Jedi Lineage
                </h3>
                
                <div className="mb-4">
                  <h4 className="mb-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Masters</h4>
                  {person.masters && person.masters.length > 0 ? (
                    <ul className="list-inside list-disc space-y-1 text-gray-600 dark:text-gray-300">
                      {person.masters.map((master, index) => (
                        <li key={index}>{master}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No masters recorded</p>
                  )}
                </div>

                <div>
                  <h4 className="mb-2 text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Apprentices</h4>
                  {person.apprentices && person.apprentices.length > 0 ? (
                    <ul className="list-inside list-disc space-y-1 text-gray-600 dark:text-gray-300">
                      {person.apprentices.map((apprentice, index) => (
                        <li key={index}>{apprentice}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-gray-500 italic">No apprentices recorded</p>
                  )}
                </div>
              </div>
              
              {person.wiki && (
                <div className="pt-4">
                  <a 
                    href={person.wiki} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                  >
                    View Wiki Profile
                    <Globe className="h-4 w-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
