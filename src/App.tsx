import { useEffect, useState, useMemo } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Search, ChevronDown } from "lucide-react";
import { Person, fetchAllCharacters } from "./services/swapi";
import { CharacterCard } from "./components/CharacterCard";
import { CharacterModal } from "./components/CharacterModal";
import { Loader } from "./components/Loader";
import { useDebounce } from "./hooks/useDebounce";

const ITEMS_PER_PAGE = 24;

export default function App() {
  const [allPeople, setAllPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [retryTrigger, setRetryTrigger] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Reset visible count when search changes
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [debouncedSearch]);

  // Fetch all characters once
  useEffect(() => {
    let mounted = true;

    async function loadPeople() {
      try {
        setLoading(true);
        setError(null);
        
        const data = await fetchAllCharacters();
        
        if (mounted) {
          setAllPeople(data);
        }
      } catch (err) {
        if (mounted) {
          setError("Failed to load characters. Please try again later.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    }

    loadPeople();

    return () => {
      mounted = false;
    };
  }, [retryTrigger]);

  // Filter locally
  const filteredPeople = useMemo(() => {
    if (!debouncedSearch) return allPeople;
    const lowerSearch = debouncedSearch.toLowerCase();
    return allPeople.filter(person => 
      person.name.toLowerCase().includes(lowerSearch)
    );
  }, [allPeople, debouncedSearch]);

  const currentPeople = useMemo(() => {
    return filteredPeople.slice(0, visibleCount);
  }, [filteredPeople, visibleCount]);

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE);
  };

  const handleRetry = () => {
    setRetryTrigger((prev) => prev + 1);
  };

  const hasMore = visibleCount < filteredPeople.length;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white/80 px-6 py-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-3xl">
            Star Wars Characters
          </h1>
          <div className="relative w-full max-w-md">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 pl-10 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:focus:border-blue-500 dark:focus:ring-blue-500"
              placeholder="Search characters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Loader />
          </div>
        ) : error ? (
          <div className="flex h-64 flex-col items-center justify-center text-center">
            <div className="mb-4 text-red-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-12 w-12"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Something went wrong</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">{error}</p>
            <button
              onClick={handleRetry}
              className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Try Again
            </button>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              {currentPeople.map((person) => (
                <CharacterCard
                  key={person.id}
                  person={person}
                  onClick={setSelectedPerson}
                />
              ))}
            </motion.div>

            {filteredPeople.length > 0 ? (
              <div className="mt-12 flex justify-center">
                {hasMore && (
                  <button
                    onClick={handleLoadMore}
                    className="flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-medium text-gray-900 shadow-lg transition-all hover:bg-gray-50 hover:shadow-xl dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700"
                  >
                    Load More Characters
                    <ChevronDown className="h-4 w-4" />
                  </button>
                )}
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center text-center">
                <p className="text-lg text-gray-500 dark:text-gray-400">
                  No characters found matching "{debouncedSearch}"
                </p>
              </div>
            )}
          </>
        )}
      </main>

      <AnimatePresence>
        {selectedPerson && (
          <CharacterModal
            person={selectedPerson}
            onClose={() => setSelectedPerson(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
