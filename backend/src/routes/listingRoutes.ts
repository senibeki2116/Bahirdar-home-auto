import { Router } from "express";

import {
  getListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
} from "../controllers/listingController";

const router = Router();

// GET /api/listings
router.get("/", getListings);

// GET /api/listings/:id
router.get("/:id", getListingById);

// POST /api/listings
router.post("/", createListing);

// PUT /api/listings/:id
router.put("/:id", updateListing);

// DELETE /api/listings/:id
router.delete("/:id", deleteListing);

export default router;
