import { useState } from "react";
import { Menu, X, Plus } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#" },
    { name: "Houses", href: "#houses" },
    { name: "Cars", href: "#cars" },
    { name: "About", href: "#about" },
  ];

  return (
    <header className="absolute top-0 left-0 w-full z-50 text-white">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <a href="#" className="text-3xl font-black tracking-tight">
          TANA<span className="text-[#D6BA78]">.</span>
        </a>

        <nav className="hidden md:flex gap-9 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-[#D6BA78] transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <button className="hidden md:flex items-center gap-2 bg-white text-[#102E35] px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#D6BA78] transition">
          <Plus size={17} />
          Post a Listing
        </button>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-[#102E35] px-6 py-8 flex flex-col gap-6">
          {links.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setOpen(false)}>
              {link.name}
            </a>
          ))}
          <button className="bg-white text-[#102E35] px-6 py-3 rounded-full">
            Post a Listing
          </button>
        </nav>
      )}
    </header>
  );
}
