import { ArrowUpRight } from "lucide-react";
import { listings } from "../data/listings";

export default function Listings() {
  return (
    <section id="listings" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[#1D5C63] font-semibold text-sm tracking-widest uppercase">
              Featured listings
            </p>
            <h2 className="mt-4 text-4xl md:text-5xl font-semibold text-[#102E35]">
              Find something you love
            </h2>
          </div>
          <p className="hidden md:block max-w-sm text-sm text-gray-600">
            Handpicked homes and cars available in Bahir Dar.
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <article
              key={listing.id}
              className="group overflow-hidden rounded-2xl border border-[#102E35]/10 bg-[#F8F7F3]"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#102E35]">
                  {listing.type}
                </span>
              </div>

              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1D5C63]">
                  {listing.category}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-[#102E35]">
                  {listing.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">{listing.details}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <p className="font-semibold text-[#102E35]">
                    {listing.priceLabel}
                  </p>
                  <ArrowUpRight
                    size={20}
                    className="text-[#1D5C63]"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
