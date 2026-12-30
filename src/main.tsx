import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import AddListing from "./pages/AddListing";
// ==========================================
// PAGES
// ==========================================
import MyListings from "./pages/MyListings";
import App from "./App";
import ListingDetails from "./pages/ListingDetails";
import ListProperty from "./pages/ListProperty";
import OwnerDashboard from "./pages/OwnerDashboard";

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
        {/* HOMEPAGE */}
        <Route path="/" element={<App />} />

        {/* HOUSE AND CAR LISTING DETAILS */}
        <Route path="/listing/:id" element={<ListingDetails />} />

        {/* LIST YOUR PROPERTY */}
        <Route path="/list-property" element={<ListProperty />} />
        <Route path="/add-listing" element={<AddListing />} />
        {/* OWNER DASHBOARD */}
        <Route path="/owner-dashboard" element={<OwnerDashboard />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/add-listing" element={<AddListing />} />
        {/* UNKNOWN URLS */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
