import { brand } from "../data/products.js";

export default function Masthead() {
  return (
    <header className="masthead">
      <a className="masthead__brand" href="/" aria-label={`${brand.name} — catalog home`}>
        {brand.name}
      </a>
      <p className="masthead__volume">{brand.volume}</p>
      <div className="masthead__right">
        <a className="masthead__contact" href="#contact">
          Contact
        </a>
      </div>
    </header>
  );
}
