import { useEffect, useRef, useState } from "react";
import type { FormEvent, DragEvent } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  CarFront,
  Check,
  ChevronRight,
  CircleCheck,
  CloudUpload,
  Home,
  Image as ImageIcon,
  Info,
  MapPin,
  Plus,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  X,
} from "lucide-react";

import { getOwnerListings, updateOwnerListing } from "../data/listings";

import type { OwnerListing } from "../data/listings";

type Category = "House" | "Car";
type ListingType = "Sale" | "Rent";

const neighborhoods = [
  "Bahir Dar",
  "Belay Zeleke",
  "Ginbot 20",
  "Hidar 11",
  "Kebele 14",
  "Kebele 16",
  "Kebele 17",
  "Tis Abay",
  "Poly Campus",
  "Other",
];

const inputClass = `
  w-full rounded-2xl
  border border-[#102E35]/10
  bg-[#F8F7F3]
  px-5 py-4
  text-sm text-[#102E35]
  outline-none
  transition-all duration-300
  placeholder:text-[#102E35]/35
  focus:border-[#D6BA78]
  focus:bg-white
  focus:ring-4
  focus:ring-[#D6BA78]/15
`;

const labelClass = `
  mb-2.5 block
  text-sm font-semibold
  text-[#102E35]
`;

const sectionClass = `
  rounded-[28px]
  border border-[#102E35]/8
  bg-white
  p-6 md:p-8
  shadow-[0_12px_45px_rgba(16,46,53,0.035)]
`;

