import { Link } from "react-router-dom";
import { products } from "../data/products.js";

export default function MaterialIndex({ current }) {
  return (
    <nav className="material-index" aria-label="All materials">
      {products.map((p) => (
        <Link
          key={p.slug}
          to={`/material/${p.slug}`}
          className="material-index__item"
          aria-current={p.slug === current ? "page" : undefined}
        >
          <span className="material-index__num">{p.number}</span>
          <span>{p.name}</span>
        </Link>
      ))}
    </nav>
  );
}
