import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Plus, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "/#home" },
    { name: "Houses", href: "/#houses" },
    { name: "Cars", href: "/#cars" },
    { name: "About", href: "/#about" },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 text-white">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* LOGO */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="text-3xl font-black tracking-tight"
        >
          TANA<span className="text-[#D6BA78]">.</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden md:flex items-center gap-9 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#D6BA78] transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* DESKTOP POST LISTING BUTTON */}
        <Link
          to="/list-property"
          className="hidden md:flex items-center gap-2 bg-white text-[#102E35] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#D6BA78] transition-all duration-300 hover:-translate-y-1"
        >
          <Plus size={17} />
          Post a Listing
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="md:hidden flex items-center justify-center w-11 h-11 rounded-full border border-white/20 hover:bg-white/10 transition"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {open && (
        <nav className="md:hidden bg-[#102E35] px-6 py-8 flex flex-col gap-6 shadow-2xl">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-white text-base font-medium hover:text-[#D6BA78] transition"
            >
              {link.name}
            </a>
          ))}

          {/* MOBILE POST LISTING BUTTON */}
          <Link
            to="/list-property"
            onClick={() => setOpen(false)}
            className="flex items-center justify-between bg-[#D6BA78] text-[#102E35] px-6 py-4 rounded-full font-semibold hover:bg-white transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <Plus size={19} />
              Post a Listing
            </span>

            <ArrowUpRight size={19} />
          </Link>

          <p className="text-white/40 text-xs">Bahir Dar, Ethiopia</p>
        </nav>
      )}
    </header>
  );
}
