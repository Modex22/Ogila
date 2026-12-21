# Visual and functional parity

Built from the public Afends reference after the user confirmed permission. This is a local presentation-layer recreation, not a complete Shopify store migration or a certified pixel-perfect copy.

## Verified

- Production build succeeds (`npm run build`).
- Browser checks at 390, 768 and 1440 pixels: no horizontal page overflow, broken images, JavaScript exceptions or external asset requests.
- Desktop menu to collection to product navigation.
- Size selection validation, add to bag, reload persistence, remove item.
- Search results and mobile menu navigation.
- 48 products and 128 local source assets.

Evidence: `capture/check-results.json`, `capture/rebuild/`, `capture/section-comparison.json`, `capture/diff/`.

## Pixel comparison

These are measured differences, not pass claims. The skill's target is below 0.5% with no significant solid patches. Only the desktop hero is numerically below that target, and still has deliberate control/currency differences.

| Section | 390 px | 768 px | 1440 px |
| --- | ---: | ---: | ---: |
| Hero | 67.22% | 55.79% | 0.41% |
| Womens | 48.12% | 58.08% | 68.61% |
| Best sellers | 17.57% | 6.43% | 3.52% |
| Mens | 40.03% | 61.77% | 26.42% |
| Values | 34.00% | 20.52% | 7.52% |
| Footer | 38.27% | 12.88% | 13.34% |

The video seeks were not fully synchronized at mobile/tablet widths, so those hero diffs compare different frames/posters and are not a useful spatial fidelity score. Source product carousels rendered inconsistently across captures (the desktop womens block ranged from 601 to 1242 px). The local desktop block uses the original 600 px composition. The mobile newsletter is present locally; the capture excluded the third-party marketing script and thus omitted that form. These conditions inflate differences but do not account for all of them; actual font, spacing, image crop and carousel differences remain. Full-page initial results are retained in `capture/comparison.json`; the final section measurements above supersede those initial results.

## Known differences and remaining integrations

- System Helvetica/Arial replaces the source's proprietary Helvetica Neue files. Typography is approximate.
- Product/collection routes use a 48-product snapshot, generic size choices and a shared product layout. Product descriptions, complete galleries, stock levels, variants, reviews and the full catalogue were not migrated.
- AUD prices come from the downloaded source HTML; browser geolocation showed NGN. Currency selection is display-only and does not convert prices.
- Editorial, social and help links open the original destination; those pages are not cloned locally.
- Checkout, authentication, live stock, real signup, tracking and third-party promotional popups are not connected.
- Payment marks are represented as text, not the source's payment icon artwork.
- Video pause controls, visible keyboard focus and dialog focus trapping are deliberate accessibility additions. A formal WCAG audit has not been completed.
- Videos and compressed images came from the served source. The user should supply original media and confirm licensed font availability before final production parity work.

The preview runs at http://localhost:4173. No deployment was performed.
