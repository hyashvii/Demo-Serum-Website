# AURELLE — Serum E-commerce (React + Express)

## Run
```
npm run install:all   # installs root, client and server (no workspaces/symlinks, works on Windows)
npm run dev     # client http://localhost:5173, API http://localhost:5001
```
Requires Node 18+.

## Structure
- `client/` Vite + React. `sections/` (Hero, Showcase, Shop, Extras), `pages/Product.jsx`, `components/`, `context/CartContext.jsx` (cart persisted in localStorage).
- `server/` Express. `data/products.js` (19 products, 15 reviews), `routes/api.js`, `controllers/`.
- API: `GET /api/products`, `/api/products/:id`, `/api/categories`, `/api/reviews`, `POST /api/newsletter`, `POST /api/checkout` (mock, no payment).

## Hero, bottles and sections
- **Hero** (`client/src/sections/Hero.jsx`): the model photo (`public/img/hero-model.webp`) fades in holding a serum, gently pushes in, blurs and fades out. Then every bottle in `HERO_BOTTLES` (`client/src/data/features.js`) appears one after another: each slides in from a soft blur, rests, and slides away as the next arrives (no rotation). Timing: `P` (seconds per bottle) and `normal()` at the top of the file. To add a bottle, add one line to `HERO_BOTTLES`. The typewriter sentences are `LINES` in the same data file. The hero background is one fixed colour (`.hx` in `premium.css`).
- **Every drop, explained** (`sections/FeatureStage.jsx`): a skin cross-section where one drop travels down through the layers, one stage per step. Copy is `VARIANTS[].journey` in `data/features.js`.
- **Floating background** (`components/FloatingBg.jsx`): serum-like bubbles, drops, leaves, molecules and droppers drifting behind the whole page. Count, speed and colours are at the top of the file; styles are at the end of `premium.css`.
- **Why AURELLE**, **Ingredient journal** and **The ritual** are in `sections/Why.jsx`, `Ingredients.jsx` and `Ritual.jsx`.
- The professional UI pass (buttons, cards, inputs, header, serif headlines) is `client/src/styles/pro.css`; change `--ink` there to retint the buttons.
- Page colours (calm whitish-cream) are the `:root` variables and `body` rule near the end of `client/src/styles/premium.css`.

## Adding more product images
1. Put the PNG anywhere and run `python3 tools/make-cutout.py input.png client/public/img/cut/name.webp` (needs `pip install pillow numpy scipy`). It removes a grey/white checkerboard that was baked into the picture and leaves real transparency. Images that already have a true alpha channel can simply be converted to WebP.
- (Six extra demo bottles were generated from the three supplied ones with `tools/make-variants.py`; replace them with real images any time by overwriting the files in `client/public/img/cut/`.)
2. Add the product in `server/src/data/products.js` (`mk(...)` line plus the `CUT` map at the top).
3. To show it in the hero, add one line to `HERO_BOTTLES` in `client/src/data/features.js`.

## Honest notes
- The redesigned front end was bundled with esbuild and checked in a headless browser (hero variants, journal, ritual, showcase, product page, mobile hero). `npm run dev` itself was not run here, so expect to fix small issues.
- The Retinol, Hydra Glow and Cica Repair prices, ratings and reviews are placeholders.
- Seven products use real photos or cutouts in `client/public/img/`. Veil Tranexamic, Halo Arbutin and Soft Renew still use a built-in SVG bottle (set `img`/`cut` in `server/src/data/products.js`). Product details are fictional demo data.
- Checkout is a mock confirmation. Newsletter signups are kept in server memory.
- Product claims are deliberately cautious; this is fictional demo data.