export default function EditListing() {
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();

  const fileRef = useRef<HTMLInputElement>(null);

  const [originalListing, setOriginalListing] = useState<OwnerListing | null>(
    null,
  );

  const [loading, setLoading] = useState(true);

  const [category, setCategory] = useState<Category>("House");

  const [type, setType] = useState<ListingType>("Sale");

  const [title, setTitle] = useState("");

  const [price, setPrice] = useState("");

  const [location, setLocation] = useState("Bahir Dar");

  const [description, setDescription] = useState("");

  const [details, setDetails] = useState("");

  const [ownerName, setOwnerName] = useState("");

  const [phone, setPhone] = useState("");

  const [images, setImages] = useState<string[]>([]);

  const [dragging, setDragging] = useState(false);

  const [error, setError] = useState("");

  const [saving, setSaving] = useState(false);

  const [saved, setSaved] = useState(false);

  const CategoryIcon = category === "House" ? Home : CarFront;

  // =========================================
  // LOAD EXISTING LISTING
  // =========================================

  useEffect(() => {
    window.scrollTo(0, 0);

    setLoading(true);

    setSaved(false);

    setError("");

    const listing = getOwnerListings().find((item) => String(item.id) === id);

    if (!listing) {
      setOriginalListing(null);
      setLoading(false);
      return;
    }

    setOriginalListing(listing);

    setCategory(listing.category);

    setType(listing.type);

    setTitle(listing.title);

    setPrice(String(listing.price));

    setLocation(listing.location);

    setDescription(listing.description || "");

    setDetails(listing.details || "");

    setOwnerName(listing.ownerName || "");

    setPhone(listing.phone || "");

    setImages(
      listing.images?.length
        ? listing.images
        : listing.image
          ? [listing.image]
          : [],
    );

    setLoading(false);
  }, [id]);

  // =========================================
  // FORM PROGRESS
  // =========================================

  const completedFields = [
    Boolean(title.trim()),
    Number(price) > 0,
    Boolean(location),
    Boolean(description.trim()),
    Boolean(ownerName.trim()),
    Boolean(phone.trim()),
    images.length > 0,
  ];

  const completedCount = completedFields.filter(Boolean).length;

  const progress = Math.round((completedCount / completedFields.length) * 100);

  const formattedPrice =
    price && Number(price) > 0
      ? `ETB ${Number(price).toLocaleString(
          "en-US",
        )}${type === "Rent" ? " / month" : ""}`
      : "ETB —";

  // =========================================
  // IMAGE UPLOAD
  // =========================================

  const addFiles = (files: FileList | File[]) => {
    const selected = Array.from(files);

    const valid = selected.filter(
      (file) => file.type.startsWith("image/") && file.size <= 3 * 1024 * 1024,
    );

    if (!valid.length) {
      setError("Choose image files smaller than 3 MB each.");

      return;
    }

    if (images.length + valid.length > 8) {
      setError("You can upload a maximum of 8 photos.");

      return;
    }

    Promise.all(
      valid.map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = () => resolve(String(reader.result));

            reader.onerror = reject;

            reader.readAsDataURL(file);
          }),
      ),
    )
      .then((newImages) => {
        setImages((current) => [...current, ...newImages]);

        setError("");
      })
      .catch(() => {
        setError("Could not read the selected images.");
      });
  };

  const removeImage = (index: number) => {
    setImages((current) => current.filter((_, i) => i !== index));
  };

  const makeCover = (index: number) => {
    setImages((current) => {
      const selected = current[index];

      if (!selected) return current;

      return [selected, ...current.filter((_, i) => i !== index)];
    });
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();

    setDragging(false);

    addFiles(event.dataTransfer.files);
  };

  // =========================================
  // SAVE CHANGES
  // =========================================

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");

    if (!originalListing) {
      setError("This listing is unavailable.");
      return;
    }

    if (!title.trim() || !description.trim()) {
      setError("Please complete the listing information.");

      return;
    }

    if (!images.length) {
      setError("Please keep at least one listing photo.");

      return;
    }

    const normalizedPhone = phone.replace(/\D/g, "");

    if (!/^(?:251|0)?[79]\d{8}$/.test(normalizedPhone)) {
      setError(
        "Enter a valid Ethiopian mobile number, for example 0912345678.",
      );

      return;
    }

    if (!Number.isFinite(Number(price)) || Number(price) <= 0) {
      setError("Please enter a valid price.");

      return;
    }

    if (!ownerName.trim()) {
      setError("Please enter your name.");

      return;
    }

    setSaving(true);

    try {
      const updatedListing: OwnerListing = {
        ...originalListing,

        title: title.trim(),

        category,

        type,

        price: Number(price),

        priceLabel: formattedPrice,

        location,

        description: description.trim(),

        details: details.trim() || description.trim(),

        ownerName: ownerName.trim(),

        phone: phone.trim(),

        image: images[0],

        images,
      };

      const success = updateOwnerListing(originalListing.id, updatedListing);

      if (!success) {
        setError(
          "Could not save your changes. Browser storage may be full or the listing may no longer exist.",
        );

        return;
      }

      setOriginalListing(updatedListing);

      setSaved(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch {
      setError("Could not save your changes. Try using smaller photos.");
    } finally {
      setSaving(false);
    }
  };

  // =========================================
  // LOADING PAGE
  // =========================================

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#102E35]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-[#D6BA78]" />

          <p className="mt-6 text-sm text-white/50">Loading your listing...</p>
        </div>
      </main>
    );
  }

  // =========================================
  // LISTING NOT FOUND
  // =========================================

  if (!originalListing) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#102E35] px-6 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-lg"
        >
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-white/5 text-[#D6BA78]">
            <Info size={42} strokeWidth={1.4} />
          </div>

          <p className="text-xs uppercase tracking-[0.3em] text-[#D6BA78]">
            TANA / My listings
          </p>

          <h1 className="mt-5 font-serif text-5xl md:text-6xl">
            Listing not
            <span className="italic text-[#D6BA78]"> found.</span>
          </h1>

          <p className="mt-6 text-sm leading-7 text-white/50">
            This listing could not be found in your browser's owner listings.
          </p>

          <Link
            to="/my-listings"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#D6BA78] px-8 py-4 text-sm font-bold text-[#102E35] transition hover:bg-white"
          >
            <ArrowLeft size={18} />
            Back to my listings
          </Link>
        </motion.div>
      </main>
    );
  }

  // =========================================
  // SUCCESS PAGE
  // =========================================

  if (saved) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#102E35] px-6 py-20 text-center text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-125 w-125 rounded-full border border-[#D6BA78]/15" />

        <div className="pointer-events-none absolute -right-20 -top-20 h-100 w-100 rounded-full border border-[#D6BA78]/10" />

        <div className="pointer-events-none absolute -bottom-40 -left-32 h-125 w-125 rounded-full border border-[#D6BA78]/10" />

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.96,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{ duration: 0.7 }}
          className="relative z-10 max-w-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 160,
            }}
            className="mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35] shadow-[0_0_80px_rgba(214,186,120,0.25)]"
          >
            <Check size={52} strokeWidth={1.5} />
          </motion.div>

          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D6BA78]">
            A fresh chapter in Bahir Dar
          </p>

          <h1 className="mt-6 font-serif text-6xl leading-tight md:text-8xl">
            Beautifully
            <span className="block italic text-[#D6BA78]">updated.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-lg text-base leading-8 text-white/60">
            Your changes have been successfully saved. Your listing is ready for
            its next chapter.
          </p>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="text-sm font-semibold">{originalListing.title}</p>

            <p className="mt-2 text-sm text-[#D6BA78]">{formattedPrice}</p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to={`/listing/${originalListing.id}`}
              className="group inline-flex items-center gap-3 rounded-full bg-[#D6BA78] px-8 py-4 text-sm font-bold text-[#102E35] transition hover:bg-white"
            >
              View updated listing
              <ArrowUpRight
                size={19}
                className="transition group-hover:rotate-12"
              />
            </Link>

            <Link
              to="/my-listings"
              className="rounded-full border border-white/20 px-8 py-4 text-sm font-semibold transition hover:border-[#D6BA78] hover:text-[#D6BA78]"
            >
              My listings
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setSaved(false)}
            className="mt-8 text-xs text-white/45 transition hover:text-[#D6BA78]"
          >
            Continue editing
          </button>

          <p className="mt-12 font-serif italic text-[#D6BA78]/70">
            Made for Bahir Dar.
          </p>
        </motion.div>
      </main>
    );
  }

  // =========================================
  // MAIN EDIT PAGE
  // =========================================

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#102E35]">
      {/* NAVBAR */}

      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#102E35]/95 px-5 py-4 text-white backdrop-blur-xl md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="text-3xl font-black tracking-tighter">
            TANA
            <span className="text-[#D6BA78]">.</span>
          </Link>

          <div className="hidden items-center gap-2 text-xs text-white/45 md:flex">
            <MapPin size={15} />
            Bahir Dar, Ethiopia
          </div>

          <Link
            to="/my-listings"
            className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-xs font-medium transition hover:border-[#D6BA78] hover:text-[#D6BA78]"
          >
            <ArrowLeft
              size={16}
              className="transition group-hover:-translate-x-1"
            />
            My listings
          </Link>
        </div>
      </header>

      {/* PREMIUM HERO */}

      <section className="relative isolate overflow-hidden bg-[#102E35] px-6 pb-20 pt-16 text-white md:pb-24 md:pt-20">
        <div className="pointer-events-none absolute -right-28 -top-40 h-125 w-125 rounded-full border border-[#D6BA78]/15" />

        <div className="pointer-events-none absolute -right-12 -top-24 h-100 w-100 rounded-full border border-[#D6BA78]/10" />

        <div className="pointer-events-none absolute right-10 top-0 h-75 w-75 rounded-full border border-[#D6BA78]/5" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-40 w-full bg-linear-to-t from-[#0B2228]/40 to-transparent" />

        <div className="relative mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6BA78]" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#D6BA78] md:text-xs">
                The art of making things better
              </span>
            </div>

            <div className="grid items-end gap-8 lg:grid-cols-[1.5fr_0.5fr]">
              <div>
                <h1 className="max-w-4xl font-serif text-5xl leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[82px]">
                  Good things
                  <span className="block italic text-[#D6BA78]">
                    get better.
                  </span>
                </h1>

                <p className="mt-7 max-w-xl text-sm leading-7 text-white/55 md:text-base md:leading-8">
                  A new price. A better picture. A different perspective. Refine
                  your listing and give your story the attention it deserves.
                </p>
              </div>

              <div className="hidden pb-2 lg:block">
                <p className="text-xs uppercase tracking-[0.25em] text-[#D6BA78]/70">
                  02 / Refine your story
                </p>

                <div className="mt-4 h-px w-full bg-white/10" />

                <p className="mt-4 max-w-50 text-sm leading-7 text-white/45">
                  Small changes can make a meaningful difference.
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <span className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] text-white/65">
                <Save size={14} className="text-[#D6BA78]" />
                Update anytime
              </span>

              <span className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] text-white/65">
                <MapPin size={14} className="text-[#D6BA78]" />
                Local marketplace
              </span>

              <span className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-[11px] text-white/65">
                <Sparkles size={14} className="text-[#D6BA78]" />
                Made for Bahir Dar
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FORM INTRO */}

      <div className="mx-auto max-w-7xl px-5 pt-12 md:px-8 md:pt-16">
        <div className="flex flex-col justify-between gap-5 border-b border-[#102E35]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#9A7941]">
              Edit your listing
            </p>

            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              Make it yours
              <span className="text-[#D6BA78]">.</span>
            </h2>
          </div>

          <p className="max-w-xs text-xs leading-6 text-[#102E35]/45">
            Your existing information is already here. Change anything you want
            and watch the preview update.
          </p>
        </div>

        {/* CURRENT LISTING */}

        <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-[#D6BA78]/20 bg-[#F3EDE0] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#9A7941]">
              <CategoryIcon size={24} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7941]">
                Currently editing
              </p>

              <p className="mt-1 text-sm font-semibold">
                {originalListing.title}
              </p>
            </div>
          </div>

          <span className="w-fit rounded-full bg-white px-4 py-2 text-[10px] font-semibold text-[#1D5C63]">
            Listing #{originalListing.id}
          </span>
        </div>
      </div>

      {/* FORM LAYOUT */}

      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:px-8 lg:grid-cols-[1.65fr_0.85fr] lg:gap-10 lg:py-14">
        <form onSubmit={handleSubmit} className="min-w-0 space-y-6">
          {/* 01 CATEGORY */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={sectionClass}
          >
            <div className="mb-8 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3EDE0] text-[#9A7941]">
                <Building2 size={23} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                  01 / The foundation
                </p>

                <h3 className="mt-1 font-serif text-2xl md:text-3xl">
                  What are you listing?
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#102E35]/45">
                  Update the category and purpose.
                </p>
              </div>
            </div>

            {/* HOUSE / CAR */}

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {(["House", "Car"] as const).map((item) => {
                const Icon = item === "House" ? Home : CarFront;

                const active = category === item;

                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(item)}
                    className={`group relative overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 md:p-7 ${
                      active
                        ? "border-[#102E35] bg-[#102E35] text-white shadow-[0_12px_30px_rgba(16,46,53,0.15)]"
                        : "border-[#102E35]/10 bg-[#F8F7F3] hover:-translate-y-1 hover:border-[#D6BA78]"
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full border ${
                        active ? "border-[#D6BA78]/20" : "border-[#102E35]/5"
                      }`}
                    />

                    <div
                      className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${
                        active
                          ? "bg-white/10 text-[#D6BA78]"
                          : "bg-white text-[#1D5C63]"
                      }`}
                    >
                      <Icon size={31} strokeWidth={1.5} />
                    </div>

                    <p className="text-lg font-semibold md:text-xl">{item}</p>

                    <p
                      className={`mt-1 text-[11px] ${
                        active ? "text-white/50" : "text-[#102E35]/45"
                      }`}
                    >
                      {item === "House"
                        ? "Homes & properties"
                        : "Cars & vehicles"}
                    </p>

                    {active && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35]"
                      >
                        <Check size={16} strokeWidth={2.5} />
                      </motion.span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* SALE / RENT */}

            <div className="mt-8">
              <label className={labelClass}>Listing purpose</label>

              <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#F3F0E8] p-1.5">
                {(["Sale", "Rent"] as const).map((item) => {
                  const active = type === item;

                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setType(item)}
                      className={`flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        active
                          ? "bg-white text-[#102E35] shadow-sm"
                          : "text-[#102E35]/45 hover:text-[#102E35]"
                      }`}
                    >
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#D6BA78]" />
                      )}
                      For {item}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.section>

          {/* 02 DETAILS */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
            }}
            className={sectionClass}
          >
            <div className="mb-8 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3EDE0] text-[#9A7941]">
                <Sparkles size={23} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                  02 / The details
                </p>

                <h3 className="mt-1 font-serif text-2xl md:text-3xl">
                  The essentials
                  <span className="text-[#D6BA78]">.</span>
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#102E35]/45">
                  Make your listing more accurate and attractive.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {/* TITLE */}

              <div>
                <label htmlFor="title" className={labelClass}>
                  Listing title
                  <span className="text-[#9A7941]"> *</span>
                </label>

                <input
                  id="title"
                  required
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    category === "House"
                      ? "e.g. Modern family villa"
                      : "e.g. Toyota Corolla 2020"
                  }
                  className={inputClass}
                />

                <p className="mt-2 text-right text-[10px] text-[#102E35]/35">
                  {title.length}/100
                </p>
              </div>

              {/* PRICE + LOCATION */}

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="price" className={labelClass}>
                    {type === "Rent" ? "Monthly price" : "Price"}

                    <span className="text-[#9A7941]"> *</span>
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#9A7941]">
                      ETB
                    </span>

                    <input
                      id="price"
                      type="number"
                      min="1"
                      step="any"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="2500000"
                      className={`${inputClass} pl-14`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="location" className={labelClass}>
                    Location
                    <span className="text-[#9A7941]"> *</span>
                  </label>

                  <select
                    id="location"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className={inputClass}
                  >
                    {!neighborhoods.includes(location) && (
                      <option value={location}>{location}</option>
                    )}

                    {neighborhoods.map((place) => (
                      <option key={place} value={place}>
                        {place}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* QUICK DETAILS */}

              <div>
                <label htmlFor="details" className={labelClass}>
                  Quick details
                  <span className="ml-2 text-[10px] font-normal text-[#102E35]/35">
                    Optional
                  </span>
                </label>

                <input
                  id="details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={
                    category === "House"
                      ? "e.g. 3 bedrooms • 2 bathrooms"
                      : "e.g. 2020 • Automatic • Petrol"
                  }
                  className={inputClass}
                />
              </div>

              {/* DESCRIPTION */}

              <div>
                <label htmlFor="description" className={labelClass}>
                  Description
                  <span className="text-[#9A7941]"> *</span>
                </label>

                <textarea
                  id="description"
                  required
                  rows={6}
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Tell buyers or renters what makes your listing special..."
                  className={`${inputClass} resize-y leading-7`}
                />

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-[10px] text-[#102E35]/35">
                    A thoughtful description makes a difference.
                  </p>

                  <p className="text-[10px] text-[#102E35]/35">
                    {description.length}/2000
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* 03 PHOTOS */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.12,
            }}
            className={sectionClass}
          >
            <div className="mb-8 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3EDE0] text-[#9A7941]">
                <Camera size={23} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                  03 / The visual story
                </p>

                <h3 className="mt-1 font-serif text-2xl md:text-3xl">
                  Show it beautifully
                  <span className="text-[#D6BA78]">.</span>
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#102E35]/45">
                  Keep, remove or replace your existing photos.
                </p>
              </div>
            </div>

            {/* UPLOAD AREA */}

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              className={`relative overflow-hidden rounded-3xl border-2 border-dashed px-6 py-12 text-center transition-all duration-300 ${
                dragging
                  ? "border-[#D6BA78] bg-[#D6BA78]/15"
                  : "border-[#D6BA78]/50 bg-[#F8F7F3] hover:border-[#D6BA78]"
              }`}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full border border-[#D6BA78]/15" />

              <div className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full border border-[#D6BA78]/10" />

              <div className="relative">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-[0_8px_25px_rgba(16,46,53,0.07)]">
                  <CloudUpload
                    size={35}
                    strokeWidth={1.3}
                    className="text-[#9A7941]"
                  />
                </div>

                <h4 className="mt-6 font-serif text-2xl">
                  Every picture matters
                  <span className="text-[#D6BA78]">.</span>
                </h4>

                <p className="mt-3 text-xs leading-6 text-[#102E35]/45">
                  Drag and drop new photos here, or browse your device.
                </p>

                <p className="mt-2 text-[10px] text-[#102E35]/35">
                  Up to 8 photos · Maximum 3 MB each
                </p>

                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files) {
                      addFiles(e.target.files);
                    }

                    e.target.value = "";
                  }}
                />

                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  disabled={images.length >= 8}
                  className="group mt-7 inline-flex items-center gap-3 rounded-full bg-[#102E35] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#1D5C63] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus
                    size={17}
                    className="text-[#D6BA78] transition group-hover:rotate-90"
                  />
                  Add new photos
                </button>
              </div>
            </div>

            {/* IMAGE COUNTER */}

            <div className="mt-5 flex items-center justify-between">
              <p className="text-xs font-semibold">Your photos</p>

              <span className="rounded-full bg-[#F3EDE0] px-3 py-1.5 text-[10px] font-semibold text-[#9A7941]">
                {images.length}/8 photos
              </span>
            </div>

            {/* GALLERY */}

            <AnimatePresence>
              {images.length > 0 && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{ opacity: 0 }}
                  className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3"
                >
                  {images.map((image, index) => (
                    <motion.div
                      key={`${image.slice(0, 60)}-${index}`}
                      initial={{
                        opacity: 0,
                        scale: 0.95,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      className="group relative aspect-4/3 overflow-hidden rounded-2xl bg-[#EAE6DC]"
                    >
                      <img
                        src={image}
                        alt={`Listing photo ${index + 1}`}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent" />

                      {/* COVER BADGE */}

                      {index === 0 && (
                        <span className="absolute bottom-2 left-2 rounded-full bg-[#D6BA78] px-3 py-1.5 text-[9px] font-bold text-[#102E35]">
                          Cover photo
                        </span>
                      )}

                      {/* REMOVE */}

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        aria-label={`Remove photo ${index + 1}`}
                        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#102E35] shadow transition hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>

                      {/* MAKE COVER */}

                      {index !== 0 && (
                        <button
                          type="button"
                          onClick={() => makeCover(index)}
                          className="absolute bottom-2 left-2 rounded-full bg-white px-3 py-1.5 text-[9px] font-bold text-[#102E35] transition hover:bg-[#D6BA78]"
                        >
                          Set as cover
                        </button>
                      )}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {!images.length && (
              <div className="mt-4 flex flex-col items-center rounded-2xl bg-[#F8F7F3] px-5 py-10 text-center">
                <ImageIcon
                  size={35}
                  strokeWidth={1.3}
                  className="text-[#102E35]/25"
                />

                <p className="mt-3 text-xs text-[#102E35]/45">
                  No photos selected yet.
                </p>
              </div>
            )}

            <div className="mt-5 flex gap-3 rounded-2xl bg-[#F8F7F3] p-4">
              <Info size={19} className="shrink-0 text-[#9A7941]" />

              <p className="text-[11px] leading-6 text-[#102E35]/50">
                The first photo becomes your cover image. You can select any
                other photo as your cover.
              </p>
            </div>
          </motion.section>

          {/* 04 SELLER */}

          <motion.section
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.16,
            }}
            className={sectionClass}
          >
            <div className="mb-8 flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F3EDE0] text-[#9A7941]">
                <User size={23} strokeWidth={1.6} />
              </span>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                  04 / The connection
                </p>

                <h3 className="mt-1 font-serif text-2xl md:text-3xl">
                  About the seller
                  <span className="text-[#D6BA78]">.</span>
                </h3>

                <p className="mt-2 text-xs leading-5 text-[#102E35]/45">
                  Keep your contact information up to date.
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="owner" className={labelClass}>
                  Your name
                  <span className="text-[#9A7941]"> *</span>
                </label>

                <input
                  id="owner"
                  required
                  maxLength={80}
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  placeholder="Your full name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  Phone number
                  <span className="text-[#9A7941]"> *</span>
                </label>

                <input
                  id="phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0912345678"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-7 flex gap-4 rounded-2xl border border-[#D6BA78]/20 bg-[#F8F7F3] p-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#9A7941]">
                <ShieldCheck size={24} strokeWidth={1.5} />
              </span>

              <div>
                <p className="text-xs font-semibold">
                  Trust begins with accuracy.
                </p>

                <p className="mt-1 text-[11px] leading-6 text-[#102E35]/50">
                  Make sure interested buyers and renters can reach you using
                  the correct phone number.
                </p>
              </div>
            </div>
          </motion.section>

          {/* ERROR MESSAGE */}

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{ opacity: 0 }}
                role="alert"
                className="flex items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-5 text-sm leading-6 text-red-700"
              >
                <Info size={20} className="mt-0.5 shrink-0" />

                {error}
              </motion.div>
            )}
          </AnimatePresence>

          {/* SAVE BUTTON */}

          <motion.button
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={saving}
            className="group flex w-full items-center justify-between rounded-2xl bg-[#102E35] p-3 pl-6 text-left text-sm font-semibold text-white shadow-[0_15px_35px_rgba(16,46,53,0.15)] transition hover:bg-[#1D5C63] disabled:opacity-60"
          >
            <div>
              <p className="text-sm font-semibold">
                {saving ? "Saving changes..." : "Save my changes"}
              </p>

              <p className="mt-1 text-[10px] font-normal text-white/40">
                A better story begins here.
              </p>
            </div>

            <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#D6BA78] text-[#102E35] transition duration-300 group-hover:rotate-12">
              <Save size={24} strokeWidth={1.8} />
            </span>
          </motion.button>

          {/* CANCEL BUTTON */}

          <button
            type="button"
            onClick={() => navigate("/my-listings")}
            className="group flex w-full items-center justify-center gap-2 rounded-2xl border border-[#102E35]/10 px-6 py-4 text-sm font-semibold text-[#102E35]/60 transition hover:border-[#102E35] hover:text-[#102E35]"
          >
            <X size={17} className="transition group-hover:rotate-90" />
            Cancel editing
          </button>

          <p className="text-center text-[11px] leading-6 text-[#102E35]/35">
            Please review your information before saving your changes.
          </p>
        </form>

        {/* =====================================
            RIGHT SIDEBAR
        ===================================== */}

        <aside className="min-w-0">
          <div className="space-y-5 lg:sticky lg:top-24">
            {/* LIVE PREVIEW */}

            <motion.div
              initial={{
                opacity: 0,
                x: 25,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{ duration: 0.6 }}
              className="rounded-[28px] border border-[#102E35]/8 bg-white p-5 shadow-[0_15px_50px_rgba(16,46,53,0.05)] md:p-6"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#D6BA78]" />

                    <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#9A7941]">
                      Live preview
                    </p>
                  </div>

                  <h2 className="mt-2 font-serif text-2xl">
                    Looking better
                    <span className="text-[#D6BA78]">.</span>
                  </h2>
                </div>

                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F3EDE0]">
                  <Sparkles
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#9A7941]"
                  />
                </span>
              </div>

              {/* PREVIEW CARD */}

              <div className="overflow-hidden rounded-3xl border border-[#102E35]/10 bg-white">
                {/* PREVIEW IMAGE */}

                <div className="relative flex aspect-4/3 items-center justify-center overflow-hidden bg-[#EAE6DC]">
                  {images.length > 0 ? (
                    <motion.img
                      key={images[0]}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      src={images[0]}
                      alt="Listing cover preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="text-center">
                      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white/50">
                        <CategoryIcon
                          size={40}
                          strokeWidth={1.2}
                          className="text-[#102E35]/30"
                        />
                      </div>

                      <p className="mt-4 text-xs text-[#102E35]/35">
                        Your cover photo
                      </p>
                    </div>
                  )}

                  <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#102E35] shadow-sm">
                    For {type}
                  </span>

                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#102E35]">
                    <ImageIcon size={17} strokeWidth={1.5} />
                  </span>

                  {images.length > 0 && (
                    <span className="absolute bottom-3 right-3 rounded-full bg-[#102E35]/80 px-3 py-1.5 text-[10px] text-white backdrop-blur-md">
                      1 / {images.length}
                    </span>
                  )}
                </div>

                {/* PREVIEW CONTENT */}

                <div className="p-5">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D6BA78]" />

                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1D5C63]">
                      {category}
                    </p>
                  </div>

                  <h3 className="mt-3 wrap-break-word font-serif text-2xl leading-tight">
                    {title || `Your ${category.toLowerCase()} title`}
                  </h3>

                  <p className="mt-3 flex items-center gap-2 text-xs text-[#102E35]/45">
                    <MapPin size={15} strokeWidth={1.6} />
                    {location}, Ethiopia
                  </p>

                  {details && (
                    <p className="mt-4 wrap-break-word rounded-xl bg-[#F8F7F3] px-3 py-2.5 text-[11px] leading-5 text-[#102E35]/55">
                      {details}
                    </p>
                  )}

                  <div className="my-5 h-px bg-[#102E35]/10" />

                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#102E35]/35">
                      {type === "Rent" ? "Monthly price" : "Asking price"}
                    </p>

                    <p className="mt-2 text-xl font-bold tracking-tight text-[#102E35]">
                      {formattedPrice}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs font-medium text-[#102E35]/45">
                      View details
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D6BA78] text-[#102E35]">
                      <ArrowRight size={19} strokeWidth={1.8} />
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-6 text-center font-serif text-sm italic text-[#9A7941]">
                Made for Bahir Dar.
              </p>
            </motion.div>

            {/* PROGRESS CARD */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.2,
              }}
              className="relative overflow-hidden rounded-[28px] bg-[#102E35] p-6 text-white"
            >
              <div className="pointer-events-none absolute -bottom-16 -right-16 h-52 w-52 rounded-full border border-[#D6BA78]/15" />

              <div className="pointer-events-none absolute -bottom-10 -right-10 h-40 w-40 rounded-full border border-[#D6BA78]/10" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D6BA78]">
                      Listing completion
                    </p>

                    <h3 className="mt-3 font-serif text-4xl">
                      {progress}

                      <span className="text-[#D6BA78]">%</span>
                    </h3>
                  </div>

                  <CircleCheck
                    size={32}
                    strokeWidth={1.3}
                    className="text-[#D6BA78]"
                  />
                </div>

                <div
                  role="progressbar"
                  aria-label="Listing completion"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                  className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10"
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${progress}%`,
                    }}
                    transition={{
                      duration: 0.5,
                    }}
                    className="h-full rounded-full bg-[#D6BA78]"
                  />
                </div>

                <p className="mt-4 text-[11px] leading-6 text-white/45">
                  {progress === 100
                    ? "Everything looks complete. Save your changes when ready."
                    : `${completedCount} of ${completedFields.length} required items completed.`}
                </p>
              </div>
            </motion.div>

            {/* TIPS CARD */}

            <div className="rounded-3xl border border-[#102E35]/10 bg-[#F3F0E8] p-6">
              <div className="flex items-center gap-3">
                <Sparkles
                  size={21}
                  strokeWidth={1.5}
                  className="text-[#9A7941]"
                />

                <p className="font-serif text-lg">A little TANA tip.</p>
              </div>

              <p className="mt-3 text-xs leading-7 text-[#102E35]/50">
                Fresh photos and accurate information can make your listing
                stand out. Always keep your price and availability updated.
              </p>

              <div className="mt-5 flex items-center gap-2">
                <span className="h-px w-6 bg-[#D6BA78]" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9A7941]">
                  The art of finding better
                </p>
              </div>
            </div>

            {/* OWNER SHORTCUT */}

            <Link
              to="/my-listings"
              className="group flex items-center justify-between rounded-2xl border border-[#102E35]/10 bg-white p-5 transition hover:border-[#D6BA78]"
            >
              <div>
                <p className="text-xs font-semibold">Back to my listings</p>

                <p className="mt-1 text-[10px] text-[#102E35]/40">
                  Manage all your properties and cars.
                </p>
              </div>

              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EDE0] text-[#102E35] transition group-hover:bg-[#D6BA78]">
                <ChevronRight size={20} strokeWidth={1.6} />
              </span>
            </Link>
          </div>
        </aside>
      </div>

      {/* FOOTER */}

      <footer className="border-t border-[#102E35]/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 md:flex-row">
          <Link to="/" className="text-2xl font-black tracking-tighter">
            TANA
            <span className="text-[#D6BA78]">.</span>
          </Link>

          <p className="text-center text-xs text-[#102E35]/40">
            © {new Date().getFullYear()} TANA. Made with care for Bahir Dar.
          </p>

          <Link
            to="/my-listings"
            className="group flex items-center gap-2 text-xs font-medium text-[#102E35]/50 transition hover:text-[#102E35]"
          >
            My listings
            <ChevronRight
              size={16}
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </div>
      </footer>
    </main>
  );
}
