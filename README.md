# Afends storefront recreation

Built with React and Vite in the Ogila workspace. Permission to reproduce the reference was confirmed by the user. The optional `clone-website` agent skill is local-only and is not part of the Git repository; it is not required to run or build the site.

## Run

```sh
npm install
npm run dev
```

Production preview:

```sh
npm run build
npm run preview -- --port 4173
```

Open http://localhost:4173.

## Included

- Responsive homepage with a muted, looping campaign video and a pause control; clicking the video or SHOP NOW opens the Shop All Bags page. Includes merchandising panels, collections, editorial images and footer.
- 8 supplied bags grouped by type, 16 supplied women’s products grouped by category, 24 captured men’s products, and local images/videos in `public/assets`.
- Collection and product routes, product filtering/sorting, hover images and quick add.
- Search, size validation, shopping-bag quantities/removal and localStorage persistence.
- Mobile navigation, keyboard focus indicators, Escape dismissal and dialog focus trapping.
- Local Contact Us and Delivery & Shipping pages, linked from the help-desk footer. Contact and stockist details use OGILA's official Instagram bio; shipping costs and timing are handled as enquiries, not unverified promises.
- Local About, community gallery and OGILA News pages.

This is a presentation-layer snapshot. Bag and women’s prices use the naira amounts in the supplied filenames. Bags are listed as one size. Legacy men’s prices are converted from AUD at an indicative fixed rate of ₦900.053699 per A$1 ([Forbes Advisor](https://www.forbes.com/advisor/money-transfer/currency-converter/aud-ngn/), 21 December 2026) and rounded to the nearest naira; the shipping threshold is rounded to ₦135,000. Region selection is Nigeria (NGN); no live currency conversion is performed. Stock/size availability is not connected to inventory. Checkout, accounts, email signup and reviews require real service integrations. The contact and shipping pages open locally; remaining legacy editorial links open the original website. No tracking scripts are included. The supplied Petit Cochon font is used for the OGILA NEWS navigation and marquee, mobile menu headings, footer headings, mobile ALL BAGS link, and the Gallery, News and About page headings.

## Project structure

```text
src/
  main.jsx                  React entry point
  App.jsx                   Shared layout and page selection
  pages/                    Home, collection, product, culture, gallery, about and support pages
  components/
    common/                 Internal navigation link and icons
    layout/                 Header, mega menu, footer and newsletter
    home/                   Hero, collections, best sellers, news and values
    catalog/                Reusable product card
    panels/                 Search, bag, quick add, mobile menu and dialogs
  context/                  Shared navigation and shopping state
  hooks/                    Scroll state and dialog focus handling
  data/                     Storefront snapshot and named data exports
    bags.js                 Supplied bag catalog and categories
    womens.js               Supplied women’s catalog and categories
  styles/                   Base, storefront, pages, panels, gallery, about and responsive CSS
  utils/                    Collection paths and title formatting
public/assets/              Local images and videos
scripts/check-structure.mjs  Refactor visual and interaction checks
capture/                    Reference captures, asset manifest and comparisons
```

To rearrange homepage sections, edit `src/pages/HomePage.jsx`. To change a section's markup, edit the corresponding file in `src/components/home/`. Header and footer appear once in `src/App.jsx` and are shared by every page.

Components are defined at module scope so their selected sizes, collection tabs and form state survive unrelated app updates. Shared shopping and navigation state lives in `StoreProvider`; state used by only one page or section stays in that component.

`src/styles/index.css` imports styles in their original cascade order to preserve the existing design. Responsive rules and final reference-matching overrides load last.

`capture/assets.json` records the local asset/source mapping. `PARITY.md` records known differences from the reference website. One-time scripts in `capture/` are historical capture/build utilities, not application entry points.

## Verification

With the production preview running on port 4173:

```sh
node capture/check.mjs
node scripts/check-structure.mjs
npm run check:bags
npm run check:women
npm run check:footer
node scripts/check-support.mjs
```

The structure check compares the page with the pre-refactor screenshots at 390, 768 and 1440 pixels, excluding the campaign visual. It also checks that page selections survive opening search and that shopping-bag contents survive a reload. Chrome must be installed for these browser checks.

Source captures include third-party markup for inspection only; `reference.html` is not served or imported into the app. This rebuild uses fresh React markup and CSS.

OGILA contact-source notes are in `docs/ogila-contact-sources.md`. The supplied hero video is served from `public/assets/ogila-hero.mp4` with muted inline playback.
