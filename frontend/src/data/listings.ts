export interface Listing {
  id: number;
  title: string;
  category: "House" | "Car";
  type: "Sale" | "Rent";
  price: number;
  priceLabel: string;
  location: string;
  image: string;
  details: string;
  description?: string;
  images?: string[];
  ownerName?: string;
  phone?: string;
}

export interface OwnerListing extends Listing {
  images: string[];
  ownerName: string;
  phone: string;
}

export const listings: Listing[] = [
  // ==========================================
  // HOUSES
  // ==========================================

  {
    id: 1,
    title: "Modern Family Villa",
    category: "House",
    type: "Sale",
    price: 8500000,
    priceLabel: "ETB 8,500,000",
    location: "Bahir Dar",
    image: "/images/house1.jpg",
    details: "3 Bedrooms • 2 Bathrooms",
    description:
      "Discover a beautiful family home with comfortable living spaces in Bahir Dar.",
  },

  {
    id: 2,
    title: "Comfortable City Apartment",
    category: "House",
    type: "Rent",
    price: 18000,
    priceLabel: "ETB 18,000 / month",
    location: "Bahir Dar",
    image: "/images/house2.jpg",
    details: "2 Bedrooms • 1 Bathroom",
    description: "A comfortable apartment for everyday living in Bahir Dar.",
  },

  {
    id: 3,
    title: "Elegant Lakeside Residence",
    category: "House",
    type: "Sale",
    price: 12500000,
    priceLabel: "ETB 12,500,000",
    location: "Bahir Dar",
    image: "/images/house3.png",
    details: "4 Bedrooms • 3 Bathrooms",
    description:
      "An elegant residence with spacious interiors and a relaxing atmosphere.",
  },

  {
    id: 4,
    title: "Beautiful Garden Villa",
    category: "House",
    type: "Sale",
    price: 9800000,
    priceLabel: "ETB 9,800,000",
    location: "Bahir Dar",
    image: "/images/house4.png",
    details: "4 Bedrooms • 3 Bathrooms",
    description: "A welcoming villa with generous space for family living.",
  },

  {
    id: 5,
    title: "Peaceful Family Home",
    category: "House",
    type: "Rent",
    price: 25000,
    priceLabel: "ETB 25,000 / month",
    location: "Bahir Dar",
    image: "/images/house5.png",
    details: "3 Bedrooms • 2 Bathrooms",
    description: "A peaceful home designed for comfortable family living.",
  },

  {
    id: 6,
    title: "Contemporary City Villa",
    category: "House",
    type: "Sale",
    price: 15000000,
    priceLabel: "ETB 15,000,000",
    location: "Bahir Dar",
    image: "/images/house6.png",
    details: "5 Bedrooms • 4 Bathrooms",
    description: "A contemporary property with generous living spaces.",
  },

  {
    id: 7,
    title: "Cozy Residential Home",
    category: "House",
    type: "Rent",
    price: 15000,
    priceLabel: "ETB 15,000 / month",
    location: "Bahir Dar",
    image: "/images/house7.png",
    details: "2 Bedrooms • 1 Bathroom",
    description: "A cozy residential property for your next chapter.",
  },

  {
    id: 8,
    title: "Premium Family Residence",
    category: "House",
    type: "Sale",
    price: 18500000,
    priceLabel: "ETB 18,500,000",
    location: "Bahir Dar",
    image: "/images/house8.png",
    details: "5 Bedrooms • 4 Bathrooms",
    description: "A premium family residence offering comfort and space.",
  },

  {
    id: 9,
    title: "Modern Urban Apartment",
    category: "House",
    type: "Rent",
    price: 22000,
    priceLabel: "ETB 22,000 / month",
    location: "Bahir Dar",
    image: "/images/house9.png",
    details: "3 Bedrooms • 2 Bathrooms",
    description: "A modern apartment for convenient city living.",
  },

  {
    id: 10,
    title: "Luxury Private Villa",
    category: "House",
    type: "Sale",
    price: 22000000,
    priceLabel: "ETB 22,000,000",
    location: "Bahir Dar",
    image: "/images/house10.png",
    details: "5 Bedrooms • 4 Bathrooms",
    description: "A spacious private villa for an exceptional lifestyle.",
  },

  {
    id: 11,
    title: "Charming City Residence",
    category: "House",
    type: "Rent",
    price: 30000,
    priceLabel: "ETB 30,000 / month",
    location: "Bahir Dar",
    image: "/images/house11.png",
    details: "4 Bedrooms • 3 Bathrooms",
    description: "A charming residence for comfortable living in Bahir Dar.",
  },

  // ==========================================
  // CARS
  // ==========================================

  {
    id: 12,
    title: "Toyota Corolla",
    category: "Car",
    type: "Sale",
    price: 1200000,
    priceLabel: "ETB 1,200,000",
    location: "Bahir Dar",
    image: "/images/car1.jpg",
    details: "Sedan • Automatic",
    description:
      "A practical vehicle for daily transportation and city driving.",
  },

  {
    id: 13,
    title: "Toyota Land Cruiser Prado",
    category: "Car",
    type: "Sale",
    price: 4500000,
    priceLabel: "ETB 4,500,000",
    location: "Bahir Dar",
    image: "/images/car2.jpg",
    details: "SUV • Automatic",
    description: "A spacious vehicle for comfortable journeys.",
  },

  {
    id: 14,
    title: "Modern City Sedan",
    category: "Car",
    type: "Rent",
    price: 3500,
    priceLabel: "ETB 3,500 / day",
    location: "Bahir Dar",
    image: "/images/car4.png",
    details: "Sedan • City driving",
    description: "A convenient rental vehicle for getting around Bahir Dar.",
  },

  {
    id: 15,
    title: "Premium Urban Vehicle",
    category: "Car",
    type: "Sale",
    price: 1800000,
    priceLabel: "ETB 1,800,000",
    location: "Bahir Dar",
    image: "/images/car5.png",
    details: "Passenger vehicle",
    description: "A stylish option for everyday transportation.",
  },

  {
    id: 16,
    title: "Comfortable Family Car",
    category: "Car",
    type: "Rent",
    price: 4000,
    priceLabel: "ETB 4,000 / day",
    location: "Bahir Dar",
    image: "/images/car6.png",
    details: "Family vehicle",
    description: "A comfortable rental option for family journeys.",
  },

  {
    id: 17,
    title: "Adventure SUV",
    category: "Car",
    type: "Sale",
    price: 3800000,
    priceLabel: "ETB 3,800,000",
    location: "Bahir Dar",
    image: "/images/car7.png",
    details: "SUV",
    description: "A spacious vehicle for your next adventure.",
  },

  {
    id: 18,
    title: "Weekend Rental Car",
    category: "Car",
    type: "Rent",
    price: 3000,
    priceLabel: "ETB 3,000 / day",
    location: "Bahir Dar",
    image: "/images/car8.png",
    details: "Passenger vehicle",
    description: "Explore Bahir Dar with a convenient rental vehicle.",
  },
];

