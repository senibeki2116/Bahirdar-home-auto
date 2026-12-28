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
} from "lucide-react";

import { listings } from "../data/listings";

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();

  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [copiedId, setCopiedId] = useState<string | undefined>();

  const listing = listings.find((item) => String(item.id) === id);
  const saved = listing ? savedIds.includes(listing.id) : false;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedId(id);
      window.setTimeout(
        () => setCopiedId((current) => (current === id ? undefined : current)),
        2000,
      );
    } catch {
      window.alert(window.location.href);
    }
  };

  if (!listing) {
    return (
      <main className="min-h-screen bg-[#F8F7F3] flex items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-[#102E35]">
            Listing not found
          </h1>

          <p className="mt-4 text-gray-500">
            This property or vehicle is unavailable.
          </p>

          <Link
            to="/"
            className="inline-block mt-6 bg-[#102E35] text-white px-6 py-3 rounded-xl"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const relatedListings = listings
    .filter(
      (item) => item.category === listing.category && item.id !== listing.id,
    )
    .slice(0, 3);

  const Icon = listing.category === "House" ? Home : Car;

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#102E35]">
      {/* NAVBAR */}
      <nav className="bg-[#102E35] text-white">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="text-3xl font-bold tracking-tight">
            TANA<span className="text-[#D6BA78]">.</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm hover:text-[#D6BA78] transition"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* BACK BUTTON */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-[#1D5C63] mb-7 transition"
        >
          <ArrowLeft size={18} />
          Back to listings
        </Link>

        {/* TITLE */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8"
        >
          <div>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="bg-[#1D5C63]/10 text-[#1D5C63] px-4 py-2 rounded-full text-sm font-semibold">
                {listing.category}
              </span>

              <span className="bg-[#D6BA78]/30 px-4 py-2 rounded-full text-sm font-semibold">
                For {listing.type}
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl font-bold">{listing.title}</h1>

            <p className="flex items-center gap-2 mt-4 text-gray-500">
              <MapPin size={19} />
              {listing.location}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() =>
                setSavedIds((current) =>
                  saved
                    ? current.filter((savedId) => savedId !== listing.id)
                    : [...current, listing.id],
                )
              }
              className="bg-white border border-gray-200 p-3 rounded-xl hover:border-[#D6BA78] transition"
              aria-label={saved ? "Remove from favorites" : "Save listing"}
              aria-pressed={saved}
            >
              <Heart
                size={23}
                fill={saved ? "#D6BA78" : "none"}
                color={saved ? "#D6BA78" : "#102E35"}
              />
            </button>

            <button
              onClick={handleShare}
              className="bg-white border border-gray-200 px-4 py-3 rounded-xl flex items-center gap-2 hover:border-[#D6BA78] transition"
            >
              <Share2 size={19} />
              {copiedId === id ? "Copied!" : "Share"}
            </button>
          </div>
        </motion.div>

        {/* MAIN CONTENT */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-7">
            {/* IMAGE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden rounded-3xl h-75 md:h-120 bg-gray-200"
            >
              <img
                src={listing.image}
                alt={listing.title}
                className="w-full h-full object-cover"
              />

              <span className="absolute top-5 left-5 bg-white px-4 py-2 rounded-full text-sm font-semibold">
                {listing.category === "House"
                  ? "Bahir Dar Property"
                  : "Bahir Dar Vehicle"}
              </span>
            </motion.div>

            {/* OVERVIEW */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">Listing Overview</h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-[#F8F7F3] rounded-2xl p-4">
                  <Icon className="text-[#1D5C63] mb-3" />
                  <p className="text-sm text-gray-500">Category</p>
                  <p className="font-bold mt-1">{listing.category}</p>
                </div>

                <div className="bg-[#F8F7F3] rounded-2xl p-4">
                  <CalendarDays className="text-[#1D5C63] mb-3" />
                  <p className="text-sm text-gray-500">Availability</p>
                  <p className="font-bold mt-1">For {listing.type}</p>
                </div>

                <div className="bg-[#F8F7F3] rounded-2xl p-4">
                  <MapPin className="text-[#1D5C63] mb-3" />
                  <p className="text-sm text-gray-500">City</p>
                  <p className="font-bold mt-1">Bahir Dar</p>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100">
              <h2 className="text-2xl font-bold mb-4">Description</h2>

              <p className="text-gray-600 leading-8">{listing.details}</p>

              <p className="text-gray-500 mt-4 leading-7">
                Explore this {listing.category.toLowerCase()} available for{" "}
                {listing.type.toLowerCase()} in Bahir Dar. Contact the seller to
                confirm availability, arrange a viewing and request additional
                information.
              </p>
            </div>

            {/* SAFETY */}
            <div className="bg-[#1D5C63]/10 p-6 rounded-2xl flex gap-4">
              <ShieldCheck size={28} className="text-[#1D5C63] shrink-0" />

              <div>
                <h3 className="font-bold">Stay safe with TANA</h3>

                <p className="text-sm text-gray-600 mt-2 leading-6">
                  Always verify the listing and meet the seller safely. Avoid
                  sending advance payments before confirming the property or
                  vehicle.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div>
            <div className="bg-white rounded-3xl p-6 border border-gray-100 lg:sticky lg:top-6">
              <p className="text-sm text-gray-500">Listed price</p>

              <h2 className="text-3xl font-bold mt-2 text-[#1D5C63]">
                {listing.priceLabel}
              </h2>

              <div className="border-t border-gray-100 my-6" />

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#102E35] text-[#D6BA78] flex items-center justify-center text-xl font-bold">
                  T
                </div>

                <div>
                  <h3 className="font-bold">Seller Information</h3>

                  <p className="text-sm text-gray-500 mt-1">
                    Contact details pending
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={() =>
                    window.alert(
                      "Seller contact details are not available for this demo listing yet.",
                    )
                  }
                  className="w-full bg-[#102E35] hover:bg-[#1D5C63] text-white py-4 rounded-xl flex items-center justify-center gap-2 transition font-semibold"
                >
                  <Phone size={19} />
                  Contact Seller
                </button>

                <button
                  onClick={() =>
                    window.alert(
                      "Messaging will be available when seller accounts are connected.",
                    )
                  }
                  className="w-full border border-[#1D5C63] text-[#1D5C63] py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1D5C63]/5 transition font-semibold"
                >
                  <MessageCircle size={19} />
                  Send Message
                </button>
              </div>

              <p className="text-xs text-gray-400 text-center mt-5 leading-5">
                Confirm the price and availability directly with the seller.
              </p>
            </div>
          </div>
        </div>

        {/* RELATED LISTINGS */}
        {relatedListings.length > 0 && (
          <section className="mt-20">
            <p className="text-[#1D5C63] uppercase tracking-widest text-sm font-semibold">
              Discover More
            </p>

            <h2 className="text-3xl font-bold mt-2 mb-8">Similar Listings</h2>

            <div className="grid md:grid-cols-3 gap-6">
              {relatedListings.map((item) => (
                <Link
                  key={item.id}
                  to={`/listing/${item.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition"
                >
                  <div className="h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                    />
                  </div>

                  <div className="p-5">
                    <span className="text-sm text-gray-500">
                      {item.category} • For {item.type}
                    </span>

                    <h3 className="text-lg font-bold mt-2">{item.title}</h3>

                    <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                      <MapPin size={15} />
                      {item.location}
                    </p>

                    <div className="flex items-center justify-between mt-5">
                      <p className="font-bold text-[#1D5C63]">
                        {item.priceLabel}
                      </p>

                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-1 transition"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* FOOTER */}
        <footer className="mt-20 border-t border-gray-200 py-8 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} TANA. All rights reserved.</p>

          <p>Made for Bahir Dar, Ethiopia 🇪🇹</p>
        </footer>
      </div>
    </main>
  );
}
