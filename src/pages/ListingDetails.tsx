import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Heart,
  Share2,
  Phone,
  MessageCircle,
  Home,
  Car,
  ShieldCheck,
  CalendarDays,
  Check,
  ChevronRight,
  ChevronLeft,
  ImageOff,
  Camera,
  Sparkles,
  Volume2,
  VolumeX,
  Images,
} from "lucide-react";

import { getListings } from "../data/listings";

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();

  const listings = getListings();

  const listing = listings.find((item) => String(item.id) === id);

  // ==========================================
  // STATES
  // ==========================================

  const [savedIds, setSavedIds] = useState<number[]>([]);

  const [copiedId, setCopiedId] = useState<string | undefined>();

  const [activeImage, setActiveImage] = useState(0);

  const [imageError, setImageError] = useState(false);

  const [videoError, setVideoError] = useState(false);

  const [muted, setMuted] = useState(true);

  const saved = listing ? savedIds.includes(listing.id) : false;

  // ==========================================
  // RESET
  // ==========================================

  useEffect(() => {
    setActiveImage(0);
    setImageError(false);
    setVideoError(false);
    setMuted(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [id]);

  // ==========================================
  // SHARE
  // ==========================================

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopiedId(id);

      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? undefined : current));
      }, 2000);
    } catch {
      window.alert(window.location.href);
    }
  };

  // ==========================================
  // NOT FOUND
  // ==========================================

  if (!listing) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F3] px-6 text-[#102E35]">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAE7DE]">
            <Home size={35} strokeWidth={1.4} />
          </div>

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
            TANA / Bahir Dar
          </p>

          <h1 className="font-serif text-4xl md:text-6xl">
            Listing not found
            <span className="text-[#C5A45F]">.</span>
          </h1>

          <p className="mt-4 text-sm text-[#102E35]/50">
            This property or vehicle is unavailable.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#102E35] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#1D5C63]"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  // ==========================================
  // LISTING DATA
  // ==========================================

  const isHouse = listing.category === "House";

  const ListingIcon = isHouse ? Home : Car;

  const photos =
    listing.images && listing.images.length > 0
      ? listing.images
      : listing.image
        ? [listing.image]
        : [];

  const safeActiveImage = activeImage < photos.length ? activeImage : 0;

  const selectedImage = photos[safeActiveImage];

  const sellerName = listing.ownerName?.trim() || "TANA Seller";

  // ==========================================
  // PHONE
  // ==========================================

  const rawPhone = listing.phone || "";

  let normalizedPhone = rawPhone.replace(/\D/g, "");

  if (normalizedPhone.startsWith("0")) {
    normalizedPhone = "251" + normalizedPhone.slice(1);
  } else if (normalizedPhone.length === 9) {
    normalizedPhone = "251" + normalizedPhone;
  }

  const phoneAvailable = /^251[79]\d{8}$/.test(normalizedPhone);

  const whatsappMessage = encodeURIComponent(
    `Hello ${sellerName}, I am interested in your TANA listing: ${listing.title}. Is it still available?`,
  );

  // ==========================================
  // RELATED
  // ==========================================

  const relatedListings = listings
    .filter(
      (item) => item.category === listing.category && item.id !== listing.id,
    )
    .slice(0, 3);

  // ==========================================
  // GALLERY
  // ==========================================

  const selectImage = (index: number) => {
    setActiveImage(index);
    setImageError(false);
  };

  const previousImage = () => {
    if (!photos.length) return;

    selectImage((safeActiveImage - 1 + photos.length) % photos.length);
  };

  const nextImage = () => {
    if (!photos.length) return;

    selectImage((safeActiveImage + 1) % photos.length);
  };

  const scrollToGallery = () => {
    document.getElementById("listing-gallery")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const toggleFavorite = () => {
    setSavedIds((current) =>
      current.includes(listing.id)
        ? current.filter((savedId) => savedId !== listing.id)
        : [...current, listing.id],
    );
  };

  const overview = [
    {
      icon: ListingIcon,
      label: "Category",
      value: listing.category,
    },
    {
      icon: CalendarDays,
      label: "Availability",
      value: `For ${listing.type}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: listing.location,
    },
  ];

  // ==========================================
  // PAGE
  // ==========================================

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F3] text-[#102E35]">
      {/* ===================================== */}
      {/* NAVBAR */}
      {/* ===================================== */}

      <nav className="border-b border-[#102E35]/10 bg-[#F8F7F3]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-8 lg:px-12">
          <Link to="/" className="text-2xl font-bold tracking-tight">
            TANA
            <span className="text-[#C5A45F]">.</span>
          </Link>

          <div className="flex items-center gap-4 md:gap-7">
            <Link
              to="/#listings"
              className="hidden text-sm text-[#102E35]/55 transition hover:text-[#102E35] sm:block"
            >
              Discover
            </Link>

            <Link
              to="/"
              className="group flex items-center gap-2 rounded-full border border-[#102E35]/15 px-4 py-2.5 text-xs font-medium transition hover:bg-[#102E35] hover:text-white md:text-sm"
            >
              <ArrowLeft
                size={16}
                className="transition group-hover:-translate-x-1"
              />
              Back to Home
            </Link>
          </div>
        </div>
      </nav>

      {/* ===================================== */}
      {/* PAGE CONTAINER */}
      {/* ===================================== */}

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-6 md:px-8 lg:px-12">
        {/* BREADCRUMB */}

        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#102E35]/45 md:text-sm">
          <Link to="/" className="hover:text-[#102E35]">
            Home
          </Link>

          <ChevronRight size={14} />

          <Link to="/#listings" className="hover:text-[#102E35]">
            {isHouse ? "Properties" : "Vehicles"}
          </Link>

          <ChevronRight size={14} />

          <span className="font-medium text-[#102E35]">{listing.title}</span>
        </div>

        {/* ===================================== */}
        {/* NEW COMPACT HERO */}
        {/* ===================================== */}

        <section
          key={`hero-${listing.id}`}
          className="relative isolate overflow-hidden rounded-3xl bg-[#102E35] md:rounded-[28px]"
        >
          {/* FALLBACK */}

          <img
            src="/images/bahirdar.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* VIDEO */}

          {!videoError && (
            <video
              autoPlay
              loop
              muted={muted}
              playsInline
              preload="metadata"
              poster="/images/bahirdar.png"
              aria-label="Bahir Dar city background"
              onError={() => setVideoError(true)}
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source src="/video/bahirdar2.MOV" type="video/quicktime" />
            </video>
          )}

          {/* PREMIUM OVERLAY */}

          <div className="absolute inset-0 bg-[#102E35]/15" />

          <div className="absolute inset-0 bg-linear-to-r from-[#102E35]/95 via-[#102E35]/70 to-[#102E35]/20" />

          <div className="absolute inset-0 bg-linear-to-t from-[#102E35]/75 via-transparent to-[#102E35]/10" />

          {/* CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex min-h-92.5 flex-col justify-between p-6 sm:p-8 md:min-h-102.5 md:p-10 lg:min-h-110 lg:p-12"
          >
            {/* TOP */}

            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md">
                <Sparkles size={14} className="text-[#D6BA78]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white">
                  Discover Bahir Dar
                </span>
              </div>

              <span className="hidden text-[10px] uppercase tracking-[0.22em] text-white/60 sm:block">
                Ethiopia / TANA
              </span>
            </div>

            {/* CENTER */}

            <div className="max-w-2xl py-8 md:py-10">
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                  <ListingIcon size={14} />
                  {listing.category}
                </span>

                <span className="rounded-full bg-[#D6BA78] px-3 py-1.5 text-xs font-semibold text-[#102E35]">
                  For {listing.type}
                </span>
              </div>

              <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-white/65 md:text-xs">
                {isHouse
                  ? "Find somewhere to belong."
                  : "Find freedom on the road."}
              </p>

              {/* MEDIUM TITLE */}

              <h1 className="font-serif text-4xl leading-[1.08] tracking-tight text-[#F8F7F3] sm:text-5xl md:text-6xl lg:text-[64px]">
                {listing.title}
                <span className="text-[#D6BA78]">.</span>
              </h1>

              {/* LOCATION */}

              <div className="mt-5 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10">
                  <MapPin size={17} className="text-[#D6BA78]" />
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    {listing.location}
                  </p>

                  <p className="text-[10px] text-white/55">Ethiopia</p>
                </div>
              </div>
            </div>

            {/* BOTTOM */}

            <div className="flex flex-col gap-4 border-t border-white/20 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="mb-1 text-[10px] uppercase tracking-[0.2em] text-white/55">
                  Listed price
                </p>

                <p className="text-xl font-semibold text-white md:text-2xl">
                  {listing.priceLabel}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* FAVORITE */}

                <button
                  type="button"
                  onClick={toggleFavorite}
                  aria-label={saved ? "Remove from favorites" : "Save listing"}
                  aria-pressed={saved}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:-translate-y-1 hover:bg-white hover:text-[#102E35]"
                >
                  <Heart
                    size={18}
                    className={saved ? "fill-[#D6BA78] text-[#D6BA78]" : ""}
                  />
                </button>

                {/* SHARE */}

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex h-10 items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 text-xs font-medium text-white backdrop-blur-md transition hover:bg-white hover:text-[#102E35]"
                >
                  {copiedId === id ? <Check size={16} /> : <Share2 size={16} />}

                  {copiedId === id ? "Copied!" : "Share"}
                </button>

                {/* SOUND */}

                {!videoError && (
                  <button
                    type="button"
                    onClick={() => setMuted((current) => !current)}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    aria-pressed={!muted}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition hover:bg-white hover:text-[#102E35]"
                  >
                    {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                  </button>
                )}

                {/* VIEW PHOTOS */}

                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="group flex h-10 items-center gap-2 rounded-full bg-[#D6BA78] px-4 text-xs font-semibold text-[#102E35] transition hover:-translate-y-1 hover:bg-[#E8D4A4]"
                >
                  <Camera size={17} />
                  View photos
                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ===================================== */}
        {/* EDITORIAL LINE */}
        {/* ===================================== */}

        <div className="mt-5 flex items-center justify-between gap-3 px-1">
          <p className="font-serif text-lg italic text-[#102E35] md:text-xl">
            {isHouse ? "Good things begin here." : "The road is yours."}
          </p>

          <p className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B6B31] sm:block">
            TANA. / Made for Bahir Dar
          </p>
        </div>

        {/* ===================================== */}
        {/* GALLERY + SELLER GRID */}
        {/* ===================================== */}

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.8fr_1fr]">
          {/* LEFT SIDE */}

          <div className="min-w-0">
            {/* GALLERY HEADING */}

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex items-end justify-between gap-3"
            >
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#C5A45F]" />

                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                    01 / Through the lens
                  </p>
                </div>

                <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
                  {isHouse ? "Picture yourself here" : "Meet your next ride"}
                  <span className="text-[#C5A45F]">.</span>
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 text-[#102E35]/45">
                <Images size={17} className="text-[#C5A45F]" />

                <span className="text-xs">
                  {photos.length} {photos.length === 1 ? "Photo" : "Photos"}
                </span>
              </div>
            </motion.div>

            {/* MAIN GALLERY */}

            <motion.div
              id="listing-gallery"
              key={`gallery-${listing.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative h-70 scroll-mt-6 overflow-hidden rounded-[22px] bg-[#EAE7DE] sm:h-90 md:h-110 lg:h-120"
            >
              {selectedImage && !imageError ? (
                <img
                  key={selectedImage}
                  src={selectedImage}
                  alt={`${listing.title} photo ${safeActiveImage + 1}`}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-[#102E35]/35">
                  <ImageOff size={48} strokeWidth={1} />

                  <p className="text-sm">Listing image unavailable</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-black/10" />

              {/* LABEL */}

              <div className="absolute left-4 top-4 rounded-full bg-[#F8F7F3] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#102E35]">
                {isHouse ? "Bahir Dar Property" : "Bahir Dar Vehicle"}
              </div>

              {/* COUNTER */}

              {photos.length > 0 && (
                <div className="absolute right-4 top-4 rounded-full bg-[#102E35]/80 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                  {String(safeActiveImage + 1).padStart(2, "0")}

                  {" / "}

                  {String(photos.length).padStart(2, "0")}
                </div>
              )}

              {/* ARROWS */}

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={previousImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102E35] shadow-md transition hover:scale-110 hover:bg-[#D6BA78] md:left-5 md:h-11 md:w-11"
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102E35] shadow-md transition hover:scale-110 hover:bg-[#D6BA78] md:right-5 md:h-11 md:w-11"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </motion.div>

            {/* CAPTION */}

            <div className="mt-3 flex items-center justify-between border-b border-[#102E35]/10 pb-4">
              <p className="text-[10px] uppercase tracking-[0.15em] text-[#102E35]/40">
                {isHouse
                  ? "A closer look at your next place"
                  : "A closer look at your next ride"}
              </p>

              <p className="text-xs text-[#102E35]/40">
                TANA. / {String(listing.id).padStart(2, "0")}
              </p>
            </div>

            {/* THUMBNAILS */}

            {photos.length > 1 && (
              <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
                {photos.map((photo, index) => (
                  <button
                    key={`${index}-${photo}`}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={`View photo ${index + 1}`}
                    aria-pressed={safeActiveImage === index}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition md:h-20 md:w-28 ${
                      safeActiveImage === index
                        ? "border-[#C5A45F]"
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`${listing.title} thumbnail ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* ===================================== */}
            {/* DETAILS */}
            {/* ===================================== */}

            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-12"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                  02 / The essentials
                </span>

                <span className="h-px flex-1 bg-[#102E35]/10" />
              </div>

              <h2 className="mb-6 font-serif text-3xl tracking-tight md:text-4xl">
                The details
                <span className="text-[#C5A45F]">.</span>
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {overview.map((item) => {
                  const OverviewIcon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#102E35]/10 bg-white/60 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#C5A45F]/60 hover:bg-white"
                    >
                      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#EAE7DE]">
                        <OverviewIcon
                          size={20}
                          strokeWidth={1.5}
                          className="text-[#1D5C63]"
                        />
                      </div>

                      <p className="text-[10px] uppercase tracking-wider text-[#102E35]/45">
                        {item.label}
                      </p>

                      <p className="mt-1 text-base font-semibold">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* DESCRIPTION */}

            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-10 border-t border-[#102E35]/10 pt-8"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                  03 / About this listing
                </span>

                <span className="h-px flex-1 bg-[#102E35]/10" />
              </div>

              <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
                {isHouse ? "About this place." : "About this ride."}
              </h2>

              <p className="mt-5 whitespace-pre-line text-base font-medium leading-7 text-[#102E35]">
                {listing.description || listing.details}
              </p>

              <p className="mt-4 text-sm leading-7 text-[#102E35]/55">
                Explore this {listing.category.toLowerCase()} available for{" "}
                {listing.type.toLowerCase()} in {listing.location}. Contact the
                seller directly to confirm its condition, availability and final
                price.
              </p>
            </motion.section>

            {/* EDITORIAL QUOTE */}

            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative mt-10 overflow-hidden rounded-[22px] bg-[#EAE7DE] p-6 md:p-9"
            >
              <span className="absolute -right-2 -top-8 font-serif text-[150px] leading-none text-[#C5A45F]/15">
                “
              </span>

              <div className="relative">
                <span className="mb-4 block h-px w-9 bg-[#C5A45F]" />

                <p className="max-w-xl font-serif text-2xl italic leading-tight md:text-4xl">
                  {isHouse
                    ? "A new address. A new chapter. A place to call your own."
                    : "A new road. A new adventure. A journey of your own."}
                </p>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B6B31]">
                  The TANA philosophy
                </p>
              </div>
            </motion.section>

            {/* SAFETY */}

            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-6 flex gap-3 rounded-2xl border border-[#D6BA78]/30 bg-[#F1EDE2] p-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D6BA78]/25">
                <ShieldCheck
                  size={22}
                  strokeWidth={1.5}
                  className="text-[#8B6B31]"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold">Stay safe with TANA.</h3>

                <p className="mt-1 text-xs leading-6 text-[#102E35]/60 md:text-sm">
                  Always verify the listing, confirm ownership and meet the
                  seller safely. Avoid sending advance payments before
                  confirming the property or vehicle.
                </p>
              </div>
            </motion.section>
          </div>

          {/* ===================================== */}
          {/* NEW SELLER CARD */}
          {/* ===================================== */}

          <aside className="lg:sticky lg:top-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.15,
              }}
              className="overflow-hidden rounded-3xl bg-[#102E35] text-white shadow-xl shadow-[#102E35]/10"
            >
              <div className="p-6 md:p-7">
                {/* PRICE */}

                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-white/45">
                    Listed price
                  </span>

                  <span className="rounded-full border border-[#D6BA78]/30 px-2.5 py-1 text-[10px] text-[#D6BA78]">
                    For {listing.type}
                  </span>
                </div>

                <h2 className="wrap-break-word text-2xl font-semibold tracking-tight text-[#F8F7F3] md:text-3xl">
                  {listing.priceLabel}
                </h2>

                <p className="mt-2 text-xs leading-5 text-white/40">
                  Confirm the final price directly with the seller.
                </p>

                <div className="my-6 h-px bg-white/10" />

                {/* SELLER */}

                <p className="mb-4 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Seller information
                </p>

                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D6BA78] font-serif text-xl text-[#102E35]">
                    {sellerName.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-semibold text-[#F8F7F3]">
                      {sellerName}
                    </h3>

                    <p className="mt-1 text-xs text-white/45">
                      {phoneAvailable ? rawPhone : "Contact unavailable"}
                    </p>
                  </div>
                </div>

                {/* CONTACT BUTTONS */}

                <div className="mt-6 space-y-2.5">
                  {phoneAvailable ? (
                    <>
                      <a
                        href={`tel:+${normalizedPhone}`}
                        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#D6BA78] py-3.5 text-sm font-semibold text-[#102E35] transition hover:bg-[#E8D4A4]"
                      >
                        <Phone size={17} />
                        Call Seller
                        <ArrowUpRight
                          size={15}
                          className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </a>

                      <a
                        href={`https://wa.me/${normalizedPhone}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 py-3.5 text-sm font-medium text-white transition hover:border-[#D6BA78] hover:text-[#D6BA78]"
                      >
                        <MessageCircle size={17} />
                        Message on WhatsApp
                      </a>
                    </>
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-xs leading-5 text-white/55">
                      Seller contact details are not available for this listing.
                    </div>
                  )}
                </div>

                {/* SAFETY */}

                <div className="mt-5 flex items-start gap-2">
                  <ShieldCheck size={16} className="shrink-0 text-[#D6BA78]" />

                  <p className="text-[11px] leading-5 text-white/40">
                    Verify availability and ownership before making any payment.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 px-6 py-4">
                <p className="text-center font-serif text-base italic text-[#D6BA78]">
                  Made for Bahir Dar.
                </p>
              </div>
            </motion.div>
          </aside>
        </div>

        {/* ===================================== */}
        {/* RELATED LISTINGS */}
        {/* ===================================== */}

        {relatedListings.length > 0 && (
          <section className="mt-16 border-t border-[#102E35]/10 pt-10">
            <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#C5A45F]" />

                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                    Continue exploring
                  </p>
                </div>

                <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
                  You may also like
                  <span className="text-[#C5A45F]">.</span>
                </h2>
              </div>

              <Link
                to="/#listings"
                className="group flex items-center gap-2 text-xs font-semibold text-[#1D5C63] transition hover:text-[#102E35]"
              >
                Explore all listings
                <ArrowRight
                  size={17}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {relatedListings.map((item) => (
                <Link
                  key={item.id}
                  to={`/listing/${item.id}`}
                  className="group overflow-hidden rounded-[20px] border border-[#102E35]/10 bg-white/60 transition duration-500 hover:-translate-y-1.5 hover:border-[#C5A45F]/60 hover:bg-white hover:shadow-lg"
                >
                  <div className="relative h-44 overflow-hidden bg-[#EAE7DE] md:h-48">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

                    <div className="absolute left-3 top-3 rounded-full bg-[#F8F7F3] px-2.5 py-1 text-[10px] font-semibold text-[#102E35]">
                      For {item.type}
                    </div>

                    <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#102E35] shadow-md transition group-hover:-rotate-45 group-hover:bg-[#D6BA78]">
                      <ArrowRight size={17} />
                    </div>
                  </div>

                  <div className="p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1D5C63]">
                      {item.category}
                    </p>

                    <h3 className="mt-2 font-serif text-xl text-[#102E35]">
                      {item.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#102E35]/45">
                      <MapPin size={14} />

                      {item.location}
                    </p>

                    <div className="my-3 h-px bg-[#102E35]/10" />

                    <p className="text-base font-semibold text-[#102E35]">
                      {item.priceLabel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ===================================== */}
        {/* COMPACT EDITORIAL ENDING */}
        {/* ===================================== */}

        <section className="relative mt-16 overflow-hidden rounded-3xl bg-[#EAE7DE] px-5 py-12 text-center md:px-8 md:py-16">
          <span className="absolute -left-5 -top-12 font-serif text-[180px] leading-none text-[#C5A45F]/10">
            T.
          </span>

          <div className="relative">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
              Rooted in Bahir Dar
            </p>

            <h2 className="mx-auto max-w-2xl font-serif text-3xl leading-tight tracking-tight text-[#102E35] md:text-5xl">
              Good things begin with the right place
              <span className="text-[#C5A45F]">.</span>
            </h2>

            <p className="mx-auto mt-4 max-w-md text-xs leading-6 text-[#102E35]/55 md:text-sm">
              Discover more places to live, journeys to take, and opportunities
              waiting for you in Bahir Dar.
            </p>

            <Link
              to="/"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#102E35] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#1D5C63]"
            >
              Continue discovering
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>

        {/* ===================================== */}
        {/* MINIMAL FOOTER */}
        {/* ===================================== */}

        <footer className="mt-12 border-t border-[#102E35]/10 py-6">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <Link
                to="/"
                className="text-xl font-bold tracking-tight text-[#102E35]"
              >
                TANA
                <span className="text-[#C5A45F]">.</span>
              </Link>

              <p className="mt-1 font-serif text-xs italic text-[#8B6B31]">
                Good things begin here.
              </p>
            </div>

            <p className="text-[11px] text-[#102E35]/40">
              © {new Date().getFullYear()} TANA. All rights reserved.
            </p>

            <Link
              to="/"
              className="group flex items-center gap-1.5 text-xs font-medium text-[#102E35]/60 transition hover:text-[#102E35]"
            >
              Back to Home
              <ArrowRight
                size={15}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
