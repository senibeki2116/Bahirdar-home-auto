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
}

export const listings: Listing[] = [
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
    details: "Automatic • Petrol",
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
    details: "Automatic • 7 Seats",
  },
];
