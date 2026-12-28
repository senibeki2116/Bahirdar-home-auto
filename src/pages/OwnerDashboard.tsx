import { Link } from "react-router-dom";
import { ArrowLeft, Building2, Car, MapPin, Plus } from "lucide-react";

import { listings } from "../data/listings";

export default function OwnerDashboard() {
  return (
    <main className="min-h-screen bg-[#F8F7F3] px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1D5C63]"
        >
          <ArrowLeft size={18} />
          Back to home
        </Link>

        <div className="mt-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1D5C63]">
              Owner dashboard
            </p>
            <h1 className="mt-3 text-4xl font-semibold text-[#102E35]">
              Manage your listings
            </h1>
          </div>

          <Link
            to="/list-property"
            className="inline-flex items-center gap-2 rounded-full bg-[#102E35] px-5 py-3 text-sm font-semibold text-white"
          >
            <Plus size={18} />
            Add listing
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-white p-6">
            <Building2 className="text-[#1D5C63]" />
            <p className="mt-5 text-3xl font-semibold text-[#102E35]">
              {listings.filter((listing) => listing.category === "House").length}
            </p>
            <p className="mt-1 text-sm text-gray-500">House listings</p>
          </div>
          <div className="rounded-2xl bg-white p-6">
            <Car className="text-[#1D5C63]" />
            <p className="mt-5 text-3xl font-semibold text-[#102E35]">
              {listings.filter((listing) => listing.category === "Car").length}
            </p>
            <p className="mt-1 text-sm text-gray-500">Car listings</p>
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-[#102E35]">
            Current listings
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {listings.map((listing) => (
              <article
                key={listing.id}
                className="overflow-hidden rounded-2xl bg-white"
              >
                <img
                  src={listing.image}
                  alt={listing.title}
                  className="h-52 w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D5C63]">
                    {listing.category} · {listing.type}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-[#102E35]">
                    {listing.title}
                  </h3>
                  <p className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                    <MapPin size={16} />
                    {listing.location}
                  </p>
                  <p className="mt-4 font-semibold text-[#102E35]">
                    {listing.priceLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
