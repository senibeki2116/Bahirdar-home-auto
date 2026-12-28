import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Heart,
  Share2,
  Phone,
  MessageCircle,
  Home,
  Car,
  ShieldCheck,
  CalendarDays,
  Check,
  ChevronRight,
} from "lucide-react";

import { listings } from "../data/listings";

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();

  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [copiedId, setCopiedId] = useState<string | undefined>();
  const [imageError, setImageError] = useState(false);

  const listing = listings.find((item) => String(item.id) === id);

  const saved = listing ? savedIds.includes(listing.id) : false;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopiedId(id);

      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? undefined : current));
      }, 2000);
    } catch {
      window.alert(window.location.href);
    }
  };

  if (!listing) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F3] px-6">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#1D5C63]/10">
            <Home size={34} className="text-[#1D5C63]" />
          </div>

          <h1 className="text-4xl font-semibold text-[#102E35]">
            Listing not found.
          </h1>

          <p className="mt-4 text-gray-500">
            This property or vehicle is unavailable.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#102E35] px-7 py-4 text-white transition hover:bg-[#1D5C63]"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const isHouse = listing.category === "House";

  const Icon = isHouse ? Home : Car;

  const relatedListings = listings
    .filter(
      (item) => item.category === listing.category && item.id !== listing.id,
    )
    .slice(0, 3);

  const overview = [
    {
      icon: Icon,
      label: "Category",
      value: listing.category,
    },
    {
      icon: CalendarDays,
      label: "Availability",
      value: `For ${listing.type}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: listing.location,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#102E35]">
      {/* PREMIUM NAVBAR */}

      <nav className="border-b border-white/10 bg-[#102E35] text-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
          <Link to="/" className="text-3xl font-bold tracking-tight">
            TANA<span className="text-[#D6BA78]">.</span>
          </Link>

          <div className="flex items-center gap-5">
            <Link
              to="/"
              className="hidden text-sm text-white/70 transition hover:text-white md:block"
            >
              Discover
            </Link>

            <Link
              to="/"
              className="flex items-center gap-2 rounded-full border border-white/20 px-4 py-2.5 text-sm transition hover:border-[#D6BA78] hover:text-[#D6BA78]"
            >
              <ArrowLeft size={16} />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 pb-10 pt-8 lg:px-8">
        {/* BREADCRUMB */}

        <div className="mb-10 flex flex-wrap items-center gap-2 text-xs text-gray-400 md:text-sm">
          <Link to="/" className="transition hover:text-[#1D5C63]">
            Home
          </Link>

          <ChevronRight size={14} />

          <Link to="/#listings" className="transition hover:text-[#1D5C63]">
            {isHouse ? "Properties" : "Vehicles"}
          </Link>

          <ChevronRight size={14} />

          <span className="font-medium text-[#102E35]">{listing.title}</span>
        </div>

        {/* TITLE SECTION */}

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-col justify-between gap-7 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D6BA78]" />

              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A58A50]">
                Discover Bahir Dar
              </span>
            </div>

            <div className="mb-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-[#102E35] px-4 py-2 text-xs font-semibold text-white">
                {listing.category}
              </span>

              <span className="rounded-full bg-[#D6BA78]/30 px-4 py-2 text-xs font-semibold text-[#102E35]">
                For {listing.type}
              </span>
            </div>

            <h1 className="max-w-4xl font-serif text-4xl leading-tight text-[#102E35] md:text-6xl lg:text-7xl">
              {listing.title}
              <span className="text-[#D6BA78]">.</span>
            </h1>

            <p className="mt-5 flex items-center gap-2 text-sm text-gray-500 md:text-base">
              <MapPin size={19} className="text-[#A58A50]" />
              {listing.location}, Ethiopia
            </p>
          </div>

          {/* ACTION BUTTONS */}

          <div className="flex shrink-0 gap-3">
            <button
              type="button"
              onClick={() =>
                setSavedIds((current) =>
                  current.includes(listing.id)
                    ? current.filter((savedId) => savedId !== listing.id)
                    : [...current, listing.id],
                )
              }
              aria-label={saved ? "Remove from favorites" : "Save listing"}
              aria-pressed={saved}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#102E35]/10 bg-white transition hover:scale-105 hover:border-[#D6BA78]"
            >
              <Heart
                size={21}
                className={
                  saved ? "fill-[#D6BA78] text-[#D6BA78]" : "text-[#102E35]"
                }
              />
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="flex h-12 items-center gap-2 rounded-full border border-[#102E35]/10 bg-white px-5 text-sm font-medium transition hover:border-[#D6BA78]"
            >
              {copiedId === id ? (
                <Check size={19} className="text-[#1D5C63]" />
              ) : (
                <Share2 size={19} />
              )}

              {copiedId === id ? "Copied!" : "Share"}
            </button>
          </div>
        </motion.div>

        {/* MAIN IMAGE */}

        <motion.div
          key={listing.id}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative mb-12 h-80 overflow-hidden rounded-3xl bg-[#102E35] md:h-130 lg:h-150"
        >
          {!imageError ? (
            <img
              key={listing.image}
              src={listing.image}
              alt={listing.title}
              onError={() => setImageError(true)}
              onLoad={() => setImageError(false)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-white/60">
              <Icon size={65} strokeWidth={1} />
              <p>Listing image unavailable</p>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#102E35]/70 via-transparent to-black/10" />

          <div className="absolute left-6 top-6 rounded-full border border-white/40 bg-white/95 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#102E35] md:left-8 md:top-8">
            {isHouse ? "Bahir Dar Property" : "Bahir Dar Vehicle"}
          </div>

          <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between md:bottom-10 md:left-10 md:right-10">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-white/70">
                {isHouse ? "Find your place" : "Find your next drive"}
              </p>

              <h2 className="font-serif text-2xl italic text-white md:text-4xl">
                {isHouse ? "Good things begin here." : "The road is yours."}
              </h2>
            </div>

            <span className="hidden rounded-full border border-white/40 px-4 py-2 text-xs text-white md:block">
              TANA. / 0{listing.id}
            </span>
          </div>
        </motion.div>

        {/* CONTENT + PRICE CARD */}

        <div className="grid gap-10 lg:grid-cols-3">
          <div className="space-y-10 lg:col-span-2">
            {/* OVERVIEW */}

            <section>
              <div className="mb-6 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A58A50]">
                  01 / The essentials
                </span>

                <span className="h-px flex-1 bg-[#102E35]/10" />
              </div>

              <h2 className="mb-6 font-serif text-3xl text-[#102E35] md:text-4xl">
                Listing overview<span className="text-[#D6BA78]">.</span>
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {overview.map((item) => {
                  const OverviewIcon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#102E35]/5 bg-white p-6 transition hover:-translate-y-1 hover:border-[#D6BA78]/60 hover:shadow-md"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1D5C63]/10">
                        <OverviewIcon size={23} className="text-[#1D5C63]" />
                      </div>

                      <p className="text-xs uppercase tracking-wider text-gray-400">
                        {item.label}
                      </p>

                      <p className="mt-2 text-lg font-semibold text-[#102E35]">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* DESCRIPTION */}

            <section className="border-t border-[#102E35]/10 pt-9">
              <div className="mb-5 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A58A50]">
                  02 / About this listing
                </span>

                <span className="h-px flex-1 bg-[#102E35]/10" />
              </div>

              <h2 className="font-serif text-3xl text-[#102E35] md:text-4xl">
                {isHouse
                  ? "A place to call yours."
                  : "Make every journey yours."}
              </h2>

              <p className="mt-6 text-lg font-medium text-[#1D5C63]">
                {listing.details}
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-8 text-gray-500 md:text-base">
                Explore this {listing.category.toLowerCase()} available for{" "}
                {listing.type.toLowerCase()} in {listing.location}. Discover
                more information about its condition, availability and price
                directly with the seller.
              </p>
            </section>

            {/* SAFETY NOTICE */}

            <section className="flex gap-4 rounded-2xl border border-[#1D5C63]/10 bg-[#1D5C63]/5 p-6 md:p-7">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#1D5C63]/10">
                <ShieldCheck size={25} className="text-[#1D5C63]" />
              </div>

              <div>
                <h3 className="font-semibold text-[#102E35]">
                  Stay safe with TANA.
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Always verify the listing, confirm ownership and meet the
                  seller safely. Avoid sending advance payments before
                  confirming the property or vehicle.
                </p>
              </div>
            </section>
          </div>

          {/* PREMIUM PRICE SIDEBAR */}

          <aside>
            <div className="overflow-hidden rounded-3xl bg-[#102E35] text-white lg:sticky lg:top-6">
              <div className="p-7 md:p-8">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.22em] text-white/50">
                    Listed price
                  </span>

                  <span className="rounded-full border border-[#D6BA78]/30 px-3 py-1 text-xs text-[#D6BA78]">
                    For {listing.type}
                  </span>
                </div>

                <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  {listing.priceLabel}
                </h2>

                <p className="mt-3 text-sm text-white/45">
                  Confirm final price directly with the seller.
                </p>

                <div className="my-8 h-px bg-white/10" />

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#D6BA78] font-serif text-2xl text-[#102E35]">
                    T
                  </div>

                  <div>
                    <h3 className="font-semibold">Seller information</h3>

                    <p className="mt-1 text-sm text-white/45">
                      Contact details pending
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      window.alert(
                        "Seller contact details are not available for this demo listing yet.",
                      )
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D6BA78] py-4 font-semibold text-[#102E35] transition hover:bg-[#E5CC94]"
                  >
                    <Phone size={19} />
                    Contact Seller
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      window.alert(
                        "Messaging will be available when seller accounts are connected.",
                      )
                    }
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 py-4 font-medium text-white transition hover:bg-white/10"
                  >
                    <MessageCircle size={19} />
                    Send Message
                  </button>
                </div>

                <div className="mt-6 flex items-start gap-2">
                  <ShieldCheck size={17} className="shrink-0 text-[#D6BA78]" />

                  <p className="text-xs leading-5 text-white/45">
                    Verify availability and ownership before making any payment.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 px-8 py-4">
                <p className="text-center text-xs uppercase tracking-[0.2em] text-white/35">
                  Made for Bahir Dar
                </p>
              </div>
            </div>
          </aside>
        </div>

        {/* SIMILAR LISTINGS */}

        {relatedListings.length > 0 && (
          <section className="mt-20 border-t border-[#102E35]/10 pt-12">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#A58A50]">
                  Continue exploring
                </p>

                <h2 className="font-serif text-4xl text-[#102E35] md:text-5xl">
                  You may also like
                  <span className="text-[#D6BA78]">.</span>
                </h2>
              </div>

              <Link
                to="/#listings"
                className="flex items-center gap-2 text-sm font-semibold text-[#1D5C63] transition hover:text-[#A58A50]"
              >
                Explore all listings
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedListings.map((item) => (
                <Link
                  key={item.id}
                  to={`/listing/${item.id}`}
                  onClick={() => setImageError(false)}
                  className="group overflow-hidden rounded-2xl border border-[#102E35]/5 bg-white transition duration-500 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="relative h-60 overflow-hidden bg-[#102E35]/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#102E35]">
                      For {item.type}
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-xs uppercase tracking-wider text-[#A58A50]">
                      {item.category}
                    </p>

                    <h3 className="mt-3 text-xl font-semibold text-[#102E35]">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 text-sm text-gray-400">
                      <MapPin size={15} />
                      {item.location}
                    </p>

                    <div className="my-5 h-px bg-gray-100" />

                    <div className="flex items-center justify-between">
                      <p className="text-lg font-bold text-[#1D5C63]">
                        {item.priceLabel}
                      </p>

                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F8F7F3] transition group-hover:bg-[#102E35] group-hover:text-white">
                        <ArrowRight size={19} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* PREMIUM FOOTER */}

        <footer className="mt-20 border-t border-[#102E35]/10 py-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div>
              <Link to="/" className="text-3xl font-bold text-[#102E35]">
                TANA
                <span className="text-[#D6BA78]">.</span>
              </Link>

              <p className="mt-2 font-serif italic text-[#1D5C63]">
                Good things begin with the right place.
              </p>
            </div>

            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} TANA. All rights reserved.
            </p>

            <Link
              to="/"
              className="flex items-center gap-2 text-sm text-[#1D5C63] transition hover:text-[#A58A50]"
            >
              Back to Home
              <ArrowRight size={16} />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
