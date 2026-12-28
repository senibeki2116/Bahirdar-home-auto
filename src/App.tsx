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

import Listings from "./components/Listings";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const services = [
    {
      title: "Buy a House",
      description: "Find your dream home in Bahir Dar.",
      icon: Building2,
    },
    {
      title: "Rent a House",
      description: "Discover a comfortable place to live.",
      icon: KeyRound,
    },
    {
      title: "Buy a Car",
      description: "Find the right car for your journey.",
      icon: CarFront,
    },
    {
      title: "Rent a Car",
      description: "Explore Bahir Dar with freedom.",
      icon: KeyRound,
    },
  ];

  const scrollToListings = () => {
    document.getElementById("listings")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToListings();
  };

  return (
    <div id="home" className="min-h-screen bg-[#F8F7F3]">
      {/* ================= NAVBAR ================= */}

      <header className="bg-[#F8F7F3] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          {/* LOGO */}
          <a
            href="#home"
            className="text-3xl font-black tracking-tight text-[#102E35]"
          >
            TANA
            <span className="text-[#D6BA78]">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-9 text-sm font-medium text-[#102E35]">
            <a href="#home" className="hover:text-[#1D5C63] transition">
              Home
            </a>

            <a href="#listings" className="hover:text-[#1D5C63] transition">
              Houses
            </a>

            <a href="#listings" className="hover:text-[#1D5C63] transition">
              Cars
            </a>

            <a href="#about" className="hover:text-[#1D5C63] transition">
              About
            </a>
          </nav>

          {/* DESKTOP BUTTON */}
          <button
            type="button"
            onClick={scrollToListings}
            className="hidden md:flex items-center gap-2 bg-[#102E35] text-white px-6 py-3 rounded-full text-sm hover:bg-[#1D5C63] transition"
          >
            Explore Listings
            <ArrowUpRight size={16} />
          </button>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#102E35]"
          >
            {menuOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {menuOpen && (
          <nav className="md:hidden flex flex-col gap-5 px-6 py-6 border-t border-gray-200 text-[#102E35]">
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="#listings" onClick={() => setMenuOpen(false)}>
              Houses
            </a>

            <a href="#listings" onClick={() => setMenuOpen(false)}>
              Cars
            </a>

            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>

            <a
              href="#listings"
              onClick={() => setMenuOpen(false)}
              className="bg-[#102E35] text-white text-center px-6 py-3 rounded-full"
            >
              Explore Listings
            </a>
          </nav>
        )}
      </header>

      {/* ================= HERO SECTION ================= */}

      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#102E35]">
        {/* BACKGROUND IMAGE */}
        <img
          src="/images/bahirdar.png"
          alt="Beautiful Bahir Dar, Ethiopia"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* DARK GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-linear-to-r from-[#102E35]/95 via-[#102E35]/70 to-[#102E35]/15"></div>

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 md:py-32">
          {/* LOCATION */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-sm text-white">
            <MapPin size={16} className="text-[#D6BA78]" />
            Bahir Dar, Ethiopia
          </div>

          {/* HEADLINE */}
          <h1 className="mt-8 text-5xl md:text-8xl font-semibold leading-[1.05] tracking-tight text-white">
            Find your place.
            <br />
            <span className="text-[#D6BA78]">Find your ride.</span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-xl text-lg md:text-xl text-gray-200 leading-relaxed">
            Discover houses and cars for sale or rent in Bahir Dar. Your next
            home and your next journey start here.
          </p>

          {/* SEARCH BOX */}
          <form
            onSubmit={handleSearch}
            className="mt-10 bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 max-w-3xl"
          >
            <div className="flex items-center gap-3 px-4 flex-1">
              <MapPin className="text-[#1D5C63] shrink-0" />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search in Bahir Dar..."
                aria-label="Search listings"
                className="w-full outline-none py-4 text-[#102E35] bg-transparent"
              />
            </div>

            <button
              type="submit"
              className="bg-[#102E35] text-white px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1D5C63] transition"
            >
              <Search size={20} />
              Search
            </button>
          </form>

          {/* SMALL TEXT */}
          <div className="mt-8 flex items-center gap-2 text-sm text-gray-200">
            <span className="w-2 h-2 rounded-full bg-[#D6BA78]"></span>
            Built for the people of Bahir Dar.
          </div>
        </div>

        {/* IMAGE LABEL */}
        <div className="hidden md:block absolute bottom-8 right-10 z-10 text-white text-sm">
          <p className="font-semibold text-lg tracking-widest">BAHIR DAR</p>

          <p className="text-gray-200">The beauty of Ethiopia.</p>
        </div>
      </section>

      {/* ================= SERVICES ================= */}

      <section id="services" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          {/* SECTION HEADING */}
          <p className="text-[#1D5C63] font-semibold text-sm tracking-widest uppercase">
            Explore our marketplace
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-semibold text-[#102E35]">
            What are you looking for?
          </h2>

          <p className="mt-5 text-gray-500 max-w-xl">
            Whether you are searching for your next home or your next car,
            everything starts here in Bahir Dar.
          </p>

          {/* SERVICE CARDS */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <a
                  href="#listings"
                  key={service.title}
                  className="group p-7 border border-gray-200 rounded-2xl hover:bg-[#102E35] hover:text-white transition-all duration-300 hover:-translate-y-2"
                >
                  {/* ICON */}
                  <div className="w-14 h-14 rounded-xl bg-[#E9EFEB] flex items-center justify-center text-[#1D5C63]">
                    <Icon size={28} />
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-8 text-xl font-semibold">
                    {service.title}
                  </h3>

                  {/* DESCRIPTION */}
                  <p className="mt-3 text-sm opacity-70 leading-relaxed">
                    {service.description}
                  </p>

                  {/* ARROW */}
                  <ArrowRight
                    size={24}
                    className="mt-8 group-hover:translate-x-2 transition-transform duration-300"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FEATURED LISTINGS ================= */}

      <Listings />

      {/* ================= ABOUT SECTION ================= */}

      <section id="about" className="bg-[#E9EFEB] py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* LEFT SIDE */}
          <div>
            <p className="text-[#1D5C63] font-semibold text-sm tracking-widest uppercase">
              Local marketplace
            </p>

            <h2 className="mt-5 text-4xl md:text-6xl font-semibold text-[#102E35] leading-tight">
              Made for
              <br />
              Bahir Dar
              <span className="text-[#1D5C63]">.</span>
            </h2>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <p className="text-gray-600 text-lg leading-relaxed">
              TANA brings houses and cars together in one simple marketplace
              dedicated to Bahir Dar. Discover properties, find your next ride,
              and connect with local opportunities.
            </p>

            <a
              href="#listings"
              className="mt-8 inline-flex items-center gap-3 text-[#102E35] font-semibold hover:text-[#1D5C63] transition"
            >
              Explore listings
              <ArrowRight size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}

      <footer className="bg-[#102E35] text-white">
        <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-12">
          {/* BRAND */}
          <div>
            <a href="#home" className="text-3xl font-black tracking-tight">
              TANA
              <span className="text-[#D6BA78]">.</span>
            </a>

            <p className="mt-5 text-gray-300 text-sm leading-relaxed max-w-xs">
              Find your place. Find your ride. Your local marketplace for houses
              and cars in Bahir Dar, Ethiopia.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold text-lg">Explore</h3>

            <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
              <a href="#home" className="hover:text-white transition">
                Home
              </a>

              <a href="#services" className="hover:text-white transition">
                Houses & Cars
              </a>

              <a href="#listings" className="hover:text-white transition">
                Featured Listings
              </a>

              <a href="#about" className="hover:text-white transition">
                About TANA
              </a>
            </div>
          </div>

          {/* LOCATION */}
          <div>
            <h3 className="font-semibold text-lg">Our Marketplace</h3>

            <p className="mt-5 flex items-center gap-2 text-gray-300 text-sm">
              <MapPin size={18} className="text-[#D6BA78]" />
              Bahir Dar, Ethiopia
            </p>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between gap-3 text-sm text-gray-400">
            <p>
              © {new Date().getFullYear()} TANA Marketplace. All rights
              reserved.
            </p>

            <p>Built for Bahir Dar, Ethiopia.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
