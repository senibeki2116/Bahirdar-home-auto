import dotenv from "dotenv";
import mongoose from "mongoose";

import Listing from "../src/models/Listing";
import { listings } from "../../frontend/src/data/listings";

dotenv.config({ path: "./.env" });

const seedListings = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is missing from backend/.env");
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log("Connected to MongoDB.");

    for (const listing of listings) {
      await Listing.updateOne(
        { id: listing.id },
        {
          $setOnInsert: {
            ...listing,
            images: listing.images ?? [listing.image],
          },
        },
        { upsert: true },
      );
    }

    const count = await Listing.countDocuments();

    console.log("Demo listings imported successfully!");
    console.log(`Total listings in database: ${count}`);
  } catch (error) {
    console.error("Import failed:", error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedListings();
