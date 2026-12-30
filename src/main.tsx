import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

// ==========================================
// PAGES
// ==========================================

import App from "./App";

import ListingDetails from "./pages/ListingDetails";

import ListProperty from "./pages/ListProperty";

import AddListing from "./pages/AddListing";

import MyListings from "./pages/MyListings";

import OwnerDashboard from "./pages/OwnerDashboard";

import EditListing from "./pages/EditListing";

// ==========================================
// GLOBAL STYLES
// ==========================================

import "./index.css";

// ==========================================
// APPLICATION ROUTER
// ==========================================

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* ================================== */}
        {/* PUBLIC MARKETPLACE */}
        {/* ================================== */}

        <Route path="/" element={<App />} />

        <Route path="/listing/:id" element={<ListingDetails />} />

        {/* ================================== */}
        {/* SELLER LISTING MANAGEMENT */}
        {/* ================================== */}

        <Route path="/list-property" element={<ListProperty />} />

        <Route path="/add-listing" element={<AddListing />} />

        <Route path="/my-listings" element={<MyListings />} />

        {/* ================================== */}
        {/* EDIT LISTING */}
        {/* ================================== */}

        <Route path="/edit-listing/:id" element={<EditListing />} />

        {/* ================================== */}
        {/* OWNER DASHBOARD */}
        {/* ================================== */}

        <Route path="/owner-dashboard" element={<OwnerDashboard />} />

        {/* ================================== */}
        {/* UNKNOWN ROUTES */}
        {/* ================================== */}

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