// ==========================================
// LOCAL STORAGE + OWNER LISTINGS
// ==========================================

export const STORAGE_KEY = "tana-owner-listings";

export const LISTINGS_UPDATED_EVENT = "tana-listings-updated";

// Safely access browser local storage
const getStorage = (): Storage | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

// Notify the marketplace when listings change
const notifyListingsUpdated = (): void => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(LISTINGS_UPDATED_EVENT));
  }
};

// Get listings published by property and car owners
export const getOwnerListings = (): OwnerListing[] => {
  const storage = getStorage();

  if (!storage) {
    return [];
  }

  try {
    const saved = storage.getItem(STORAGE_KEY);

    if (!saved) {
      return [];
    }

    const parsed: unknown = JSON.parse(saved);

    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed.filter(
      (item): item is OwnerListing =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "number" &&
        typeof item.title === "string" &&
        (item.category === "House" || item.category === "Car") &&
        (item.type === "Sale" || item.type === "Rent") &&
        typeof item.price === "number" &&
        typeof item.priceLabel === "string" &&
        typeof item.location === "string" &&
        typeof item.image === "string" &&
        typeof item.details === "string" &&
        Array.isArray(item.images) &&
        typeof item.ownerName === "string" &&
        typeof item.phone === "string",
    );
  } catch (error) {
    console.error("Could not load owner listings:", error);

    return [];
  }
};

