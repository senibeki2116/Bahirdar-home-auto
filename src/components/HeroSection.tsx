import { useRef } from "react";
import type { FormEvent } from "react";

import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowDown,
  MapPin,
  Search,
  House,
  CarFront,
  Compass,
  Sparkles,
} from "lucide-react";

import type { FilterType } from "./Listings";

// ==========================================
// TYPES — FIXED TYPESCRIPT ERROR
// ==========================================

type Category = FilterType;

interface HeroSectionProps {
  searchInput: string;
  selectedCategory: Category;
  onSearchInput: (value: string) => void;
  onCategoryChange: (category: Category) => void;
  onSearch: (event: FormEvent<HTMLFormElement>) => void;
  onExplore: () => void;
}

// ==========================================
// SEARCH CATEGORIES
// ==========================================

const categories: {
  value: Category;
  label: string;
  icon: typeof Compass;
}[] = [
  {
    value: "All",
    label: "All Listings",
    icon: Compass,
  },
  {
    value: "House",
    label: "Houses",
    icon: House,
  },
  {
    value: "Car",
    label: "Cars",
    icon: CarFront,
  },
];

// ==========================================
// POPULAR SEARCHES
// ==========================================

const popularSearches: {
  label: string;
  category: Category;
  query: string;
}[] = [
  {
    label: "Houses for sale",
    category: "House",
    query: "Sale",
  },
  {
    label: "Rental homes",
    category: "House",
    query: "Rent",
  },
  {
    label: "Cars",
    category: "Car",
    query: "",
  },
];

// ==========================================
// HERO SECTION
// ==========================================

