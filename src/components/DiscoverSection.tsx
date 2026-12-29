import { motion } from "framer-motion";

import { ArrowUpRight, MapPin, House, CarFront, Sparkles } from "lucide-react";

type DiscoverSectionProps = {
  onExplore: () => void;
};

export default function DiscoverSection({ onExplore }: DiscoverSectionProps) {
  return (
    <section
      id="discover"
      className="relative overflow-hidden bg-[#F8F7F3] px-6 py-24 md:px-12 lg:px-20 lg:py-36"
    >
      {/* DECORATIVE BACKGROUND */}

      <div className="pointer-events-none absolute -right-32 -top-32 h-125 w-125 rounded-full bg-[#D6BA78]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-350 items-center gap-20 lg:grid-cols-2">
        {/* LEFT CONTENT */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          {/* SMALL TITLE */}

          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-[#D6BA78]" />

            <span className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#1D5C63]">
              The Bahir Dar Marketplace
            </span>
          </div>

          {/* MAIN HEADING */}

          <h2 className="text-[56px] font-semibold leading-[0.95] tracking-[-0.07em] text-[#102E35] sm:text-[76px] xl:text-[96px]">
            Live well.
            <br />
            Drive
            <br />
            <span className="font-serif font-normal italic tracking-[-0.08em] text-[#AD9150]">
              your way.
            </span>
          </h2>

          {/* DESCRIPTION */}

          <p className="mt-9 max-w-md text-base leading-8 text-[#65777B] md:text-lg">
            Exceptional homes. Reliable cars. One beautiful city. Your next
            chapter starts here in Bahir Dar.
          </p>

          {/* BUTTONS */}

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExplore}
              className="group inline-flex items-center gap-5 rounded-full bg-[#102E35] py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1D5C63]"
            >
              Explore listings
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35] transition-transform duration-300 group-hover:rotate-12">
                <ArrowUpRight size={19} />
              </span>
            </button>

            <a
              href="#about"
              className="group flex items-center gap-2 rounded-full border border-[#D9D4C8] px-6 py-4 text-sm font-semibold text-[#102E35] transition hover:border-[#AD9150] hover:text-[#AD9150]"
            >
              Our story
              <ArrowUpRight
                size={16}
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* LOCATION */}

          <div className="mt-14 flex flex-wrap items-center gap-6 border-t border-[#E5E1D8] pt-8">
            <div className="flex items-center gap-2 text-sm text-[#78888A]">
              <MapPin size={18} className="text-[#AD9150]" />
              Bahir Dar, Ethiopia
            </div>

            <span className="hidden h-5 w-px bg-[#DDD8CD] sm:block" />

            <div className="flex items-center gap-3">
              <House size={19} className="text-[#1D5C63]" />

              <CarFront size={21} className="text-[#1D5C63]" />

              <span className="text-xs font-medium text-[#78888A]">
                Homes &amp; vehicles
              </span>
            </div>
          </div>
        </motion.div>

        {/* RIGHT VISUAL */}

        <motion.div
          initial={{ opacity: 0, x: 45 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative mx-auto w-full max-w-155 pb-20 pl-5 pr-3 pt-12 sm:pb-24 sm:pl-10 sm:pr-6"
        >
          {/* GOLD DECORATIVE FRAME */}

          <div className="pointer-events-none absolute bottom-10 left-0 right-10 top-20 rounded-[40px] border border-[#D6BA78]/40" />

          {/* MAIN HOUSE IMAGE */}

          <div className="group relative ml-8 overflow-hidden rounded-[30px] shadow-[0_30px_80px_rgba(16,46,53,0.18)] sm:ml-16 sm:rounded-[42px]">
            <img
              src="/images/house1.jpg"
              alt="Beautiful house in Bahir Dar"
              loading="lazy"
              className="h-105 w-full object-cover transition-transform duration-1000 group-hover:scale-110 sm:h-130 lg:h-150"
            />

            {/* DARK GRADIENT */}

            <div className="absolute inset-0 bg-linear-to-t from-[#102E35]/90 via-[#102E35]/10 to-transparent" />

            {/* IMAGE TEXT */}

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
              <div className="mb-3 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#E4CB91]">
                <Sparkles size={14} />
                Find a place to belong
              </div>

              <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Beautiful homes.
              </h3>

              <p className="mt-2 text-sm text-white/70">
                Discover a better way to live.
              </p>
            </div>

            {/* TOP BADGE */}

            <div className="absolute right-5 top-5 rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur-xl">
              TANA / Homes
            </div>
          </div>

          {/* FLOATING BAHIR DAR IMAGE */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ y: -8 }}
            className="absolute -left-1 top-2 z-20 w-[45%] overflow-hidden rounded-2xl border-4 border-[#F8F7F3] shadow-[0_20px_50px_rgba(16,46,53,0.20)] sm:w-[42%] sm:rounded-3xl"
          >
            <div className="relative">
              <img
                src="/images/bahirdar.png"
                alt="Bahir Dar city"
                loading="lazy"
                className="h-28 w-full object-cover sm:h-40"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#102E35]/80 to-transparent" />

              <div className="absolute bottom-3 left-3 text-white sm:bottom-4 sm:left-4">
                <p className="text-[9px] uppercase tracking-[0.2em] text-[#E4CB91]">
                  Our city
                </p>

                <h4 className="mt-1 text-sm font-bold sm:text-lg">
                  Bahir Dar.
                </h4>
              </div>
            </div>
          </motion.div>

          {/* FLOATING CAR IMAGE */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.55 }}
            whileHover={{ y: -8 }}
            className="absolute -bottom-1 right-0 z-20 w-[55%] overflow-hidden rounded-2xl border-4 border-[#F8F7F3] shadow-[0_25px_60px_rgba(16,46,53,0.22)] sm:w-[53%] sm:rounded-3xl"
          >
            <div className="relative">
              <img
                src="/images/car1.jpg"
                alt="Car in Bahir Dar"
                loading="lazy"
                className="h-36 w-full object-cover sm:h-52"
              />

              <div className="absolute inset-0 bg-linear-to-t from-[#102E35]/90 via-transparent to-transparent" />

              <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between sm:bottom-4 sm:left-4 sm:right-4">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-[#E4CB91]">
                    Your next journey
                  </p>

                  <h4 className="mt-1 text-base font-bold text-white sm:text-xl">
                    Drive better.
                  </h4>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35] sm:h-11 sm:w-11">
                  <ArrowUpRight size={19} />
                </div>
              </div>
            </div>
          </motion.div>

          {/* FLOATING BRAND BADGE */}

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="absolute -left-1 bottom-10 z-30 flex items-center gap-3 rounded-2xl border border-white bg-[#F8F7F3] p-3 shadow-[0_15px_40px_rgba(16,46,53,0.15)] sm:bottom-14 sm:p-4"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D6BA78]/25 text-[#AD9150]">
              <House size={21} />
            </div>

            <div>
              <p className="text-sm font-bold text-[#102E35]">Made for</p>

              <p className="text-xs text-[#78888A]">Bahir Dar.</p>
            </div>
          </motion.div>

          {/* DECORATIVE SIDE TEXT */}

          <span className="absolute -right-2 top-24 hidden rotate-90 text-[10px] font-semibold uppercase tracking-[0.4em] text-[#AD9150] xl:block">
            Homes / Cars / Bahir Dar
          </span>
        </motion.div>
      </div>

      {/* BOTTOM BRAND LINE */}

      <div className="relative mx-auto mt-20 flex max-w-350 items-center gap-5 md:mt-28">
        <span className="h-px flex-1 bg-[#E3DED2]" />

        <p className="text-center text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A38B55]">
          Rooted in Bahir Dar. Built for you.
        </p>

        <span className="h-px flex-1 bg-[#E3DED2]" />
      </div>
    </section>
  );
}
