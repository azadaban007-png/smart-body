import { Link } from "react-router-dom";
import { products } from "../data/products.js";

export default function PageNav({ prev, next, index }) {
  return (
    <nav className="page-nav" aria-label="Catalog pagination">
      <Link className="page-nav__btn" to={`/material/${prev.slug}`} aria-label={`Previous material: ${prev.name}`}>
        <span aria-hidden="true">←</span>
        <span className="page-nav__name">
          {prev.number} {prev.name}
        </span>
      </Link>
      <p className="page-nav__count">
        {index} <span>/ {String(products.length).padStart(2, "0")}</span>
      </p>
      <Link className="page-nav__btn" to={`/material/${next.slug}`} aria-label={`Next material: ${next.name}`}>
        <span className="page-nav__name">
          {next.number} {next.name}
        </span>
        <span aria-hidden="true">→</span>
      </Link>
    </nav>
  );
}
