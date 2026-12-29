import { useState } from "react";
import type { FormEvent } from "react";

import HeroSection from "./components/HeroSection";
import DiscoverSection from "./components/DiscoverSection";
import Listings from "./components/Listings";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CarFront,
  KeyRound,
  Menu,
  X,
  MapPin,
  Compass,
  Sparkles,
  Heart,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

type Category = "All" | "House" | "Car";

type ListingFilter = "All" | "House" | "Car" | "Sale" | "Rent";

type NavigationItem = "Home" | "Houses" | "Cars" | "About";

// ==========================================
// APP
// ==========================================

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeNav, setActiveNav] = useState<NavigationItem | "">("Home");

  const [searchInput, setSearchInput] = useState("");

  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  const [submittedSearch, setSubmittedSearch] = useState("");

  const [submittedCategory, setSubmittedCategory] =
    useState<ListingFilter>("All");

  const [searchVersion, setSearchVersion] = useState(0);

  // ==========================================
  // SERVICES
  // ==========================================

  const services = [
    {
      number: "01",
      title: "Buy a House",
      description: "Find your dream home and make Bahir Dar your own.",
      icon: Building2,
      filter: "Sale" as ListingFilter,
      query: "House",
      color: "#E9EFEB",
    },
    {
      number: "02",
      title: "Rent a House",
      description: "Discover a comfortable space that feels like home.",
      icon: KeyRound,
      filter: "Rent" as ListingFilter,
      query: "House",
      color: "#F1EBDD",
    },
    {
      number: "03",
      title: "Buy a Car",
      description: "Find the perfect car for every road ahead.",
      icon: CarFront,
      filter: "Sale" as ListingFilter,
      query: "Car",
      color: "#E9EFEB",
    },
    {
      number: "04",
      title: "Rent a Car",
      description: "Explore Bahir Dar and beyond with freedom.",
      icon: KeyRound,
      filter: "Rent" as ListingFilter,
      query: "Car",
      color: "#F1EBDD",
    },
  ];

  // ==========================================
  // SCROLL FUNCTIONS
  // ==========================================

  const scrollToListings = () => {
    document.getElementById("listings")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const goHome = () => {
    setMenuOpen(false);

    document.getElementById("home")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const goAbout = () => {
    setMenuOpen(false);

    document.getElementById("about")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ==========================================
  // SEARCH FUNCTIONS
  // ==========================================

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmittedSearch(searchInput.trim());
    setSubmittedCategory(selectedCategory);
    setSearchVersion((previous) => previous + 1);
    setMenuOpen(false);

    scrollToListings();
  };

  const openCategory = (category: Category) => {
    setSelectedCategory(category);
    setSubmittedCategory(category);

    setSearchInput("");
    setSubmittedSearch("");

    setSearchVersion((previous) => previous + 1);
    setMenuOpen(false);

    scrollToListings();
  };

  const openService = (filter: ListingFilter, query: string) => {
    setSubmittedCategory(filter);
    setSearchInput(query);
    setSubmittedSearch(query);

    setSearchVersion((previous) => previous + 1);
    setMenuOpen(false);

    scrollToListings();
  };

  // ==========================================
  // NAVIGATION
  // ==========================================

  const navigateTo = (item: NavigationItem) => {
    setActiveNav(item);
    setMenuOpen(false);

    switch (item) {
      case "Home":
        goHome();
        break;

      case "Houses":
        openCategory("House");
        break;

      case "Cars":
        openCategory("Car");
        break;

      case "About":
        goAbout();
        break;
    }
  };

  const navigationItems = [
    {
      label: "Home" as NavigationItem,
      icon: Compass,
    },
    {
      label: "Houses" as NavigationItem,
      icon: Building2,
    },
    {
      label: "Cars" as NavigationItem,
      icon: CarFront,
    },
    {
      label: "About" as NavigationItem,
      icon: Sparkles,
    },
  ];

  // ==========================================
  // WEBSITE
  // ==========================================

  return (
    <div
      id="home"
      className="
        min-h-screen
        scroll-smooth
        bg-[#F8F7F3]
        text-[#102E35]
      "
    >
      {/* ================================= */}
      {/* PREMIUM FLOATING NAVBAR */}
      {/* ================================= */}

      <header
        className="
          sticky top-3 z-50
          mx-3 mt-3
          max-w-7xl
          rounded-3xl
          border border-white/60
          bg-[#F8F7F3]/85
          shadow-[0_10px_40px_rgba(16,46,53,0.12)]
          backdrop-blur-2xl
          transition-all duration-300
          sm:mx-5
          md:top-4 md:mt-4
          lg:mx-auto
          lg:w-[calc(100%-64px)]
          lg:rounded-full
        "
      >
        <div
          className="
            flex h-18.5
            items-center justify-between
            px-4 sm:px-7 lg:px-8
          "
        >
          {/* TANA LOGO */}

          <button
            type="button"
            onClick={() => navigateTo("Home")}
            className="group flex shrink-0 items-center gap-2.5"
            aria-label="TANA home"
          >
            <div
              className="
                relative flex h-11 w-11
                items-center justify-center
                overflow-hidden rounded-full
                border border-[#D6BA78]/50
                bg-[#D6BA78]/10
                transition-all duration-500
                group-hover:-rotate-12
                group-hover:bg-[#D6BA78]
                group-hover:shadow-lg
              "
            >
              <Building2
                size={21}
                strokeWidth={1.7}
                className="text-[#102E35]"
              />

              <span
                className="
                  absolute bottom-1.5 right-1.5
                  h-1.5 w-1.5 rounded-full
                  bg-[#D6BA78]
                  group-hover:bg-[#102E35]
                "
              />
            </div>

            <div className="text-left">
              <div className="flex items-baseline">
                <span
                  className="
                    text-[31px] font-black
                    leading-none tracking-[-0.09em]
                    text-[#102E35]
                    transition-colors
                    group-hover:text-[#1D5C63]
                  "
                >
                  TANA
                </span>

                <span
                  className="
                    ml-0.5 text-[31px]
                    font-black leading-none
                    text-[#D6BA78]
                  "
                >
                  .
                </span>
              </div>

              <span
                className="
                  mt-1 block
                  text-[7px] font-bold
                  uppercase tracking-[0.24em]
                  text-[#1D5C63]/70
                "
              >
                Bahir Dar
              </span>
            </div>
          </button>

          {/* DESKTOP NAVIGATION */}

          <nav
            aria-label="Main navigation"
            className="
              hidden items-center gap-1
              rounded-full
              border border-[#102E35]/5
              bg-white/50 p-1.5
              md:flex
            "
          >
            {navigationItems.map((item) => {
              const Icon = item.icon;

              const active = activeNav === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigateTo(item.label)}
                  aria-current={active ? "page" : undefined}
                  className={`
                    group relative
                    flex items-center gap-2
                    rounded-full
                    px-4 py-2.5
                    text-sm font-medium
                    transition-all duration-300
                    lg:px-5
                    ${
                      active
                        ? "bg-[#102E35] text-white shadow-md"
                        : "text-[#102E35]/70 hover:bg-[#D6BA78]/15 hover:text-[#102E35]"
                    }
                  `}
                >
                  <Icon
                    size={15}
                    strokeWidth={1.8}
                    className={
                      active
                        ? "text-[#D6BA78]"
                        : "text-[#1D5C63] group-hover:text-[#A58A50]"
                    }
                  />

                  <span>{item.label}</span>

                  {active && (
                    <span
                      className="
                        absolute bottom-1
                        left-1/2 h-1 w-1
                        -translate-x-1/2
                        rounded-full bg-[#D6BA78]
                      "
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* DESKTOP EXPLORE BUTTON */}

          <button
            type="button"
            onClick={() => {
              setActiveNav("");
              openCategory("All");
            }}
            className="
              group hidden shrink-0
              items-center gap-3
              rounded-full
              border border-[#102E35]
              bg-[#102E35]
              py-2 pl-5 pr-2
              text-white
              shadow-[0_5px_15px_rgba(16,46,53,0.15)]
              transition-all duration-300
              hover:-translate-y-0.5
              hover:border-[#1D5C63]
              hover:bg-[#1D5C63]
              active:scale-95
              md:flex lg:gap-4 lg:pl-6
            "
          >
            <span className="text-sm font-semibold">Explore Listings</span>

            <span
              className="
                flex h-9 w-9
                items-center justify-center
                rounded-full bg-[#D6BA78]
                text-[#102E35]
                transition-all duration-300
                group-hover:rotate-12
                group-hover:bg-white
              "
            >
              <ArrowUpRight size={19} strokeWidth={2} />
            </span>
          </button>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="
              flex h-11 w-11
              items-center justify-center
              rounded-full
              border border-[#102E35]/10
              bg-white/60 text-[#102E35]
              transition-all duration-300
              hover:border-[#D6BA78]
              hover:bg-[#D6BA78]/20
              md:hidden
            "
          >
            {menuOpen ? (
              <X size={25} strokeWidth={1.8} />
            ) : (
              <Menu size={25} strokeWidth={1.8} />
            )}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="
              mx-3 mb-3
              flex flex-col gap-2
              rounded-[22px]
              border border-[#102E35]/5
              bg-white/60 p-3
              md:hidden
            "
          >
            <div className="px-4 py-3">
              <p
                className="
                  text-[10px] font-semibold
                  uppercase tracking-[0.25em]
                  text-[#A58A50]
                "
              >
                Discover Bahir Dar
              </p>

              <p className="mt-1 text-lg font-semibold">Where to next?</p>
            </div>

            {navigationItems.map((item) => {
              const Icon = item.icon;

              const active = activeNav === item.label;

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigateTo(item.label)}
                  className={`
                    group flex w-full
                    items-center justify-between
                    rounded-xl px-4 py-3.5
                    text-left text-sm font-semibold
                    transition-all duration-300
                    ${
                      active
                        ? "bg-[#102E35] text-white"
                        : "text-[#102E35] hover:bg-[#D6BA78]/15"
                    }
                  `}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`
                        flex h-9 w-9
                        items-center justify-center
                        rounded-lg
                        ${
                          active
                            ? "bg-white/10 text-[#D6BA78]"
                            : "bg-[#E9EFEB] text-[#1D5C63]"
                        }
                      `}
                    >
                      <Icon size={18} strokeWidth={1.8} />
                    </span>

                    {item.label}
                  </span>

                  <ArrowRight
                    size={17}
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-1
                    "
                  />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setActiveNav("");
                openCategory("All");
              }}
              className="
                group mt-2
                flex items-center justify-between
                rounded-xl bg-[#D6BA78]
                px-5 py-4
                text-sm font-bold text-[#102E35]
                transition-all duration-300
                hover:bg-[#E5CD91]
                active:scale-[0.98]
              "
            >
              Explore Listings
              <ArrowUpRight
                size={21}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                  group-hover:-translate-y-1
                "
              />
            </button>
          </nav>
        )}
      </header>

      {/* ================================= */}
      {/* HERO SECTION */}
      {/* ================================= */}

      <HeroSection
        searchInput={searchInput}
        selectedCategory={selectedCategory}
        onSearchInput={setSearchInput}
        onCategoryChange={setSelectedCategory}
        onSearch={handleSearch}
        onExplore={() => openCategory("All")}
      />

      {/* ================================= */}
      {/* DISCOVER SECTION */}
      {/* ================================= */}

      <DiscoverSection
        onExplore={() => {
          setActiveNav("");
          openCategory("All");
        }}
      />

      {/* ================================= */}
      {/* PREMIUM MARKETPLACE SECTION */}
      {/* BACKGROUND: car8.png */}
      {/* ================================= */}

      <section
        id="services"
        className="
          relative isolate
          overflow-hidden
          bg-[#102E35]
          py-24 md:py-32
        "
      >
        {/* CAR BACKGROUND IMAGE */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            z-0
            bg-cover
            bg-center
            bg-no-repeat
          "
          style={{
            backgroundImage: "url('/images/car8.png')",
          }}
        />

        {/* DARK OVERLAY */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            z-10
            bg-[#102E35]/60
          "
        />

        {/* PREMIUM GRADIENT */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-0
            z-10
            bg-linear-to-b
            from-[#102E35]/60
            via-[#102E35]/10
            to-[#102E35]/70
          "
        />

        {/* SECTION CONTENT */}

        <div
          className="
            relative z-20
            mx-auto max-w-7xl
            px-6
          "
        >
          {/* SECTION TOP */}

          <div
            className="
              flex flex-col
              justify-between gap-8
              md:flex-row md:items-end
            "
          >
            <div>
              {/* EYEBROW */}

              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#D6BA78]" />

                <p
                  className="
                    text-xs font-semibold
                    uppercase tracking-[0.25em]
                    text-[#D6BA78]
                  "
                >
                  Explore our marketplace
                </p>
              </div>

              {/* TITLE */}

              <h2
                className="
                  mt-5 text-4xl font-semibold
                  leading-tight tracking-tight
                  text-[#F8F7F3]
                  md:text-5xl lg:text-6xl
                "
              >
                What are you
                <br className="hidden sm:block" />
                <span className="text-[#D6BA78]">looking for</span>
                <span className="text-white">?</span>
              </h2>
            </div>

            {/* DESCRIPTION */}

            <p
              className="
                max-w-sm text-base
                leading-relaxed
                text-white/80
                md:pb-2
              "
            >
              Whether you are searching for your next home or your next car,
              everything starts here in Bahir Dar.
            </p>
          </div>

          {/* ================================= */}
          {/* SERVICE CARDS */}
          {/* ================================= */}

          <div
            className="
              mt-14 grid gap-5
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <button
                  key={service.title}
                  type="button"
                  onClick={() => openService(service.filter, service.query)}
                  className="
                    group relative
                    overflow-hidden
                    rounded-[28px]
                    border border-white/25
                    bg-[#102E35]/55
                    p-7 text-left
                    text-white
                    shadow-lg
                    backdrop-blur-md
                    transition-all duration-500
                    hover:-translate-y-2
                    hover:border-[#D6BA78]
                    hover:bg-[#102E35]/90
                    hover:shadow-[0_20px_50px_rgba(0,0,0,0.25)]
                  "
                >
                  {/* CARD NUMBER */}

                  <span
                    className="
                      absolute right-6 top-6
                      text-xs font-medium
                      tracking-widest
                      text-white/50
                      transition-colors duration-300
                      group-hover:text-[#D6BA78]
                    "
                  >
                    / {service.number}
                  </span>

                  {/* ICON */}

                  <div
                    style={{
                      backgroundColor: service.color,
                    }}
                    className="
                      flex h-16 w-16
                      items-center justify-center
                      rounded-[20px]
                      text-[#1D5C63]
                      transition-all duration-500
                      group-hover:rotate-6
                      group-hover:bg-[#D6BA78]
                      group-hover:text-[#102E35]
                    "
                  >
                    <Icon size={29} strokeWidth={1.7} />
                  </div>

                  {/* TITLE */}

                  <h3
                    className="
                      mt-9 text-xl
                      font-semibold tracking-tight
                      text-white
                    "
                  >
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}

                  <p
                    className="
                      mt-3 min-h-12
                      text-sm leading-relaxed
                      text-white/70
                    "
                  >
                    {service.description}
                  </p>

                  {/* EXPLORE BUTTON */}

                  <div
                    className="
                      mt-8 flex items-center
                      justify-between
                      border-t border-white/20
                      pt-5
                    "
                  >
                    <span
                      className="
                        text-xs font-semibold
                        text-white/70
                        transition-colors
                        group-hover:text-[#D6BA78]
                      "
                    >
                      Explore now
                    </span>

                    <span
                      className="
                        flex h-10 w-10
                        items-center justify-center
                        rounded-full
                        border border-white/30
                        text-white
                        transition-all duration-300
                        group-hover:-rotate-45
                        group-hover:border-[#D6BA78]
                        group-hover:bg-[#D6BA78]
                        group-hover:text-[#102E35]
                      "
                    >
                      <ArrowRight size={19} strokeWidth={1.8} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* BOTTOM SIGNATURE */}

          <div
            className="
              mt-12 flex flex-wrap
              items-center justify-between
              gap-5 border-t border-white/20
              pt-8
            "
          >
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-[#D6BA78]" />

              <span className="text-sm text-white/75">
                Exclusively for Bahir Dar, Ethiopia.
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setActiveNav("");
                openCategory("All");
              }}
              className="
                group flex items-center gap-2
                text-sm font-semibold
                text-white
                transition-colors
                hover:text-[#D6BA78]
              "
            >
              View all listings
              <ArrowUpRight
                size={18}
                className="
                  text-[#D6BA78]
                  transition-transform duration-300
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                "
              />
            </button>
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* FEATURED LISTINGS */}
      {/* ================================= */}

      <div id="listings" className="scroll-mt-28">
        <Listings
          searchQuery={submittedSearch}
          searchCategory={submittedCategory}
          searchVersion={searchVersion}
        />
      </div>

      {/* ================================= */}
      {/* ABOUT SECTION */}
      {/* ================================= */}

      <section
        id="about"
        className="
          relative scroll-mt-28
          overflow-hidden
          bg-[#E9EFEB]
          py-24 md:py-32
        "
      >
        {/* DECORATIVE CIRCLES */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -right-32 -top-32
            h-125 w-125
            rounded-full
            border border-[#1D5C63]/10
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -right-16 -top-16
            h-100 w-100
            rounded-full
            border border-[#1D5C63]/10
          "
        />

        <div
          className="
            relative mx-auto grid
            max-w-7xl items-center
            gap-12 px-6
            md:grid-cols-2 md:gap-20
          "
        >
          {/* LEFT SIDE */}

          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6BA78]" />

              <p
                className="
                  text-xs font-semibold
                  uppercase tracking-[0.25em]
                  text-[#1D5C63]
                "
              >
                Local marketplace
              </p>
            </div>

            <h2
              className="
                mt-6 text-5xl font-semibold
                leading-[1.05]
                tracking-tighter
                text-[#102E35]
                md:text-6xl lg:text-7xl
              "
            >
              Made for
              <br />
              Bahir Dar
              <span className="text-[#D6BA78]">.</span>
            </h2>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-16 bg-[#1D5C63]" />

              <span
                className="
                  text-xs uppercase
                  tracking-[0.25em]
                  text-[#1D5C63]/70
                "
              >
                One city. Endless possibilities.
              </span>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div>
            <div
              className="
                flex h-14 w-14
                items-center justify-center
                rounded-2xl bg-[#D6BA78]/30
                text-[#1D5C63]
              "
            >
              <Heart size={27} strokeWidth={1.7} />
            </div>

            <p
              className="
                mt-7 text-lg leading-relaxed
                text-gray-600 md:text-xl
              "
            >
              TANA brings houses and cars together in one simple marketplace
              dedicated to Bahir Dar.
            </p>

            <p
              className="
                mt-5 text-base leading-relaxed
                text-gray-500
              "
            >
              Discover properties, find your next ride, and connect with local
              opportunities. Your next chapter begins here.
            </p>

            <button
              type="button"
              onClick={() => {
                setActiveNav("");
                openCategory("All");
              }}
              className="
                group mt-9 inline-flex
                items-center gap-4
                rounded-full bg-[#102E35]
                py-2 pl-6 pr-2
                text-sm font-semibold text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#1D5C63]
                hover:shadow-xl
              "
            >
              Explore our marketplace
              <span
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full bg-[#D6BA78]
                  text-[#102E35]
                  transition-transform duration-300
                  group-hover:rotate-12
                "
              >
                <ArrowUpRight size={20} />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* PREMIUM FOOTER */}
      {/* ================================= */}

      <footer
        className="
          relative overflow-hidden
          bg-[#102E35] text-white
        "
      >
        {/* FOOTER GLOW */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -left-40 -top-40
            h-112.5 w-112.5
            rounded-full bg-[#D6BA78]/10
            blur-[130px]
          "
        />

        <div
          className="
            relative mx-auto grid
            max-w-7xl gap-14
            px-6 py-20
            sm:grid-cols-2
            lg:grid-cols-[1.4fr_1fr_1fr]
          "
        >
          {/* BRAND */}

          <div>
            <button
              type="button"
              onClick={() => navigateTo("Home")}
              className="group flex items-center gap-3"
            >
              <div
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  border border-[#D6BA78]/50
                  bg-[#D6BA78]/10
                  text-[#D6BA78]
                  transition-all duration-300
                  group-hover:bg-[#D6BA78]
                  group-hover:text-[#102E35]
                "
              >
                <Building2 size={22} strokeWidth={1.7} />
              </div>

              <div className="flex items-baseline">
                <span
                  className="
                    text-4xl font-black
                    tracking-[-0.08em]
                  "
                >
                  TANA
                </span>

                <span
                  className="
                    ml-0.5 text-4xl
                    font-black text-[#D6BA78]
                  "
                >
                  .
                </span>
              </div>
            </button>

            <p
              className="
                mt-6 max-w-xs
                text-sm leading-relaxed
                text-white/55
              "
            >
              Find your place. Find your ride. Your local marketplace for houses
              and cars in Bahir Dar, Ethiopia.
            </p>

            <div className="mt-7 flex items-center gap-2">
              <span className="h-px w-8 bg-[#D6BA78]" />

              <span
                className="
                  text-[10px] uppercase
                  tracking-[0.2em]
                  text-[#D6BA78]
                "
              >
                Proudly local
              </span>
            </div>
          </div>

          {/* FOOTER LINKS */}

          <div>
            <h3
              className="
                text-sm font-semibold
                uppercase tracking-[0.18em]
                text-[#D6BA78]
              "
            >
              Explore
            </h3>

            <div
              className="
                mt-7 flex flex-col
                items-start gap-4
                text-sm text-white/60
              "
            >
              <button
                type="button"
                onClick={() => navigateTo("Home")}
                className="transition hover:text-white"
              >
                Home
              </button>

              <button
                type="button"
                onClick={() => navigateTo("Houses")}
                className="transition hover:text-white"
              >
                Houses
              </button>

              <button
                type="button"
                onClick={() => navigateTo("Cars")}
                className="transition hover:text-white"
              >
                Cars
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveNav("");
                  openCategory("All");
                }}
                className="transition hover:text-white"
              >
                Featured Listings
              </button>

              <button
                type="button"
                onClick={() => navigateTo("About")}
                className="transition hover:text-white"
              >
                About TANA
              </button>
            </div>
          </div>

          {/* MARKETPLACE */}

          <div>
            <h3
              className="
                text-sm font-semibold
                uppercase tracking-[0.18em]
                text-[#D6BA78]
              "
            >
              Our Marketplace
            </h3>

            <div
              className="
                mt-7 flex items-start gap-3
                text-sm leading-relaxed
                text-white/60
              "
            >
              <MapPin size={21} className="shrink-0 text-[#D6BA78]" />

              <div>
                <p className="font-semibold text-white">Bahir Dar</p>

                <p className="mt-1">Ethiopia</p>
              </div>
            </div>

            <div
              className="
                mt-8 rounded-2xl
                border border-white/10
                bg-white/5 p-5
              "
            >
              <p
                className="
                  text-sm font-semibold
                  text-white
                "
              >
                One city.
              </p>

              <p
                className="
                  mt-1 text-sm
                  text-[#D6BA78]
                "
              >
                Endless possibilities.
              </p>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="relative border-t border-white/10">
          <div
            className="
              mx-auto flex max-w-7xl
              flex-col justify-between
              gap-4 px-6 py-6
              text-xs text-white/40
              md:flex-row md:items-center
            "
          >
            <p>
              © {new Date().getFullYear()} TANA Marketplace. All rights
              reserved.
            </p>

            <p className="flex items-center gap-2">
              Made with
              <Heart size={14} className="text-[#D6BA78]" />
              for Bahir Dar, Ethiopia.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
