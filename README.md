# SuvarnAai Masale · सुवर्णाई मसाले

Mobile-first pre-launch catalogue and WhatsApp ordering for a family in Nagpur. Read [BUSINESS_LAUNCH.md](BUSINESS_LAUNCH.md) before accepting commercial requests. This repository contains public code, reference material and a verified WhatsApp QR. The calculator in a developer's ignored private folder is separate from the storefront.

## Run the full site

Use Node 20 or newer and Python 3. There is no runtime framework or remote font service. Build the HTML from the repository root. **Serve only `dist/`**. The HTML under `website/` is a source template with build slots.

```sh
npm run build
python3 -m http.server 8173 --bind 127.0.0.1 --directory dist
```

Open [the store](http://127.0.0.1:8173/), [pack finder](http://127.0.0.1:8173/guide/), [kitchen](http://127.0.0.1:8173/kitchen/), [samples](http://127.0.0.1:8173/samples/), [bulk](http://127.0.0.1:8173/bulk/), [partner](http://127.0.0.1:8173/partner/) or [card](http://127.0.0.1:8173/card/). Rebuild and refresh after editing. Use a fresh checkout for releases to avoid orphaned assets.

## Configuration map

| Source | Changes |
|---|---|
| [store.js](website/store.js) | Public phone, packs, pricing, availability, requests, discounts, service map and batch data |
| [checkout-copy.js](website/checkout-copy.js) | Store and checkout translations, one row per key, in English, Hindi and Marathi order |
| [index.html](website/index.html), [site.js](website/site.js), [shop.css](website/shop.css) | Home template, quantities, checkout, validation and responsive styles |
| [layout.cjs](tools/layout.cjs), [pages.cjs](tools/pages.cjs), [recipes.cjs](tools/recipes.cjs) | Shared sections, public terms, forms, new routes and dishes |
| [shared.js](website/shared.js), [lead.js](website/lead.js), [finder.js](website/finder.js), [batch.js](website/batch.js), [kitchen.js](website/kitchen.js) | Language, sharing, lead review, monthly estimates, calendar export and batch lookup |
| [build.cjs](tools/build.cjs) | Page assembly, metadata, deployment checks and web manifest |

- Keep the three retail weights in ascending order. Edit integer rupee prices and set `enabled` false to pause a size. Update the tests with approved prices. The cart suggests equivalent weights only, never changes sizes automatically, and supports up to 99 of each retail pack. Bulk sizes use enquiries. Add a verified pack photo as a file directly in `website/`, then set its filename in `photo`. Update art dimensions, both responsive food images, alternative text, captions and policy copy together. Treat uploaded assets as public. Strip location data.
- For verified facts use three-element string arrays in the order English, Hindi, Marathi for `ingredients`, `allergens`, `announcement` and any **public** trade terms. Never put confidential retailer data in JavaScript. Replace the draft policy text and publish the verified full label and business disclosures before switching on sales.
- A `zones` key is a six-digit PIN. Its object contains `fee` in whole rupees or null, plus an optional three-language `eta` array. Add blocked PIN strings to `closedPins`. Enable `restrictToZones` only after verifying the coverage list. Unknown areas require manual confirmation. Explicitly unsupported addresses cannot proceed with delivery. The checkout uses Nagpur as a fixed city. To expand, add approved city options mapped to the appropriate PIN rules, update the translated address, terms and structured area, then retest.
- Set `pickup` and `sample.enabled` as appropriate. Edit pickup wording when disabling it. Sample prices are separate quotes and never enter a retail total. Cash and UPI are requests for manual confirmation. Keep `chat` in `payments` for fallback and remove any unavailable preference. No UPI ID or payment secret belongs in the site.
- Discount keys are public uppercase codes. Each entry has `minimum` in rupees and integer `percent` from 1 through 100. A single discount rounds to the nearest whole rupee before delivery. Optional `referral` must match an active code. On an approved public URL sharing appends `?ref=CODE` to prefill it. This does not track users, pay referrers or enforce redemption limits. Check all discounts manually.
- Verified `batches` entries are keyed by uppercase code using letters, digits, hyphens or underscores. Supply `packed` and `bestBefore` as YYYY-MM-DD and `storage` as three translations. Link package QR codes to `batch/?code=CODE` on the approved domain. No records ship by default. Publish only data customers may see.
- Language and retail counts persist with local storage when available. No form fields are saved by the app. A WhatsApp draft enters a third-party URL when opened and may remain in history. Send only after review. The site does not detect whether a message was sent. Customer status updates use the original chat. Users import reminder files themselves. Calendar notification behaviour depends on their device.

## Tests

```sh
npm ci --ignore-scripts
npm test
npm run build
# With the server above running, start this from a second terminal.
BROWSER_PATH=/opt/microsoft/msedge/msedge npm run browser
```

Use the path to an installed Chromium-based browser if different. Browser tests use Playwright Core and axe-core only in development. They intercept outgoing drafts, check the known public phone, exercise isolated synthetic settings and validate local paths. Set `SHOTS=1` on Linux to save selected screenshots under /tmp. Validate a real Android and iPhone handoff, native sharing, keyboard, screen reader, Devanagari text, call destination and calendar import before public release. No gateway or admin integration exists to test. Use `node --check` on changed JS/CJS files. The build and tests need no live business data.

## Hosting and search

### Netlify Free

The publishing settings live in [netlify.toml](netlify.toml). Use the repository root, Node 22 and `main` if enabling Git builds. The production context uses Netlify's site URL for canonical links and the sitemap. Keep `INDEX_SITE=false` during review. Anyone with the production link can open a public site even with indexing off.

For a manual production update, confirm the linked site and team with `netlify status`. From a clean checkout set `SITE_URL` to the existing production origin, run `npm test && npm run build`, inspect `dist/` and use `netlify deploy --prod --dir dist --no-build`. Check the root and nested pages while signed out. Use the existing site's Deploys tab to restore a known-good deploy if necessary. A manual upload does not enable automatic Git builds.

### Vercel alternative

For Vercel, import `hitenborkar1406-ops/suvarnaai-masale` on a team that supports commercial sites. Use the repository root and production branch `main`. Keep the defaults from [vercel.json](vercel.json). The build runs the Node tests, generates 15 pages and serves only `dist/`. The build needs no installed packages. The browser test suite runs separately in development.

Keep Vercel system variables enabled. Production builds use the stable project domain from `VERCEL_PROJECT_PRODUCTION_URL` unless `SITE_URL` overrides it. Preview builds omit the automatic domain. Leave indexing disabled during pre-launch review. Use the production domain for sharing, check it while signed out and test a deep link like `/kitchen/`. Keep preview links and build logs protected.

### Shared launch settings

1. Copy [the environment example](.env.example) to a private .env file or set equivalent build variables on your host. Leave SITE_URL blank for local work and INDEX_SITE false during review. These two values are public build inputs. Load an env file explicitly using `node --env-file=.env tools/build.cjs` with a Node release supporting that option, or export the variables in the shell.
2. Use the confirmed HTTPS base including any project subpath as SITE_URL. The build writes canonical links, Open Graph URLs, referral links, batch-friendly routes and sitemap.xml for that host. Product schema deliberately omits unverified offers and ratings. Until a domain is set, sharing includes the WhatsApp contact and recipe text. A manifest and local icons support home-screen use. There is no offline order cache. Keep checkout connected so pricing and stock settings update.
3. Run the tests, build and serve **only dist/** on a static HTTPS host with directory indexes. For GitHub Pages, use an approved Pages Actions deployment that builds this branch with Node and uploads dist as the Pages artifact. Keep a private review deployment behind access controls. A noindex tag does not protect confidential content.
4. For a custom domain, confirm ownership, set the host's prescribed DNS records, enable HTTPS and check redirects, canonical URLs, images and `/card/`. Set INDEX_SITE to true only after the launch review. Publish a fresh build and submit the resulting sitemap. Permit same-origin scripts, images and fonts, the current inline styling and normal WhatsApp navigation in host security headers. Use no-referrer, nosniff and frame restrictions. Revalidate unversioned HTML, JS and CSS on each release.
5. Visit the published links on actual phones, confirm all translations, scan a printed proof and open drafts without sending. A successful static build verifies neither hosting nor WhatsApp delivery.

## Business cards

The [print PDF](print/SuvarnAai-Card.pdf) is 3.5 by 2 inches. The [digital PNG](print/SuvarnAai-Card.png) is 1050 by 600. With no domain they deliberately use the public WhatsApp destination. Render and decode every new card with the generator. It needs Python 3.12, the bundled website fonts, the packages below and Poppler's pdftoppm.

```sh
python3 -m venv private/card-env
private/card-env/bin/python -m pip install -r tools/card-requirements.txt
private/card-env/bin/python tools/card.py
```

Once the public card route is reachable, set SITE_URL and run `private/card-env/bin/python tools/card.py --site "$SITE_URL"` then rebuild with the same SITE_URL. The generator validates the QR by decoding the rendered page. Check the live destination before printing. Set `--output` to a private directory for proofs. If changing the phone, update the no-JavaScript fallback, contact display, tests and print assets together. The older [field guide](guide/Nagpur-Launch-Guide.pdf) is independently generated by tools/printkit.py using the static TTF files specified there under FONT_ROOT.

## Secure backend and gateway path

This static site has no API, database, password form or automatic revenue reporting. Continue manual confirmation until a backend is explicitly provisioned.

- Choose an approved host, regional storage location, access policy and backup schedule. Provision separate test and production databases and identity tenants. Store DATABASE_URL, session signing material, gateway keys and webhook secrets in the **server** secret manager alone. Restrict staff by role with MFA, revocation, audit history and short sessions. Enforce authorization at the API, validate input, rate-limit requests and protect session mutations against CSRF.
- Add versioned migrations for products, stock movements, shipments, discount redemptions, batches, customers, consent, business leads, samples, orders, immutable order line snapshots, payment events, fulfilment events, public content and staff audit records. Apply in staging first. Limit access to personal data, define deletion periods and keep encrypted backups. Reprice on the server, validate stock and PIN rules transactionally, issue unique order IDs with idempotent creation and provide authenticated customer lookup. Only then enable a protected management dashboard.
- Complete merchant onboarding with an approved provider. Use hosted checkout with server-created INR orders in test mode first. Verify authenticated payment events, merchant, order, amount and currency, deduplicate callbacks, reconcile with the provider and test failure, retry, cancellation and refund flows. A redirect, screenshot or unverified chat is insufficient evidence of payment. Report confirmed sales separately from money actually received.
- Keep a private, access-controlled order log while operating manually. Review prices, contacts, expiry evidence and service settings before each batch. Tag known-good releases and retain a copy of the exact deployed artifact and its configuration. Restore the last approved build if a release fails. Test recovery of private records separately. Never include customer exports or filled pilot logs in Git.