export default function HeroSection({
  searchInput,
  selectedCategory,
  onSearchInput,
  onCategoryChange,
  onSearch,
  onExplore,
}: HeroSectionProps) {
  const formRef = useRef<HTMLFormElement>(null);

  // ========================================
  // QUICK SEARCH FUNCTION
  // ========================================

  const handleQuickSearch = (category: Category, query: string) => {
    onCategoryChange(category);
    onSearchInput(query);

    window.requestAnimationFrame(() => {
      formRef.current?.requestSubmit();
    });
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-212.5 items-center overflow-hidden bg-[#102E35] text-white lg:min-h-[calc(100vh-72px)]"
    >
      {/* ====================================
          BACKGROUND VIDEO
      ===================================== */}

      <div className="pointer-events-none absolute inset-0 -z-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="/images/bahirdar.png"
          aria-hidden="true"
          className="h-full w-full object-cover object-center"
        >
          <source src="/video/bahirdar-video.mp4" type="video/mp4" />
        </video>
      </div>

      {/* ====================================
          CINEMATIC OVERLAY
      ===================================== */}

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(90deg, rgba(7,28,33,0.93) 0%, rgba(10,38,43,0.75) 32%, rgba(10,38,43,0.32) 62%, rgba(10,38,43,0.06) 100%)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(0deg, rgba(8,31,35,0.70) 0%, transparent 25%, transparent 75%, rgba(8,31,35,0.12) 100%)",
        }}
      />

      {/* GOLD GLOW */}

      <div className="pointer-events-none absolute -left-40 top-1/3 -z-10 h-100 w-100 rounded-full bg-[#D6BA78]/10 blur-[140px]" />

      {/* DECORATIVE LINE */}

      <div className="pointer-events-none absolute right-[7%] top-[12%] hidden h-[65%] w-px bg-linear-to-b from-transparent via-white/30 to-transparent xl:block" />

      {/* ====================================
          MAIN CONTENT
      ===================================== */}

      <div className="relative mx-auto w-full max-w-360 px-6 pb-28 pt-24 sm:px-10 lg:px-16 lg:pb-32 lg:pt-24 xl:px-20">
        <div className="max-w-212.5">
          {/* LOCATION BADGE */}

          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 backdrop-blur-md"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6BA78] opacity-60" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D6BA78]" />
            </span>

            <MapPin size={17} className="text-[#D6BA78]" />

            <span className="text-xs font-medium tracking-[0.16em] text-white/90 sm:text-sm">
              BAHIR DAR, ETHIOPIA
            </span>
          </motion.div>

          {/* INTRODUCTION */}

          <motion.div
            initial={{
              opacity: 0,
              x: -20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.15,
              duration: 0.6,
            }}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#D6BA78]" />

            <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#E4CE98] sm:text-xs">
              A new way to discover your city
            </p>
          </motion.div>

          {/* MAIN HEADLINE */}

          <motion.h1
            initial={{
              opacity: 0,
              y: 35,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.25,
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-[48px] font-semibold leading-[1.04] tracking-[-0.06em] sm:text-[70px] md:text-[82px] lg:text-[92px] xl:text-[100px]"
          >
            <span className="block text-white">Find your</span>

            <span className="block text-white">
              place
              <span className="text-[#D6BA78]">.</span>
            </span>

            <span className="mt-2 block bg-linear-to-r from-[#F3DDA6] via-[#D6BA78] to-[#B69755] bg-clip-text text-transparent">
              Find your ride.
            </span>
          </motion.h1>

          {/* DESCRIPTION */}

          <motion.p
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.45,
              duration: 0.7,
            }}
            className="mt-8 max-w-137.5 text-[15px] font-normal leading-[1.8] text-white/80 sm:text-[17px] lg:text-[18px]"
          >
            Discover exceptional houses and cars for sale or rent in Bahir Dar.
            Your next home and your next journey begin here.
          </motion.p>

          {/* ==================================
              PREMIUM TRANSPARENT SEARCH PANEL
          =================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: 35,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.65,
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 max-w-182.5"
          >
            {/* SEARCH PANEL LABEL */}

            <div className="mb-3 flex items-center gap-2">
              <Sparkles size={15} className="text-[#D6BA78]" />

              <span className="text-xs font-medium tracking-wide text-white/80">
                What are you looking for?
              </span>
            </div>

            {/* TRANSPARENT GLASS FORM */}

            <form
              ref={formRef}
              onSubmit={onSearch}
              className="group relative overflow-hidden rounded-3xl border border-white/25 bg-[#102E35]/25 p-3 text-white shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-sm transition-all duration-500 hover:border-[#D6BA78]/45 hover:bg-[#102E35]/30 focus-within:border-[#D6BA78]/60 sm:p-4"
            >
              {/* GLASS REFLECTION */}

              <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/10 via-white/2 to-transparent" />

              {/* TOP LIGHT LINE */}

              <div className="pointer-events-none absolute left-[10%] right-[10%] top-0 h-px bg-linear-to-r from-transparent via-white/35 to-transparent" />

              {/* SEARCH INPUT */}

              <div className="relative flex items-center gap-4 px-3 py-3 sm:px-4">
                {/* SEARCH ICON */}

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#D6BA78]/30 bg-[#D6BA78]/10 shadow-inner">
                  <Search
                    size={23}
                    strokeWidth={1.8}
                    className="text-[#E6CE91]"
                  />
                </div>

                {/* INPUT FIELD */}

                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="hero-search"
                    className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E4CE98]/90"
                  >
                    Find your next move
                  </label>

                  <input
                    id="hero-search"
                    type="search"
                    value={searchInput}
                    onChange={(event) => onSearchInput(event.target.value)}
                    placeholder="House, apartment or car..."
                    className="w-full bg-transparent text-sm font-medium text-white outline-none placeholder:text-white/55 sm:text-base"
                  />
                </div>
              </div>

              {/* TRANSPARENT DIVIDER */}

              <div className="relative mx-2 h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />

              {/* CATEGORY AND SEARCH BUTTON */}

              <div className="relative mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                {/* CATEGORY BUTTONS */}

                <div className="grid grid-cols-3 gap-2 sm:flex">
                  {categories.map((category) => {
                    const Icon = category.icon;

                    const active = selectedCategory === category.value;

                    return (
                      <button
                        key={category.value}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onCategoryChange(category.value)}
                        className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-xs font-semibold transition-all duration-300 sm:px-4 sm:text-sm ${
                          active
                            ? "border-[#D6BA78]/50 bg-[#D6BA78]/20 text-[#F2DCA5] shadow-[0_4px_15px_rgba(214,186,120,0.10)]"
                            : "border-white/10 bg-white/5 text-white/80 hover:border-[#D6BA78]/40 hover:bg-[#D6BA78]/10 hover:text-[#F2DCA5]"
                        }`}
                      >
                        <Icon size={16} strokeWidth={1.8} />

                        <span>{category.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* GOLD SEARCH BUTTON */}

                <button
                  type="submit"
                  className="group/search flex items-center justify-center gap-3 rounded-xl border border-[#F0D99C]/40 bg-[#D6BA78] px-6 py-3.5 text-sm font-bold text-[#102E35] shadow-[0_8px_25px_rgba(214,186,120,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#EBD397] hover:shadow-[0_12px_35px_rgba(214,186,120,0.40)] active:scale-95"
                >
                  <Search size={18} strokeWidth={2} />

                  <span>Search Listings</span>

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover/search:translate-x-1"
                  />
                </button>
              </div>
            </form>

            {/* =================================
                POPULAR SEARCH LINKS
            ================================== */}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/65">
              <span>Popular:</span>

              {popularSearches.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleQuickSearch(item.category, item.query)}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-[#D6BA78]/50 hover:bg-[#D6BA78]/10 hover:text-[#F2DCA5]"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* =================================
              BRAND SIGNATURE
          ================================== */}

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            transition={{
              delay: 1.1,
              duration: 0.8,
            }}
            className="mt-10 flex items-center gap-4"
          >
            {/* ICON GROUP */}

            <div className="flex -space-x-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17363B] bg-[#D6BA78]">
                <House size={15} className="text-[#102E35]" />
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17363B] bg-[#F8F7F3]">
                <CarFront size={15} className="text-[#102E35]" />
              </div>

              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#17363B] bg-[#31545A]">
                <MapPin size={15} className="text-white" />
              </div>
            </div>

            {/* BRAND TEXT */}

            <div>
              <p className="text-xs font-semibold text-white/90">
                One city. Endless possibilities.
              </p>

              <p className="mt-1 text-[11px] text-white/50">
                Made for Bahir Dar.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ====================================
          FLOATING VIDEO CAPTION
      ===================================== */}

      <motion.div
        initial={{
          opacity: 0,
          x: 30,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          delay: 1,
          duration: 0.8,
        }}
        className="absolute bottom-32 right-20 hidden items-center gap-4 rounded-2xl border border-white/20 bg-[#102E35]/30 px-5 py-4 backdrop-blur-md xl:flex"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6BA78]/60">
          <MapPin size={21} className="text-[#D6BA78]" />
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#D6BA78]">
            Explore Ethiopia
          </p>

          <p className="mt-1 text-sm font-medium text-white">
            The beauty of Bahir Dar
          </p>
        </div>
      </motion.div>

      {/* ====================================
          SCROLL INDICATOR
      ===================================== */}

      <motion.button
        type="button"
        onClick={onExplore}
        initial={{
          opacity: 0,
          y: 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1.2,
          duration: 0.7,
        }}
        className="group absolute bottom-8 left-6 flex items-center gap-3 text-white/65 transition-colors hover:text-[#D6BA78] sm:left-10 lg:left-16 xl:left-20"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 transition-all group-hover:border-[#D6BA78]">
          <motion.span
            animate={{
              y: [0, 4, 0],
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ArrowDown size={17} />
          </motion.span>
        </span>

        <span className="text-[10px] font-medium uppercase tracking-[0.22em]">
          Scroll to explore
        </span>
      </motion.button>

      {/* ====================================
          RIGHT BOTTOM DECORATION
      ===================================== */}

      <div className="absolute bottom-10 right-20 hidden items-center gap-3 xl:flex">
        <span className="h-px w-16 bg-[#D6BA78]/60" />

        <span className="text-[10px] uppercase tracking-[0.3em] text-white/50">
          TANA / 01
        </span>
      </div>

      {/* ====================================
          SMOOTH BOTTOM TRANSITION
      ===================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-16 w-full bg-linear-to-t from-[#102E35]/40 to-transparent" />
    </section>
  );
}
