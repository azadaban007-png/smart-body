import { Link } from "react-router-dom";
import { products } from "../data/products.js";

const RADIUS = 40; // percentage of the ring radius

export default function MaterialCompass({ current }) {
  const total = products.length;

  return (
    <nav className="compass" aria-label="Material compass">
      <div className="compass__ring" aria-hidden="true" />
      <p className="compass__center">
        {products.find((p) => p.slug === current)?.number}
        <br />
        <span style={{ color: "rgba(26,26,26,0.45)" }}>/ {String(total).padStart(2, "0")}</span>
      </p>
      {products.map((p, i) => {
        const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
        const left = 50 + Math.cos(angle) * RADIUS;
        const top = 50 + Math.sin(angle) * RADIUS;
        return (
          <Link
            key={p.slug}
            to={`/material/${p.slug}`}
            className="compass__dot"
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-current={p.slug === current ? "page" : undefined}
            aria-label={`${p.number} ${p.name}`}
          >
            {p.number}
          </Link>
        );
      })}
    </nav>
  );
}
