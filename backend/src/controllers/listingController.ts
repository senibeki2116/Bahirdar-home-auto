import { Request, Response } from "express";
import Listing from "../models/Listing";

// GET all listings
export const getListings = async (_req: Request, res: Response) => {
  try {
    const listings = await Listing.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: listings.length,
      data: listings,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve listings.",
    });
  }
};

// GET one listing
export const getListingById = async (req: Request, res: Response) => {
  try {
    const listing = await Listing.findOne({ id: Number(req.params.id) });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: listing,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve listing.",
    });
  }
};

// CREATE listing
export const createListing = async (req: Request, res: Response) => {
  try {
    const {
      title,
      category,
      type,
      price,
      priceLabel,
      location,
      image,
      details,
      description,
      images,
      ownerName,
      phone,
    } = req.body;

    if (
      !title ||
      !category ||
      !type ||
      price === undefined ||
      !priceLabel ||
      !location ||
      !image ||
      !details
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required listing fields.",
      });
    }

    if (!Number.isFinite(Number(price)) || Number(price) < 0) {
      return res.status(400).json({
        success: false,
        message: "Price must be a valid non-negative number.",
      });
    }

    const lastListing = await Listing.findOne().sort({ id: -1 });
    const id = lastListing ? lastListing.id + 1 : 1;

    const listing = await Listing.create({
      id,
      title,
      category,
      type,
      price: Number(price),
      priceLabel,
      location,
      image,
      details,
      description,
      images: Array.isArray(images) ? images : [image],
      ownerName,
      phone,
    });

    return res.status(201).json({
      success: true,
      message: "Listing created successfully.",
      data: listing,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to create listing.",
    });
  }
};

// UPDATE listing
export const updateListing = async (req: Request, res: Response) => {
  try {
    const listing = await Listing.findOneAndUpdate(
      { id: Number(req.params.id) },
      req.body,
      { new: true, runValidators: true },
    );

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Listing updated successfully.",
      data: listing,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update listing.",
    });
  }
};

// DELETE listing
export const deleteListing = async (req: Request, res: Response) => {
  try {
    const listing = await Listing.findOneAndDelete({
      id: Number(req.params.id),
    });

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Listing deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to delete listing.",
    });
  }
};
