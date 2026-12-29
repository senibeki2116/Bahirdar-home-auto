import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Heart,
  CarFront,
  House,
  Navigation,
} from "lucide-react";
import { Link } from "react-router-dom";

// ==========================================
// FOOTER NAVIGATION
// ==========================================

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Discover listings", href: "/#listings" },
  { label: "About TANA", href: "/#about" },
];

const propertyLinks = [
  { label: "Buy a house", href: "/#listings" },
  { label: "Rent a house", href: "/#listings" },
  { label: "Buy a car", href: "/#listings" },
  { label: "Rent a car", href: "/#listings" },
];

// ==========================================
// CUSTOM SOCIAL ICONS
// ==========================================

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.5" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 21v-8h3l.5-3H14V8.5c0-1 .3-1.5 1.6-1.5H18V4.3c-.5-.1-1.5-.3-2.7-.3C12.6 4 11 5.6 11 8.5V10H8v3h3v8" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21.5 3.5 2.8 10.7c-.9.4-.9.9-.2 1.2l4.8 1.5 1.8 5.5c.2.5.4.7.8.7.3 0 .5-.2.8-.4l2.4-2.3 4.9 3.6c.9.5 1.5.2 1.7-.8l3-14.3c.3-1.3-.5-2-1.3-1.9Z" />
      <path d="m7.4 13.4 10.8-6.8-8.4 8.2-.3 4.4" />
    </svg>
  );
}

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default function Footer() {
  const year = new Date().getFullYear();

  const socialButton =
    "group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/65 transition-all duration-300 hover:-translate-y-1 hover:border-[#D6BA78] hover:bg-[#D6BA78] hover:text-[#102E35]";

  return (
    <footer className="relative isolate overflow-hidden bg-[#102E35] text-[#F8F7F3]">
      {/* =================================== */}
      {/* DECORATIVE BACKGROUND */}
      {/* =================================== */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 -top-40 h-125 w-125 rounded-full bg-[#1D5C63]/25 blur-[120px]" />

        <div className="absolute -bottom-32 -left-32 h-100 w-100 rounded-full bg-[#D6BA78]/10 blur-[120px]" />

        <div className="absolute right-0 top-0 h-full w-px bg-[#D6BA78]/15" />

        <span className="absolute -right-8 bottom-0 select-none font-serif text-[180px] leading-none text-white/2.5 md:text-[340px] lg:text-[500px]">
          T.
        </span>
      </div>

      {/* =================================== */}
      {/* TOP CTA SECTION */}
      {/* =================================== */}

      <div className="relative mx-auto max-w-7xl px-6 pt-16 md:px-10 md:pt-24 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="grid gap-10 border-b border-white/15 pb-16 lg:grid-cols-[1.4fr_0.6fr] lg:items-end lg:pb-20"
        >
          {/* LEFT SIDE */}

          <div>
            {/* SMALL LABEL */}

            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6BA78]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D6BA78] md:text-xs">
                Made for Bahir Dar
              </span>
            </div>

            {/* HEADLINE */}

            <h2 className="max-w-4xl font-serif text-5xl leading-[0.98] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
              Every good thing
              <br />
              starts
              <span className="italic text-[#D6BA78]"> somewhere.</span>
            </h2>

            {/* DESCRIPTION */}

            <p className="mt-7 max-w-lg text-sm leading-7 text-white/50 md:text-base">
              A new home. A better ride. A different direction. Discover the
              possibilities waiting for you in Bahir Dar.
            </p>
          </div>

          {/* RIGHT SIDE */}

          <div className="flex flex-col gap-5 lg:items-end">
            <p className="max-w-xs text-sm leading-7 text-white/45 lg:text-right">
              Connecting the people of Bahir Dar with places to call home and
              roads worth exploring.
            </p>

            <Link
              to="/#listings"
              className="group inline-flex w-fit items-center gap-5 rounded-full bg-[#D6BA78] py-4 pl-7 pr-3 text-sm font-semibold text-[#102E35] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E8D4A4] hover:shadow-xl"
            >
              Start exploring
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#102E35] text-white transition-transform duration-300 group-hover:-rotate-45">
                <ArrowRight size={19} />
              </span>
            </Link>
          </div>
        </motion.div>

        {/* =================================== */}
        {/* MAIN FOOTER CONTENT */}
        {/* =================================== */}

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.75fr_0.8fr_0.9fr] lg:gap-10 lg:py-20">
          {/* ================================= */}
          {/* COLUMN 1 — BRAND */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* LOGO */}

            <Link
              to="/"
              aria-label="TANA home"
              className="inline-flex items-center text-5xl font-bold tracking-[-0.09em] text-[#F8F7F3]"
            >
              TANA
              <span className="text-[#D6BA78]">.</span>
            </Link>

            <p className="mt-4 font-serif text-xl italic text-[#D6BA78]">
              Find your place. Find your ride.
            </p>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/45">
              A local marketplace built for the people, places and possibilities
              of Bahir Dar, Ethiopia.
            </p>

            {/* LOCATION */}

            <div className="mt-7 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D6BA78]/30 bg-[#D6BA78]/10">
                <MapPin
                  size={19}
                  strokeWidth={1.6}
                  className="text-[#D6BA78]"
                />
              </div>

              <div>
                <p className="text-xs font-medium text-[#F8F7F3]">
                  Bahir Dar, Ethiopia
                </p>

                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/35">
                  Local by heart
                </p>
              </div>
            </div>
          </motion.div>

          {/* ================================= */}
          {/* COLUMN 2 — EXPLORE */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="mb-7 flex items-center gap-2">
              <Navigation size={17} className="text-[#D6BA78]" />

              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F7F3]">
                Explore
              </h3>
            </div>

            <div className="space-y-5">
              {exploreLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="group flex w-fit items-center gap-2 text-sm text-white/50 transition duration-300 hover:translate-x-1 hover:text-[#D6BA78]"
                >
                  <span className="h-px w-0 bg-[#D6BA78] transition-all duration-300 group-hover:w-4" />

                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* ================================= */}
          {/* COLUMN 3 — MARKETPLACE */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="mb-7 flex items-center gap-2">
              <House size={18} className="text-[#D6BA78]" />

              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F7F3]">
                Marketplace
              </h3>
            </div>

            <div className="space-y-5">
              {propertyLinks.map((item) => (
                <Link
                  key={item.label}
                  to={item.href}
                  className="group flex w-fit items-center gap-2 text-sm text-white/50 transition duration-300 hover:translate-x-1 hover:text-[#D6BA78]"
                >
                  <span className="h-px w-0 bg-[#D6BA78] transition-all duration-300 group-hover:w-4" />

                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* ================================= */}
          {/* COLUMN 4 — CONNECT */}
          {/* ================================= */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="mb-7 flex items-center gap-2">
              <CarFront size={19} className="text-[#D6BA78]" />

              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F7F3]">
                Stay connected
              </h3>
            </div>

            <p className="max-w-xs text-sm leading-7 text-white/45">
              Share TANA with friends and help more people discover Bahir Dar.
            </p>

            {/* SOCIAL SHARING BUTTONS */}

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Instagram"
                title="Instagram"
                className={socialButton}
              >
                <InstagramIcon />
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.origin : "",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share TANA on Facebook"
                title="Share on Facebook"
                className={socialButton}
              >
                <FacebookIcon />
              </a>

              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(
                  typeof window !== "undefined" ? window.location.origin : "",
                )}&text=${encodeURIComponent(
                  "Discover houses and cars in Bahir Dar with TANA.",
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share TANA on Telegram"
                title="Share on Telegram"
                className={socialButton}
              >
                <TelegramIcon />
              </a>
            </div>

            <p className="mt-4 text-[10px] uppercase tracking-[0.15em] text-white/30">
              Share something local
            </p>
          </motion.div>
        </div>

        {/* =================================== */}
        {/* LARGE EDITORIAL BRAND NAME */}
        {/* =================================== */}

        <div className="relative select-none overflow-hidden border-t border-white/10 pt-5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative flex items-end justify-between"
          >
            <span className="font-bold text-[19vw] leading-[0.8] tracking-[-0.09em] text-[#F8F7F3]/4.5 lg:text-[220px]">
              TANA
              <span className="text-[#D6BA78]/15">.</span>
            </span>

            <div className="mb-2 hidden shrink-0 items-center gap-2 md:flex">
              <span className="h-px w-12 bg-[#D6BA78]/50" />

              <span className="text-[10px] uppercase tracking-[0.3em] text-[#D6BA78]/60">
                Bahir Dar / Ethiopia
              </span>
            </div>
          </motion.div>
        </div>

        {/* =================================== */}
        {/* BOTTOM FOOTER */}
        {/* =================================== */}

        <div className="relative flex flex-col items-center justify-between gap-5 border-t border-white/10 py-7 text-center sm:flex-row sm:text-left">
          {/* COPYRIGHT */}

          <p className="text-xs text-white/35">
            © {year} TANA. All rights reserved.
          </p>

          {/* MADE WITH LOVE */}

          <div className="flex items-center gap-2 text-xs text-white/45">
            Made with
            <Heart
              size={14}
              strokeWidth={1.8}
              className="fill-[#D6BA78]/20 text-[#D6BA78]"
            />
            in Bahir Dar, Ethiopia.
          </div>

          {/* BACK TO TOP */}

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="group flex items-center gap-2 text-xs font-medium text-white/50 transition duration-300 hover:text-[#D6BA78]"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition duration-300 group-hover:-translate-y-1 group-hover:border-[#D6BA78] group-hover:bg-[#D6BA78] group-hover:text-[#102E35]">
              <ArrowUpRight size={16} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
