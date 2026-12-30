import { useEffect, useMemo, useState } from "react";

import { Link } from "react-router-dom";

import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CarFront,
  Check,
  ChevronRight,
  CircleDollarSign,
  Home,
  LayoutGrid,
  MapPin,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
  ImageOff,
  ClipboardList,
  KeyRound,
} from "lucide-react";

// ==========================================
// TYPES
// ==========================================

type Category = "House" | "Car";

type ListingType = "Sale" | "Rent";

type FilterCategory = "All" | "House" | "Car";

type FilterType = "All" | "Sale" | "Rent";

interface OwnerListing {
  id: number;
  title: string;
  category: Category;
  type: ListingType;
  price: number;
  priceLabel: string;
  location: string;
  description: string;
  details: string;
  ownerName: string;
  phone: string;
  image: string;
  images: string[];
  createdAt?: string;
}

// ==========================================
// CONSTANTS
// ==========================================

const STORAGE_KEY = "tana-user-listings";

const filters: FilterCategory[] = ["All", "House", "Car"];

const typeFilters: FilterType[] = ["All", "Sale", "Rent"];

// ==========================================
// HELPER FUNCTIONS
// ==========================================

function getOwnerListings(): OwnerListing[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) return [];

    const parsed = JSON.parse(stored);

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatDate(date?: string) {
  if (!date) return "Recently added";

  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "Recently added";
  }

  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function getPrice(listing: OwnerListing) {
  if (listing.priceLabel) {
    return listing.priceLabel;
  }

  return `ETB ${Number(listing.price || 0).toLocaleString("en-US")}${
    listing.type === "Rent" ? " / month" : ""
  }`;
}

// ==========================================
// ANIMATION
// ==========================================

