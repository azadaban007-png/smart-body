import { brand } from "../data/products.js";

function WhatsAppIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2.5a9.4 9.4 0 0 0-8 14.36L2.5 21.5l4.78-1.5a9.4 9.4 0 1 0 4.76-17.5Zm0 1.7a7.7 7.7 0 1 1-3.94 14.32l-.28-.17-2.83.89.9-2.74-.18-.29A7.7 7.7 0 0 1 12.04 4.2Zm-2.7 3.6c-.2 0-.5.07-.72.33-.23.26-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.17 1.68 2.68 4.08 3.65 2 .81 2.4.65 2.84.6.43-.04 1.4-.57 1.6-1.13.2-.55.2-1.03.14-1.13-.06-.1-.23-.16-.48-.28-.25-.12-1.4-.69-1.62-.77-.22-.08-.38-.12-.54.12-.16.25-.62.8-.76.96-.14.17-.28.19-.52.07-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.1-.5.12-.12.25-.29.37-.43.12-.14.16-.24.25-.4.08-.17.04-.31-.02-.43-.06-.12-.54-1.3-.74-1.78-.2-.47-.39-.4-.54-.4h-.46Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.1" cy="6.9" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function ContactFooter() {
  const whatsappHref = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(
    "Hello NOVA SURFACES — I would like to request samples from the digital catalog.",
  )}`;

  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__top">
        <div>
          <p className="contact__brand">{brand.name}</p>
          <p className="contact__tagline">{brand.tagline}</p>
          <a
            className="contact__cta contact__cta--whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noreferrer noopener"
          >
            <WhatsAppIcon />
            WhatsApp us
          </a>
        </div>

        <div>
          <h2 id="contact-title" className="eyebrow" style={{ marginBottom: 18 }}>
            Contact — demo details
          </h2>
          <div className="contact__rows">
            <div className="contact__row">
              <span className="contact__label">Phone</span>
              <a className="contact__value" href={brand.phoneHref}>
                {brand.phone}
              </a>
            </div>
            <div className="contact__row">
              <span className="contact__label">WhatsApp</span>
              <a
                className="contact__value"
                href={whatsappHref}
                target="_blank"
                rel="noreferrer noopener"
              >
                {brand.phone} <span className="contact__label">demo number</span>
              </a>
            </div>
            <div className="contact__row">
              <span className="contact__label">Website</span>
              <a
                className="contact__value"
                href={brand.websiteHref}
                target="_blank"
                rel="noreferrer noopener"
              >
                {brand.websiteLabel}
              </a>
            </div>
            <div className="contact__row">
              <span className="contact__label">Instagram</span>
              <a
                className="contact__value"
                href={brand.instagramHref}
                target="_blank"
                rel="noreferrer noopener"
                title="Placeholder Instagram link"
              >
                <InstagramIcon /> @novasurfaces <span className="contact__label">placeholder</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="contact__bottom">
        <p className="contact__closing">{brand.closing}</p>
        <p className="contact__demo">{brand.demoNote}</p>
      </div>
    </footer>
  );
}
