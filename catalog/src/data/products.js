/**
 * Single source of truth for the catalog.
 *
 * Every value below is illustrative demo data for a fictional brand — it is not
 * a verified manufacturer specification. To adapt the catalog to a real brand,
 * edit this file (names, codes, thickness, copy, contact details) and drop the
 * matching images into `public/assets/<slug>/`.
 */

const asset = (slug, file) => `/assets/${slug}/${file}`;

export const brand = {
  name: "NOVA SURFACES",
  tagline: "Architectural Surface Materials",
  volume: "Digital Material Catalog — Volume I",
  phone: "+98 912 000 0000",
  phoneHref: "tel:+989120000000",
  whatsapp: "989120000000",
  websiteLabel: "www.novasurfaces.example",
  websiteHref: "http://www.novasurfaces.example",
  instagramHref: "https://instagram.com/novasurfaces.example",
  closing: "Explore materials. Discover possibilities.",
  demoNote:
    "Demonstration catalog. Products, specifications and contact details are fictional and illustrative.",
};

export const products = [
  {
    slug: "calacatta-white",
    number: "01",
    name: "Calacatta White",
    family: "Marble Surface",
    subtitle: "Book-matched white marble with warm, travelling veining.",
    story:
      "A luminous white field crossed by slow, warm veins. Specified where light has to travel across a room and still feel calm.",
    code: "NV-CAL-W01",
    thickness: 6,
    dimensions: "1220 × 2440 mm",
    composition: "Sintered mineral composite with natural marble minerals",
    applications: ["Feature walls", "Reception counters", "Bathroom vanities"],
    edgeHex: "#E4DFD5",
    variants: [
      {
        id: "bianco",
        name: "Calacatta Bianco",
        finish: "Polished",
        hex: "#EFEAE1",
        code: "NV-CAL-W01-B",
        hero: asset("calacatta-white", "hero-bianco.webp"),
        texture: asset("calacatta-white", "tex-bianco.webp"),
      },
      {
        id: "grey",
        name: "Calacatta Grey",
        finish: "Honed",
        hex: "#E2E2DF",
        code: "NV-CAL-W01-G",
        hero: asset("calacatta-white", "hero-grey.webp"),
        texture: asset("calacatta-white", "tex-grey.webp"),
      },
      {
        id: "oro",
        name: "Calacatta Oro",
        finish: "Polished",
        hex: "#EBDDC7",
        code: "NV-CAL-W01-O",
        hero: asset("calacatta-white", "hero-oro.webp"),
        texture: asset("calacatta-white", "tex-oro.webp"),
      },
    ],
    edge: asset("calacatta-white", "edge.webp"),
    edgeCaption: "Cut edge · 6 mm",
    detailCaption:
      "Hand-selected veining, continuous across adjacent panels when book-matched.",
  },
  {
    slug: "nero-black",
    number: "02",
    name: "Nero Black",
    family: "Marble Surface",
    subtitle: "Deep black marble held in a mirror-calm polish.",
    story:
      "Black that reads as depth rather than absence. The surface holds reflections quietly and lets the room do the talking.",
    code: "NV-NER-B02",
    thickness: 12,
    dimensions: "1220 × 2440 mm",
    composition: "Sintered mineral composite with basalt minerals",
    applications: ["Kitchen islands", "Bar fronts", "Wall cladding"],
    edgeHex: "#2A2A2B",
    variants: [
      {
        id: "marquina",
        name: "Nero Marquina",
        finish: "Polished",
        hex: "#1C1C1D",
        code: "NV-NER-B02-M",
        hero: asset("nero-black", "hero-marquina.webp"),
        texture: asset("nero-black", "tex-marquina.webp"),
      },
      {
        id: "assoluto",
        name: "Nero Assoluto",
        finish: "Polished",
        hex: "#111112",
        code: "NV-NER-B02-A",
        hero: asset("nero-black", "hero-assoluto.webp"),
        texture: asset("nero-black", "tex-assoluto.webp"),
      },
      {
        id: "bronze",
        name: "Nero Bronze",
        finish: "Brushed",
        hex: "#23201C",
        code: "NV-NER-B02-B",
        hero: asset("nero-black", "hero-bronze.webp"),
        texture: asset("nero-black", "tex-bronze.webp"),
      },
    ],
    edge: asset("nero-black", "edge.webp"),
    edgeCaption: "Cut edge · 12 mm",
    detailCaption:
      "A brushed variant that scatters light, keeping large black fields from reading flat.",
  },
  {
    slug: "travertine-beige",
    number: "03",
    name: "Travertine Beige",
    family: "Travertine Surface",
    subtitle: "Vein-cut travertine in a warm, quiet beige.",
    story:
      "Sedimentary banding, calm and horizontal. A material that softens daylight and makes small rooms feel unhurried.",
    code: "NV-TRV-B03",
    thickness: 12,
    dimensions: "1220 × 2440 mm",
    composition: "Sintered mineral composite with limestone minerals",
    applications: ["Bathrooms", "Spa and wellness areas", "Lobby walls"],
    edgeHex: "#D3C0A4",
    variants: [
      {
        id: "classic",
        name: "Travertine Classic",
        finish: "Honed",
        hex: "#DCCBAF",
        code: "NV-TRV-B03-C",
        hero: asset("travertine-beige", "hero-classic.webp"),
        texture: asset("travertine-beige", "tex-classic.webp"),
      },
      {
        id: "walnut",
        name: "Travertine Walnut",
        finish: "Honed",
        hex: "#B69C7E",
        code: "NV-TRV-B03-W",
        hero: asset("travertine-beige", "hero-walnut.webp"),
        texture: asset("travertine-beige", "tex-walnut.webp"),
      },
      {
        id: "silver",
        name: "Travertine Silver",
        finish: "Honed",
        hex: "#D5D1C6",
        code: "NV-TRV-B03-S",
        hero: asset("travertine-beige", "hero-silver.webp"),
        texture: asset("travertine-beige", "tex-silver.webp"),
      },
    ],
    edge: asset("travertine-beige", "edge.webp"),
    edgeCaption: "Cut edge · 12 mm",
    detailCaption:
      "Filled and honed, the open pore structure is levelled without losing its character.",
  },
  {
    slug: "silver-grey",
    number: "04",
    name: "Silver Grey",
    family: "Stone Surface",
    subtitle: "Fine-grained grey stone with an even, matte surface.",
    story:
      "An architectural neutral. Fine grain, no drama — the surface that lets structure, light and proportion lead.",
    code: "NV-SLV-G04",
    thickness: 3,
    dimensions: "1220 × 2440 mm",
    composition: "Sintered mineral composite with granite minerals",
    applications: ["Entry halls", "Stair cores", "Exterior soffits"],
    edgeHex: "#BDBDBB",
    variants: [
      {
        id: "fog",
        name: "Silver Fog",
        finish: "Honed",
        hex: "#C9C9C6",
        code: "NV-SLV-G04-F",
        hero: asset("silver-grey", "hero-fog.webp"),
        texture: asset("silver-grey", "tex-fog.webp"),
      },
      {
        id: "graphite",
        name: "Silver Graphite",
        finish: "Honed",
        hex: "#4C4E4F",
        code: "NV-SLV-G04-G",
        hero: asset("silver-grey", "hero-graphite.webp"),
        texture: asset("silver-grey", "tex-graphite.webp"),
      },
      {
        id: "ash",
        name: "Silver Ash",
        finish: "Honed",
        hex: "#A9A7A1",
        code: "NV-SLV-G04-A",
        hero: asset("silver-grey", "hero-ash.webp"),
        texture: asset("silver-grey", "tex-ash.webp"),
      },
    ],
    edge: asset("silver-grey", "edge.webp"),
    edgeCaption: "Cut edge · 3 mm",
    detailCaption:
      "A 3 mm profile for renovation work, where floor and wall build-up has to stay minimal.",
  },
  {
    slug: "onyx-gold",
    number: "05",
    name: "Onyx Gold",
    family: "Onyx Surface",
    subtitle: "Backlit onyx with amber depth and sweeping veins.",
    story:
      "The one material in the collection that is also a light source. Translucent layers carry warmth through the panel.",
    code: "NV-ONX-G05",
    thickness: 6,
    dimensions: "1220 × 2440 mm",
    composition: "Sintered mineral composite with translucent mineral layers",
    applications: ["Backlit feature walls", "Bar fronts", "Hospitality lobbies"],
    edgeHex: "#C79B4E",
    variants: [
      {
        id: "honey",
        name: "Onyx Honey",
        finish: "Polished",
        hex: "#C9922F",
        code: "NV-ONX-G05-H",
        hero: asset("onyx-gold", "hero-honey.webp"),
        texture: asset("onyx-gold", "tex-honey.webp"),
      },
      {
        id: "pearl",
        name: "Onyx Pearl",
        finish: "Polished",
        hex: "#EDE4D4",
        code: "NV-ONX-G05-P",
        hero: asset("onyx-gold", "hero-pearl.webp"),
        texture: asset("onyx-gold", "tex-pearl.webp"),
      },
      {
        id: "gold",
        name: "Onyx Gold",
        finish: "Polished",
        hex: "#A97A2B",
        code: "NV-ONX-G05-G",
        hero: asset("onyx-gold", "hero-gold.webp"),
        texture: asset("onyx-gold", "tex-gold.webp"),
      },
    ],
    edge: asset("onyx-gold", "edge.webp"),
    edgeCaption: "Cut edge · 6 mm",
    detailCaption:
      "Translucency holds through the panel, so the edge glows when the wall is lit from behind.",
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);

export const neighbours = (slug) => {
  const i = products.findIndex((p) => p.slug === slug);
  return {
    index: i,
    prev: products[(i - 1 + products.length) % products.length],
    next: products[(i + 1) % products.length],
  };
};
