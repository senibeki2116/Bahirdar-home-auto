import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">
      {/* Bahir Dar background image */}
      <img
        src="/images/bahirdar.png"
        alt="Beautiful Bahir Dar, Ethiopia"
        className="hero-image"
      />

      {/* Dark overlay */}
      <div className="hero-overlay"></div>

      {/* Hero content */}
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-location">
            <MapPin size={18} />
            Bahir Dar, Ethiopia
          </p>

          <h1>
            Find your place.
            <br />
            Find your <span>ride.</span>
          </h1>

          <p className="hero-description">
            Discover houses and cars for sale or rent, exclusively in Bahir Dar.
          </p>

          <div className="hero-search">
            <MapPin size={22} color="#1D5C63" />

            <input type="text" placeholder="Search houses or cars..." />

            <a href="#services">
              <Search size={20} />
              Search
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
