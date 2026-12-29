import { useState } from "react";
import type { FormEvent } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CarFront,
  KeyRound,
  Menu,
  X,
  Search,
  MapPin,
} from "lucide-react";

import Listings, {
  type FilterType,
} from "./components/Listings";

function App() {
  // ==========================================
  // STATES
  // ==========================================

  const [menuOpen, setMenuOpen] = useState(false);

  const [searchInput, setSearchInput] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState<FilterType>("All");

  const [submittedSearch, setSubmittedSearch] =
    useState("");

  const [submittedCategory, setSubmittedCategory] =
    useState<FilterType>("All");

  const [searchVersion, setSearchVersion] = useState(0);

  // ==========================================
  // SERVICES DATA
  // ==========================================

  const services = [
    {
      title: "Buy a House",
      description: "Find your dream home in Bahir Dar.",
      icon: Building2,
      filter: "Sale" as FilterType,
      query: "House",
    },

    {
      title: "Rent a House",
      description: "Discover a comfortable place to live.",
      icon: KeyRound,
      filter: "Rent" as FilterType,
      query: "House",
    },

    {
      title: "Buy a Car",
      description: "Find the right car for your journey.",
      icon: CarFront,
      filter: "Sale" as FilterType,
      query: "Car",
    },

    {
      title: "Rent a Car",
      description: "Explore Bahir Dar with freedom.",
      icon: KeyRound,
      filter: "Rent" as FilterType,
      query: "Car",
    },
  ];

  // ==========================================
  // SCROLL TO LISTINGS
  // ==========================================

  const scrollToListings = () => {
    document
      .getElementById("listings")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  // ==========================================
  // HERO SEARCH
  // ==========================================

  const handleSearch = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSubmittedSearch(searchInput.trim());
    setSubmittedCategory(selectedCategory);

    setSearchVersion((previous) => previous + 1);

    setMenuOpen(false);

    scrollToListings();
  };

  // ==========================================
  // NAVIGATION FILTER
  // ==========================================

  const openCategory = (category: FilterType) => {
    setSelectedCategory(category);
    setSubmittedCategory(category);

    setSearchInput("");
    setSubmittedSearch("");

    setSearchVersion((previous) => previous + 1);

    setMenuOpen(false);

    scrollToListings();
  };

  // ==========================================
  // SERVICE SEARCH
  // ==========================================

  const openService = (
    filter: FilterType,
    query: string
  ) => {
    setSelectedCategory(filter);
    setSubmittedCategory(filter);

    setSearchInput(query);
    setSubmittedSearch(query);

    setSearchVersion((previous) => previous + 1);

    setMenuOpen(false);

    scrollToListings();
  };

  // ==========================================
  // HOME FUNCTION
  // ==========================================

  const goHome = () => {
    setMenuOpen(false);

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ==========================================
  // MAIN WEBSITE
  // ==========================================

  return (
    <div
      id="home"
      className="min-h-screen bg-[#F8F7F3]"
    >
      {/* ======================================
          NAVBAR
      ====================================== */}

      <header className="relative z-20 border-b border-gray-200 bg-[#F8F7F3]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          {/* LOGO */}

          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-3xl font-black tracking-tight text-[#102E35]"
          >
            TANA
            <span className="text-[#D6BA78]">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-9 text-sm font-medium text-[#102E35] md:flex">

            <button
              type="button"
              onClick={goHome}
              className="transition hover:text-[#1D5C63]"
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => openCategory("House")}
              className="transition hover:text-[#1D5C63]"
            >
              Houses
            </button>

            <button
              type="button"
              onClick={() => openCategory("Car")}
              className="transition hover:text-[#1D5C63]"
            >
              Cars
            </button>

            <a
              href="#about"
              className="transition hover:text-[#1D5C63]"
            >
              About
            </a>
          </nav>

          {/* DESKTOP BUTTON */}

          <button
            type="button"
            onClick={() => openCategory("All")}
            className="hidden items-center gap-2 rounded-full bg-[#102E35] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1D5C63] md:flex"
          >
            Explore Listings

            <ArrowUpRight size={16} />
          </button>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-[#102E35] md:hidden"
          >
            {menuOpen ? (
              <X size={30} />
            ) : (
              <Menu size={30} />
            )}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <nav className="flex flex-col gap-5 border-t border-gray-200 bg-[#F8F7F3] px-6 py-6 text-[#102E35] md:hidden">

            <button
              type="button"
              onClick={goHome}
              className="text-left transition hover:text-[#1D5C63]"
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => openCategory("House")}
              className="text-left transition hover:text-[#1D5C63]"
            >
              Houses
            </button>

            <button
              type="button"
              onClick={() => openCategory("Car")}
              className="text-left transition hover:text-[#1D5C63]"
            >
              Cars
            </button>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[#1D5C63]"
            >
              About
            </a>

            <button
              type="button"
              onClick={() => openCategory("All")}
              className="rounded-full bg-[#102E35] px-6 py-3 text-center text-white transition hover:bg-[#1D5C63]"
            >
              Explore Listings
            </button>
          </nav>
        )}
      </header>

      {/* ======================================
          HERO SECTION - VIDEO BACKGROUND
      ====================================== */}

      <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-[#102E35]">

        {/* FALLBACK IMAGE */}

        <img
          src="/images/bahirdar.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* BAHIR DAR BACKGROUND VIDEO */}

        <video
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source
            src="/video/bahirdar-video.mp4"
            type="video/mp4"
          />
        </video>

        {/* CINEMATIC DARK GRADIENT */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#102E35]/90 via-[#102E35]/55 to-[#102E35]/10" />

        {/* SUBTLE BOTTOM GRADIENT */}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#102E35]/40 via-transparent to-transparent" />

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 md:py-32">

          {/* LOCATION BADGE */}

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white backdrop-blur-md">

            <MapPin
              size={16}
              className="text-[#D6BA78]"
            />

            Bahir Dar, Ethiopia
          </div>

          {/* HEADLINE */}

          <h1 className="mt-8 text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-8xl">

            Find your place.

            <br />

            <span className="text-[#D6BA78]">
              Find your ride.
            </span>
          </h1>

          {/* DESCRIPTION */}

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-100 md:text-xl">
            Discover houses and cars for sale or rent
            in Bahir Dar. Your next home and your next
            journey start here.
          </p>

          {/* ==================================
              WORKING HERO SEARCH BAR
          ================================== */}

          <form
            onSubmit={handleSearch}
            className="mt-10 w-full max-w-2xl rounded-2xl border border-white/30 bg-white p-3 shadow-2xl md:p-4"
          >

            {/* SEARCH INPUT */}

            <div className="flex items-center gap-3 px-3">

              <Search
                size={23}
                className="shrink-0 text-[#A58A50]"
              />

              <input
                type="search"
                value={searchInput}
                onChange={(event) =>
                  setSearchInput(event.target.value)
                }
                placeholder="Search for a house, apartment or car..."
                aria-label="Search listings"
                className="w-full bg-transparent py-4 text-sm text-[#102E35] outline-none placeholder:text-gray-400 md:text-base"
              />
            </div>

            {/* DIVIDER */}

            <div className="my-2 h-px bg-gray-100" />

            {/* CATEGORY AND SEARCH BUTTON */}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

              {/* CATEGORY BUTTONS */}

              <div className="flex flex-wrap gap-2">

                {(
                  ["All", "House", "Car"] as FilterType[]
                ).map((category) => (

                  <button
                    key={category}
                    type="button"
                    onClick={() =>
                      setSelectedCategory(category)
                    }
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-300 md:px-5 md:text-sm ${
                      selectedCategory === category
                        ? "bg-[#102E35] text-white"
                        : "bg-[#F8F7F3] text-[#102E35] hover:bg-[#D6BA78]/30"
                    }`}
                  >
                    {category === "All"
                      ? "All"
                      : category === "House"
                        ? "Houses"
                        : "Cars"}
                  </button>
                ))}
              </div>

              {/* SEARCH BUTTON */}

              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#D6BA78] px-7 py-3 text-sm font-bold text-[#102E35] transition-all duration-300 hover:bg-[#C5A65F] active:scale-95"
              >

                <Search size={19} />

                Search Listings

                <ArrowRight size={17} />
              </button>
            </div>
          </form>

          {/* SMALL TEXT */}

          <div className="mt-8 flex items-center gap-2 text-sm text-gray-100">

            <span className="h-2 w-2 rounded-full bg-[#D6BA78]" />

            Built for the people of Bahir Dar.
          </div>
        </div>

        {/* CINEMATIC IMAGE LABEL */}

        <div className="absolute bottom-8 right-10 z-10 hidden text-right text-sm text-white md:block">

          <div className="mb-3 ml-auto h-px w-16 bg-[#D6BA78]" />

          <p className="text-lg font-semibold tracking-[0.25em]">
            BAHIR DAR
          </p>

          <p className="mt-1 text-gray-200">
            The beauty of Ethiopia.
          </p>
        </div>
      </section>

      {/* ======================================
          SERVICES SECTION
      ====================================== */}

      <section
        id="services"
        className="bg-white py-24"
      >
        <div className="mx-auto max-w-7xl px-6">

          {/* SECTION HEADING */}

          <p className="text-sm font-semibold uppercase tracking-widest text-[#1D5C63]">
            Explore our marketplace
          </p>

          <h2 className="mt-4 text-4xl font-semibold text-[#102E35] md:text-5xl">
            What are you looking for?
          </h2>

          <p className="mt-5 max-w-xl text-gray-500">
            Whether you are searching for your next
            home or your next car, everything starts
            here in Bahir Dar.
          </p>

          {/* SERVICE CARDS */}

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {services.map((service) => {

              const Icon = service.icon;

              return (
                <button
                  key={service.title}
                  type="button"
                  onClick={() =>
                    openService(
                      service.filter,
                      service.query
                    )
                  }
                  className="group rounded-2xl border border-gray-200 p-7 text-left text-[#102E35] transition-all duration-300 hover:-translate-y-2 hover:bg-[#102E35] hover:text-white hover:shadow-xl"
                >

                  {/* ICON */}

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#E9EFEB] text-[#1D5C63] transition group-hover:bg-[#D6BA78] group-hover:text-[#102E35]">

                    <Icon size={28} />
                  </div>

                  {/* TITLE */}

                  <h3 className="mt-8 text-xl font-semibold">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="mt-3 text-sm leading-relaxed opacity-70">
                    {service.description}
                  </p>

                  {/* ARROW */}

                  <ArrowRight
                    size={24}
                    className="mt-8 transition-transform duration-300 group-hover:translate-x-2"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================
          FEATURED LISTINGS
      ====================================== */}

      <Listings
        searchQuery={submittedSearch}
        searchCategory={submittedCategory}
        searchVersion={searchVersion}
      />

      {/* ======================================
          ABOUT SECTION
      ====================================== */}

      <section
        id="about"
        className="bg-[#E9EFEB] py-24"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

          {/* LEFT SIDE */}

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1D5C63]">
              Local marketplace
            </p>

            <h2 className="mt-5 text-4xl font-semibold leading-tight text-[#102E35] md:text-6xl">
              Made for

              <br />

              Bahir Dar

              <span className="text-[#1D5C63]">
                .
              </span>
            </h2>
          </div>

          {/* RIGHT SIDE */}

          <div>
            <p className="text-lg leading-relaxed text-gray-600">
              TANA brings houses and cars together in
              one simple marketplace dedicated to
              Bahir Dar. Discover properties, find your
              next ride, and connect with local
              opportunities.
            </p>

            <button
              type="button"
              onClick={() => openCategory("All")}
              className="mt-8 inline-flex items-center gap-3 font-semibold text-[#102E35] transition hover:text-[#1D5C63]"
            >
              Explore listings

              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* ======================================
          FOOTER
      ====================================== */}

      <footer className="bg-[#102E35] text-white">

        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">

          {/* BRAND */}

          <div>
            <a
              href="#home"
              className="text-3xl font-black tracking-tight"
            >
              TANA
              <span className="text-[#D6BA78]">
                .
              </span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-relaxed text-gray-300">
              Find your place. Find your ride. Your
              local marketplace for houses and cars in
              Bahir Dar, Ethiopia.
            </p>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3 className="text-lg font-semibold">
              Explore
            </h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">

              <button
                type="button"
                onClick={goHome}
                className="text-left transition hover:text-white"
              >
                Home
              </button>

              <a
                href="#services"
                className="transition hover:text-white"
              >
                Houses &amp; Cars
              </a>

              <button
                type="button"
                onClick={() => openCategory("All")}
                className="text-left transition hover:text-white"
              >
                Featured Listings
              </button>

              <a
                href="#about"
                className="transition hover:text-white"
              >
                About TANA
              </a>
            </div>
          </div>

          {/* LOCATION */}

          <div>
            <h3 className="text-lg font-semibold">
              Our Marketplace
            </h3>

            <p className="mt-5 flex items-center gap-2 text-sm text-gray-300">

              <MapPin
                size={18}
                className="text-[#D6BA78]"
              />

              Bahir Dar, Ethiopia
            </p>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="border-t border-white/10">

          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-6 text-sm text-gray-400 md:flex-row">

            <p>
              © {new Date().getFullYear()} TANA
              Marketplace. All rights reserved.
            </p>

            <p>
              Built for Bahir Dar, Ethiopia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;