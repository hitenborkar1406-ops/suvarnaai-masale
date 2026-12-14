# SuvarnAai Masale · सुवर्णाई मसाले

A Nagpur family garam masala project dedicated to Suvarna. The school tiffin inspired the brand. This is a pre-launch draft.

## Run the site

From the root, run `python3 -m http.server 8080 --directory website` and open [the local page](http://localhost:8080). There is no build step, account system, tracking or checkout. Serve the contents of `website/` at the root of any static HTTPS host. The private review site is a separate deployment. Pushing this repository alone does not update it.

Run `node --test tests/site.test.cjs` with Node 20 or newer. Check the language menu, keyboard navigation, small screens and clipboard permissions manually after editing. The translation strings are in [site.js](website/site.js). The site prepares a message and opens it in WhatsApp for the business number. The visitor must press Send. Calling, copying and native sharing are also available. There is no automated ordering, payment or data collection.

## Pack settings

Edit the `packs` array in [site.js](website/site.js) to change the proposed prices in rupees. The site calculates price per 100 g, pack subtotals and total weight from this list. Confirm prices and delivery charges before launch. The illustrated pouches are concepts. The current pack counts are kept in memory only and reset on refresh.

The sample checkbox works even with no packs selected. Test a home enquiry, a restaurant quote and a shop enquiry in Marathi, Hindi and English. Update the price assertions in the test file when changing the catalogue.

## Before public release

- Get Suvarna’s agreement on the brand, look up similar marks, and verify food and packaging obligations in the [Nagpur launch guide](guide/Nagpur-Launch-Guide.pdf).
- Replace the illustrative AI-generated food photos with a photo of the actual blend. Verify any claims, pack details and instructions. The bundled fonts have licence files in the website folder.
- The [business card](print/SuvarnAai-Card.pdf) links to the same WhatsApp chat as the store. Print at actual size, 3.5 by 2 inches. Test the QR code on your own phone before printing in bulk.
- Keep formula weights, customer information, bank details, identification records and filled logs outside the repository. Blank field sheets can be printed from the guide.

## Rebuild print materials

Run `python3 -m pip install reportlab pillow fonttools` with RAQM and WebP support in Pillow. Put the static fonts under a directory set by `FONT_ROOT`. The files are `dm-sans/DMSans_400Regular.ttf`, `dm-sans/DMSans_700Bold.ttf`, `fraunces/Fraunces_700Bold.ttf` and `eczar/Eczar_700Bold.ttf`. Then run `python3 tools/printkit.py` from the project root. Rebuilding uses the public businessPhone value from website/site.js for the printed phone number and WhatsApp QR code. Use country code 91 followed by 10 digits.
