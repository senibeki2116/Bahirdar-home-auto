import {
  ArrowUpRight,
  MapPin,
  Heart,
  House,
  CarFront,
} from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="
        relative overflow-hidden
        border-t border-white/10
        bg-[#0B2429]
        text-white
      "
    >
      {/* SUBTLE BACKGROUND */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          bg-linear-to-b
          from-[#102E35]/30
          to-[#071D22]/50
        "
      />

      {/* SUBTLE GOLD LIGHT */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-20 left-1/2
          h-40 w-80
          -translate-x-1/2
          rounded-full
          bg-[#D6BA78]/10
          blur-[100px]
        "
      />

      {/* MAIN FOOTER */}

      <div
        className="
          relative z-10
          mx-auto max-w-7xl
          px-5 py-8
          sm:px-8
          md:px-12 md:py-10
          lg:px-16
        "
      >
        <div
          className="
            grid grid-cols-2
            gap-7
            md:grid-cols-[1.5fr_1fr_1fr]
            md:gap-10
          "
        >
          {/* BRAND */}

          <div className="col-span-2 md:col-span-1">
            <a
              href="/"
              className="
                inline-flex items-center gap-1
                text-2xl font-bold
                tracking-[-0.06em]
                text-white
                md:text-3xl
              "
            >
              TANA
              <span className="text-[#D6BA78]">.</span>
            </a>

            <p
              className="
                mt-2 max-w-65
                text-xs leading-6
                text-white/55
                md:text-sm
              "
            >
              Find your place. Find your ride. Discover houses and cars in Bahir
              Dar.
            </p>

            {/* LOCATION */}

            <div
              className="
                mt-3 flex items-center gap-2
                text-xs text-white/60
              "
            >
              <MapPin size={14} className="text-[#D6BA78]" />
              Bahir Dar, Ethiopia
            </div>
          </div>

          {/* QUICK LINKS */}

          <div>
            <h3
              className="
                mb-3 text-[11px]
                font-semibold uppercase
                tracking-[0.18em]
                text-[#D6BA78]
              "
            >
              Explore
            </h3>

            <div className="flex flex-col gap-2">
              <a
                href="/"
                className="
                  text-xs text-white/65
                  transition-colors duration-300
                  hover:text-[#D6BA78]
                  md:text-sm
                "
              >
                Home
              </a>

              <a
                href="/#listings"
                className="
                  text-xs text-white/65
                  transition-colors duration-300
                  hover:text-[#D6BA78]
                  md:text-sm
                "
              >
                Listings
              </a>

              <a
                href="/#about"
                className="
                  text-xs text-white/65
                  transition-colors duration-300
                  hover:text-[#D6BA78]
                  md:text-sm
                "
              >
                About Us
              </a>
            </div>
          </div>

          {/* MARKETPLACE */}

          <div>
            <h3
              className="
                mb-3 text-[11px]
                font-semibold uppercase
                tracking-[0.18em]
                text-[#D6BA78]
              "
            >
              Marketplace
            </h3>

            <div className="flex flex-col gap-2">
              <a
                href="/#listings"
                className="
                  group flex w-fit
                  items-center gap-2
                  text-xs text-white/65
                  transition-colors duration-300
                  hover:text-[#D6BA78]
                  md:text-sm
                "
              >
                <House size={14} strokeWidth={1.7} />
                Houses
              </a>

              <a
                href="/#listings"
                className="
                  group flex w-fit
                  items-center gap-2
                  text-xs text-white/65
                  transition-colors duration-300
                  hover:text-[#D6BA78]
                  md:text-sm
                "
              >
                <CarFront size={14} strokeWidth={1.7} />
                Cars
              </a>

              <a
                href="/#list-property"
                className="
                  flex w-fit items-center gap-1
                  text-xs text-white/65
                  transition-colors duration-300
                  hover:text-[#D6BA78]
                  md:text-sm
                "
              >
                List Property
                <ArrowUpRight size={13} className="text-[#D6BA78]" />
              </a>
            </div>
          </div>
        </div>

        {/* THIN DIVIDER */}

        <div
          className="
            mt-7 h-px w-full
            bg-linear-to-r
            from-transparent
            via-white/15
            to-transparent
            md:mt-8
          "
        />

        {/* BOTTOM BAR */}

        <div
          className="
            flex flex-col items-center
            justify-between gap-2
            pt-4
            sm:flex-row
          "
        >
          <p
            className="
              text-center text-[10px]
              text-white/40
              md:text-xs
            "
          >
            © {new Date().getFullYear()} TANA. All rights reserved.
          </p>

          <p
            className="
              flex items-center gap-1.5
              text-[10px] text-white/40
              md:text-xs
            "
          >
            Made with
            <Heart size={12} className="fill-[#D6BA78] text-[#D6BA78]" />
            in Bahir Dar
          </p>

          <a
            href="/"
            className="
              hidden items-center gap-1
              text-xs text-white/45
              transition-colors
              hover:text-[#D6BA78]
              md:flex
            "
          >
            Back to home
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
