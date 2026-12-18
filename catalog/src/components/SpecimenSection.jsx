import { Suspense, lazy } from "react";

const SlabViewer = lazy(() => import("./SlabViewer.jsx"));

function ViewerLoading({ variant }) {
  return (
    <div className="viewer">
      <div className="viewer__loading">
        <img
          src={variant.texture}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.35,
          }}
        />
        <span style={{ position: "relative" }}>Preparing specimen</span>
      </div>
    </div>
  );
}

export default function SpecimenSection({ product, variant, onVariantChange }) {
  return (
    <section className="specimen" aria-labelledby="specimen-title">
      <div className="specimen__viewer">
        <Suspense fallback={<ViewerLoading variant={variant} />}>
          <SlabViewer product={product} variant={variant} />
        </Suspense>
      </div>

      <div className="specimen__aside">
        <div>
          <div className="specimen__head">
            <div>
              <p className="eyebrow">Specimen — interactive panel</p>
              <h2 className="specimen__title" id="specimen-title">
                The slab, in the round
              </h2>
            </div>
            <span className="specimen__code">{variant.code}</span>
          </div>
          <p className="specimen__note" style={{ marginTop: 14 }}>
            A {product.thickness} mm panel modelled to its real proportions —
            drag to rotate, scroll or pinch to zoom, or use the controls below.
          </p>
        </div>

        <div>
          <p className="eyebrow" style={{ marginBottom: 12 }}>
            Colour &amp; finish — {product.variants.length} variants
          </p>
          <div className="variants" role="group" aria-label="Colour and finish variants">
            {product.variants.map((v) => (
              <button
                key={v.id}
                type="button"
                className="variant"
                aria-pressed={v.id === variant.id}
                onClick={() => onVariantChange(v.id)}
              >
                <span className="variant__slab">
                  <img className="variant__image" src={v.texture} alt="" loading="lazy" />
                  <span className="variant__check" aria-hidden="true">
                    <svg width="9" height="9" viewBox="0 0 10 10" fill="none">
                      <path
                        d="M1.5 5.2 3.9 7.6 8.5 2.6"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </span>
                <span className="variant__meta">
                  <span className="variant__name">{v.name}</span>
                  <span className="variant__finish">{v.finish}</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="specimen__foot">
          <p className="specimen__note">
            Dimensions and thickness are illustrative demo data. The panel
            geometry is modelled to scale for this demonstration.
          </p>
          <p className="specimen__selected">
            {variant.name}
            <br />
            <span style={{ color: "var(--ink-45)" }}>
              {variant.finish} · {product.thickness} mm
            </span>
          </p>
        </div>

        <p className="sr-only" aria-live="polite">
          {`Now viewing ${product.name} in ${variant.name}, ${product.thickness} millimetre thickness, ${variant.finish.toLowerCase()} finish.`}
        </p>
      </div>
    </section>
  );
}
