import {
  ArrowRight,
  Building2,
  CarFront,
  KeyRound,
  Menu,
  Search,
  MapPin,
} from "lucide-react";

function App() {
  const services = [
    {
      title: "Buy a House",
      description: "Find your dream home in Bahir Dar.",
      icon: Building2,
    },
    {
      title: "Rent a House",
      description: "Discover a comfortable place to live.",
      icon: KeyRound,
    },
    {
      title: "Buy a Car",
      description: "Find the right car for your journey.",
      icon: CarFront,
    },
    {
      title: "Rent a Car",
      description: "Explore Bahir Dar with freedom.",
      icon: KeyRound,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F7F3]">
      {/* NAVBAR */}
      <header className="bg-[#F8F7F3] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a href="/" className="text-2xl font-black text-[#102E35]">
            TANA<span className="text-[#D6BA78]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#102E35]">
            <a href="#">Home</a>
            <a href="#services">Houses</a>
            <a href="#services">Cars</a>
            <a href="#about">About</a>
          </nav>

          <button className="hidden md:block bg-[#102E35] text-white px-6 py-3 rounded-full text-sm">
            List Your Property
          </button>

          <Menu className="md:hidden text-[#102E35]" />
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-[#102E35]">
        {/* BACKGROUND IMAGE */}
        <img
          src="/images/bahirdar.png"
          alt="Bahir Dar, Ethiopia"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* DARK GRADIENT OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#102E35]/95 via-[#102E35]/70 to-[#102E35]/15"></div>

        {/* HERO CONTENT */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24 md:py-32">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full text-sm text-white">
            <MapPin size={16} className="text-[#D6BA78]" />
            Bahir Dar, Ethiopia
          </div>

          <h1 className="mt-8 text-5xl md:text-8xl font-semibold leading-[1.05] tracking-tight text-white">
            Find your place.
            <br />
            <span className="text-[#D6BA78]">Find your ride.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg text-gray-200 leading-relaxed">
            Discover houses and cars for sale or rent in Bahir Dar. Your next
            home and your next journey start here.
          </p>

          {/* SEARCH BOX */}
          <div className="mt-10 bg-white p-3 rounded-2xl shadow-2xl flex flex-col md:flex-row gap-3 max-w-3xl">
            <div className="flex items-center gap-3 px-4 flex-1">
              <MapPin className="text-[#1D5C63]" />

              <input
                type="text"
                placeholder="Search in Bahir Dar..."
                className="w-full outline-none py-4 text-[#102E35] bg-transparent"
              />
            </div>

            <button className="bg-[#102E35] text-white px-8 py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-[#1D5C63] transition">
              <Search size={20} />
              Search
            </button>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-gray-200">
            <span className="w-2 h-2 rounded-full bg-[#D6BA78]"></span>
            Built for the people of Bahir Dar.
          </div>
        </div>

        {/* IMAGE LABEL */}
        <div className="hidden md:block absolute bottom-8 right-10 z-10 text-white text-sm">
          <p className="font-semibold text-lg">BAHIR DAR</p>
          <p className="text-gray-200">The beauty of Ethiopia.</p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-[#1D5C63] font-semibold text-sm tracking-widest uppercase">
            Explore our marketplace
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-semibold text-[#102E35]">
            What are you looking for?
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title}
                  className="group p-7 border border-gray-200 rounded-2xl hover:bg-[#102E35] hover:text-white transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-xl bg-[#E9EFEB] flex items-center justify-center text-[#1D5C63]">
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-8 text-xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm opacity-70 leading-relaxed">
                    {service.description}
                  </p>

                  <ArrowRight className="mt-8 group-hover:translate-x-2 transition" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="about" className="bg-[#102E35] text-white py-10">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-4">
          <p className="text-2xl font-bold">
            TANA<span className="text-[#D6BA78]">.</span>
          </p>

          <p className="text-sm text-gray-300">
            © {new Date().getFullYear()} TANA Marketplace. Bahir Dar, Ethiopia.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
