import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import CatalogPage from "./pages/CatalogPage.jsx";
import { products } from "./data/products.js";

const first = products[0].slug;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/material/${first}`} replace />} />
        <Route path="/material/:slug" element={<CatalogPage />} />
        <Route path="*" element={<Navigate to={`/material/${first}`} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
