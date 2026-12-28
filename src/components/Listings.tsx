import { useState } from "react";
import {
  ArrowRight,
  MapPin,
  House,
  CarFront,
  LayoutGrid,
  Heart,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { listings } from "../data/listings";

type FilterType = "All" | "House" | "Car" | "Sale" | "Rent";

export default function Listings() {
  const [filter, setFilter] = useState<FilterType>("All");
  const [favorites, setFavorites] = useState<number[]>([]);

  const filters: FilterType[] = ["All", "House", "Car", "Sale", "Rent"];

  const filteredListings = listings.filter((item) => {
    if (filter === "All") return true;

    return item.category === filter || item.type === filter;
  });

  const toggleFavorite = (id: number) => {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  };

  return (
    <section
      id="listings"
      className="bg-[#F8F7F3] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="mx-auto max-w-7xl">
        {/* SECTION HEADER */}

        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6BA78]" />

              <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[#A58A50]">
                Discover Bahir Dar
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight text-[#102E35] md:text-5xl">
              Find what feels
              <br />
              <span className="font-serif italic text-[#1D5C63]">
                like yours.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-500 md:text-base">
              Explore selected homes and vehicles in Bahir Dar. Whether you are
              buying, renting or discovering something new, start here.
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-full border border-[#102E35]/10 bg-white px-5 py-3 text-sm text-[#102E35] md:flex">
            <MapPin size={17} className="text-[#A58A50]" />
            Bahir Dar, Ethiopia
          </div>
        </div>

        {/* FILTER BUTTONS */}

        <div className="mb-10 flex flex-wrap items-center gap-3">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-all duration-300 ${
                filter === item
                  ? "bg-[#102E35] text-white shadow-lg"
                  : "border border-[#102E35]/10 bg-white text-[#102E35] hover:border-[#D6BA78] hover:bg-[#D6BA78]/20"
              }`}
            >
              {item === "All" && <LayoutGrid size={16} />}

              {item === "House" && <House size={16} />}

              {item === "Car" && <CarFront size={16} />}

              {item}
            </button>
          ))}

          <span className="ml-auto text-sm text-gray-400">
            {filteredListings.length} listings
          </span>
        </div>

        {/* LISTING CARDS */}

        <motion.div
          layout
          className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredListings.map((item, index) => (
              <motion.article
                key={item.id}
                layout
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.95,
                }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                }}
                className="group overflow-hidden rounded-2xl border border-[#102E35]/5 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* IMAGE */}

                <div className="relative h-60 overflow-hidden bg-[#102E35]/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/25 via-transparent to-black/10" />

                  {/* BADGES */}

                  <div className="absolute left-4 top-4 flex flex-col gap-2">
                    <span className="w-fit rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#102E35] shadow-sm">
                      {item.category}
                    </span>

                    <span className="w-fit rounded-full bg-[#D6BA78] px-3 py-1.5 text-xs font-semibold text-[#102E35]">
                      For {item.type}
                    </span>
                  </div>

                  {/* FAVORITE BUTTON */}

                  <button
                    type="button"
                    onClick={() => toggleFavorite(item.id)}
                    aria-label={
                      favorites.includes(item.id)
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                    className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#102E35] shadow-md backdrop-blur transition hover:scale-110"
                  >
                    <Heart
                      size={19}
                      className={
                        favorites.includes(item.id)
                          ? "fill-red-500 text-red-500"
                          : ""
                      }
                    />
                  </button>
                </div>

                {/* CARD CONTENT */}

                <div className="p-5">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-[#A58A50]">
                    {item.category === "House" ? "Property" : "Vehicle"}
                  </p>

                  <h3 className="text-lg font-semibold text-[#102E35]">
                    {item.title}
                  </h3>

                  <div className="mt-2 flex items-center gap-1.5 text-sm text-gray-400">
                    <MapPin size={14} />
                    {item.location}
                  </div>

                  <p className="mt-4 text-sm text-gray-500">{item.details}</p>

                  <div className="my-5 h-px bg-gray-100" />

                  {/* PRICE */}

                  <p className="text-lg font-bold text-[#1D5C63]">
                    {item.priceLabel}
                  </p>

                  {/* DETAILS */}

                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        `${item.title}\n${item.priceLabel}\n${item.details}\n\nListing details page coming next.`,
                      )
                    }
                    className="mt-5 flex w-full items-center justify-between rounded-xl bg-[#F8F7F3] px-4 py-3 text-sm font-semibold text-[#102E35] transition-all duration-300 hover:bg-[#102E35] hover:text-white"
                  >
                    View Details
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* EMPTY STATE */}

        {filteredListings.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 py-16 text-center">
            <p className="text-gray-500">
              No listings available in this category.
            </p>

            <button
              onClick={() => setFilter("All")}
              className="mt-4 font-semibold text-[#1D5C63] underline"
            >
              View all listings
            </button>
          </div>
        )}

        {/* BOTTOM TEXT */}

        <div className="mt-14 flex flex-col items-center justify-center gap-4 text-center">
          <div className="h-px w-16 bg-[#D6BA78]" />

          <p className="font-serif text-xl italic text-[#1D5C63]">
            Good things begin with the right place.
          </p>

          <p className="text-xs uppercase tracking-[0.25em] text-gray-400">
            TANA. — Made for Bahir Dar
          </p>
        </div>
      </div>
    </section>
  );
}
