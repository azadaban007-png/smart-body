# NOVA SURFACES — Interactive Material Catalog

A five-page digital product catalog for a fictional architectural surface brand.
Not an e-commerce site: there is no cart, checkout or pricing. Each material is
presented as a page in a printed specimen book — hero interior, live 3D slab,
variant switching, technical record and detail photography.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build into dist/
```

Stack: React 19 + Vite, framer-motion for page transitions, three.js for the
interactive panel. Fonts are self-hosted through `@fontsource`.

## Structure

```
src/
  data/products.js          single source of truth: materials, variants, specs, copy
  pages/CatalogPage.jsx     page shell, routing, keyboard paging
  components/
    HeroStage.jsx           large interior image + editorial title block
    MaterialIndex.jsx       numbered strip linking all five materials
    SpecimenSection.jsx     viewer + variant switcher
    SlabViewer.jsx          three.js panel (lazy loaded)
    SlabFallback.jsx        photographic fallback when WebGL is unavailable
    SpecGrid.jsx            technical record
    DetailPhotography.jsx   surface, edge and in-situ study
    ContactFooter.jsx       contact details
    PageNav.jsx             prev / next + page counter (fixed)
    MaterialCompass.jsx     circular material selector (fixed)
public/assets/<slug>/       hero-<variant>.webp, tex-<variant>.webp, edge.webp
```

## Editing content

Everything textual lives in `src/data/products.js`: names, codes, thickness,
dimensions, composition, applications, variant names and finishes. Images are
referenced by path, so replacing a file in `public/assets/<slug>/` updates both
the photography and the 3D panel map.

## The 3D panel

`SlabViewer.jsx` builds a `BoxGeometry` at true architectural scale
(1220 × 2440 × thickness mm) so the edge view is dimensionally honest. It has
front / edge presets, inertia rotation, pinch and wheel zoom, and a projected
dimension callout drawn from the model's own edge vertices.

To swap in a real model later, replace `buildSlab()` with a `GLTFLoader` load and
keep the same `faceMaterial` and `+X` edge target; the camera rig, presets and
HUD stay unchanged. If WebGL is unavailable, `SlabFallback` renders photographic
views instead.

## Demo data

All products, specifications, contact numbers and links are fictional and
labelled as such in the interface. Imagery is illustrative.
