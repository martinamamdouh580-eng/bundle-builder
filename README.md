# Bundle Builder

A React take-home implementation of the two-column security-system bundle builder:
a 4-step accordion on the left, a live review panel on the right.

## Run it

Requires Node 18+.

```bash
npm install
npm run dev
```

Then open the printed local URL (defaults to `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## How it's built

- **Vite + React**, no other framework.
- `src/data/products.json` is the single source of truth for all copy, pricing,
  variants, and step structure. Every step and every card is rendered from this
  file — there's no per-product JSX anywhere in the tree.
- `src/hooks/useBundleState.js` owns all app state: selections (per product,
  per variant), which variant chip is "active" on each card, which step is
  open, derived line items, and totals. Everything else is presentational.
- Selections are keyed as `{ [productId]: { [variantId]: quantity } }`, so a
  product with color variants tracks each color's count independently, and the
  card only ever displays/edits the count for whichever variant is currently
  selected — per the spec's Red/Blue example.
- `localStorage` is used two ways:
  - A live snapshot is written once on first load so a page refresh mid-session
    never loses in-progress work.
  - "Save my system for later" writes an explicit, timestamped snapshot. On next
    load, that snapshot (if present) is what's restored — that's the flow the
    spec asks for (configure → save → leave → return → it's all still there).

## Decisions & tradeoffs

- **Product photography**: real Figma-exported photos are used for the 5
  products that were visible in the shared screenshots (Wyze Cam v4, Wyze
  Cam Pan v3, Sense Motion Sensor, Sense Hub, MicroSD Card) — they live in
  `public/products/` and are wired in via an `image` field per product in
  `products.json`. The Cam Pan v3 asset has its "Save 12%" badge baked into
  the exported image itself, so that product's `badge` is set to `null` in
  the data rather than double-badging it. Every other product (never shown
  expanded in the screenshots I received) still uses a simple line-icon
  placeholder in the same image slot — swapping in a real photo for any of
  them is the same one-line `image` field change.
- **Pricing math**: the mock's own review-panel numbers for multi-quantity
  lines aren't a clean multiple of the per-unit price shown on the card (e.g.
  a 2-unit line's "compare" total isn't 2× the card's unit compare price),
  which reads like the mock was hand-typed rather than computed. I implemented
  straightforward `unit price × quantity` math everywhere instead of trying to
  reverse-engineer whatever produced those specific numbers — it's the
  correct/expected behavior for a real bundle builder and keeps totals
  internally consistent as quantities change.
- **Sensors & Accessories steps**: the shared screenshots only ever show the
  Cameras step expanded, so the Plan/Sensors/Accessories catalogs (beyond the
  items that are visible pre-populated in the review panel) are my own
  reasonable fill-in, written in the same product-copy style.
- **"N selected" & chevron**: shows the count only while a step is open (with
  an up chevron); collapsed steps show just a down chevron, per the written
  spec. This also matches the two desktop screenshots.
- **Financing line**: shown as `subtotal / 12`. It's a placeholder formula —
  there's no real financing partner wired up, same as Checkout.
- **Mobile**: the real design uses a flatter, borderless list style for
  collapsed steps on mobile that differs from the desktop card style. I kept
  one consistent card-based accordion across breakpoints rather than
  maintaining two visual systems — it stays fully usable and coherent down to
  phone width, which is what the brief asks for; it just isn't a pixel-for-
  pixel mobile reproduction.
- **Checkout**: intentionally a dead-end button (disabled when the cart is
  empty) — the brief says a placeholder is fine.

## Not finished / would do next with more time

- Real product photography instead of icon placeholders.
- A tiny JSON schema / TypeScript types for `products.json` so a malformed
  entry fails fast instead of silently rendering oddly.
- Automated tests (variant-isolation behavior and the save/restore flow are
  the two things I'd cover first).
