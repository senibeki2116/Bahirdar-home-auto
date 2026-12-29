import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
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
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAE7DE]">
            <Home size={35} strokeWidth={1.4} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-[#1D5C63]">
            TANA / Bahir Dar
          </p>

          <h1 className="font-serif text-5xl md:text-7xl">
            Listing not found
            <span className="text-[#C5A45F]">.</span>
          </h1>

          <p className="mt-5 text-[#102E35]/50">
            This property or vehicle is unavailable.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#102E35] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#1D5C63]"
          >
            <ArrowLeft size={18} />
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
  // PHONE NUMBER
  // ==========================================

  const rawPhone = listing.phone || "";

  let normalizedPhone = rawPhone.replace(/\D/g, "");

  if (normalizedPhone.startsWith("0")) {
    normalizedPhone = "251" + normalizedPhone.slice(1);
  } else if (
    normalizedPhone.length === 9 &&
    !normalizedPhone.startsWith("251")
  ) {
    normalizedPhone = "251" + normalizedPhone;
  }

  const phoneAvailable = /^251[79]\d{8}$/.test(normalizedPhone);

  const whatsappMessage = encodeURIComponent(
    `Hello ${sellerName}, I am interested in your TANA listing: ${listing.title}. Is it still available?`,
  );

  // ==========================================
  // RELATED LISTINGS
  // ==========================================

  const relatedListings = listings
    .filter(
      (item) => item.category === listing.category && item.id !== listing.id,
    )
    .slice(0, 3);

  // ==========================================
  // OVERVIEW
  // ==========================================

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
  // GALLERY FUNCTIONS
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
    });
  };

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <main className="min-h-screen overflow-hidden bg-[#F8F7F3] text-[#102E35]">
      {/* ===================================== */}
      {/* NAVBAR */}
      {/* ===================================== */}

      <nav className="relative z-20 border-b border-[#102E35]/10 bg-[#F8F7F3]">
        <div className="mx-auto flex h-20 max-w-360 items-center justify-between px-6 md:px-12 lg:px-16">
          <Link
            to="/"
            className="text-3xl font-bold tracking-tight text-[#102E35]"
          >
            TANA
            <span className="text-[#C5A45F]">.</span>
          </Link>

          <div className="flex items-center gap-5 md:gap-8">
            <Link
              to="/#listings"
              className="hidden text-sm font-medium text-[#102E35]/60 transition hover:text-[#1D5C63] md:block"
            >
              Discover
            </Link>

            <Link
              to="/"
              className="group flex items-center gap-2 rounded-full border border-[#102E35]/15 px-5 py-3 text-sm font-medium transition hover:bg-[#102E35] hover:text-white"
            >
              <ArrowLeft
                size={17}
                className="transition group-hover:-translate-x-1"
              />

              <span className="hidden sm:block">Back to Home</span>

              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ===================================== */}
      {/* PAGE CONTAINER */}
      {/* ===================================== */}

      <div className="mx-auto max-w-360 px-5 pb-10 pt-7 sm:px-8 md:px-12 lg:px-16">
        {/* BREADCRUMB */}

        <div className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[#102E35]/45 md:text-sm">
          <Link to="/" className="transition hover:text-[#102E35]">
            Home
          </Link>

          <ChevronRight size={15} />

          <Link to="/#listings" className="transition hover:text-[#102E35]">
            {isHouse ? "Properties" : "Vehicles"}
          </Link>

          <ChevronRight size={15} />

          <span className="font-medium text-[#102E35]">{listing.title}</span>
        </div>

        {/* ===================================== */}
        {/* PREMIUM CINEMATIC HERO */}
        {/* ===================================== */}

        <section
          key={`hero-${listing.id}`}
          className="relative isolate overflow-hidden rounded-[28px] bg-[#102E35] md:rounded-[36px]"
        >
          {/* FALLBACK IMAGE */}

          <img
            src="/images/bahirdar.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />

          {/* VIDEO BACKGROUND */}

          {!videoError && (
            <video
              autoPlay
              loop
              muted={muted}
              playsInline
              preload="auto"
              poster="/images/bahirdar.png"
              aria-label="Bahir Dar city background"
              onError={() => setVideoError(true)}
              className="absolute inset-0 h-full w-full object-cover object-center"
            >
              <source src="/video/bahirdar2.MOV" type="video/quicktime" />
            </video>
          )}

          {/* LIGHTER PREMIUM OVERLAYS */}

          <div className="pointer-events-none absolute inset-0 bg-[#102E35]/10" />

          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#102E35]/90 via-[#102E35]/55 to-[#102E35]/5" />

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#102E35]/85 via-transparent to-[#102E35]/20" />

          {/* HERO CONTENT */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: "easeOut",
            }}
            className="relative z-10 flex min-h-142.5 flex-col justify-between p-6 sm:p-9 md:min-h-155 md:p-12 lg:min-h-162.5 lg:p-16"
          >
            {/* TOP ROW */}

            <div className="flex items-center justify-between gap-4">
              <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/15 px-4 py-2.5 backdrop-blur-md">
                <Sparkles size={15} className="text-[#D6BA78]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white md:text-xs">
                  Discover Bahir Dar
                </span>
              </div>

              <span className="hidden text-xs font-medium uppercase tracking-[0.25em] text-white/70 sm:block">
                Ethiopia / TANA
              </span>
            </div>

            {/* CENTER CONTENT */}

            <div className="max-w-3xl py-14 md:py-16">
              {/* BADGES */}

              <div className="mb-7 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                  <ListingIcon size={15} />
                  {listing.category}
                </span>

                <span className="rounded-full bg-[#D6BA78] px-4 py-2 text-xs font-semibold text-[#102E35]">
                  For {listing.type}
                </span>
              </div>

              {/* INTRO */}

              <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-white/70 md:text-sm">
                {isHouse
                  ? "Find somewhere to belong."
                  : "Find freedom on the road."}
              </p>

              {/* TITLE */}

              <h1 className="max-w-3xl font-serif text-5xl leading-[1.02] tracking-[-0.04em] text-[#F8F7F3] sm:text-6xl md:text-7xl lg:text-[84px]">
                {listing.title}
                <span className="text-[#D6BA78]">.</span>
              </h1>

              {/* LOCATION */}

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md">
                  <MapPin
                    size={22}
                    strokeWidth={1.6}
                    className="text-[#D6BA78]"
                  />
                </div>

                <div>
                  <p className="text-base font-medium text-white">
                    {listing.location}
                  </p>

                  <p className="mt-1 text-xs text-white/60">Ethiopia</p>
                </div>
              </div>
            </div>

            {/* BOTTOM FLOATING INFORMATION */}

            <div className="flex flex-col gap-5 border-t border-white/20 pt-6 lg:flex-row lg:items-center lg:justify-between">
              {/* PRICE */}

              <div>
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">
                  Listed price
                </p>

                <p className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  {listing.priceLabel}
                </p>
              </div>

              {/* ACTIONS */}

              <div className="flex flex-wrap items-center gap-3">
                {/* FAVORITE */}

                <button
                  type="button"
                  onClick={() =>
                    setSavedIds((current) =>
                      current.includes(listing.id)
                        ? current.filter((savedId) => savedId !== listing.id)
                        : [...current, listing.id],
                    )
                  }
                  aria-label={saved ? "Remove from favorites" : "Save listing"}
                  aria-pressed={saved}
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#102E35]"
                >
                  <Heart
                    size={21}
                    className={saved ? "fill-[#D6BA78] text-[#D6BA78]" : ""}
                  />
                </button>

                {/* SHARE */}

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 text-sm font-medium text-white backdrop-blur-md transition duration-300 hover:bg-white hover:text-[#102E35]"
                >
                  {copiedId === id ? <Check size={19} /> : <Share2 size={19} />}

                  {copiedId === id ? "Copied!" : "Share"}
                </button>

                {/* MUTE VIDEO */}

                {!videoError && (
                  <button
                    type="button"
                    onClick={() => setMuted((current) => !current)}
                    aria-label={muted ? "Unmute video" : "Mute video"}
                    aria-pressed={!muted}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-[#102E35]"
                  >
                    {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                  </button>
                )}

                {/* VIEW PHOTOS */}

                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="group flex h-12 items-center gap-3 rounded-full bg-[#D6BA78] px-5 text-sm font-semibold text-[#102E35] transition duration-300 hover:-translate-y-1 hover:bg-[#E8D4A4]"
                >
                  <Camera size={19} />
                  View photos
                  <ArrowDown
                    size={17}
                    className="transition group-hover:translate-y-1"
                  />
                </button>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ===================================== */}
        {/* EDITORIAL INTRO */}
        {/* ===================================== */}

        <div className="mt-8 flex flex-col justify-between gap-3 px-1 md:flex-row md:items-center">
          <p className="font-serif text-2xl italic text-[#102E35] md:text-3xl">
            {isHouse ? "Good things begin here." : "The road is yours."}
          </p>

          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#8B6B31]">
            TANA. / Made for Bahir Dar
          </p>
        </div>

        {/* ===================================== */}
        {/* GALLERY INTRO */}
        {/* ===================================== */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 mt-20 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C5A45F]" />

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
                01 / Through the lens
              </p>
            </div>

            <h2 className="font-serif text-4xl tracking-tight md:text-6xl">
              {isHouse ? "Picture yourself here" : "Meet your next ride"}
              <span className="text-[#C5A45F]">.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 text-[#102E35]/50">
            <Camera size={18} className="text-[#C5A45F]" />

            <p className="text-xs uppercase tracking-[0.2em]">
              {photos.length} {photos.length === 1 ? "Photo" : "Photos"}
            </p>
          </div>
        </motion.div>

        {/* ===================================== */}
        {/* MAIN IMAGE GALLERY */}
        {/* ===================================== */}

        <motion.div
          id="listing-gallery"
          key={`gallery-${listing.id}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative h-87.5 scroll-mt-8 overflow-hidden rounded-[28px] bg-[#EAE7DE] md:h-137.5 lg:h-162.5"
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
            <div className="flex h-full flex-col items-center justify-center gap-4 text-[#102E35]/35">
              <ImageOff size={65} strokeWidth={1} />

              <p className="text-sm">Listing image unavailable</p>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/15 via-transparent to-black/10" />

          {/* PROPERTY LABEL */}

          <div className="absolute left-4 top-4 rounded-full bg-[#F8F7F3] px-4 py-2 text-[10px] font-semibold uppercase tracking-wider text-[#102E35] shadow-sm md:left-8 md:top-8 md:text-xs">
            {isHouse ? "Bahir Dar Property" : "Bahir Dar Vehicle"}
          </div>

          {/* COUNTER */}

          {photos.length > 0 && (
            <div className="absolute right-4 top-4 rounded-full bg-[#102E35]/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md md:right-8 md:top-8">
              {String(safeActiveImage + 1).padStart(2, "0")}

              {" / "}

              {String(photos.length).padStart(2, "0")}
            </div>
          )}

          {/* GALLERY ARROWS */}

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={previousImage}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102E35] shadow-lg transition hover:scale-110 hover:bg-[#D6BA78] md:left-8 md:h-14 md:w-14"
              >
                <ChevronLeft size={25} />
              </button>

              <button
                type="button"
                onClick={nextImage}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#102E35] shadow-lg transition hover:scale-110 hover:bg-[#D6BA78] md:right-8 md:h-14 md:w-14"
              >
                <ChevronRight size={25} />
              </button>
            </>
          )}
        </motion.div>

        {/* IMAGE CAPTION */}

        <div className="mt-4 flex items-center justify-between gap-4 border-b border-[#102E35]/10 pb-5">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#102E35]/40 md:text-xs">
            {isHouse
              ? "A closer look at your next place"
              : "A closer look at your next ride"}
          </p>

          <p className="shrink-0 text-xs text-[#102E35]/40">
            TANA. / {String(listing.id).padStart(2, "0")}
          </p>
        </div>

        {/* THUMBNAILS */}

        {photos.length > 1 && (
          <div className="mt-5 flex gap-3 overflow-x-auto pb-2">
            {photos.map((photo, index) => (
              <button
                key={`${index}-${photo}`}
                type="button"
                onClick={() => selectImage(index)}
                aria-label={`View photo ${index + 1}`}
                aria-pressed={safeActiveImage === index}
                className={`h-20 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition duration-300 md:h-24 md:w-36 ${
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
        {/* DETAILS + SELLER */}
        {/* ===================================== */}

        <div className="mt-20 grid gap-12 lg:grid-cols-3">
          {/* LEFT CONTENT */}

          <div className="space-y-12 lg:col-span-2">
            {/* OVERVIEW */}

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
                  02 / The essentials
                </span>

                <span className="h-px flex-1 bg-[#102E35]/10" />
              </div>

              <h2 className="mb-8 font-serif text-4xl tracking-tight md:text-5xl">
                The details
                <span className="text-[#C5A45F]">.</span>
              </h2>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {overview.map((item) => {
                  const OverviewIcon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-[#102E35]/10 bg-white/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#C5A45F]/60 hover:bg-white"
                    >
                      <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#EAE7DE]">
                        <OverviewIcon
                          size={23}
                          strokeWidth={1.5}
                          className="text-[#1D5C63]"
                        />
                      </div>

                      <p className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#102E35]/45">
                        {item.label}
                      </p>

                      <p className="mt-2 text-lg font-semibold">{item.value}</p>
                    </div>
                  );
                })}
              </div>
            </motion.section>

            {/* DESCRIPTION */}

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="border-t border-[#102E35]/10 pt-10"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
                  03 / About this listing
                </span>

                <span className="h-px flex-1 bg-[#102E35]/10" />
              </div>

              <h2 className="font-serif text-4xl leading-tight tracking-tight md:text-5xl">
                {isHouse ? "About this place." : "About this ride."}
              </h2>

              <p className="mt-7 whitespace-pre-line text-lg font-medium leading-8 text-[#102E35]">
                {listing.description || listing.details}
              </p>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#102E35]/55 md:text-base">
                Explore this {listing.category.toLowerCase()} available for{" "}
                {listing.type.toLowerCase()} in {listing.location}. Contact the
                seller directly to confirm its condition, availability and final
                price.
              </p>
            </motion.section>

            {/* EDITORIAL QUOTE */}

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-[28px] bg-[#EAE7DE] p-8 md:p-12"
            >
              <span className="absolute -right-2 -top-12 font-serif text-[220px] leading-none text-[#C5A45F]/15">
                “
              </span>

              <div className="relative">
                <span className="mb-6 block h-px w-12 bg-[#C5A45F]" />

                <p className="max-w-xl font-serif text-3xl italic leading-tight text-[#102E35] md:text-5xl">
                  {isHouse
                    ? "A new address. A new chapter. A place to call your own."
                    : "A new road. A new adventure. A journey of your own."}
                </p>

                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-[#8B6B31]">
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
              className="flex gap-4 rounded-2xl border border-[#D6BA78]/30 bg-[#F1EDE2] p-6 md:p-8"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D6BA78]/25">
                <ShieldCheck
                  size={25}
                  strokeWidth={1.5}
                  className="text-[#8B6B31]"
                />
              </div>

              <div>
                <h3 className="font-semibold">Stay safe with TANA.</h3>

                <p className="mt-2 text-sm leading-7 text-[#102E35]/60">
                  Always verify the listing, confirm ownership and meet the
                  seller safely. Avoid sending advance payments before
                  confirming the property or vehicle.
                </p>
              </div>
            </motion.section>
          </div>

          {/* ===================================== */}
          {/* SELLER CARD */}
          {/* ===================================== */}

          <aside>
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="overflow-hidden rounded-[28px] bg-[#102E35] text-white lg:sticky lg:top-6"
            >
              <div className="p-7 md:p-8">
                {/* PRICE LABEL */}

                <div className="mb-6 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/45">
                    The listed price
                  </span>

                  <span className="shrink-0 rounded-full border border-[#D6BA78]/30 px-3 py-1 text-xs text-[#D6BA78]">
                    For {listing.type}
                  </span>
                </div>

                {/* PRICE */}

                <h2 className="wrap-break-word text-3xl font-semibold tracking-tight text-[#F8F7F3] md:text-4xl">
                  {listing.priceLabel}
                </h2>

                <p className="mt-3 text-sm leading-6 text-white/40">
                  Confirm the final price directly with the seller.
                </p>

                <div className="my-8 h-px bg-white/10" />

                {/* SELLER */}

                <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Seller information
                </p>

                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#D6BA78] font-serif text-2xl text-[#102E35]">
                    {sellerName.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-[#F8F7F3]">
                      {sellerName}
                    </h3>

                    <p className="mt-1 text-sm text-white/45">
                      {phoneAvailable ? rawPhone : "Contact unavailable"}
                    </p>
                  </div>
                </div>

                {/* CONTACT */}

                <div className="mt-8 space-y-3">
                  {phoneAvailable ? (
                    <>
                      <a
                        href={`tel:+${normalizedPhone}`}
                        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#D6BA78] py-4 font-semibold text-[#102E35] transition duration-300 hover:bg-[#E8D4A4]"
                      >
                        <Phone size={19} />
                        Call Seller
                        <ArrowUpRight
                          size={16}
                          className="transition group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                      </a>

                      <a
                        href={`https://wa.me/${normalizedPhone}?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 py-4 font-medium text-white transition duration-300 hover:border-[#D6BA78] hover:text-[#D6BA78]"
                      >
                        <MessageCircle size={19} />
                        Message on WhatsApp
                      </a>
                    </>
                  ) : (
                    <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-sm leading-6 text-white/55">
                      Seller contact details are not available for this listing.
                    </div>
                  )}
                </div>

                {/* SAFETY REMINDER */}

                <div className="mt-6 flex items-start gap-2">
                  <ShieldCheck size={17} className="shrink-0 text-[#D6BA78]" />

                  <p className="text-xs leading-5 text-white/40">
                    Verify availability and ownership before making any payment.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 px-8 py-5">
                <p className="text-center font-serif text-lg italic text-[#D6BA78]">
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
          <section className="mt-24 border-t border-[#102E35]/10 pt-14">
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="h-px w-10 bg-[#C5A45F]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
                    Continue exploring
                  </p>
                </div>

                <h2 className="font-serif text-5xl tracking-tight md:text-6xl">
                  You may also like
                  <span className="text-[#C5A45F]">.</span>
                </h2>
              </div>

              <Link
                to="/#listings"
                className="group flex items-center gap-2 text-sm font-semibold text-[#1D5C63] transition hover:text-[#102E35]"
              >
                Explore all listings
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {relatedListings.map((item) => (
                <Link
                  key={item.id}
                  to={`/listing/${item.id}`}
                  className="group overflow-hidden rounded-3xl border border-[#102E35]/10 bg-white/60 transition duration-500 hover:-translate-y-2 hover:border-[#C5A45F]/60 hover:bg-white hover:shadow-xl"
                >
                  <div className="relative h-60 overflow-hidden bg-[#EAE7DE]">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

                    <div className="absolute left-4 top-4 rounded-full bg-[#F8F7F3] px-3 py-1.5 text-xs font-semibold text-[#102E35]">
                      For {item.type}
                    </div>

                    <div className="absolute bottom-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#102E35] shadow-lg transition duration-300 group-hover:-rotate-45 group-hover:bg-[#D6BA78]">
                      <ArrowRight size={20} />
                    </div>
                  </div>

                  <div className="p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                      {item.category}
                    </p>

                    <h3 className="mt-3 font-serif text-2xl text-[#102E35]">
                      {item.title}
                    </h3>

                    <p className="mt-3 flex items-center gap-2 text-sm text-[#102E35]/45">
                      <MapPin size={15} />

                      {item.location}
                    </p>

                    <div className="my-5 h-px bg-[#102E35]/10" />

                    <p className="text-lg font-semibold text-[#102E35]">
                      {item.priceLabel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ===================================== */}
        {/* EDITORIAL ENDING */}
        {/* ===================================== */}

        <section className="relative mt-24 overflow-hidden rounded-4xl bg-[#EAE7DE] px-6 py-16 text-center md:px-12 md:py-24">
          <span className="absolute -left-10 -top-20 font-serif text-[300px] leading-none text-[#C5A45F]/10">
            T.
          </span>

          <div className="relative">
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#1D5C63]">
              Rooted in Bahir Dar
            </p>

            <h2 className="mx-auto max-w-3xl font-serif text-5xl leading-tight tracking-tight text-[#102E35] md:text-7xl">
              Good things begin with the right place
              <span className="text-[#C5A45F]">.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-[#102E35]/55 md:text-base">
              Discover more places to live, journeys to take, and opportunities
              waiting for you in Bahir Dar.
            </p>

            <Link
              to="/"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#102E35] px-7 py-4 text-sm font-medium text-white transition duration-300 hover:bg-[#1D5C63]"
            >
              Continue discovering
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </section>

        {/* ===================================== */}
        {/* FOOTER */}
        {/* ===================================== */}

        <footer className="mt-20 border-t border-[#102E35]/10 py-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <Link
                to="/"
                className="text-3xl font-bold tracking-tight text-[#102E35]"
              >
                TANA
                <span className="text-[#C5A45F]">.</span>
              </Link>

              <p className="mt-2 font-serif italic text-[#8B6B31]">
                Good things begin here.
              </p>
            </div>

            <p className="text-xs text-[#102E35]/40">
              © {new Date().getFullYear()} TANA. All rights reserved.
            </p>

            <Link
              to="/"
              className="group flex items-center gap-2 text-sm font-medium text-[#102E35]/60 transition hover:text-[#102E35]"
            >
              Back to Home
              <ArrowRight
                size={16}
                className="transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
}
