/**
 * Photographic fallback for the interactive viewer.
 *
 * Used when WebGL is unavailable. It keeps the same information architecture as
 * the 3D specimen (face + cut edge) so replacing it with a GLB model later does
 * not change the surrounding layout.
 */
export default function SlabFallback({ product, variant }) {
  return (
    <div className="viewer__fallback">
      <figure>
        <img src={variant.texture} alt={`${variant.name} panel face`} />
        <figcaption>Face · {variant.finish}</figcaption>
      </figure>
      <figure>
        <img
          src={product.edge}
          alt={`${product.name} cut edge, ${product.thickness} mm thick`}
        />
        <figcaption>Edge · {product.thickness} mm</figcaption>
      </figure>
      <p className="viewer__fallback-note">
        3D viewer unavailable in this browser — showing photographic views.
      </p>
    </div>
  );
}
