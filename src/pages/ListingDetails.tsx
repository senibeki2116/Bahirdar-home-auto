import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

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
  CarFront,
  ShieldCheck,
  CalendarDays,
  Check,
  ChevronRight,
  ChevronLeft,
  ImageOff,
  Camera,
  X,
  Grid3X3,
} from "lucide-react";

import { getListings } from "../data/listings";

export default function ListingDetails() {
  const { id } = useParams<{ id: string }>();

  const listings = getListings();

  const listing = listings.find((item) => String(item.id) === id);

  // ==========================================
  // STATES
  // ==========================================

  const [savedIds, setSavedIds] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("tana-saved") || "[]");
    } catch {
      return [];
    }
  });

  const [copied, setCopied] = useState(false);

  const [activeImage, setActiveImage] = useState(0);

  const [imageError, setImageError] = useState(false);

  const [galleryOpen, setGalleryOpen] = useState(false);

  // ==========================================
  // RESET PAGE
  // ==========================================

  useEffect(() => {
    setActiveImage(0);
    setImageError(false);
    setGalleryOpen(false);

    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    localStorage.setItem("tana-saved", JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    if (!galleryOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setGalleryOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryOpen]);

  // ==========================================
  // SHARE
  // ==========================================

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      window.prompt("Copy this listing link:", window.location.href);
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
            <Home size={35} strokeWidth={1.5} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#1D5C63]">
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
  // LISTING INFORMATION
  // ==========================================

  const isHouse = listing.category === "House";

  const ListingIcon = isHouse ? Home : CarFront;

  const saved = savedIds.includes(listing.id);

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

  // ==========================================
  // FAVORITES
  // ==========================================

  const toggleFavorite = () => {
    setSavedIds((current) =>
      current.includes(listing.id)
        ? current.filter((savedId) => savedId !== listing.id)
        : [...current, listing.id],
    );
  };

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
      label: "Listing type",
      value: `For ${listing.type}`,
    },
    {
      icon: MapPin,
      label: "Location",
      value: listing.location,
    },
  ];

  // ==========================================
  // MAIN PAGE
  // ==========================================

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#102E35]">
      {/* ===================================== */}
      {/* DARK TEAL NAVBAR */}
      {/* ===================================== */}

      <nav
        id="tana-details-navbar"
        style={{
          backgroundColor: "#102E35",
          backgroundImage: "none",
        }}
        className="sticky top-0 z-30 w-full border-b border-white/10 text-white shadow-md"
      >
        <div className="mx-auto flex h-22 max-w-360 items-center justify-between px-5 md:px-12 lg:px-16">
          {/* LOGO */}

          <Link
            to="/"
            className="text-3xl font-bold tracking-tight text-white!"
          >
            TANA
            <span className="text-[#D6BA78]">.</span>
          </Link>

          {/* NAVIGATION */}

          <div className="flex items-center gap-5 md:gap-8">
            <Link
              to="/#listings"
              className="hidden text-sm font-medium text-white/65! transition duration-300 hover:text-[#D6BA78]! md:block"
            >
              Discover
            </Link>

            <Link
              to="/"
              className="group flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white! transition duration-300 hover:border-[#D6BA78] hover:bg-[#D6BA78] hover:text-[#102E35]!"
            >
              <ArrowLeft
                size={16}
                className="transition duration-300 group-hover:-translate-x-1"
              />

              <span className="hidden sm:block">Back to Home</span>

              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ===================================== */}
      {/* LIGHT CREAM PAGE CONTAINER */}
      {/* ===================================== */}

      <div className="mx-auto max-w-360 px-5 pb-8 pt-6 md:px-12 lg:px-16">
        {/* BREADCRUMB */}

        <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#102E35]/45 md:text-sm">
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
        {/* LISTING HEADING */}
        {/* ===================================== */}

        <motion.section
          key={`heading-${listing.id}`}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAE7DE] px-3 py-1.5 text-xs font-medium text-[#102E35]">
                <ListingIcon size={15} />

                {listing.category}
              </span>

              <span className="rounded-full bg-[#D6BA78]/35 px-3 py-1.5 text-xs font-semibold text-[#8B6B31]">
                For {listing.type}
              </span>

              <span className="ml-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#102E35]/40">
                Bahir Dar / Ethiopia
              </span>
            </div>

            <h1 className="font-serif text-4xl leading-[1.05] tracking-tight text-[#102E35] sm:text-5xl md:text-6xl">
              {listing.title}

              <span className="text-[#C5A45F]">.</span>
            </h1>

            <div className="mt-4 flex items-center gap-2 text-sm text-[#102E35]/55">
              <MapPin size={18} className="text-[#C5A45F]" />
              {listing.location}, Ethiopia
            </div>
          </div>

          {/* ACTIONS */}

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={toggleFavorite}
              aria-label={saved ? "Remove from favorites" : "Save listing"}
              aria-pressed={saved}
              className="group flex h-12 items-center gap-2 rounded-full border border-[#102E35]/15 px-4 text-sm font-medium transition hover:border-[#C5A45F] hover:bg-white"
            >
              <Heart
                size={19}
                className={
                  saved
                    ? "fill-[#C5A45F] text-[#C5A45F]"
                    : "transition group-hover:text-[#C5A45F]"
                }
              />

              {saved ? "Saved" : "Save"}
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="flex h-12 items-center gap-2 rounded-full border border-[#102E35]/15 px-4 text-sm font-medium transition hover:border-[#C5A45F] hover:bg-white"
            >
              {copied ? <Check size={19} /> : <Share2 size={19} />}

              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </motion.section>

        {/* ===================================== */}
        {/* PREMIUM IMAGE GALLERY */}
        {/* ===================================== */}

        <motion.section
          key={`gallery-${listing.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="relative"
        >
          <div
            className={`grid gap-2 overflow-hidden rounded-3xl md:rounded-4xl ${
              photos.length > 1 ? "md:grid-cols-[2fr_1fr]" : "grid-cols-1"
            }`}
          >
            {/* MAIN PHOTO */}

            <button
              type="button"
              disabled={!selectedImage}
              onClick={() => setGalleryOpen(true)}
              className={`group relative h-80 overflow-hidden bg-[#EAE7DE] text-left sm:h-100 ${
                photos.length > 1 ? "md:h-130" : "md:h-135"
              }`}
            >
              {selectedImage && !imageError ? (
                <img
                  src={selectedImage}
                  alt={listing.title}
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-[#102E35]/35">
                  <ImageOff size={55} strokeWidth={1.2} />

                  <p className="text-sm">Listing image unavailable</p>
                </div>
              )}

              <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-medium text-[#102E35] backdrop-blur-md md:bottom-7 md:left-7">
                <MapPin size={15} className="text-[#8B6B31]" />

                {listing.location}
              </div>

              {photos.length > 0 && (
                <div className="absolute right-5 top-5 rounded-full bg-[#102E35]/80 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                  01 / {String(photos.length).padStart(2, "0")}
                </div>
              )}
            </button>

            {/* SIDE PHOTOS */}

            {photos.length > 1 && (
              <div className="grid grid-cols-2 gap-2 md:grid-cols-1 md:grid-rows-2">
                {photos.slice(1, 3).map((photo, index) => (
                  <button
                    key={`${photo}-${index}`}
                    type="button"
                    onClick={() => {
                      selectImage(index + 1);
                      setGalleryOpen(true);
                    }}
                    className="group relative h-37.5 overflow-hidden bg-[#EAE7DE] sm:h-50 md:h-full"
                  >
                    <img
                      src={photo}
                      alt={`${listing.title} photo ${index + 2}`}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    {index === 1 && photos.length > 3 && (
                      <div className="absolute inset-0 flex items-center justify-center bg-[#102E35]/45 text-white backdrop-blur-[2px]">
                        <div className="text-center">
                          <p className="text-3xl font-semibold">
                            +{photos.length - 3}
                          </p>

                          <p className="mt-1 text-xs uppercase tracking-widest">
                            More photos
                          </p>
                        </div>
                      </div>
                    )}
                  </button>
                ))}

                {photos.length === 2 && (
                  <button
                    type="button"
                    onClick={() => {
                      selectImage(0);
                      setGalleryOpen(true);
                    }}
                    className="flex h-37.5 flex-col items-center justify-center gap-3 bg-[#EAE7DE] text-[#102E35] transition hover:bg-[#D6BA78]/30 sm:h-50 md:h-full"
                  >
                    <Camera
                      size={32}
                      strokeWidth={1.4}
                      className="text-[#8B6B31]"
                    />

                    <span className="text-sm font-medium">View gallery</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* GALLERY BUTTON */}

          {photos.length > 0 && (
            <button
              type="button"
              onClick={() => {
                selectImage(0);
                setGalleryOpen(true);
              }}
              className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-semibold text-[#102E35] shadow-lg transition hover:-translate-y-1 hover:bg-[#D6BA78] md:bottom-7 md:right-7"
            >
              <Grid3X3 size={17} />
              Show all photos
            </button>
          )}
        </motion.section>

        {/* PHOTO CAPTION */}

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="font-serif text-lg italic text-[#102E35]/60">
            {isHouse
              ? "Good things begin at home."
              : "Good things begin on the road."}
          </p>

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8B6B31]">
            TANA. / Bahir Dar
          </p>
        </div>

        {/* ===================================== */}
        {/* DETAILS + SELLER */}
        {/* ===================================== */}

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
          {/* LEFT SIDE */}

          <div className="min-w-0">
            {/* OVERVIEW */}

            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="h-px w-8 bg-[#C5A45F]" />

                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                  The essentials
                </p>
              </div>

              <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
                {isHouse ? "Make yourself at home" : "Meet your next ride"}

                <span className="text-[#C5A45F]">.</span>
              </h2>

              <p className="mt-3 text-sm text-[#102E35]/50">
                Everything you need to know about this listing.
              </p>

              {/* OVERVIEW CARDS */}

              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {overview.map((item) => {
                  const OverviewIcon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="group rounded-2xl border border-[#102E35]/10 bg-white/50 p-5 transition duration-300 hover:-translate-y-1 hover:border-[#C5A45F]/50 hover:bg-white"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAE7DE] transition group-hover:bg-[#D6BA78]/30">
                        <OverviewIcon
                          size={22}
                          strokeWidth={1.6}
                          className="text-[#1D5C63]"
                        />
                      </div>

                      <p className="text-xs text-[#102E35]/45">{item.label}</p>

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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-10 border-t border-[#102E35]/10 pt-8"
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                About the listing
              </p>

              <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
                {isHouse ? "About this place" : "About this ride"}

                <span className="text-[#C5A45F]">.</span>
              </h2>

              <p className="mt-5 whitespace-pre-line text-base font-medium leading-8 text-[#102E35]">
                {listing.description || listing.details}
              </p>

              <p className="mt-4 text-sm leading-7 text-[#102E35]/55">
                Discover this {listing.category.toLowerCase()} available for{" "}
                {listing.type.toLowerCase()} in {listing.location}. Contact the
                seller directly to confirm its condition, availability and final
                price.
              </p>
            </motion.section>

            {/* EDITORIAL BANNER */}

            <motion.section
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mt-10 overflow-hidden rounded-3xl bg-[#102E35] p-7 text-white md:p-9"
            >
              <span className="absolute -right-3 -top-12 font-serif text-[180px] leading-none text-[#D6BA78]/10">
                T.
              </span>

              <div className="relative">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D6BA78]">
                  Rooted in Bahir Dar
                </p>

                <p className="max-w-lg font-serif text-2xl italic leading-snug md:text-3xl">
                  {isHouse
                    ? "A new address. A new chapter. A place to call your own."
                    : "A new road. A new adventure. A journey of your own."}
                </p>

                <p className="mt-4 text-xs text-white/40">
                  The TANA philosophy.
                </p>
              </div>
            </motion.section>

            {/* SAFETY */}

            <div className="mt-6 flex gap-4 rounded-2xl border border-[#D6BA78]/30 bg-[#F1EDE2] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D6BA78]/25">
                <ShieldCheck
                  size={23}
                  strokeWidth={1.5}
                  className="text-[#8B6B31]"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold">Stay safe with TANA.</h3>

                <p className="mt-1 text-xs leading-6 text-[#102E35]/60">
                  Verify the listing and ownership before making payments. Avoid
                  sending advance payments before confirming the property or
                  vehicle.
                </p>
              </div>
            </div>
          </div>

          {/* ===================================== */}
          {/* PREMIUM SELLER CARD */}
          {/* ===================================== */}

          <aside className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
              }}
              className="rounded-[28px] border border-[#102E35]/10 bg-white p-6 shadow-[0_15px_60px_rgba(16,46,53,0.06)] md:p-8 lg:sticky lg:top-24"
            >
              {/* PRICE */}

              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#102E35]/45">
                  Listed price
                </p>

                <span className="rounded-full bg-[#EAE7DE] px-3 py-1 text-xs font-medium text-[#8B6B31]">
                  For {listing.type}
                </span>
              </div>

              <h2 className="mt-3 wrap-break-word text-3xl font-semibold tracking-tight text-[#102E35] md:text-4xl">
                {listing.priceLabel}
              </h2>

              <p className="mt-2 text-xs leading-5 text-[#102E35]/45">
                Final price is subject to confirmation with the seller.
              </p>

              <div className="my-7 h-px bg-[#102E35]/10" />

              {/* SELLER INFORMATION */}

              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                Listed by
              </p>

              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#102E35] font-serif text-xl text-[#D6BA78]">
                  {sellerName.charAt(0).toUpperCase()}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">
                    {sellerName}
                  </h3>

                  <p className="mt-1 text-xs text-[#102E35]/45">
                    {phoneAvailable ? rawPhone : "Contact unavailable"}
                  </p>
                </div>
              </div>

              {/* CONTACT BUTTONS */}

              <div className="mt-7 space-y-3">
                {phoneAvailable ? (
                  <>
                    <a
                      href={`tel:+${normalizedPhone}`}
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#102E35] px-4 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-[#1D5C63]"
                    >
                      <Phone size={18} />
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
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#102E35]/15 px-4 py-3.5 text-sm font-medium text-[#102E35] transition hover:border-[#C5A45F] hover:bg-[#D6BA78]/15"
                    >
                      <MessageCircle size={18} />
                      Message on WhatsApp
                    </a>
                  </>
                ) : (
                  <div className="rounded-xl bg-[#F8F7F3] p-4 text-center text-sm leading-6 text-[#102E35]/50">
                    Seller contact details are not available for this listing.
                  </div>
                )}
              </div>

              {/* LOCATION */}

              <div className="mt-6 flex items-center gap-2 text-xs text-[#102E35]/45">
                <MapPin size={16} className="text-[#C5A45F]" />
                {listing.location}, Ethiopia
              </div>

              {/* SMALL BRAND */}

              <div className="mt-6 border-t border-[#102E35]/10 pt-5">
                <p className="text-center font-serif text-sm italic text-[#8B6B31]">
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
          <section className="mt-20 border-t border-[#102E35]/10 pt-12">
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <span className="h-px w-8 bg-[#C5A45F]" />

                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                    Continue exploring
                  </p>
                </div>

                <h2 className="font-serif text-4xl tracking-tight md:text-5xl">
                  More to discover
                  <span className="text-[#C5A45F]">.</span>
                </h2>
              </div>

              <Link
                to="/#listings"
                className="group flex items-center gap-2 text-sm font-semibold text-[#1D5C63] transition hover:text-[#102E35]"
              >
                Explore all listings
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {relatedListings.map((item) => (
                <Link
                  key={item.id}
                  to={`/listing/${item.id}`}
                  className="group overflow-hidden rounded-3xl border border-[#102E35]/10 bg-white/60 transition duration-500 hover:-translate-y-2 hover:border-[#C5A45F]/50 hover:bg-white hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden bg-[#EAE7DE]">
                    <img
                      src={item.image || item.images?.[0] || ""}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent" />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#102E35]">
                      For {item.type}
                    </span>

                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#102E35] shadow-lg transition duration-300 group-hover:-rotate-45 group-hover:bg-[#D6BA78]">
                      <ArrowRight size={19} />
                    </div>
                  </div>

                  <div className="p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
                      {item.category}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl text-[#102E35]">
                      {item.title}
                    </h3>

                    <p className="mt-2 flex items-center gap-2 text-sm text-[#102E35]/45">
                      <MapPin size={15} />

                      {item.location}
                    </p>

                    <div className="my-4 h-px bg-[#102E35]/10" />

                    <p className="text-lg font-semibold text-[#102E35]">
                      {item.priceLabel}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ===================================== */}
      {/* DARK TEAL FULL-WIDTH FOOTER */}
      {/* ===================================== */}

      <footer
        id="tana-details-footer"
        style={{
          backgroundColor: "#102E35",
          backgroundImage: "none",
        }}
        className="mt-16 w-full border-t border-white/10 px-5 py-10 text-white md:px-12 lg:px-16"
      >
        <div className="mx-auto flex max-w-328 flex-col items-center justify-between gap-6 md:flex-row">
          {/* LOGO */}

          <Link
            to="/"
            className="text-3xl font-bold tracking-tight text-white!"
          >
            TANA
            <span className="text-[#D6BA78]">.</span>
          </Link>

          {/* COPYRIGHT */}

          <p className="text-center text-sm text-white/55">
            © {new Date().getFullYear()} TANA. Made for Bahir Dar.
          </p>

          {/* BACK TO HOME */}

          <Link
            to="/"
            className="group flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white! transition duration-300 hover:border-[#D6BA78] hover:bg-[#D6BA78] hover:text-[#102E35]!"
          >
            Back to Home
            <ArrowRight
              size={16}
              className="transition duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </footer>

      {/* ===================================== */}
      {/* FULLSCREEN GALLERY */}
      {/* ===================================== */}

      <AnimatePresence>
        {galleryOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#102E35]/95 p-4 backdrop-blur-xl md:p-8"
          >
            {/* GALLERY HEADER */}

            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D6BA78]">
                  TANA / Gallery
                </p>

                <h2 className="mt-1 text-sm font-medium text-white md:text-lg">
                  {listing.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setGalleryOpen(false)}
                aria-label="Close gallery"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white hover:text-[#102E35]"
              >
                <X size={23} />
              </button>
            </div>

            {/* ACTIVE IMAGE */}

            <div className="relative flex min-h-0 flex-1 items-center justify-center py-5 md:py-8">
              {selectedImage && !imageError ? (
                <motion.img
                  key={selectedImage}
                  initial={{
                    opacity: 0,
                    scale: 0.98,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  transition={{ duration: 0.3 }}
                  src={selectedImage}
                  alt={`${listing.title} photo ${safeActiveImage + 1}`}
                  onError={() => setImageError(true)}
                  className="max-h-full max-w-full rounded-xl object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-3 text-white/50">
                  <ImageOff size={60} strokeWidth={1.2} />
                  Image unavailable
                </div>
              )}

              {/* PREVIOUS */}

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={previousImage}
                  aria-label="Previous image"
                  className="absolute left-0 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#102E35] transition hover:bg-[#D6BA78] md:left-4 md:h-14 md:w-14"
                >
                  <ChevronLeft size={25} />
                </button>
              )}

              {/* NEXT */}

              {photos.length > 1 && (
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-0 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#102E35] transition hover:bg-[#D6BA78] md:right-4 md:h-14 md:w-14"
                >
                  <ChevronRight size={25} />
                </button>
              )}
            </div>

            {/* COUNTER */}

            <p className="mb-4 text-center text-xs tracking-[0.2em] text-white/60">
              {String(safeActiveImage + 1).padStart(2, "0")}

              {" / "}

              {String(photos.length).padStart(2, "0")}
            </p>

            {/* THUMBNAILS */}

            {photos.length > 1 && (
              <div className="flex justify-center gap-2 overflow-x-auto pb-2">
                {photos.map((photo, index) => (
                  <button
                    key={`${photo}-${index}`}
                    type="button"
                    onClick={() => selectImage(index)}
                    aria-label={`View photo ${index + 1}`}
                    aria-pressed={safeActiveImage === index}
                    className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition md:h-20 md:w-28 ${
                      safeActiveImage === index
                        ? "border-[#D6BA78]"
                        : "border-transparent opacity-40 hover:opacity-100"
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
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
