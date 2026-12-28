// ==========================================
// TANA MARKETPLACE — LISTINGS DATA
// ==========================================

export interface Listing {
  id: number;
  title: string;
  category: "House" | "Car";
  type: "Sale" | "Rent";
  price: number;
  priceLabel: string;
  location: string;
  image: string;
  images?: string[];
  details: string;
  description?: string;
  ownerName?: string;
  phone?: string;
}

// ==========================================
// DEFAULT MARKETPLACE LISTINGS
// ==========================================

export const defaultListings: Listing[] = [
  {
    id: 1,
    title: "Modern Family Villa",
    category: "House",
    type: "Sale",
    price: 8500000,
    priceLabel: "ETB 8,500,000",
    location: "Bahir Dar",
    image: "/images/house1.jpg",
    images: ["/images/house1.jpg"],
    details: "3 Bedrooms • 2 Bathrooms",
    description:
      "A beautiful modern family villa located in Bahir Dar. Perfect for families looking for a comfortable home with spacious living areas and a welcoming environment.",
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
    images: ["/images/house2.jpg"],
    details: "2 Bedrooms • 1 Bathroom",
    description:
      "A comfortable city apartment available for rent in Bahir Dar. Ideal for individuals, couples or small families looking for convenient city living.",
  },
  {
    id: 3,
    title: "Toyota Corolla",
    category: "Car",
    type: "Sale",
    price: 1850000,
    priceLabel: "ETB 1,850,000",
    location: "Bahir Dar",
    image: "/images/car1.jpg",
    images: ["/images/car1.jpg"],
    details: "Automatic • Petrol",
    description:
      "A practical and comfortable Toyota Corolla suitable for everyday transportation and family use. Contact the seller for vehicle condition and additional information.",
  },
  {
    id: 4,
    title: "Toyota Land Cruiser Prado",
    category: "Car",
    type: "Rent",
    price: 4500,
    priceLabel: "ETB 4,500 / day",
    location: "Bahir Dar",
    image: "/images/car2.jpg",
    images: ["/images/car2.jpg"],
    details: "Automatic • 7 Seats",
    description:
      "A spacious Toyota Land Cruiser Prado available for rent. Suitable for family trips, business travel and exploring the beautiful surroundings of Bahir Dar.",
  },
];

// ==========================================
// LOCAL STORAGE CONFIGURATION
// ==========================================

const STORAGE_KEY = "tanaMarketplaceListings";

// ==========================================
// GET OWNER / USER-SUBMITTED LISTINGS
// ==========================================

export function getOwnerListings(): Listing[] {
  try {
    const storedListings = localStorage.getItem(STORAGE_KEY);

    if (!storedListings) {
      return [];
    }

    const parsed = JSON.parse(storedListings);

    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("TANA: Unable to load submitted listings.", error);

    return [];
  }
}

// ==========================================
// GET ALL MARKETPLACE LISTINGS
// ==========================================

export function getListings(): Listing[] {
  return [...getOwnerListings(), ...defaultListings];
}

// ==========================================
// GET SINGLE LISTING BY ID
// ==========================================

export function getListingById(id: number): Listing | undefined {
  return getListings().find((listing) => listing.id === id);
}

// ==========================================
// SAVE A NEW LISTING
// ==========================================

export function saveListing(listing: Listing): void {
  const existing = getOwnerListings();

  const alreadyExists = existing.some((item) => item.id === listing.id);

  const isDefaultListing = defaultListings.some(
    (item) => item.id === listing.id,
  );

  if (alreadyExists || isDefaultListing) {
    throw new Error("A listing with this ID already exists.");
  }

  const updated = [listing, ...existing];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

// ==========================================
// UPDATE AN EXISTING OWNER LISTING
// ==========================================

export function updateListing(updatedListing: Listing): void {
  const existing = getOwnerListings();

  const exists = existing.some((listing) => listing.id === updatedListing.id);

  if (!exists) {
    throw new Error("This submitted listing could not be found.");
  }

  const updated = existing.map((listing) =>
    listing.id === updatedListing.id ? updatedListing : listing,
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

// ==========================================
// DELETE AN OWNER LISTING
// ==========================================

export function deleteListing(id: number): void {
  const existing = getOwnerListings();

  const updated = existing.filter((listing) => listing.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
}

// ==========================================
// SEARCH MARKETPLACE LISTINGS
// ==========================================

export function searchListings(keyword: string): Listing[] {
  const searchTerm = keyword.trim().toLowerCase();

  if (!searchTerm) {
    return getListings();
  }

  return getListings().filter((listing) => {
    const searchableText = [
      listing.title,
      listing.category,
      listing.type,
      listing.location,
      listing.details,
      listing.description || "",
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchTerm);
  });
}

// ==========================================
// GET RELATED LISTINGS
// ==========================================

export function getRelatedListings(
  currentId: number,
  category: "House" | "Car",
  limit: number = 3,
): Listing[] {
  return getListings()
    .filter(
      (listing) => listing.id !== currentId && listing.category === category,
    )
    .slice(0, limit);
}

// ==========================================
// MARKETPLACE STATISTICS
// ==========================================

export function getMarketplaceStats() {
  const allListings = getListings();

  return {
    total: allListings.length,

    houses: allListings.filter((listing) => listing.category === "House")
      .length,

    cars: allListings.filter((listing) => listing.category === "Car").length,

    forSale: allListings.filter((listing) => listing.type === "Sale").length,

    forRent: allListings.filter((listing) => listing.type === "Rent").length,

    ownerListings: getOwnerListings().length,
  };
}

// ==========================================
// OWNER DASHBOARD STATISTICS
// ==========================================

export function getOwnerStats() {
  const ownerListings = getOwnerListings();

  return {
    total: ownerListings.length,

    houses: ownerListings.filter((listing) => listing.category === "House")
      .length,

    cars: ownerListings.filter((listing) => listing.category === "Car").length,

    forSale: ownerListings.filter((listing) => listing.type === "Sale").length,

    forRent: ownerListings.filter((listing) => listing.type === "Rent").length,
  };
}

// ==========================================
// FORMAT PRICE IN ETHIOPIAN BIRR
// ==========================================

export function formatPrice(price: number): string {
  return `ETB ${price.toLocaleString("en-US")}`;
}

// ==========================================
// BACKWARD COMPATIBILITY
// ==========================================

// Keeps your existing imports working.
// For dynamic updates, prefer getListings().

export const listings: Listing[] = getListings();
