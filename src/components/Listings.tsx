import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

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
  ChevronRight,
} from "lucide-react";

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

const filters: FilterType[] = ["All", "House", "Car", "Sale", "Rent"];

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function Listings({
  searchQuery = "",
  searchCategory = "All",
  searchVersion = 0,
}: ListingsProps) {
  const [listings, setListings] = useState(() => getListings());

  const [filter, setFilter] = useState<FilterType>("All");

  const [favorites, setFavorites] = useState<number[]>([]);

  const [localSearch, setLocalSearch] = useState("");

  // ========================================
  // REFRESH LISTINGS
  // ========================================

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

  // ========================================
  // HOMEPAGE SEARCH
  // ========================================

  useEffect(() => {
    setFilter(searchCategory);
    setLocalSearch(searchQuery);
  }, [searchQuery, searchCategory, searchVersion]);

  // ========================================
  // FILTER LISTINGS
  // ========================================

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

  // ========================================
  // FAVORITES
  // ========================================

  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  // ========================================
  // CLEAR SEARCH
  // ========================================

  const clearSearch = () => {
    setFilter("All");
    setLocalSearch("");
    setListings(getListings());
  };

  const hasActiveFilters = filter !== "All" || localSearch.trim().length > 0;

  // ========================================
  // FILTER ICONS
  // ========================================

  const getFilterIcon = (item: FilterType) => {
    switch (item) {
      case "All":
        return <LayoutGrid size={16} />;

      case "House":
        return <House size={16} />;

      case "Car":
        return <CarFront size={16} />;

      case "Sale":
        return <ArrowUpRight size={16} />;

      case "Rent":
        return <Sparkles size={16} />;
    }
  };

  // ========================================
  // WEBSITE UI
  // ========================================

  return (
    <section
      id="listings"
      className="
        relative isolate overflow-hidden
        bg-[#0B2429]
        px-4 pt-8 pb-20
        sm:px-6
        md:px-10 md:pt-12 md:pb-28
        lg:px-16
      "
    >
      {/* ==================================
          CINEMATIC VIDEO BACKGROUND
      =================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-20
        "
      >
        <div
          className="
            sticky top-0
            h-screen min-h-150
            w-full overflow-hidden
          "
        >
          {/* FALLBACK IMAGE */}

          <img
            src="/images/bahirdar.png"
            alt=""
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          />

          {/* VIDEO */}

          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster="/images/bahirdar.png"
            className="
              absolute inset-0
              h-full w-full
              object-cover object-center
            "
          >
            <source src="/video/bahirdar2.MOV" type="video/quicktime" />
          </video>
        </div>
      </div>

      {/* DARK OVERLAY */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-[#071D22]/35
        "
      />

      {/* PREMIUM GRADIENT */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-linear-to-b
          from-[#071D22]/90
          via-[#102E35]/45
          to-[#071D22]/95
        "
      />

      {/* SIDE SHADOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0 -z-10
          bg-linear-to-r
          from-[#071D22]/35
          via-transparent
          to-[#071D22]/25
        "
      />

      {/* GOLD LIGHT */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-32 top-20 -z-10
          h-100 w-100
          rounded-full
          bg-[#D6BA78]/10
          blur-[150px]
        "
      />

      {/* ==================================
          MAIN CONTENT
      =================================== */}

      <div
        className="
          relative z-10
          mx-auto max-w-7xl
        "
      >
        {/* ==================================
            SECTION HEADER
        =================================== */}

        <div
          className="
            mb-12 grid items-end
            gap-8
            lg:grid-cols-[1fr_auto]
          "
        >
          {/* LEFT SIDE */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            {/* LABEL */}

            <div
              className="
                mb-6 inline-flex
                items-center gap-3
                rounded-full
                border border-white/20
                bg-white/6
                px-4 py-2
                backdrop-blur-md
              "
            >
              <span className="relative flex h-2.5 w-2.5">
                <span
                  className="
                    absolute inline-flex
                    h-full w-full
                    animate-ping
                    rounded-full
                    bg-[#D6BA78]/60
                  "
                />

                <span
                  className="
                    relative inline-flex
                    h-2.5 w-2.5
                    rounded-full
                    bg-[#D6BA78]
                  "
                />
              </span>

              <span
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.25em]
                  text-[#F2DFAD]
                  sm:text-xs
                "
              >
                Explore the marketplace
              </span>
            </div>

            {/* TITLE */}

            <h2
              className="
                text-[50px] font-semibold
                leading-[0.95]
                tracking-[-0.06em]
                text-white
                sm:text-7xl
                md:text-8xl
                lg:text-[96px]
              "
            >
              Featured
              <br />
              <span
                className="
                  bg-linear-to-r
                  from-[#F8E8B8]
                  via-[#D6BA78]
                  to-[#B18B43]
                  bg-clip-text
                  font-serif font-normal italic
                  text-transparent
                "
              >
                listings.
              </span>
            </h2>

            {/* GOLD LINE */}

            <div className="mt-7 flex items-center gap-3">
              <span
                className="
                  h-px w-20
                  bg-linear-to-r
                  from-[#D6BA78]
                  to-transparent
                "
              />

              <Sparkles size={17} className="text-[#D6BA78]" />
            </div>

            {/* DESCRIPTION */}

            <p
              className="
                mt-5 max-w-xl
                text-sm leading-7
                text-white/75
                md:text-base
              "
            >
              Discover houses and cars for sale or rent in Bahir Dar. Find your
              next opportunity and make it yours.
            </p>
          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.15,
              duration: 0.7,
            }}
            className="
              hidden flex-col gap-4
              lg:flex lg:items-end
            "
          >
            <div
              className="
                flex items-center gap-4
                rounded-2xl
                border border-white/20
                bg-white/6
                px-5 py-4
                backdrop-blur-md
              "
            >
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  border border-[#D6BA78]/40
                  bg-[#D6BA78]/15
                "
              >
                <MapPin size={22} className="text-[#E6CB89]" />
              </div>

              <div>
                <p
                  className="
                    text-[10px] uppercase
                    tracking-[0.22em]
                    text-[#D6BA78]
                  "
                >
                  Your local marketplace
                </p>

                <p
                  className="
                    mt-1 text-sm
                    font-medium text-white
                  "
                >
                  Bahir Dar, Ethiopia
                </p>
              </div>
            </div>

            <p
              className="
                text-xs uppercase
                tracking-[0.28em]
                text-white/45
              "
            >
              One city. Endless possibilities.
            </p>
          </motion.div>
        </div>

        {/* ==================================
            TRANSPARENT SEARCH FORM
        =================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-7"
        >
          <div className="mb-3 flex items-center gap-2">
            <Search size={16} className="text-[#D6BA78]" />

            <span
              className="
                text-xs font-medium
                uppercase tracking-[0.15em]
                text-white/70
              "
            >
              Find your next opportunity
            </span>
          </div>

          {/* GLASS SEARCH BAR */}

          <div
            className="
              flex flex-col gap-3
              rounded-[20px]
              border border-white/25
              bg-white/5
              p-3
              shadow-[0_12px_35px_rgba(0,0,0,0.12)]
              backdrop-blur-md
              transition-all duration-300
              focus-within:border-[#D6BA78]/60
              focus-within:bg-white/8
              sm:flex-row sm:items-center
            "
          >
            {/* INPUT */}

            <div
              className="
                flex flex-1 items-center
                gap-3 px-2
              "
            >
              <div
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-xl
                  border border-[#D6BA78]/30
                  bg-[#D6BA78]/10
                "
              >
                <Search
                  size={21}
                  strokeWidth={1.8}
                  className="text-[#E6CB89]"
                />
              </div>

              <div className="w-full">
                <label
                  htmlFor="listing-search"
                  className="
                    mb-1 block
                    text-[10px] font-medium
                    uppercase tracking-[0.18em]
                    text-white/55
                  "
                >
                  Search marketplace
                </label>

                <input
                  id="listing-search"
                  type="search"
                  value={localSearch}
                  onChange={(event) => setLocalSearch(event.target.value)}
                  placeholder="Search houses, apartments, cars..."
                  className="
                    w-full bg-transparent
                    py-1.5 text-sm text-white
                    outline-none
                    placeholder:text-white/45
                    md:text-base
                  "
                />
              </div>
            </div>

            {/* TRANSPARENT CLEAR BUTTON */}

            <button
              type="button"
              onClick={clearSearch}
              className="
                group flex items-center
                justify-center gap-3
                rounded-xl
                border border-[#D6BA78]/50
                bg-[#D6BA78]/10
                px-6 py-3.5
                text-sm font-semibold
                text-[#F2DFAD]
                backdrop-blur-md
                transition-all duration-300
                hover:-translate-y-0.5
                hover:border-[#D6BA78]
                hover:bg-[#D6BA78]
                hover:text-[#102E35]
                active:scale-95
              "
            >
              <RotateCcw
                size={17}
                className="
                  transition-transform duration-500
                  group-hover:-rotate-45
                "
              />
              Clear Search
              <ArrowRight
                size={17}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </button>
          </div>
        </motion.div>

        {/* ==================================
            TRANSPARENT FILTERS
        =================================== */}

        <div
          className="
            mb-8 flex flex-wrap
            items-center gap-2
            sm:gap-3
          "
        >
          <div
            className="
              mr-1 flex items-center gap-2
              text-sm font-medium
              text-white/80
            "
          >
            <SlidersHorizontal size={18} className="text-[#D6BA78]" />

            <span className="hidden sm:inline">Filters:</span>
          </div>

          {filters.map((item) => {
            const active = filter === item;

            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={active}
                className={`
                  flex items-center gap-1.5
                  rounded-full border
                  px-3 py-2
                  text-xs font-semibold
                  transition-all duration-300
                  sm:gap-2 sm:px-5
                  sm:py-2.5 sm:text-sm
                  ${
                    active
                      ? `
                        border-[#D6BA78]
                        bg-[#D6BA78]
                        text-[#102E35]
                        shadow-[0_4px_15px_rgba(214,186,120,0.25)]
                      `
                      : `
                        border-white/25
                        bg-white/5
                        text-white/85
                        backdrop-blur-md
                        hover:border-[#D6BA78]
                        hover:bg-[#D6BA78]/15
                        hover:text-[#F2DFAD]
                      `
                  }
                `}
              >
                {getFilterIcon(item)}

                {item}
              </button>
            );
          })}

          {/* LISTING COUNTER */}

          <div
            className="
              ml-auto flex items-center
              gap-1.5 rounded-full
              border border-white/20
              bg-white/5
              px-3 py-2
              text-xs font-medium
              text-white
              backdrop-blur-md
              sm:px-4 sm:text-sm
            "
          >
            <span
              className="
                h-2 w-2 rounded-full
                bg-[#D6BA78]
              "
            />

            <span className="font-bold text-[#E6CB89]">
              {filteredListings.length}
            </span>

            {filteredListings.length === 1 ? "listing" : "listings"}
          </div>
        </div>

        {/* ==================================
            ACTIVE SEARCH MESSAGE
        =================================== */}

        {hasActiveFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              mb-7 flex flex-wrap
              items-center justify-between
              gap-3 rounded-2xl
              border border-[#D6BA78]/30
              bg-[#D6BA78]/10
              px-5 py-4
              backdrop-blur-md
            "
          >
            <p className="text-sm text-white">
              {localSearch.trim()
                ? `Showing results for "${localSearch}"`
                : `Showing ${filter.toLowerCase()} listings`}
            </p>

            <button
              type="button"
              onClick={clearSearch}
              className="
                text-sm font-semibold
                text-[#E6CB89]
                underline underline-offset-4
                transition hover:text-white
              "
            >
              Reset results
            </button>
          </motion.div>
        )}

        {/* ==================================
            LISTINGS INTRODUCTION
        =================================== */}

        <div
          className="
            mb-6 flex flex-col gap-3
            sm:flex-row
            sm:items-end sm:justify-between
          "
        >
          <div>
            <p
              className="
                mb-2 text-[10px]
                font-semibold uppercase
                tracking-[0.25em]
                text-[#D6BA78]
              "
            >
              Discover Bahir Dar
            </p>

            <h3
              className="
                text-2xl font-semibold
                tracking-tight text-white
                md:text-3xl
              "
            >
              Find what feels like you
              <span className="text-[#D6BA78]">.</span>
            </h3>
          </div>

          <p
            className="
              max-w-sm text-xs
              leading-6 text-white/65
              sm:text-right sm:text-sm
            "
          >
            Explore the latest houses and cars available in your city.
          </p>
        </div>

        {/* ==================================
            MODERN TRANSPARENT LISTINGS
            MOBILE: 2 COLUMNS
            TABLET: 2 COLUMNS
            DESKTOP: 3 COLUMNS
        =================================== */}

        <motion.div
          layout
          className="
            grid grid-cols-2
            items-stretch
            gap-3
            sm:gap-5
            lg:grid-cols-3
            lg:gap-6
          "
        >
          <AnimatePresence mode="popLayout">
            {filteredListings.map((item, index) => {
              const isFavorite = favorites.includes(item.id);

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{
                    opacity: 0,
                    y: 20,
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
                    delay: Math.min(index * 0.04, 0.2),
                  }}
                  className="
                      group flex h-full
                      flex-col overflow-hidden

                      rounded-2xl
                      border border-white/20

                      bg-white/4.5

                      shadow-[0_8px_30px_rgba(0,0,0,0.10)]

                      backdrop-blur-md

                      transition-all duration-500

                      hover:-translate-y-1.5
                      hover:border-[#D6BA78]/65

                      hover:bg-white/8

                      hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]

                      sm:rounded-[20px]
                    "
                >
                  {/* ==========================
                        LISTING IMAGE
                    =========================== */}

                  <div
                    className="
                        relative
                        aspect-4/3
                        overflow-hidden
                        bg-[#102E35]/30
                        sm:aspect-16/10
                        lg:aspect-video
                      "
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="
                          h-full w-full
                          object-cover
                          transition-transform
                          duration-700
                          group-hover:scale-105
                        "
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

                    {/* SUBTLE IMAGE OVERLAY */}

                    <div
                      className="
                          pointer-events-none
                          absolute inset-0
                          bg-linear-to-b
                          from-black/10
                          via-transparent
                          to-black/15
                        "
                    />

                    {/* CATEGORY BADGE */}

                    <div
                      className="
                          absolute left-2 top-2
                          sm:left-3 sm:top-3
                        "
                    >
                      <span
                        className="
                            flex w-fit
                            items-center gap-1
                            rounded-full
                            border border-white/50
                            bg-white/90
                            px-2 py-1
                            text-[9px]
                            font-semibold
                            text-[#102E35]
                            shadow-sm
                            backdrop-blur-md
                            sm:gap-1.5
                            sm:px-3 sm:py-1.5
                            sm:text-xs
                          "
                      >
                        {item.category === "House" ? (
                          <House size={13} />
                        ) : (
                          <CarFront size={13} />
                        )}

                        {item.category}
                      </span>
                    </div>

                    {/* FAVORITE BUTTON */}

                    <button
                      type="button"
                      onClick={() => toggleFavorite(item.id)}
                      aria-label={
                        isFavorite
                          ? "Remove from favorites"
                          : "Add to favorites"
                      }
                      aria-pressed={isFavorite}
                      className="
                          absolute right-2 top-2
                          flex h-8 w-8
                          items-center justify-center
                          rounded-full
                          border border-white/40
                          bg-white/90
                          text-[#102E35]
                          shadow-sm
                          backdrop-blur-md
                          transition-all duration-300
                          hover:scale-110
                          hover:bg-white
                          sm:right-3 sm:top-3
                          sm:h-10 sm:w-10
                        "
                    >
                      <Heart
                        size={18}
                        strokeWidth={1.8}
                        className={
                          isFavorite ? "fill-red-500 text-red-500" : ""
                        }
                      />
                    </button>

                    {/* SALE / RENT BADGE */}

                    <div
                      className="
                          absolute bottom-2 left-2
                          sm:bottom-3 sm:left-3
                        "
                    >
                      <span
                        className="
                            rounded-full
                            border border-[#D6BA78]/50
                            bg-[#102E35]/70
                            px-2 py-1
                            text-[9px]
                            font-medium
                            text-[#F2DFAD]
                            backdrop-blur-md
                            sm:px-3
                            sm:py-1.5
                            sm:text-xs
                          "
                      >
                        For {item.type}
                      </span>
                    </div>

                    {/* LISTING NUMBER */}

                    <div
                      className="
                          absolute bottom-2 right-2
                          rounded-full
                          border border-white/20
                          bg-black/20
                          px-2 py-1
                          text-[9px]
                          font-medium
                          text-white
                          backdrop-blur-md
                          sm:bottom-3 sm:right-3
                        "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  {/* ==========================
                        TRANSPARENT CARD BODY
                    =========================== */}

                  <div
                    className="
                        flex flex-1 flex-col

                        bg-transparent

                        p-3
                        sm:p-5
                        lg:p-5
                      "
                  >
                    {/* PROPERTY / VEHICLE */}

                    <div
                      className="
                          mb-2 flex
                          items-center gap-1.5
                        "
                    >
                      <span
                        className="
                            h-1.5 w-1.5
                            rounded-full
                            bg-[#D6BA78]
                          "
                      />

                      <p
                        className="
                            text-[8px]
                            font-semibold
                            uppercase
                            tracking-[0.12em]
                            text-[#D6BA78]
                            sm:text-[10px]
                            sm:tracking-[0.18em]
                          "
                      >
                        {item.category === "House" ? "Property" : "Vehicle"}
                      </p>
                    </div>

                    {/* TITLE */}

                    <h3
                      className="
                          line-clamp-2
                          min-h-9

                          text-[14px]
                          font-semibold
                          leading-4.5

                          text-white

                          transition-colors duration-300

                          group-hover:text-[#F2DFAD]

                          sm:min-h-12
                          sm:text-xl
                          sm:leading-6
                        "
                    >
                      {item.title}
                    </h3>

                    {/* LOCATION */}

                    <div
                      className="
                          mt-2 flex items-center
                          gap-1
                          text-[10px]
                          text-white/65
                          sm:mt-3 sm:gap-2
                          sm:text-sm
                        "
                    >
                      <MapPin
                        size={15}
                        strokeWidth={1.8}
                        className="
                            shrink-0
                            text-[#D6BA78]
                          "
                      />

                      <span className="truncate">{item.location}</span>
                    </div>

                    {/* DESCRIPTION */}

                    <p
                      className="
                          mt-2 line-clamp-2
                          min-h-9

                          text-[10px]
                          leading-4.5

                          text-white/65

                          sm:mt-3
                          sm:min-h-11
                          sm:text-sm
                          sm:leading-5.5
                        "
                    >
                      {item.description || item.details}
                    </p>

                    {/* FEATURE LINE */}

                    <div
                      className="
                          mt-3 flex items-center
                          gap-1.5
                          sm:mt-4 sm:gap-2
                        "
                    >
                      <span
                        className="
                            h-px w-4
                            shrink-0
                            bg-[#D6BA78]
                            sm:w-6
                          "
                      />

                      <p
                        className="
                            truncate
                            text-[9px]
                            font-medium
                            text-white/55
                            sm:text-xs
                          "
                      >
                        {item.details}
                      </p>
                    </div>

                    {/* SPACER */}

                    <div className="flex-1" />

                    {/* TRANSPARENT DIVIDER */}

                    <div
                      className="
                          my-3 h-px
                          bg-linear-to-r
                          from-[#D6BA78]/50
                          via-white/15
                          to-transparent
                          sm:my-4
                        "
                    />

                    {/* PRICE LABEL */}

                    <p
                      className="
                          text-[9px]
                          font-medium
                          uppercase
                          tracking-[0.08em]
                          text-white/50
                          sm:text-[10px]
                          sm:tracking-[0.15em]
                        "
                    >
                      {item.type === "Sale" ? "Selling price" : "Rental price"}
                    </p>

                    {/* PRICE */}

                    <p
                      className="
                          mt-1 wrap-break-word

                          text-[13px]
                          font-bold
                          leading-tight

                          text-[#F2DFAD]

                          sm:text-lg
                        "
                    >
                      {item.priceLabel}
                    </p>

                    {/* TRANSPARENT VIEW DETAILS */}

                    <Link
                      to={`/listing/${item.id}`}
                      className="
                          group/link
                          mt-3 flex w-full
                          items-center
                          justify-between
                          gap-1

                          rounded-lg

                          border border-white/25

                          bg-white/[0.035]

                          px-2 py-2

                          text-[10px]
                          font-semibold
                          text-white

                          backdrop-blur-sm

                          transition-all duration-300

                          hover:border-[#D6BA78]

                          hover:bg-[#D6BA78]

                          hover:text-[#102E35]

                          sm:mt-5
                          sm:rounded-xl
                          sm:px-4 sm:py-3
                          sm:text-sm
                        "
                    >
                      <span>View Details</span>

                      <span
                        className="
                            flex h-5 w-5
                            shrink-0
                            items-center
                            justify-center

                            rounded-full

                            bg-[#D6BA78]/15

                            text-[#D6BA78]

                            transition-all duration-300

                            group-hover/link:bg-[#102E35]

                            group-hover/link:text-white

                            sm:h-7 sm:w-7
                          "
                      >
                        <ChevronRight
                          size={16}
                          className="
                              transition-transform
                              group-hover/link:translate-x-0.5
                            "
                        />
                      </span>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* ==================================
            TRANSPARENT EMPTY STATE
        =================================== */}

        {filteredListings.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="
              flex flex-col items-center

              rounded-[26px]

              border border-dashed
              border-white/30

              bg-white/4.5

              px-6 py-16
              text-center

              shadow-xl
              backdrop-blur-md
            "
          >
            {/* ICON */}

            <div
              className="
                mb-6 flex h-20 w-20
                items-center justify-center

                rounded-full

                border border-[#D6BA78]/40

                bg-[#D6BA78]/10
              "
            >
              <SearchX size={36} strokeWidth={1.5} className="text-[#D6BA78]" />
            </div>

            {/* TITLE */}

            <h3
              className="
                text-2xl font-semibold
                text-white
                md:text-3xl
              "
            >
              No listings found.
            </h3>

            {/* DESCRIPTION */}

            <p
              className="
                mt-4 max-w-sm

                text-sm leading-7

                text-white/65
              "
            >
              We couldn't find anything matching your search. Try another
              keyword or explore all available listings.
            </p>

            {/* BUTTON */}

            <button
              type="button"
              onClick={clearSearch}
              className="
                group mt-8 flex
                items-center gap-3

                rounded-full

                border border-[#D6BA78]/60

                bg-[#D6BA78]/10

                px-7 py-3.5

                text-sm font-semibold

                text-[#F2DFAD]

                backdrop-blur-md

                transition-all duration-300

                hover:-translate-y-1

                hover:bg-[#D6BA78]

                hover:text-[#102E35]
              "
            >
              Explore all listings
              <ArrowRight
                size={19}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </button>
          </motion.div>
        )}

        {/* ==================================
            PREMIUM SECTION ENDING
        =================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            mt-20 flex flex-col
            items-center justify-center
            text-center
          "
        >
          {/* DECORATIVE ICON */}

          <div className="flex items-center gap-4">
            <span
              className="
                h-px w-14
                bg-linear-to-r
                from-transparent
                to-[#D6BA78]
              "
            />

            <div
              className="
                flex h-12 w-12

                items-center justify-center

                rounded-full

                border border-[#D6BA78]/40

                bg-[#D6BA78]/10

                backdrop-blur-sm
              "
            >
              <Sparkles size={20} className="text-[#D6BA78]" />
            </div>

            <span
              className="
                h-px w-14
                bg-linear-to-l
                from-transparent
                to-[#D6BA78]
              "
            />
          </div>

          {/* TEXT */}

          <p
            className="
              mt-6 font-serif

              text-2xl italic

              text-[#F0D99C]

              md:text-3xl
            "
          >
            Good things begin with the right place.
          </p>

          <p
            className="
              mt-3 text-[10px]

              uppercase tracking-[0.35em]

              text-white/45
            "
          >
            Discover more in Bahir Dar
          </p>
        </motion.div>
      </div>
    </section>
  );
}
