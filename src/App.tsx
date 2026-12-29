import { useState } from "react";
import type { FormEvent } from "react";

import HeroSection from "./components/HeroSection";
import DiscoverSection from "./components/DiscoverSection";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CarFront,
  KeyRound,
  Menu,
  X,
  MapPin,
} from "lucide-react";

import Listings, { type FilterType } from "./components/Listings";

function App() {
  // ==========================================
  // STATES
  // ==========================================

  const [menuOpen, setMenuOpen] = useState(false);

  const [searchInput, setSearchInput] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<FilterType>("All");

  const [submittedSearch, setSubmittedSearch] = useState("");

  const [submittedCategory, setSubmittedCategory] = useState<FilterType>("All");

  const [searchVersion, setSearchVersion] = useState(0);

  // ==========================================
  // SERVICES
  // ==========================================

  const services = [
    {
      title: "Buy a House",
      description: "Find your dream home in Bahir Dar.",
      icon: Building2,
      filter: "Sale" as FilterType,
      query: "House",
      number: "01",
    },
    {
      title: "Rent a House",
      description: "Discover a comfortable place to live.",
      icon: KeyRound,
      filter: "Rent" as FilterType,
      query: "House",
      number: "02",
    },
    {
      title: "Buy a Car",
      description: "Find the right car for your journey.",
      icon: CarFront,
      filter: "Sale" as FilterType,
      query: "Car",
      number: "03",
    },
    {
      title: "Rent a Car",
      description: "Explore Bahir Dar with freedom.",
      icon: KeyRound,
      filter: "Rent" as FilterType,
      query: "Car",
      number: "04",
    },
  ];

  // ==========================================
  // FUNCTIONS
  // ==========================================

  const scrollToListings = () => {
    window.requestAnimationFrame(() => {
      document.getElementById("listings")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmittedSearch(searchInput.trim());
    setSubmittedCategory(selectedCategory);

    setSearchVersion((previous) => previous + 1);

    setMenuOpen(false);

    scrollToListings();
  };

  const openCategory = (category: FilterType) => {
    setSelectedCategory(category);
    setSubmittedCategory(category);

    setSearchInput("");
    setSubmittedSearch("");

    setSearchVersion((previous) => previous + 1);

    setMenuOpen(false);

    scrollToListings();
  };

  const openService = (filter: FilterType, query: string) => {
    setSelectedCategory(filter);
    setSubmittedCategory(filter);

    setSearchInput(query);
    setSubmittedSearch(query);

    setSearchVersion((previous) => previous + 1);

    setMenuOpen(false);

    scrollToListings();
  };

  const goHome = () => {
    setMenuOpen(false);

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ==========================================
  // WEBSITE
  // ==========================================

  return (
    <div className="min-h-screen scroll-smooth bg-[#F8F7F3] text-[#102E35]">
      {/* =====================================
          NAVBAR
      ====================================== */}

      <header className="relative z-20 border-b border-[#102E35]/10 bg-[#F8F7F3]">
        <div className="mx-auto flex h-18 max-w-360 items-center justify-between px-6 sm:px-10 lg:px-16 xl:px-20">
          {/* LOGO */}

          <a
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              goHome();
            }}
            className="group flex items-center text-[34px] font-black leading-none tracking-[-0.08em] text-[#102E35]"
          >
            TANA
            <span className="text-[#D6BA78] transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </a>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-10 text-[15px] font-medium text-[#102E35] md:flex">
            <button
              type="button"
              onClick={goHome}
              className="relative transition-colors duration-300 hover:text-[#A58A50]"
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => openCategory("House")}
              className="relative transition-colors duration-300 hover:text-[#A58A50]"
            >
              Houses
            </button>

            <button
              type="button"
              onClick={() => openCategory("Car")}
              className="relative transition-colors duration-300 hover:text-[#A58A50]"
            >
              Cars
            </button>

            <a
              href="#about"
              className="relative transition-colors duration-300 hover:text-[#A58A50]"
            >
              About
            </a>
          </nav>

          {/* DESKTOP CTA */}

          <button
            type="button"
            onClick={() => openCategory("All")}
            className="group hidden items-center gap-3 rounded-full bg-[#102E35] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1D5C63] hover:shadow-xl md:flex"
          >
            Explore Listings
            <ArrowUpRight
              size={17}
              className="text-[#D6BA78] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#102E35]/10 text-[#102E35] transition hover:bg-[#102E35] hover:text-white md:hidden"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <nav className="absolute left-0 top-full z-50 flex w-full flex-col gap-2 border-t border-[#102E35]/10 bg-[#F8F7F3] px-6 py-6 text-[#102E35] shadow-2xl md:hidden">
            <button
              type="button"
              onClick={goHome}
              className="rounded-xl px-4 py-3 text-left font-medium transition hover:bg-[#102E35]/5"
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => openCategory("House")}
              className="rounded-xl px-4 py-3 text-left font-medium transition hover:bg-[#102E35]/5"
            >
              Houses
            </button>

            <button
              type="button"
              onClick={() => openCategory("Car")}
              className="rounded-xl px-4 py-3 text-left font-medium transition hover:bg-[#102E35]/5"
            >
              Cars
            </button>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-4 py-3 font-medium transition hover:bg-[#102E35]/5"
            >
              About
            </a>

            <button
              type="button"
              onClick={() => openCategory("All")}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#102E35] px-6 py-4 font-semibold text-white transition hover:bg-[#1D5C63]"
            >
              Explore Listings
              <ArrowUpRight size={17} className="text-[#D6BA78]" />
            </button>
          </nav>
        )}
      </header>

      {/* =====================================
          NEW PREMIUM HERO SECTION
      ====================================== */}

      <HeroSection
        searchInput={searchInput}
        selectedCategory={selectedCategory}
        onSearchInput={setSearchInput}
        onCategoryChange={setSelectedCategory}
        onSearch={handleSearch}
        onExplore={() => openCategory(selectedCategory)}
      />

      {/* =====================================
          PREMIUM DISCOVER SECTION
      ====================================== */}

      <DiscoverSection onExplore={() => openCategory("All")} />

      {/* =====================================
          SERVICES SECTION
      ====================================== */}

      <section
        id="services"
        className="relative overflow-hidden bg-white py-24 md:py-32"
      >
        {/* DECORATIVE BACKGROUND */}

        <div className="pointer-events-none absolute -right-32 top-0 h-112.5 w-112.5 rounded-full bg-[#D6BA78]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-360 px-6 sm:px-10 lg:px-16 xl:px-20">
          {/* SECTION INTRO */}

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#D6BA78]" />

                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A58A50]">
                  Explore our marketplace
                </p>
              </div>

              <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-[#102E35] sm:text-5xl md:text-6xl">
                What are you
                <br />
                <span className="text-[#1D5C63]">looking for</span>
                <span className="text-[#D6BA78]">?</span>
              </h2>
            </div>

            <p className="max-w-sm text-base leading-[1.8] text-[#687775] md:text-lg">
              Whether you're searching for your next home or your next car,
              everything starts here in Bahir Dar.
            </p>
          </div>

          {/* SERVICE CARDS */}

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => openService(service.filter, service.query)}
                  className="group relative flex min-h-75 flex-col overflow-hidden rounded-[26px] border border-[#102E35]/10 bg-[#F8F7F3] p-7 text-left text-[#102E35] transition-all duration-500 hover:-translate-y-2 hover:border-[#102E35] hover:bg-[#102E35] hover:text-white hover:shadow-[0_25px_60px_rgba(16,46,53,0.20)]"
                >
                  {/* CARD NUMBER */}

                  <span className="absolute right-6 top-6 text-5xl font-semibold tracking-[-0.08em] text-[#102E35]/5 transition-colors duration-500 group-hover:text-white/10">
                    {service.number}
                  </span>

                  {/* ICON */}

                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9EFEB] text-[#1D5C63] transition-all duration-500 group-hover:-rotate-6 group-hover:bg-[#D6BA78] group-hover:text-[#102E35]">
                    <Icon size={29} strokeWidth={1.7} />
                  </div>

                  {/* CONTENT */}

                  <div className="mt-9">
                    <h3 className="text-xl font-semibold tracking-tight">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed opacity-65">
                      {service.description}
                    </p>
                  </div>

                  {/* ARROW */}

                  <div className="mt-auto flex items-center justify-between pt-8">
                    <span className="text-xs font-medium uppercase tracking-[0.15em] opacity-0 transition-all duration-500 group-hover:opacity-70">
                      Discover more
                    </span>

                    <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#102E35]/15 transition-all duration-500 group-hover:border-[#D6BA78] group-hover:bg-[#D6BA78] group-hover:text-[#102E35]">
                      <ArrowUpRight
                        size={21}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================
          FEATURED LISTINGS
      ====================================== */}

      <div id="listings" className="scroll-mt-6">
        <Listings
          searchQuery={submittedSearch}
          searchCategory={submittedCategory}
          searchVersion={searchVersion}
        />
      </div>

      {/* =====================================
          ABOUT SECTION
      ====================================== */}

      <section
        id="about"
        className="relative overflow-hidden bg-[#E9EFEB] py-24 md:py-32"
      >
        {/* DECORATIVE CIRCLE */}

        <div className="pointer-events-none absolute -bottom-48 -left-48 h-125 w-125 rounded-full border border-[#102E35]/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-40 h-112.5 w-112.5 rounded-full border border-[#102E35]/5" />

        <div className="relative mx-auto grid max-w-360 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-24 lg:px-16 xl:px-20">
          {/* LEFT */}

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6BA78]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
                Local marketplace
              </p>
            </div>

            <h2 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tighter text-[#102E35] sm:text-6xl md:text-7xl">
              Made for
              <br />
              <span className="text-[#1D5C63]">Bahir Dar</span>
              <span className="text-[#D6BA78]">.</span>
            </h2>
          </div>

          {/* RIGHT */}

          <div>
            <p className="max-w-xl text-lg leading-[1.9] text-[#62726F] md:text-xl">
              TANA brings houses and cars together in one simple marketplace
              dedicated to Bahir Dar. Discover properties, find your next ride,
              and connect with local opportunities.
            </p>

            <p className="mt-5 text-sm font-medium tracking-wide text-[#1D5C63]">
              One city. Endless possibilities.
            </p>

            <button
              type="button"
              onClick={() => openCategory("All")}
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#102E35] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D5C63]"
            >
              Explore listings
              <ArrowRight
                size={20}
                className="text-[#D6BA78] transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
          </div>
        </div>
      </section>

      {/* =====================================
          PREMIUM FOOTER
      ====================================== */}

      <footer className="relative overflow-hidden bg-[#102E35] text-white">
        {/* SUBTLE GOLD GLOW */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-100 w-100 rounded-full bg-[#D6BA78]/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-360 gap-12 px-6 py-20 sm:px-10 md:grid-cols-3 lg:px-16 xl:px-20">
          {/* BRAND */}

          <div>
            <a
              href="#home"
              className="inline-flex text-4xl font-black tracking-[-0.08em]"
            >
              TANA
              <span className="text-[#D6BA78]">.</span>
            </a>

            <p className="mt-6 max-w-xs text-sm leading-[1.8] text-white/60">
              Find your place. Find your ride. Your local marketplace for houses
              and cars in Bahir Dar, Ethiopia.
            </p>

            <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-[#D6BA78]">
              Made for Bahir Dar
            </p>
          </div>

          {/* FOOTER LINKS */}

          <div>
            <h3 className="text-base font-semibold">Explore</h3>

            <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
              <button
                type="button"
                onClick={goHome}
                className="w-fit text-left transition-colors hover:text-[#D6BA78]"
              >
                Home
              </button>

              <a
                href="#services"
                className="w-fit transition-colors hover:text-[#D6BA78]"
              >
                Houses &amp; Cars
              </a>

              <button
                type="button"
                onClick={() => openCategory("All")}
                className="w-fit text-left transition-colors hover:text-[#D6BA78]"
              >
                Featured Listings
              </button>

              <a
                href="#about"
                className="w-fit transition-colors hover:text-[#D6BA78]"
              >
                About TANA
              </a>
            </div>
          </div>

          {/* LOCATION */}

          <div>
            <h3 className="text-base font-semibold">Our Marketplace</h3>

            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D6BA78]/30 bg-[#D6BA78]/10">
                <MapPin size={20} className="text-[#D6BA78]" />
              </div>

              <div>
                <p className="text-sm font-medium text-white">Bahir Dar</p>

                <p className="mt-1 text-xs text-white/50">Ethiopia</p>
              </div>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-360 flex-col justify-between gap-4 px-6 py-7 text-xs text-white/40 sm:px-10 md:flex-row lg:px-16 xl:px-20">
            <p>
              © {new Date().getFullYear()} TANA Marketplace. All rights
              reserved.
            </p>

            <p className="tracking-wide">Built for Bahir Dar, Ethiopia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
