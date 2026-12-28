import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CarFront,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";

import { saveListing } from "../data/listings";

type Category = "House" | "Car";
type ListingType = "Sale" | "Rent";

interface FormData {
  category: Category;
  type: ListingType;
  title: string;
  price: string;
  location: string;
  description: string;
  ownerName: string;
  phone: string;
}

const initialForm: FormData = {
  category: "House",
  type: "Sale",
  title: "",
  price: "",
  location: "",
  description: "",
  ownerName: "",
  phone: "",
};

// Compress photos before saving them in localStorage.
function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onerror = () => reject(new Error("Unable to read image."));

    reader.onload = () => {
      const image = new Image();

      image.onerror = () => reject(new Error("Unable to process image."));

      image.onload = () => {
        const canvas = document.createElement("canvas");
        const maxSize = 900;

        const scale = Math.min(
          1,
          maxSize / image.width,
          maxSize / image.height,
        );

        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);

        const context = canvas.getContext("2d");

        if (!context) {
          reject(new Error("Unable to process image."));
          return;
        }

        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        resolve(canvas.toDataURL("image/jpeg", 0.7));
      };

      image.src = String(reader.result);
    };

    reader.readAsDataURL(file);
  });
}

export default function ListProperty() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [images, setImages] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [processingImages, setProcessingImages] = useState(false);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleImages = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);

    event.target.value = "";

    if (!files.length) return;

    if (images.length + files.length > 5) {
      setError("You can upload a maximum of 5 images.");
      return;
    }

    if (files.some((file) => !file.type.startsWith("image/"))) {
      setError("Please select valid image files.");
      return;
    }

    setProcessingImages(true);
    setError("");

    try {
      const compressed = await Promise.all(files.map(compressImage));

      setImages((previous) => [...previous, ...compressed]);
    } catch {
      setError("Unable to process the photos. Please try different images.");
    } finally {
      setProcessingImages(false);
    }
  };

  const removeImage = (index: number) => {
    setImages((previous) => previous.filter((_, i) => i !== index));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (
      !form.title.trim() ||
      !form.location.trim() ||
      !form.description.trim() ||
      !form.ownerName.trim() ||
      !form.phone.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const price = Number(form.price);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid price.");
      return;
    }

    if (!images.length) {
      setError("Please upload at least one image.");
      return;
    }

    setSubmitting(true);

    try {
      const formattedPrice = new Intl.NumberFormat("en-US", {
        maximumFractionDigits: 2,
      }).format(price);

      saveListing({
        id: Date.now(),
        title: form.title.trim(),
        category: form.category,
        type: form.type,
        price,
        priceLabel: `ETB ${formattedPrice}`,
        location: form.location.trim(),
        image: images[0],
        images,
        details: form.description.trim(),
        description: form.description.trim(),
        ownerName: form.ownerName.trim(),
        phone: form.phone.trim(),
      });

      setSuccess(true);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch {
      setError(
        "Unable to save your listing. Browser storage may be full. Try fewer or smaller photos.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#102E35]/15 bg-white px-4 py-4 text-sm text-[#102E35] outline-none transition focus:border-[#1D5C63] focus:ring-2 focus:ring-[#1D5C63]/10";

  const labelClass = "mb-2 block text-sm font-semibold text-[#102E35]";

  const cardClass = "rounded-3xl bg-white p-6 shadow-sm md:p-8";

  if (success) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F3] px-6 py-16">
        <div className="w-full max-w-xl rounded-3xl bg-white p-10 text-center shadow-xl">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#1D5C63]/10">
            <CheckCircle2 size={42} className="text-[#1D5C63]" />
          </div>

          <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#1D5C63]">
            TANA. MARKETPLACE
          </p>

          <h1 className="mt-4 text-3xl font-bold text-[#102E35]">
            Listing submitted!
          </h1>

          <p className="mt-4 leading-7 text-[#102E35]/60">
            Your listing and photos have been saved. You can now find your
            property or car in the marketplace on this browser.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/#listings"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#102E35] px-6 py-4 text-sm font-semibold text-white hover:bg-[#1D5C63]"
            >
              <ArrowLeft size={17} />
              View Marketplace
            </Link>

            <button
              type="button"
              onClick={() => {
                setForm(initialForm);
                setImages([]);
                setError("");
                setSuccess(false);
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#D6BA78] px-6 py-4 text-sm font-semibold text-[#102E35] hover:bg-[#e4ce99]"
            >
              <Plus size={17} />
              Add Another
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#102E35]">
      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#102E35]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link
            to="/"
            className="text-3xl font-black tracking-tight text-white"
          >
            TANA<span className="text-[#D6BA78]">.</span>
          </Link>

          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-white/75 hover:text-[#D6BA78]"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="bg-[#102E35] px-6 pb-16 pt-12 text-white md:pb-24 md:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D6BA78]/40 px-4 py-2 text-xs text-[#D6BA78]">
            <span className="h-2 w-2 rounded-full bg-[#D6BA78]" />
            BAHIR DAR MARKETPLACE
          </div>

          <div className="mt-8 grid items-end gap-8 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/45">
                Reach more people.
              </p>

              <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
                List it.
                <br />
                <span className="text-[#D6BA78]">Let them find it.</span>
              </h1>
            </div>

            <p className="max-w-md text-base leading-8 text-white/60 md:ml-auto">
              Whether you're selling a house, renting an apartment, or offering
              a vehicle, TANA helps you showcase it beautifully in Bahir Dar.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1fr_330px] lg:py-16">
        <form onSubmit={handleSubmit} className="space-y-7">
          {/* STEP 01 — CATEGORY */}
          <div className={cardClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
              Step 01
            </p>

            <h2 className="mt-2 text-2xl font-bold">What are you listing?</h2>

            <p className="mt-2 text-sm text-[#102E35]/50">
              Choose the category that best describes your listing.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                {
                  name: "House" as Category,
                  icon: Building2,
                  description: "Houses & apartments",
                },
                {
                  name: "Car" as Category,
                  icon: CarFront,
                  description: "Cars & vehicles",
                },
              ].map((item) => {
                const Icon = item.icon;
                const active = form.category === item.name;

                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => updateField("category", item.name)}
                    className={`flex flex-col items-start gap-3 rounded-2xl border-2 p-5 text-left transition md:p-6 ${
                      active
                        ? "border-[#1D5C63] bg-[#1D5C63]/5"
                        : "border-[#102E35]/10 hover:border-[#D6BA78]"
                    }`}
                  >
                    <Icon
                      size={32}
                      className={
                        active ? "text-[#1D5C63]" : "text-[#102E35]/40"
                      }
                    />

                    <div>
                      <p className="font-bold">{item.name}</p>

                      <p className="mt-1 text-xs text-[#102E35]/50">
                        {item.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <label className={`${labelClass} mt-7`}>Listing purpose</label>

            <div className="grid grid-cols-2 gap-3">
              {(["Sale", "Rent"] as ListingType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => updateField("type", type)}
                  className={`rounded-xl border px-5 py-4 text-sm font-semibold transition ${
                    form.type === type
                      ? "border-[#102E35] bg-[#102E35] text-white"
                      : "border-[#102E35]/15 hover:border-[#102E35]"
                  }`}
                >
                  For {type}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 02 — LISTING INFORMATION */}
          <div className={cardClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
              Step 02
            </p>

            <h2 className="mt-2 text-2xl font-bold">Listing information</h2>

            <div className="mt-7 space-y-5">
              <div>
                <label className={labelClass}>Listing title *</label>

                <input
                  className={inputClass}
                  placeholder={
                    form.category === "House"
                      ? "e.g. Modern Family Villa"
                      : "e.g. Toyota Corolla 2020"
                  }
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  required
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Price (ETB) *</label>

                  <input
                    type="number"
                    min="1"
                    step="any"
                    className={inputClass}
                    placeholder="e.g. 8500000"
                    value={form.price}
                    onChange={(e) => updateField("price", e.target.value)}
                    required
                  />
                </div>

                <div>
                  <label className={labelClass}>Location *</label>

                  <div className="relative">
                    <MapPin
                      size={18}
                      className="absolute left-4 top-4 text-[#1D5C63]"
                    />

                    <input
                      className={`${inputClass} pl-11`}
                      placeholder="e.g. Kebele 14, Bahir Dar"
                      value={form.location}
                      onChange={(e) => updateField("location", e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass}>Description *</label>

                <textarea
                  rows={5}
                  className={`${inputClass} resize-y`}
                  placeholder={
                    form.category === "House"
                      ? "Describe the bedrooms, bathrooms, area, parking, condition and nearby facilities..."
                      : "Describe the model, year, mileage, fuel type, transmission and condition..."
                  }
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* STEP 03 — IMAGE UPLOAD */}
          <div className={cardClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
              Step 03
            </p>

            <h2 className="mt-2 text-2xl font-bold">Show it beautifully.</h2>

            <p className="mt-2 text-sm text-[#102E35]/50">
              Add up to 5 clear photos. The first photo will be your marketplace
              cover image.
            </p>

            <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#1D5C63]/30 bg-[#F8F7F3] px-6 py-10 text-center transition hover:border-[#1D5C63]">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1D5C63]/10">
                <ImagePlus size={29} className="text-[#1D5C63]" />
              </div>

              <p className="mt-4 font-semibold">
                {processingImages
                  ? "Processing photos..."
                  : "Click to upload photos"}
              </p>

              <p className="mt-2 text-xs text-[#102E35]/45">
                JPG, PNG or other supported images
              </p>

              <input
                type="file"
                accept="image/*"
                multiple
                disabled={processingImages}
                className="hidden"
                onChange={handleImages}
              />
            </label>

            <p className="mt-3 text-xs text-[#102E35]/50">
              {images.length} / 5 photos selected
            </p>

            {images.length > 0 && (
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3">
                {images.map((image, index) => (
                  <div
                    key={`${index}-${image.length}`}
                    className="relative overflow-hidden rounded-xl"
                  >
                    <img
                      src={image}
                      alt={`Listing preview ${index + 1}`}
                      className="h-36 w-full object-cover"
                    />

                    {index === 0 && (
                      <span className="absolute bottom-2 left-2 rounded-full bg-[#102E35] px-3 py-1 text-xs text-white">
                        Cover
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute right-2 top-2 rounded-full bg-white p-2 text-[#102E35] shadow"
                      aria-label="Remove image"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* STEP 04 — OWNER INFORMATION */}
          <div className={cardClass}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
              Step 04
            </p>

            <h2 className="mt-2 text-2xl font-bold">Contact information</h2>

            <p className="mt-2 text-sm text-[#102E35]/50">
              Provide your contact details for this listing.
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Full name *</label>

                <input
                  className={inputClass}
                  placeholder="Your full name"
                  value={form.ownerName}
                  onChange={(e) => updateField("ownerName", e.target.value)}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Phone number *</label>

                <div className="relative">
                  <Phone
                    size={18}
                    className="absolute left-4 top-4 text-[#1D5C63]"
                  />

                  <input
                    type="tel"
                    className={`${inputClass} pl-11`}
                    placeholder="+251 9XX XXX XXX"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* SUBMIT */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting || processingImages}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-[#102E35] px-6 py-5 font-semibold text-white transition hover:bg-[#1D5C63] disabled:opacity-50"
          >
            {submitting ? "Submitting..." : "Submit My Listing"}

            <ArrowRight size={20} />
          </button>

          <p className="text-center text-xs text-[#102E35]/45">
            Demo mode: your listing is saved in this browser and is not
            published publicly.
          </p>
        </form>

        {/* SIDEBAR */}
        <aside className="space-y-6">
          <div className="rounded-3xl bg-[#102E35] p-7 text-white">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D6BA78]/15">
              <ShieldCheck size={28} className="text-[#D6BA78]" />
            </div>

            <h3 className="mt-5 text-xl font-bold">
              Make your listing stand out.
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/55">
              Good photos, accurate pricing and honest descriptions help people
              understand what you're offering.
            </p>

            <div className="mt-6 space-y-4">
              {[
                "Use clear, well-lit photos",
                "Enter a realistic ETB price",
                "Include the exact neighborhood",
                "Describe the current condition",
                "Provide correct contact details",
              ].map((tip) => (
                <div
                  key={tip}
                  className="flex items-start gap-3 text-sm text-white/75"
                >
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#D6BA78]"
                  />
                  {tip}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#102E35]/10 bg-[#D6BA78]/10 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1D5C63]">
              Local marketplace
            </p>

            <h3 className="mt-3 text-xl font-bold">Built around Bahir Dar.</h3>

            <p className="mt-3 text-sm leading-7 text-[#102E35]/60">
              One place to explore homes, apartments and vehicles across the
              city.
            </p>
          </div>
        </aside>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#102E35]/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-[#102E35]/50 sm:flex-row">
          <p>© {new Date().getFullYear()} TANA. Marketplace</p>

          <p>Bahir Dar, Ethiopia</p>
        </div>
      </footer>
    </main>
  );
}
