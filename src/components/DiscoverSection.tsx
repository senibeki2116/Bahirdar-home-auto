import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  MapPin,
  House,
  CarFront,
  Sparkles,
} from "lucide-react";

interface DiscoverSectionProps {
  onExplore: () => void;
}

export default function DiscoverSection({ onExplore }: DiscoverSectionProps) {
  return (
    <section
      className="
        relative isolate
        overflow-hidden
        bg-[#F8F7F3]
        px-6
        py-12
        md:px-12 md:py-16
        lg:px-20
      "
    >
      {/* SOFT GOLD DECORATIVE GLOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-32 top-20
          -z-10 h-100 w-100
          rounded-full
          bg-[#D6BA78]/20
          blur-[140px]
        "
      />

      {/* SOFT BEIGE GLOW */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-40 -right-20
          -z-10 h-100 w-100
          rounded-full
          bg-[#E6DCC5]/50
          blur-[140px]
        "
      />

      {/* MAIN CONTENT */}

      <div
        className="
          relative mx-auto grid
          max-w-7xl
          items-center
          gap-12
          lg:grid-cols-2 lg:gap-20
        "
      >
        {/* LEFT SIDE */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          {/* SMALL BADGE */}

          <div
            className="
              inline-flex items-center gap-2
              rounded-full
              border border-[#D6BA78]/60
              bg-[#EEE8D9]
              px-4 py-2
            "
          >
            <Sparkles size={16} className="text-[#A88A48]" />

            <span
              className="
                text-xs font-semibold
                uppercase tracking-[0.2em]
                text-[#8B713B]
              "
            >
              The Bahir Dar Marketplace
            </span>
          </div>

          {/* HEADING */}

          <h2
            className="
              mt-8
              text-5xl font-semibold
              leading-[1.02]
              tracking-tighter
              text-[#102E35]
              sm:text-6xl
              md:text-7xl
              lg:text-[84px]
            "
          >
            Live well.
            <br />
            Drive
            <br />
            <span
              className="
                bg-linear-to-r
                from-[#A88A48]
                via-[#C5A55F]
                to-[#8B713B]
                bg-clip-text
                font-serif
                font-normal italic
                text-transparent
              "
            >
              your way.
            </span>
          </h2>

          {/* GOLD LINE */}

          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-20 bg-[#B99A56]" />

            <span
              className="
                h-1.5 w-1.5
                rounded-full
                bg-[#B99A56]
              "
            />
          </div>

          {/* DESCRIPTION */}

          <p
            className="
              mt-7 max-w-md
              text-base leading-8
              text-[#102E35]/75
              md:text-lg
            "
          >
            Exceptional homes. Reliable cars. One beautiful city. Your next
            chapter starts here in Bahir Dar.
          </p>

          {/* BUTTONS */}

          <div
            className="
              mt-9 flex flex-wrap
              items-center gap-6
            "
          >
            <button
              type="button"
              onClick={onExplore}
              className="
                group inline-flex
                items-center gap-3
                rounded-full
                bg-[#102E35]
                px-7 py-4
                text-sm font-bold
                text-white
                shadow-xl
                shadow-[#102E35]/15
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-[#1D5C63]
              "
            >
              Explore listings
              <ArrowRight
                size={19}
                className="
                  transition-transform duration-300
                  group-hover:translate-x-1
                "
              />
            </button>

            <a
              href="#about"
              className="
                inline-flex items-center gap-2
                text-sm font-semibold
                text-[#102E35]
                transition
                hover:text-[#A88A48]
              "
            >
              Our story
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* LOCATION */}

          <div
            className="
              mt-10 inline-flex
              items-center gap-3
              rounded-full
              border border-[#D6BA78]/50
              bg-white/60
              px-4 py-2.5
              shadow-sm
            "
          >
            <MapPin size={19} className="text-[#A88A48]" />

            <span className="text-sm text-[#102E35]">Bahir Dar, Ethiopia</span>
          </div>
        </motion.div>

        {/* RIGHT SIDE — PREMIUM IMAGE COLLAGE */}

        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9 }}
          className="
            relative mx-auto
            w-full max-w-147.5
          "
        >
          {/* COLLAGE HEADER */}

          <div
            className="
              mb-5 flex
              items-center justify-between
            "
          >
            <div className="flex items-center gap-2">
              <House size={20} className="text-[#A88A48]" />

              <CarFront size={20} className="text-[#A88A48]" />

              <span
                className="
                  ml-2 text-sm font-medium
                  text-[#102E35]
                "
              >
                Homes & vehicles
              </span>
            </div>

            <span
              className="
                text-[10px] font-semibold
                uppercase tracking-[0.2em]
                text-[#8B713B]
              "
            >
              TANA / 01
            </span>
          </div>

          {/* MAIN HOUSE IMAGE */}

          <div
            className="
              group relative
              overflow-hidden
              rounded-[30px]
              border-2 border-white
              shadow-[0_25px_70px_rgba(16,46,53,0.18)]
            "
          >
            <img
              src="/images/house1.jpg"
              alt="Beautiful house in Bahir Dar"
              className="
                h-90 w-full
                object-cover
                transition-transform duration-700
                group-hover:scale-110
                sm:h-107.5
              "
            />

            <div
              className="
                absolute inset-0
                bg-linear-to-t
                from-[#071D22]/90
                via-[#071D22]/15
                to-transparent
              "
            />

            {/* TOP LABEL */}

            <div
              className="
                absolute left-5 top-5
                rounded-full
                border border-white/40
                bg-white/20
                px-4 py-2
                text-xs text-white
                backdrop-blur-xl
              "
            >
              Find a place to belong
            </div>

            {/* BOTTOM TEXT */}

            <div
              className="
                absolute bottom-0 left-0
                w-full p-6
              "
            >
              <p
                className="
                  text-[10px]
                  uppercase tracking-[0.25em]
                  text-[#E9CE88]
                "
              >
                TANA / Homes
              </p>

              <h3
                className="
                  mt-3 text-3xl
                  font-semibold text-white
                  sm:text-4xl
                "
              >
                Beautiful homes.
              </h3>

              <p className="mt-2 text-sm text-white/80">
                Discover a better way to live.
              </p>
            </div>
          </div>

          {/* SMALL BOTTOM IMAGES */}

          <div className="mt-4 grid grid-cols-2 gap-4">
            {/* BAHIR DAR IMAGE */}

            <div
              className="
                group relative h-36
                overflow-hidden
                rounded-[22px]
                border-2 border-white
                shadow-[0_15px_35px_rgba(16,46,53,0.15)]
                sm:h-44
              "
            >
              <img
                src="/images/bahirdar.png"
                alt="Bahir Dar city"
                className="
                  h-full w-full
                  object-cover
                  transition-transform duration-700
                  group-hover:scale-110
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-linear-to-t
                  from-[#071D22]/90
                  to-transparent
                "
              />

              <div className="absolute bottom-4 left-4">
                <p
                  className="
                    text-[10px]
                    uppercase tracking-[0.2em]
                    text-[#E9CE88]
                  "
                >
                  Our city
                </p>

                <h4
                  className="
                    mt-1 text-lg
                    font-semibold text-white
                  "
                >
                  Bahir Dar.
                </h4>
              </div>
            </div>

            {/* CAR IMAGE */}

            <div
              className="
                group relative h-36
                overflow-hidden
                rounded-[22px]
                border-2 border-white
                shadow-[0_15px_35px_rgba(16,46,53,0.15)]
                sm:h-44
              "
            >
              <img
                src="/images/car1.jpg"
                alt="Car in Bahir Dar"
                className="
                  h-full w-full
                  object-cover
                  transition-transform duration-700
                  group-hover:scale-110
                "
              />

              <div
                className="
                  absolute inset-0
                  bg-linear-to-t
                  from-[#071D22]/90
                  to-transparent
                "
              />

              <div className="absolute bottom-4 left-4">
                <p
                  className="
                    text-[10px]
                    uppercase tracking-[0.2em]
                    text-[#E9CE88]
                  "
                >
                  TANA / Vehicles
                </p>

                <h4
                  className="
                    mt-1 text-lg
                    font-semibold text-white
                  "
                >
                  Drive freely.
                </h4>
              </div>
            </div>
          </div>

          {/* DECORATIVE BOTTOM LABEL */}

          <div className="mt-6 flex items-center gap-3">
            <span className="h-px flex-1 bg-[#D6BA78]/50" />

            <span
              className="
                text-[10px] font-medium
                uppercase tracking-[0.25em]
                text-[#102E35]/50
              "
            >
              Made for Bahir Dar
            </span>

            <span className="h-px flex-1 bg-[#D6BA78]/50" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
