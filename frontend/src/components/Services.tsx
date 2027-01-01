import { motion } from "framer-motion";
import { ArrowUpRight, House, KeyRound, CarFront, Car } from "lucide-react";

const services = [
  {
    title: "Buy a House",
    description: "Find your dream home and make Bahir Dar your own.",
    icon: House,
    type: "house",
    action: "buy",
  },
  {
    title: "Rent a House",
    description: "Discover a comfortable space that feels like home.",
    icon: KeyRound,
    type: "house",
    action: "rent",
  },
  {
    title: "Buy a Car",
    description: "Find the perfect car for every road ahead.",
    icon: CarFront,
    type: "car",
    action: "buy",
  },
  {
    title: "Rent a Car",
    description: "Explore Bahir Dar and beyond with freedom.",
    icon: Car,
    type: "car",
    action: "rent",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative isolate overflow-hidden bg-[#102E35] px-6 py-24 md:px-12"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/car8.png')" }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 -z-10 bg-[#102E35]/80" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="mb-5 inline-block rounded-full border border-[#D6BA78]/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#D6BA78]">
            Explore our marketplace
          </span>

          <h2 className="mb-6 text-4xl font-semibold leading-tight text-[#F8F7F3] md:text-6xl">
            What are you <span className="text-[#D6BA78]">looking for?</span>
          </h2>

          <p className="mx-auto max-w-xl text-base leading-8 text-white/75 md:text-lg">
            Whether you are searching for a new home or your next ride, discover
            opportunities made for life in Bahir Dar.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group rounded-2xl border border-white/20 bg-[#102E35]/45 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-[#D6BA78]/70 hover:bg-[#102E35]/75"
              >
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D6BA78]/15 text-[#D6BA78] transition-colors duration-300 group-hover:bg-[#D6BA78] group-hover:text-[#102E35]">
                  <Icon size={28} strokeWidth={1.7} />
                </div>

                <h3 className="mb-3 text-xl font-semibold text-[#F8F7F3]">
                  {service.title}
                </h3>

                <p className="mb-8 min-h-20 text-sm leading-7 text-white/70">
                  {service.description}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    const params = new URLSearchParams({
                      type: service.action,
                      category: service.type,
                    });

                    window.location.hash = `listings?${params.toString()}`;
                    document
                      .getElementById("listings")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="flex items-center gap-2 text-sm font-semibold text-[#D6BA78] transition-all duration-300 group-hover:gap-4"
                >
                  Explore now
                  <ArrowUpRight size={18} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