const containerVariants = {
  hidden: {
    opacity: 0,
  },

  visible: {
    opacity: 1,

    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.45,
    },
  },
};

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function MyListings() {
  const [listings, setListings] = useState<OwnerListing[]>([]);

  const [category, setCategory] = useState<FilterCategory>("All");

  const [type, setType] = useState<FilterType>("All");

  const [search, setSearch] = useState("");

  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [message, setMessage] = useState("");

  // ========================================
  // LOAD LISTINGS
  // ========================================

  useEffect(() => {
    const refreshListings = () => {
      setListings(getOwnerListings());
    };

    refreshListings();

    window.scrollTo(0, 0);

    window.addEventListener("tana-listings-updated", refreshListings);

    window.addEventListener("storage", refreshListings);

    return () => {
      window.removeEventListener("tana-listings-updated", refreshListings);

      window.removeEventListener("storage", refreshListings);
    };
  }, []);

  // ========================================
  // STATISTICS
  // ========================================

  const totalListings = listings.length;

  const totalHouses = listings.filter(
    (item) => item.category === "House",
  ).length;

  const totalCars = listings.filter((item) => item.category === "Car").length;

  const totalSale = listings.filter((item) => item.type === "Sale").length;

  const totalRent = listings.filter((item) => item.type === "Rent").length;

  // ========================================
  // FILTER LISTINGS
  // ========================================

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;

      const matchesType = type === "All" || item.type === type;

      const searchText =
        `${item.title} ${item.location} ${item.details}`.toLowerCase();

      const matchesSearch = searchText.includes(search.trim().toLowerCase());

      return matchesCategory && matchesType && matchesSearch;
    });
  }, [listings, category, type, search]);

  // ========================================
  // DELETE LISTING
  // ========================================

  const handleDelete = () => {
    if (deleteId === null) return;

    const updatedListings = getOwnerListings().filter(
      (item) => item.id !== deleteId,
    );

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedListings));

      setListings(updatedListings);

      setDeleteId(null);

      setMessage("Your listing has been removed.");

      window.dispatchEvent(new Event("tana-listings-updated"));

      window.setTimeout(() => {
        setMessage("");
      }, 3500);
    } catch {
      setMessage("Could not remove the listing.");

      setDeleteId(null);
    }
  };

  const clearFilters = () => {
    setCategory("All");
    setType("All");
    setSearch("");
  };

  // ========================================
  // STATISTICS CARDS
  // ========================================

  const statistics = [
    {
      title: "Total listings",
      value: totalListings,
      description: "Everything you've published",
      icon: LayoutGrid,
    },
    {
      title: "Houses",
      value: totalHouses,
      description: "Homes and properties",
      icon: Home,
    },
    {
      title: "Cars",
      value: totalCars,
      description: "Cars and vehicles",
      icon: CarFront,
    },
    {
      title: "For sale",
      value: totalSale,
      description: "Available to purchase",
      icon: CircleDollarSign,
    },
    {
      title: "For rent",
      value: totalRent,
      description: "Available to rent",
      icon: KeyRound,
    },
  ];

  // ========================================
  // RETURN
  // ========================================

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#102E35]">
      {/* =====================================
          NAVBAR
      ===================================== */}

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#102E35]/95 px-5 py-4 text-white backdrop-blur-xl md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link
            to="/"
            className="shrink-0 text-3xl font-black tracking-tighter"
          >
            TANA
            <span className="text-[#D6BA78]">.</span>
          </Link>

          <div className="hidden items-center gap-2 text-xs text-white/45 md:flex">
            <MapPin size={15} />
            Bahir Dar, Ethiopia
          </div>

          <Link
            to="/"
            className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium transition hover:border-[#D6BA78] hover:text-[#D6BA78]"
          >
            <ArrowLeft
              size={16}
              className="transition group-hover:-translate-x-1"
            />
            Back to Home
          </Link>
        </div>
      </header>

      {/* =====================================
          HERO
      ===================================== */}

      <section className="relative isolate overflow-hidden bg-[#102E35] px-6 pb-24 pt-20 text-white md:pb-28 md:pt-24">
        {/* Decorative circles */}

        <div className="pointer-events-none absolute -right-32 -top-40 h-125 w-125 rounded-full border border-[#D6BA78]/15" />

        <div className="pointer-events-none absolute -right-20 -top-24 h-105 w-105 rounded-full border border-[#D6BA78]/10" />

        <div className="pointer-events-none absolute right-4 top-0 h-80 w-[320px] rounded-full border border-[#D6BA78]/5" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-linear-to-t from-[#0B2228]/40 to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6BA78]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D6BA78] md:text-xs">
                The owner experience
              </span>
            </div>

            <div className="grid items-end gap-10 lg:grid-cols-[1.5fr_0.5fr]">
              <div>
                <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[82px]">
                  Everything starts
                  <span className="block italic text-[#D6BA78]">with you.</span>
                </h1>

                <p className="mt-7 max-w-xl text-sm leading-7 text-white/55 md:text-base md:leading-8">
                  A home. A car. A new opportunity. Manage everything you've
                  listed and create meaningful connections across Bahir Dar.
                </p>

                <Link
                  to="/add-listing"
                  className="group mt-9 inline-flex items-center gap-4 rounded-full bg-[#D6BA78] px-6 py-3.5 text-xs font-bold text-[#102E35] transition hover:bg-white"
                >
                  <Plus
                    size={19}
                    strokeWidth={2}
                    className="transition group-hover:rotate-90"
                  />
                  Create a new listing
                  <ArrowUpRight
                    size={18}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>
              </div>

              <div className="hidden pb-2 lg:block">
                <p className="text-xs uppercase tracking-[0.25em] text-[#D6BA78]/70">
                  02 / Your own space
                </p>

                <div className="mt-4 h-px w-full bg-white/10" />

                <p className="mt-4 max-w-55 text-sm leading-7 text-white/45">
                  Every listing is a possibility. Every possibility is a new
                  chapter.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =====================================
          MAIN DASHBOARD
      ===================================== */}

      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
        {/* INTRODUCTION */}

        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          className="flex flex-col justify-between gap-5 border-b border-[#102E35]/10 pb-8 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9A7941]">
              Your personal marketplace
            </p>

            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              A little overview
              <span className="text-[#D6BA78]">.</span>
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-6 text-[#102E35]/45">
            A simple look at everything you've shared with the people of Bahir
            Dar.
          </p>
        </motion.div>

        {/* ===================================
            STATISTICS
        =================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5"
        >
          {statistics.map((stat) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.title}
                variants={itemVariants}
                className="group rounded-3xl border border-[#102E35]/8 bg-white p-5 shadow-[0_12px_35px_rgba(16,46,53,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#D6BA78]/50 md:p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3EDE0] text-[#9A7941] transition group-hover:bg-[#D6BA78] group-hover:text-[#102E35]">
                    <Icon size={22} strokeWidth={1.6} />
                  </span>

                  <ArrowUpRight
                    size={15}
                    className="text-[#102E35]/20 transition group-hover:text-[#9A7941]"
                  />
                </div>

                <p className="mt-5 text-xs font-semibold text-[#102E35]/60">
                  {stat.title}
                </p>

                <h3 className="mt-2 font-serif text-4xl tracking-tight">
                  {String(stat.value).padStart(2, "0")}

                  <span className="text-[#D6BA78]">.</span>
                </h3>

                <p className="mt-2 text-[10px] leading-5 text-[#102E35]/35">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ===================================
            LISTINGS HEADING
        =================================== */}

        <div className="mt-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#D6BA78]" />

              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                Made by you
              </p>
            </div>

            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Your listings
              <span className="italic text-[#D6BA78]">.</span>
            </h2>

            <p className="mt-3 text-xs leading-6 text-[#102E35]/45">
              Manage your homes and vehicles all in one place.
            </p>
          </div>

          <Link
            to="/add-listing"
            className="group inline-flex items-center justify-between gap-8 rounded-full bg-[#102E35] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#1D5C63]"
          >
            <span className="flex items-center gap-2">
              <Plus size={17} className="text-[#D6BA78]" />
              Add new listing
            </span>

            <ArrowUpRight
              size={18}
              className="text-[#D6BA78] transition group-hover:rotate-12"
            />
          </Link>
        </div>

        {/* ===================================
            SEARCH AND FILTERS
        =================================== */}

        <div className="mt-8 rounded-3xl border border-[#102E35]/8 bg-white p-4 shadow-[0_10px_35px_rgba(16,46,53,0.03)] md:p-5">
          <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
            {/* SEARCH */}

            <div className="relative">
              <Search
                size={19}
                strokeWidth={1.6}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A7941]"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your listings..."
                className="w-full rounded-2xl border border-[#102E35]/10 bg-[#F8F7F3] py-4 pl-12 pr-10 text-sm text-[#102E35] outline-none transition placeholder:text-[#102E35]/35 focus:border-[#D6BA78] focus:bg-white focus:ring-4 focus:ring-[#D6BA78]/15"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#102E35]/40 transition hover:text-[#102E35]"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            {/* CATEGORY FILTER */}

            <div className="flex flex-wrap gap-3">
              <div className="flex gap-1 rounded-2xl bg-[#F3F0E8] p-1.5">
                {filters.map((item) => {
                  const active = category === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCategory(item)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#102E35] text-white shadow-sm"
                          : "text-[#102E35]/50 hover:text-[#102E35]"
                      }`}
                    >
                      {item === "All"
                        ? "All"
                        : item === "House"
                          ? "Houses"
                          : "Cars"}
                    </button>
                  );
                })}
              </div>

              {/* SALE / RENT FILTER */}

              <div className="flex gap-1 rounded-2xl bg-[#F3F0E8] p-1.5">
                {typeFilters.map((item) => {
                  const active = type === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setType(item)}
                      className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition ${
                        active
                          ? "bg-[#D6BA78] text-[#102E35]"
                          : "text-[#102E35]/50 hover:text-[#102E35]"
                      }`}
                    >
                      {item === "All" ? "All types" : `For ${item}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* FILTER RESULT */}

          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#102E35]/8 pt-4">
            <p className="text-xs text-[#102E35]/45">
              Showing
              <span className="mx-1 font-bold text-[#102E35]">
                {filteredListings.length}
              </span>
              {filteredListings.length === 1 ? "listing" : "listings"}
            </p>

            {(category !== "All" || type !== "All" || search) && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold text-[#9A7941] transition hover:text-[#102E35]"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {/* ===================================
            LISTING CARDS
        =================================== */}

        <AnimatePresence mode="wait">
          {filteredListings.length > 0 ? (
            <motion.div
              key="listings"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{
                opacity: 0,
                y: 10,
              }}
              className="mx-auto mt-8 grid w-full max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 md:gap-7"
            >
              {filteredListings.map((listing) => {
                const CategoryIcon =
                  listing.category === "House" ? Home : CarFront;

                const image = listing.image || listing.images?.[0] || "";

                return (
                  <motion.article
                    key={listing.id}
                    variants={itemVariants}
                    layout
                    className="group overflow-hidden rounded-[28px] border border-[#102E35]/8 bg-white p-3 shadow-[0_15px_45px_rgba(16,46,53,0.045)] transition duration-500 hover:-translate-y-1.5 hover:border-[#D6BA78]/50 hover:shadow-[0_20px_55px_rgba(16,46,53,0.09)]"
                  >
                    {/* IMAGE */}

                    <div className="relative aspect-4/3 overflow-hidden rounded-[22px] bg-[#EAE6DC]">
                      {image ? (
                        <img
                          src={image}
                          alt={listing.title}
                          loading="lazy"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full flex-col items-center justify-center gap-3 text-[#102E35]/25">
                          <ImageOff size={45} strokeWidth={1.2} />

                          <p className="text-xs">No image available</p>
                        </div>
                      )}

                      {/* SALE / RENT BADGE */}

                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#102E35] shadow-sm backdrop-blur-md">
                        For {listing.type}
                      </span>

                      {/* DELETE BUTTON */}

                      <button
                        type="button"
                        onClick={() => setDeleteId(listing.id)}
                        aria-label={`Delete ${listing.title}`}
                        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#102E35] shadow-sm transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={18} strokeWidth={1.6} />
                      </button>

                      {/* IMAGE COUNT */}

                      {listing.images?.length > 1 && (
                        <span className="absolute bottom-3 right-3 rounded-full bg-[#102E35]/80 px-3 py-1.5 text-[10px] text-white backdrop-blur-md">
                          {listing.images.length} photos
                        </span>
                      )}
                    </div>

                    {/* CARD CONTENT */}

                    <div className="p-4 md:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3EDE0] text-[#9A7941]">
                            <CategoryIcon size={17} strokeWidth={1.6} />
                          </span>

                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1D5C63]">
                            {listing.category}
                          </p>
                        </div>

                        <span className="text-[10px] text-[#102E35]/35">
                          {formatDate(listing.createdAt)}
                        </span>
                      </div>

                      <h3 className="mt-4 wrap-break-word font-serif text-2xl leading-tight md:text-3xl">
                        {listing.title}

                        <span className="text-[#D6BA78]">.</span>
                      </h3>

                      <p className="mt-3 flex items-center gap-2 text-xs text-[#102E35]/45">
                        <MapPin size={15} strokeWidth={1.6} />
                        {listing.location}, Ethiopia
                      </p>

                      {/* QUICK DETAILS */}

                      {listing.details && (
                        <p className="mt-4 line-clamp-2 rounded-xl bg-[#F8F7F3] px-3 py-3 text-[11px] leading-5 text-[#102E35]/55">
                          {listing.details}
                        </p>
                      )}

                      <div className="my-5 h-px bg-[#102E35]/8" />

                      {/* PRICE */}

                      <p className="text-[10px] uppercase tracking-wider text-[#102E35]/35">
                        {listing.type === "Rent"
                          ? "Rental price"
                          : "Asking price"}
                      </p>

                      <p className="mt-2 text-xl font-bold tracking-tight text-[#102E35] md:text-2xl">
                        {getPrice(listing)}
                      </p>

                      {/* ACTIONS */}

                      <div className="mt-6 flex items-center justify-between gap-3">
                        <Link
                          to={`/listing/${listing.id}`}
                          className="group/link flex items-center gap-3 text-xs font-semibold text-[#102E35]/60 transition hover:text-[#102E35]"
                        >
                          View details
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35] transition group-hover/link:rotate-12">
                            <ArrowUpRight size={19} strokeWidth={1.8} />
                          </span>
                        </Link>

                        <span className="flex items-center gap-1.5 text-[10px] text-[#1D5C63]/70">
                          <Check size={13} />
                          Published locally
                        </span>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            // =================================
            // EMPTY STATE
            // =================================

            <motion.div
              key="empty"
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
              }}
              className="mt-8 flex min-h-120 flex-col items-center justify-center rounded-4xl border border-[#102E35]/8 bg-white px-6 py-16 text-center shadow-[0_15px_45px_rgba(16,46,53,0.035)]"
            >
              {/* DECORATIVE ICON */}

              <div className="relative">
                <div className="absolute -inset-5 rounded-full border border-[#D6BA78]/20" />

                <div className="absolute -inset-10 rounded-full border border-[#D6BA78]/10" />

                <span className="relative flex h-24 w-24 items-center justify-center rounded-full bg-[#F3EDE0] text-[#9A7941]">
                  {listings.length === 0 ? (
                    <ClipboardList size={42} strokeWidth={1.3} />
                  ) : (
                    <Search size={42} strokeWidth={1.3} />
                  )}
                </span>
              </div>

              <p className="mt-12 text-[10px] font-bold uppercase tracking-[0.3em] text-[#9A7941]">
                {listings.length === 0
                  ? "Every great story begins somewhere"
                  : "Let's try something different"}
              </p>

              <h3 className="mt-4 max-w-lg font-serif text-4xl leading-tight md:text-5xl">
                {listings.length === 0
                  ? "Nothing here yet"
                  : "No listings found"}

                <span className="italic text-[#D6BA78]">.</span>
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#102E35]/45">
                {listings.length === 0
                  ? "Your next opportunity is waiting. Share your house or car with the people of Bahir Dar and start a new chapter."
                  : "We couldn't find anything matching your search. Try another keyword or reset your filters."}
              </p>

              {listings.length === 0 ? (
                <Link
                  to="/add-listing"
                  className="group mt-8 inline-flex items-center gap-4 rounded-full bg-[#102E35] px-7 py-4 text-xs font-semibold text-white transition hover:bg-[#1D5C63]"
                >
                  <Plus size={19} className="text-[#D6BA78]" />
                  Create my first listing
                  <ArrowUpRight
                    size={19}
                    className="text-[#D6BA78] transition group-hover:rotate-12"
                  />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#102E35] px-7 py-4 text-xs font-semibold text-white transition hover:bg-[#1D5C63]"
                >
                  Clear all filters
                  <ArrowRight size={18} className="text-[#D6BA78]" />
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ===================================
            BOTTOM BRAND MESSAGE
        =================================== */}

        <div className="mt-16 flex flex-col items-center justify-between gap-5 rounded-[28px] border border-[#D6BA78]/25 bg-[#F3F0E8] p-7 md:flex-row md:p-10">
          <div className="flex items-start gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white text-[#9A7941]">
              <Sparkles size={25} strokeWidth={1.5} />
            </span>

            <div>
              <h3 className="font-serif text-2xl">
                Good things begin here
                <span className="italic text-[#9A7941]">.</span>
              </h3>

              <p className="mt-2 max-w-lg text-xs leading-6 text-[#102E35]/45">
                More than a marketplace. A little closer to the life you
                imagine.
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="group flex shrink-0 items-center gap-3 text-xs font-semibold text-[#102E35]"
          >
            Explore TANA
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6BA78] transition group-hover:rotate-12">
              <ArrowRight size={19} strokeWidth={1.8} />
            </span>
          </Link>
        </div>
      </div>

      {/* =====================================
          FOOTER
      ===================================== */}

      <footer className="border-t border-[#102E35]/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <Link to="/" className="text-2xl font-black tracking-tighter">
            TANA
            <span className="text-[#D6BA78]">.</span>
          </Link>

          <p className="text-center text-xs text-[#102E35]/40">
            © {new Date().getFullYear()} TANA. Made with care for Bahir Dar.
          </p>

          <Link
            to="/"
            className="group flex items-center gap-2 text-xs font-medium text-[#102E35]/50 transition hover:text-[#102E35]"
          >
            Back to Home
            <ChevronRight
              size={16}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </footer>

      {/* =====================================
          DELETE CONFIRMATION MODAL
      ===================================== */}

      <AnimatePresence>
        {deleteId !== null && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#102E35]/60 p-5 backdrop-blur-sm"
            onClick={() => setDeleteId(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-title"
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-4xl bg-[#F8F7F3] p-7 shadow-2xl md:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F3EDE0] text-[#9A7941]">
                  <Trash2 size={29} strokeWidth={1.5} />
                </span>

                <button
                  type="button"
                  onClick={() => setDeleteId(null)}
                  aria-label="Close dialog"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#102E35]/50 transition hover:text-[#102E35]"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                A little change of plans
              </p>

              <h3
                id="delete-title"
                className="mt-3 font-serif text-4xl leading-tight"
              >
                Letting this one go
                <span className="italic text-[#D6BA78]">?</span>
              </h3>

              <p className="mt-5 text-sm leading-7 text-[#102E35]/50">
                This listing will be removed from your marketplace in this
                browser. This action cannot be undone.
              </p>

              <div className="mt-8 flex gap-3">
                <button
                  type="button"
                  onClick={() => setDeleteId(null)}
                  className="flex-1 rounded-full border border-[#102E35]/15 px-5 py-3.5 text-xs font-semibold transition hover:bg-white"
                >
                  Keep listing
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#102E35] px-5 py-3.5 text-xs font-semibold text-white transition hover:bg-red-700"
                >
                  <Trash2 size={16} />
                  Yes, remove
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================
          SUCCESS MESSAGE
      ===================================== */}

      <AnimatePresence>
        {message && (
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              x: "-50%",
            }}
            animate={{
              opacity: 1,
              y: 0,
              x: "-50%",
            }}
            exit={{
              opacity: 0,
              y: 20,
              x: "-50%",
            }}
            role="status"
            className="fixed bottom-6 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-sm items-center gap-3 rounded-2xl bg-[#102E35] p-4 text-white shadow-2xl"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35]">
              <Check size={20} />
            </span>

            <p className="flex-1 text-xs leading-5">{message}</p>

            <button
              type="button"
              onClick={() => setMessage("")}
              aria-label="Close notification"
              className="text-white/50 transition hover:text-white"
            >
              <X size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
