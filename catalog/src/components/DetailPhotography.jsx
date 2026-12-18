export default function DetailPhotography({ product, variant }) {
  return (
    <section className="details" aria-labelledby="details-title">
      <div className="details__head">
        <div>
          <p className="eyebrow">Detail study</p>
          <h2 className="details__title" id="details-title">
            Surface &amp; edge
          </h2>
        </div>
        <p className="eyebrow">{variant.name}</p>
      </div>

      <div className="details__grid">
        <figure className="detail detail--macro">
          <div className="detail__frame">
            <img
              src={variant.texture}
              alt={`Close-up of the ${variant.name} surface texture`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="detail__caption">
            <span>Surface detail</span>
            <span>{variant.finish}</span>
          </figcaption>
        </figure>

        <figure className="detail detail--edge">
          <div className="detail__frame">
            <img
              src={product.edge}
              alt={`Cut edge of the ${product.name} panel showing ${product.thickness} mm thickness`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="detail__caption">
            <span>{product.edgeCaption}</span>
            <span>Cut edge</span>
          </figcaption>
        </figure>

        <figure className="detail detail--install">
          <div className="detail__frame">
            <img
              src={variant.hero}
              alt={`${product.name} installed in an interior`}
              loading="lazy"
              decoding="async"
            />
          </div>
          <figcaption className="detail__caption">
            <span>In situ</span>
            <span>{variant.name}</span>
          </figcaption>
        </figure>
      </div>

      <p className="specimen__note" style={{ marginTop: 18, maxWidth: "58ch" }}>
        {product.detailCaption}
      </p>
    </section>
  );
}
