import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import ListingDetails from "./pages/ListingDetails";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/listing/:id" element={<ListingDetails />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
);
