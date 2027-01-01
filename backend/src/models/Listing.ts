import mongoose, { Schema } from "mongoose";

export interface IListing {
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
  images: string[];
  ownerName?: string;
  phone?: string;
}

const listingSchema = new Schema<IListing>(
  {
    id: {
      type: Number,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: String,
      enum: ["House", "Car"],
      required: true,
    },

    type: {
      type: String,
      enum: ["Sale", "Rent"],
      required: true,
    },

    price: {
      type: Number,
      required: true,
      min: 0,
    },

    priceLabel: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    details: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      default: "",
    },

    images: {
      type: [String],
      default: [],
    },

    ownerName: {
      type: String,
      trim: true,
    },

    phone: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// Keep listings organized by newest first.
listingSchema.index({ createdAt: -1 });

const Listing = mongoose.model<IListing>("Listing", listingSchema);

export default Listing;
