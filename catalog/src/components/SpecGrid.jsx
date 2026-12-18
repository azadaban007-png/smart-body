export default function SpecGrid({ product, variant }) {
  const cells = [
    { label: "Product name", value: `${product.name} — ${product.family}` },
    { label: "Product code", value: variant.code },
    { label: "Material composition", value: product.composition },
    { label: "Thickness", value: `${product.thickness} mm`, large: true },
    { label: "Dimensions", value: product.dimensions, sub: "Width × Height, per panel" },
    { label: "Surface finish", value: variant.finish },
    { label: "Available colours", value: product.variants.map((v) => v.name).join(" · ") },
    {
      label: "Recommended applications",
      value: product.applications.join(" · "),
    },
  ];

  return (
    <section className="specs" aria-labelledby="specs-title">
      <div className="specs__head">
        <div>
          <p className="eyebrow">Technical record</p>
          <h2 className="specs__title" id="specs-title">
            Specifications
          </h2>
        </div>
        <p className="eyebrow">{variant.code}</p>
      </div>

      <div className="specs__grid">
        {cells.map((cell) => (
          <div className="spec-cell" key={cell.label}>
            <p className="spec-cell__label">{cell.label}</p>
            <p className={`spec-cell__value${cell.large ? " spec-cell__value--lg" : ""}`}>
              {cell.value}
              {cell.sub ? <span className="spec-cell__sub">{cell.sub}</span> : null}
            </p>
          </div>
        ))}
      </div>

      <p className="specs__foot">
        Illustrative demo data — not verified manufacturer specifications.
      </p>
    </section>
  );
}
