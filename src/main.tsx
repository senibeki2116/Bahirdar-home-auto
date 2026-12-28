import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import ListingDetails from "./pages/ListingDetails";
import ListProperty from "./pages/ListProperty";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* HOMEPAGE */}
        <Route path="/" element={<App />} />

        {/* LISTING DETAILS */}
        <Route path="/listing/:id" element={<ListingDetails />} />

        {/* POST A LISTING */}
        <Route path="/list-property" element={<ListProperty />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
