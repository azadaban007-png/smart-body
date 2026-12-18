import { AnimatePresence, motion } from "framer-motion";
import { products } from "../data/products.js";

const EASE = [0.22, 0.61, 0.36, 1];

export default function HeroStage({ product, variant }) {
  return (
    <section className="hero" aria-labelledby="product-title">
      <div className="hero__frame">
        <AnimatePresence initial={false}>
          <motion.img
            key={variant.hero}
            className="hero__image"
            src={variant.hero}
            alt={`${product.name} in ${variant.name}, installed in an architectural interior`}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
            fetchPriority="high"
            decoding="async"
          />
        </AnimatePresence>
        <div className="hero__scrim" aria-hidden="true" />
        <div className="hero__caption">
          <p className="hero__family">
            {product.family} — {product.number} / {String(products.length).padStart(2, "0")}
          </p>
          <h1 className="hero__title" id="product-title">
            {product.name}
          </h1>
          <p className="hero__subtitle">{product.subtitle}</p>
        </div>
      </div>

      <aside className="hero__gutter">
        <div className="hero__gutter-top">
          <p className="hero__counter">
            {product.number} <span>/ {String(products.length).padStart(2, "0")}</span>
          </p>
          <p className="hero__vertical">Nova Surfaces · Digital Material Catalog</p>
        </div>

        <div className="hero__gutter-bottom">
          <p className="hero__story">{product.story}</p>
          <p className="eyebrow">
            Now showing · {variant.name} · {variant.finish}
          </p>
          <p className="hero__note">
            {product.thickness} mm · {product.dimensions} · {product.composition}
          </p>
        </div>
      </aside>
    </section>
  );
}
