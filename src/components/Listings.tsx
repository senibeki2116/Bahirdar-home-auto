import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  House,
  CarFront,
  LayoutGrid,
  Heart,
  Search,
  SearchX,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

import { motion, AnimatePresence } from "framer-motion";

import { getListings } from "../data/listings";

// ==========================================
// TYPES
// ==========================================

export type FilterType = "All" | "House" | "Car" | "Sale" | "Rent";

interface ListingsProps {
  searchQuery?: string;
  searchCategory?: FilterType;
  searchVersion?: number;
}

// ==========================================
// FILTERS
// ==========================================

const filters: FilterType[] = ["All", "House", "Car", "Sale", "Rent"];

// ==========================================
// MAIN COMPONENT
// ==========================================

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
  // FILTER ICONS
  // ==========================================

  const getFilterIcon = (item: FilterType) => {
    switch (item) {
      case "All":
        return <LayoutGrid size={17} />;

      case "House":
        return <House size={17} />;

      case "Car":
        return <CarFront size={17} />;

      case "Sale":
        return <ArrowUpRight size={17} />;

      case "Rent":
        return <Sparkles size={17} />;

      default:
        return null;
    }
  };

  // ==========================================
  // WEBSITE UI
  // ==========================================

  return (
    <section
      id="listings"
      className="relative isolate overflow-hidden bg-[#0B2429] px-6 py-24 md:px-12 md:py-32 lg:px-20"
    >
      {/* ======================================
          CINEMATIC VIDEO BACKGROUND
      ======================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
      >
        <div className="sticky top-0 h-screen min-h-150 w-full overflow-hidden">
          {/* FALLBACK IMAGE */}

          <img
            src="/images/bahirdar.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* BAHIR DAR SECOND VIDEO */}

          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/bahirdar.png"
            className="absolute inset-0 h-full w-full object-cover object-center"
          >
            <source src="/video/bahirdar2.MOV" type="video/quicktime" />
          </video>
        </div>
      </div>

      {/* ======================================
          CINEMATIC TRANSPARENT OVERLAYS
      ======================================= */}

      {/* DARK GREEN OVERLAY */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#071D22]/35"
      />

      {/* PREMIUM GRADIENT */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-[#071D22]/90 via-[#102E35]/45 to-[#071D22]/95"
      />

      {/* SIDE SHADOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-r from-[#071D22]/45 via-transparent to-[#071D22]/25"
      />

      {/* SUBTLE GOLD LIGHT */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-20 -z-10 h-100 w-100 rounded-full bg-[#D6BA78]/10 blur-[150px]"
      />

      {/* ======================================
          MAIN CONTENT
      ======================================= */}

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* ======================================
            PREMIUM SECTION HEADER
        ======================================= */}

        <div className="mb-14 grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          {/* LEFT SIDE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            {/* SMALL PREMIUM LABEL */}

            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-xl">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6BA78] opacity-60" />

                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D6BA78]" />
              </span>

              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#F2DFAD] sm:text-xs">
                Explore the marketplace
              </span>
            </div>

            {/* MAIN HEADING */}

            <h2 className="text-[52px] font-semibold leading-[0.95] tracking-[-0.06em] text-white sm:text-7xl md:text-8xl lg:text-[100px]">
              Featured
              <br />
              <span className="bg-linear-to-r from-[#F8E8B8] via-[#D6BA78] to-[#B18B43] bg-clip-text font-serif font-normal italic text-transparent">
                listings.
              </span>
            </h2>

            {/* GOLD LINE */}

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-20 bg-linear-to-r from-[#D6BA78] to-transparent" />

              <Sparkles size={17} className="text-[#D6BA78]" />
            </div>

            {/* DESCRIPTION */}

            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 md:text-lg">
              Explore houses and cars available for sale or rent in Bahir Dar.
              Your next opportunity is waiting.
            </p>
          </motion.div>

          {/* RIGHT SIDE LOCATION */}

          <motion.div
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              delay: 0.2,
              duration: 0.8,
            }}
            className="flex flex-col gap-5 lg:items-end"
          >
            {/* LOCATION GLASS CARD */}

            <div className="flex w-fit items-center gap-4 rounded-2xl border border-white/25 bg-white/10 px-5 py-4 shadow-xl backdrop-blur-xl">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6BA78]/40 bg-[#D6BA78]/15">
                <MapPin size={22} className="text-[#E6CB89]" />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6BA78]">
                  Your local marketplace
                </p>

                <p className="mt-1 text-sm font-medium text-white">
                  Bahir Dar, Ethiopia
                </p>
              </div>
            </div>

            {/* DECORATIVE TEXT */}

            <p className="hidden text-xs uppercase tracking-[0.28em] text-white/45 lg:block">
              One city. Endless possibilities.
            </p>
          </motion.div>
        </div>

        {/* ======================================
            PREMIUM GLASS SEARCH PANEL
        ======================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="mb-8"
        >
          {/* SEARCH LABEL */}

          <div className="mb-3 flex items-center gap-2">
            <Search size={16} className="text-[#D6BA78]" />

            <span className="text-xs font-medium uppercase tracking-[0.15em] text-white/70">
              Find your next opportunity
            </span>
          </div>

          {/* TRANSPARENT SEARCH BAR */}

          <div className="flex flex-col gap-3 rounded-[22px] border border-white/30 bg-[#102E35]/40 p-3 shadow-[0_15px_50px_rgba(0,0,0,0.20)] backdrop-blur-2xl sm:flex-row sm:items-center">
            {/* SEARCH INPUT */}

            <div className="flex flex-1 items-center gap-4 px-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D6BA78]/30 bg-[#D6BA78]/15">
                <Search
                  size={22}
                  className="text-[#E6CB89]"
                  strokeWidth={1.8}
                />
              </div>

              <div className="w-full">
                <label
                  htmlFor="listing-search"
                  className="mb-1 block text-[10px] font-medium uppercase tracking-[0.18em] text-white/45"
                >
                  Search marketplace
                </label>

                <input
                  id="listing-search"
                  type="search"
                  value={localSearch}
                  onChange={(event) => setLocalSearch(event.target.value)}
                  placeholder="Search houses, apartments, cars..."
                  className="w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-white/45 md:text-base"
                />
              </div>
            </div>

            {/* CLEAR SEARCH BUTTON */}

            <button
              type="button"
              onClick={clearSearch}
              className="group flex items-center justify-center gap-3 rounded-xl bg-[#D6BA78] px-7 py-4 text-sm font-bold text-[#102E35] shadow-[0_8px_25px_rgba(214,186,120,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0D99C] active:scale-95"
            >
              <RotateCcw
                size={18}
                className="transition-transform duration-500 group-hover:-rotate-45"
              />
              Clear Search
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </motion.div>

        {/* ======================================
            PREMIUM FILTERS
        ======================================= */}

        <div className="mb-10 flex flex-wrap items-center gap-2.5 sm:gap-3">
          {/* FILTER LABEL */}

          <div className="mr-2 flex items-center gap-2 text-sm font-medium text-white/80">
            <SlidersHorizontal size={19} className="text-[#D6BA78]" />

            <span className="hidden sm:inline">Filters:</span>
          </div>

          {/* FILTER BUTTONS */}

          {filters.map((item) => {
            const active = filter === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition-all duration-300 sm:px-5 sm:py-3 sm:text-sm ${
                  active
                    ? "border-[#D6BA78] bg-[#D6BA78] text-[#102E35] shadow-[0_5px_20px_rgba(214,186,120,0.30)]"
                    : "border-white/25 bg-white/10 text-white/85 backdrop-blur-xl hover:-translate-y-0.5 hover:border-[#D6BA78] hover:bg-[#D6BA78]/20 hover:text-[#F2DFAD]"
                }`}
              >
                {getFilterIcon(item)}

                {item}
              </button>
            );
          })}

          {/* LISTING COUNTER */}

          <div className="ml-auto flex items-center gap-2 rounded-full border border-white/20 bg-[#102E35]/40 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#D6BA78]" />

            <span className="font-bold text-[#E6CB89]">
              {filteredListings.length}
            </span>

            {filteredListings.length === 1 ? "listing" : "listings"}
          </div>
        </div>

        {/* ======================================
            ACTIVE SEARCH MESSAGE
        ======================================= */}

        {hasActiveFilters && (
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D6BA78]/30 bg-[#D6BA78]/15 px-5 py-4 backdrop-blur-xl"
          >
            <p className="text-sm text-white">
              {localSearch.trim()
                ? `Showing results for "${localSearch}"`
                : `Showing ${filter.toLowerCase()} listings`}
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="text-sm font-semibold text-[#E6CB89] underline underline-offset-4 transition hover:text-white"
            >
              Reset results
            </button>
          </motion.div>
        )}

        {/* ======================================
            LISTINGS GRID
        ======================================= */}

        <motion.div
          layout
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredListings.map((item, index) => (
              <motion.article
                key={item.id}
                layout
                initial={{
                  opacity: 0,
                  y: 30,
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
                  duration: 0.4,
                  delay: Math.min(index * 0.05, 0.3),
                }}
                className="group overflow-hidden rounded-[26px] border border-white/15 bg-[#102E35]/85 shadow-[0_15px_45px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#D6BA78]/60 hover:bg-[#102E35]/95 hover:shadow-[0_25px_65px_rgba(0,0,0,0.40)]"
              >
                {/* =================================
                    LISTING IMAGE
                ================================= */}

                <div className="relative h-72 overflow-hidden bg-[#102E35]/20">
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

                  <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-black/15" />

                  {/* CATEGORY BADGES */}

                  <div className="absolute left-4 top-4 flex flex-col gap-2">
                    {/* HOUSE OR CAR */}

                    <span className="flex w-fit items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#102E35] shadow-md backdrop-blur">
                      {item.category === "House" ? (
                        <House size={13} />
                      ) : (
                        <CarFront size={13} />
                      )}

                      {item.category}
                    </span>

                    {/* SALE OR RENT */}

                    <span className="w-fit rounded-full bg-[#D6BA78] px-3 py-1.5 text-xs font-semibold text-[#102E35] shadow-md">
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
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#102E35] shadow-md backdrop-blur transition-all duration-300 hover:scale-110 hover:bg-white"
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

                  {/* DECORATIVE NUMBER */}

                  <div className="absolute bottom-4 right-4 rounded-full border border-white/30 bg-black/25 px-3 py-1 text-[10px] font-medium tracking-[0.15em] text-white backdrop-blur">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* =================================
                      LISTING INFORMATION
                  ================================= */}

                <div className="p-5 sm:p-6">
                  {/* CATEGORY LABEL */}

                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-px w-6 bg-[#D6BA78]" />

                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6CB89]">
                      {item.category === "House" ? "Property" : "Vehicle"}
                    </p>
                  </div>

                  {/* TITLE */}

                  <h3 className="text-xl font-semibold leading-tight text-white">
                    {item.title}
                  </h3>

                  {/* LOCATION */}

                  <div className="mt-3 flex items-center gap-2 text-sm text-[#E0E8E7]">
                    <MapPin size={16} className="shrink-0 text-[#D6BA78]" />

                    {item.location}
                  </div>

                  {/* DETAILS */}

                  <p className="mt-4 min-h-12 text-sm leading-6 text-[#E0E8E7]">
                    {item.details}
                  </p>

                  {/* DIVIDER */}

                  <div className="my-5 h-px bg-linear-to-r from-[#D6BA78]/60 via-white/15 to-transparent" />

                  {/* PRICE LABEL */}

                  <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.15em] text-white/70">
                    {item.type === "Sale" ? "Starting price" : "Rental price"}
                  </p>

                  {/* PRICE */}

                  <p className="text-xl font-bold text-[#E5C985]">
                    {item.priceLabel}
                  </p>

                  {/* DETAILS BUTTON */}

                  <Link
                    to={`/listing/${item.id}`}
                    className="group/link mt-5 flex w-full items-center justify-between rounded-xl bg-[#D6BA78] px-4 py-3.5 text-sm font-semibold text-[#102E35] shadow-[0_8px_25px_rgba(214,186,120,0.20)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#F0D99C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>View Details</span>

                    <ArrowRight
                      size={19}
                      className="transition-transform duration-300 group-hover/link:translate-x-1"
                    />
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
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className="flex flex-col items-center rounded-[30px] border border-dashed border-white/30 bg-[#102E35]/45 px-6 py-20 text-center shadow-2xl backdrop-blur-2xl"
          >
            {/* ICON */}

            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#D6BA78]/40 bg-[#D6BA78]/15">
              <SearchX size={42} className="text-[#D6BA78]" strokeWidth={1.5} />
            </div>

            {/* TITLE */}

            <h3 className="text-3xl font-semibold text-white">
              No listings found.
            </h3>

            {/* DESCRIPTION */}

            <p className="mt-4 max-w-sm text-sm leading-7 text-white/65">
              We couldn't find anything matching your search. Try another
              keyword or explore all available listings.
            </p>

            {/* BUTTON */}

            <button
              type="button"
              onClick={clearSearch}
              className="group mt-8 flex items-center gap-3 rounded-full bg-[#D6BA78] px-8 py-4 text-sm font-bold text-[#102E35] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D99C] hover:shadow-xl"
            >
              Explore all listings
              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </motion.div>
        )}

        {/* ======================================
            PREMIUM SECTION ENDING
        ======================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="mt-24 flex flex-col items-center justify-center text-center"
        >
          {/* DECORATIVE ICON */}

          <div className="flex items-center gap-4">
            <span className="h-px w-16 bg-linear-to-r from-transparent to-[#D6BA78]" />

            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6BA78]/40 bg-[#D6BA78]/10">
              <Sparkles size={20} className="text-[#D6BA78]" />
            </div>

            <span className="h-px w-16 bg-linear-to-l from-transparent to-[#D6BA78]" />
          </div>

          {/* TEXT */}

          <p className="mt-6 font-serif text-2xl italic text-[#F0D99C] md:text-3xl">
            Good things begin with the right place.
          </p>

          <p className="mt-3 text-[10px] uppercase tracking-[0.35em] text-white/45">
            Discover more in Bahir Dar
          </p>
        </motion.div>
      </div>
    </section>
  );
}
