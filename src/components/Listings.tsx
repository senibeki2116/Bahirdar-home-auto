import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  MapPin,
  House,
  CarFront,
  LayoutGrid,
  Heart,
  Search,
  SearchX,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { getListings } from "../data/listings";

export type FilterType = "All" | "House" | "Car" | "Sale" | "Rent";

interface ListingsProps {
  searchQuery?: string;
  searchCategory?: FilterType;
  searchVersion?: number;
}

const filters: FilterType[] = ["All", "House", "Car", "Sale", "Rent"];

export default function Listings({
  searchQuery = "",
  searchCategory = "All",
  searchVersion = 0,
}: ListingsProps) {
  // ==========================================
  // STATES
  // ==========================================

  const [listings, setListings] = useState(() => getListings());

  const [filter, setFilter] = useState<FilterType>("All");

  const [favorites, setFavorites] = useState<number[]>([]);

  const [localSearch, setLocalSearch] = useState("");

  // ==========================================
  // REFRESH LISTINGS
  // ==========================================

  useEffect(() => {
    const refreshListings = () => {
      setListings(getListings());
    };

    refreshListings();

    window.addEventListener("focus", refreshListings);

    window.addEventListener("pageshow", refreshListings);

    window.addEventListener("storage", refreshListings);

    return () => {
      window.removeEventListener("focus", refreshListings);

      window.removeEventListener("pageshow", refreshListings);

      window.removeEventListener("storage", refreshListings);
    };
  }, []);

  // ==========================================
  // RECEIVE HOMEPAGE SEARCH
  // ==========================================

  useEffect(() => {
    setFilter(searchCategory);
    setLocalSearch(searchQuery);
  }, [searchQuery, searchCategory, searchVersion]);

  // ==========================================
  // FILTER AND SEARCH
  // ==========================================

  const filteredListings = listings.filter((item) => {
    const matchesFilter =
      filter === "All" || item.category === filter || item.type === filter;

    const searchableText = `
        ${item.title}
        ${item.category}
        ${item.type}
        ${item.location}
        ${item.details}
        ${item.priceLabel}
        ${item.description || ""}
      `.toLowerCase();

    const searchWords = localSearch
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean);

    const matchesSearch = searchWords.every((word) =>
      searchableText.includes(word),
    );

    return matchesFilter && matchesSearch;
  });

  // ==========================================
  // FAVORITES
  // ==========================================

  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  // ==========================================
  // RESET SEARCH
  // ==========================================

  const clearSearch = () => {
    setFilter("All");
    setLocalSearch("");
    setListings(getListings());
  };

  const hasActiveFilters = filter !== "All" || localSearch.trim().length > 0;

  // ==========================================
  // UI
  // ==========================================

  return (
    <section
      id="listings"
      className="bg-[#F8F7F3] px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* ======================================
            UNIQUE SECTION HEADER
        ======================================= */}

        <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-12 bg-[#D6BA78]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A58A50]">
                Explore the marketplace
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-[1.15] tracking-tight text-[#102E35] md:text-6xl">
              Featured
              <br />
              <span className="font-serif font-normal italic text-[#1D5C63]">
                listings.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-7 text-gray-500 md:text-base">
              Explore houses and cars available for sale or rent in Bahir Dar.
              Your next opportunity is waiting.
            </p>
          </div>

          {/* MARKETPLACE LOCATION */}

          <div className="flex w-fit items-center gap-3 rounded-full border border-[#102E35]/10 bg-white px-5 py-3 text-sm text-[#102E35] shadow-sm">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D6BA78]/20">
              <MapPin size={17} className="text-[#A58A50]" />
            </span>
            Bahir Dar, Ethiopia
          </div>
        </div>

        {/* ======================================
            SEARCH BAR
        ======================================= */}

        <div className="mb-8 flex flex-col gap-3 rounded-2xl border border-[#102E35]/10 bg-white p-3 shadow-sm sm:flex-row">
          <div className="flex flex-1 items-center gap-3 px-3">
            <Search size={22} className="shrink-0 text-[#A58A50]" />

            <input
              type="search"
              value={localSearch}
              onChange={(event) => setLocalSearch(event.target.value)}
              placeholder="Search houses, apartments, cars..."
              className="w-full bg-transparent py-4 text-sm text-[#102E35] outline-none placeholder:text-gray-400"
            />
          </div>

          <button
            type="button"
            onClick={clearSearch}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#102E35] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1D5C63]"
          >
            <RotateCcw size={17} />
            Clear Search
          </button>
        </div>

        {/* ======================================
            FILTERS
        ======================================= */}

        <div className="mb-10 flex flex-wrap items-center gap-3">
          <div className="mr-2 flex items-center gap-2 text-sm font-medium text-[#102E35]">
            <SlidersHorizontal size={18} />

            <span className="hidden sm:inline">Filters:</span>
          </div>

          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              aria-pressed={filter === item}
              className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ${
                filter === item
                  ? "bg-[#102E35] text-white shadow-lg"
                  : "border border-[#102E35]/10 bg-white text-[#102E35] hover:border-[#D6BA78] hover:bg-[#D6BA78]/20"
              }`}
            >
              {item === "All" && <LayoutGrid size={16} />}

              {item === "House" && <House size={16} />}

              {item === "Car" && <CarFront size={16} />}

              {item}
            </button>
          ))}

          <span className="ml-auto rounded-full bg-[#102E35]/5 px-4 py-2 text-sm font-medium text-[#647477]">
            {filteredListings.length}{" "}
            {filteredListings.length === 1 ? "listing" : "listings"}
          </span>
        </div>

        {/* ======================================
            ACTIVE SEARCH MESSAGE
        ======================================= */}

        {hasActiveFilters && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#D6BA78]/15 px-5 py-4">
            <p className="text-sm text-[#102E35]">
              {localSearch.trim()
                ? `Showing results for "${localSearch}"`
                : `Showing ${filter.toLowerCase()} listings`}
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="text-sm font-semibold text-[#1D5C63] underline transition hover:text-[#102E35]"
            >
              Reset results
            </button>
          </div>
        )}

        {/* ======================================
            LISTINGS GRID
        ======================================= */}

        <motion.div
          layout
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredListings.map((item, index) => (
              <motion.article
                key={item.id}
                layout
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.05, 0.3),
                }}
                className="group overflow-hidden rounded-2xl border border-[#102E35]/5 bg-white shadow-sm transition-shadow duration-500 hover:shadow-2xl"
              >
                {/* LISTING IMAGE */}

                <div className="relative h-60 overflow-hidden bg-[#102E35]/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(event) => {
                      const image = event.currentTarget;

                      if (!image.dataset.fallback) {
                        image.dataset.fallback = "true";

                        image.src = "/images/bahirdar.png";
                      } else {
                        image.style.visibility = "hidden";
                      }
                    }}
                  />

                  {/* IMAGE OVERLAY */}

                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-black/10" />

                  {/* CATEGORY BADGES */}

                  <div className="absolute left-4 top-4 flex flex-col gap-2">
                    <span className="w-fit rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#102E35] shadow-sm">
                      {item.category}
                    </span>

                    <span className="w-fit rounded-full bg-[#D6BA78] px-3 py-1.5 text-xs font-semibold text-[#102E35] shadow-sm">
                      For {item.type}
                    </span>
                  </div>

                  {/* FAVORITE BUTTON */}

                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.id)}
                    aria-label={
                      favorites.includes(item.id)
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    aria-pressed={favorites.includes(item.id)}
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-[#102E35] shadow-md backdrop-blur transition-all duration-300 hover:scale-110"
                  >
                    <Heart
                      size={20}
                      className={
                        favorites.includes(item.id)
                          ? "fill-red-500 text-red-500"
                          : ""
                      }
                    />
                  </button>
                </div>

                {/* LISTING INFORMATION */}

                <div className="p-5">
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.15em] text-[#A58A50]">
                    {item.category === "House" ? "Property" : "Vehicle"}
                  </p>

                  <h3 className="text-lg font-semibold text-[#102E35]">
                    {item.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-400">
                    <MapPin size={15} className="shrink-0" />

                    {item.location}
                  </div>

                  <p className="mt-4 min-h-10 text-sm leading-6 text-gray-500">
                    {item.details}
                  </p>

                  <div className="my-5 h-px bg-gray-100" />

                  {/* PRICE */}

                  <p className="text-lg font-bold text-[#1D5C63]">
                    {item.priceLabel}
                  </p>

                  {/* DETAILS LINK */}

                  <Link
                    to={`/listing/${item.id}`}
                    className="mt-5 flex w-full items-center justify-between rounded-xl bg-[#F8F7F3] px-4 py-3.5 text-sm font-semibold text-[#102E35] transition-all duration-300 hover:bg-[#102E35] hover:text-white"
                  >
                    View Details
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* ======================================
            EMPTY STATE
        ======================================= */}

        {filteredListings.length === 0 && (
          <motion.div
            initial={{
              opacity: 0,
              y: 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="flex flex-col items-center rounded-3xl border border-dashed border-[#102E35]/20 bg-white px-6 py-20 text-center"
          >
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#D6BA78]/20">
              <SearchX size={36} className="text-[#A58A50]" />
            </div>

            <h3 className="text-2xl font-semibold text-[#102E35]">
              No listings found
            </h3>

            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
              We couldn't find anything matching your search. Try another
              keyword or explore all available listings.
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="mt-7 rounded-full bg-[#102E35] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#1D5C63]"
            >
              Explore all listings
            </button>
          </motion.div>
        )}

        {/* ======================================
            SECTION ENDING
        ======================================= */}

        <div className="mt-16 flex flex-col items-center justify-center gap-4 text-center">
          <div className="h-px w-16 bg-[#D6BA78]" />

          <p className="font-serif text-xl italic text-[#1D5C63]">
            Good things begin with the right place.
          </p>
        </div>
      </div>
    </section>
  );
}
