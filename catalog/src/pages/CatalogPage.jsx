import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { brand, getProduct, neighbours, products } from "../data/products.js";
import Masthead from "../components/Masthead.jsx";
import HeroStage from "../components/HeroStage.jsx";
import MaterialIndex from "../components/MaterialIndex.jsx";
import SpecimenSection from "../components/SpecimenSection.jsx";
import SpecGrid from "../components/SpecGrid.jsx";
import DetailPhotography from "../components/DetailPhotography.jsx";
import ContactFooter from "../components/ContactFooter.jsx";
import PageNav from "../components/PageNav.jsx";
import MaterialCompass from "../components/MaterialCompass.jsx";

const EASE = [0.22, 0.61, 0.36, 1];

export default function CatalogPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = getProduct(slug) || products[0];
  const { prev, next } = neighbours(product.slug);

  const [variantId, setVariantId] = useState(product.variants[0].id);

  // Every material opens on its first variant, like turning to a fresh page.
  useEffect(() => {
    setVariantId(product.variants[0].id);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [product.slug]);

  useEffect(() => {
    document.title = `${product.name} — ${brand.name}`;
  }, [product.name]);

  // Left / right arrows turn the page, like a printed catalog.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const tag = event.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "ArrowRight") navigate(`/material/${next.slug}`);
      if (event.key === "ArrowLeft") navigate(`/material/${prev.slug}`);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, next.slug, prev.slug]);

  const variant =
    product.variants.find((v) => v.id === variantId) || product.variants[0];

  return (
    <div className="page-shell">
      <Masthead />

      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          key={product.slug}
          initial={{ opacity: 0, x: 26 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -18 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <HeroStage product={product} variant={variant} />
          <MaterialIndex current={product.slug} />
          <SpecimenSection
            product={product}
            variant={variant}
            onVariantChange={setVariantId}
          />
          <SpecGrid product={product} variant={variant} />
          <DetailPhotography product={product} variant={variant} />
        </motion.main>
      </AnimatePresence>

      <ContactFooter />
      <PageNav prev={prev} next={next} index={product.number} />
      <MaterialCompass current={product.slug} />
    </div>
  );
}