// Save a new listing published by an owner
export const saveListing = (listing: OwnerListing): void => {
  const storage = getStorage();

  if (!storage) {
    throw new Error("Local storage is unavailable in this browser.");
  }

  if (!Number.isFinite(listing.id)) {
    throw new Error("Listing ID is invalid.");
  }

  const ownerListings = getOwnerListings();

  // Prevent duplicate listing IDs
  const existingIds = new Set(
    [...listings, ...ownerListings].map((item) => item.id),
  );

  if (existingIds.has(listing.id)) {
    throw new Error("This listing ID already exists. Please try again.");
  }

  // Make sure the listing has a usable main image
  const normalizedListing: OwnerListing = {
    ...listing,
    image: listing.image || listing.images[0] || "",
    images:
      listing.images.length > 0
        ? listing.images
        : listing.image
          ? [listing.image]
          : [],
  };

  try {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify([...ownerListings, normalizedListing]),
    );
  } catch (error) {
    console.error("Could not save listing:", error);

    throw new Error(
      "Unable to publish your listing. Your images may be too large for browser storage.",
    );
  }

  notifyListingsUpdated();
};

// Get all marketplace listings
// Newly published owner listings appear first
export const getListings = (): Listing[] => {
  const ownerListings = getOwnerListings();

  return [...ownerListings, ...listings];
};

// Find one listing by ID
// Works for both original and owner listings
export const getListingById = (id: string | number): Listing | undefined => {
  return getListings().find((item) => String(item.id) === String(id));
};

// Create a unique numeric ID for new listings
export const generateListingId = (): number => {
  const existingIds = new Set(getListings().map((item) => item.id));

  let id = Date.now();

  while (existingIds.has(id)) {
    id += 1;
  }

  return id;
};

// Delete an owner listing
// Original demo listings cannot be deleted here
export const deleteOwnerListing = (id: number): boolean => {
  const storage = getStorage();

  if (!storage) {
    return false;
  }

  const ownerListings = getOwnerListings();

  const updatedListings = ownerListings.filter((item) => item.id !== id);

  if (updatedListings.length === ownerListings.length) {
    return false;
  }

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(updatedListings));

    notifyListingsUpdated();

    return true;
  } catch (error) {
    console.error("Could not delete listing:", error);

    return false;
  }
};

// Format Ethiopian Birr prices
export const formatPrice = (
  price: number,
  category: Listing["category"],
  type: Listing["type"],
): string => {
  const formatted = new Intl.NumberFormat("en-US").format(price);

  if (type === "Sale") {
    return `ETB ${formatted}`;
  }

  if (category === "House") {
    return `ETB ${formatted} / month`;
  }

  return `ETB ${formatted} / day`;
};
// ==========================================
// UPDATE OWNER LISTING
// ==========================================

export const updateOwnerListing = (
  id: number,
  updatedListing: OwnerListing,
): boolean => {
  const storage = getStorage();

  if (!storage) {
    throw new Error("Local storage is unavailable in this browser.");
  }

  const ownerListings = getOwnerListings();

  const existingListing = ownerListings.find((item) => item.id === id);

  if (!existingListing) {
    return false;
  }

  // Preserve the original listing ID
  const normalizedListing: OwnerListing = {
    ...updatedListing,
    id: existingListing.id,

    image: updatedListing.image || updatedListing.images[0] || "",

    images:
      updatedListing.images.length > 0
        ? updatedListing.images
        : updatedListing.image
          ? [updatedListing.image]
          : [],
  };

  const updatedListings = ownerListings.map((item) =>
    item.id === id ? normalizedListing : item,
  );

  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(updatedListings));
  } catch (error) {
    console.error("Could not update listing:", error);

    throw new Error(
      "Unable to update your listing. Your images may be too large for browser storage.",
    );
  }

  // Refresh marketplace listeners
  notifyListingsUpdated();

  return true;
};
