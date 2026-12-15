# SuvarnAai Masale · सुवर्णाई मसाले

A Nagpur family garam masala project dedicated to Suvarna. The school tiffin inspired the brand. This is a pre-launch draft.

## Run the site

From the root, run `python3 -m http.server 8080 --directory website` and open [the local page](http://localhost:8080). There is no build step, account system, tracking or payment processor. Serve the contents of `website/` at the root of any static HTTPS host. The private review site is a separate deployment. Pushing this repository alone does not update it.

Run `node --test tests/site.test.cjs` with Node 20 or newer. Check the language menu, keyboard navigation, small screens and clipboard permissions manually after editing. The translation strings are in [site.js](website/site.js). The site prepares a message and opens it in WhatsApp for the business number. The visitor must press Send. Calling, copying and native sharing are also available. There is no automated ordering, payment or data collection.

## Shipping and privacy

The [shipping section](website/index.html#shipping) supports local delivery in Nagpur, pickup by arrangement and enquiries. Delivery requires a name, an Indian mobile number, a street address, a locality and a six-digit PIN code. The landmark is optional. Pickup uses only the name and mobile number. Enquiry only is the default and skips both contact and address fields. Customers can ask for ingredients and allergen information in their draft. Each option has separate notes. Clear details erases all three sets of notes and the recipient fields.

The customer can review their message before opening WhatsApp, copying or sharing it. The website keeps the form in memory and has no customer database. Opening WhatsApp passes the draft to WhatsApp in a link. The customer still chooses whether to send it. Never commit customer details.

PIN validation checks format only. Confirm coverage, charges, time, payment and the pickup point directly with customers. To publish confirmed delivery terms, edit the deliveryHelp, pickupHelp, fee and FAQ translations for all three languages in [site.js](website/site.js).

## Pack settings

Edit the `packs` array in [site.js](website/site.js) to change the proposed prices in rupees. The site calculates price per 100 g, pack subtotals and total weight from this list. Confirm prices and delivery charges before launch. The illustrated pouches are concepts. The current pack counts are kept in memory only and reset on refresh.

The direct pickup pilot prices are ₹65 for 50 g, ₹120 for 100 g and ₹280 for 250 g. The three-pack comparison offers a cheaper combination only for exactly the same weight, with a maximum of 99 per size. The buyer must opt in. For example, two 100 g packs and one 50 g pack total ₹305, compared with ₹280 for one 250 g pack. Business enquiries show retail estimates and ask for a separate quote.

The sample checkbox works even with no packs selected. Test a home enquiry, a restaurant quote and a shop enquiry in Marathi, Hindi and English. Update the price assertions in the test file when changing the catalogue.

## Before public release

- Get Suvarna’s agreement on the brand, look up similar marks, and verify food and packaging obligations in the [Nagpur launch guide](guide/Nagpur-Launch-Guide.pdf).
- Replace both sizes of each illustrative food image (`masala.webp`, `masala-720.webp`, `tiffin.webp`, `tiffin-600.webp`) with approved photos. Update dimensions and the caption and alt text in all three languages. Verify claims, ingredients, shared equipment, pack details, shelf life and instructions. The bundled fonts have licence files in the website folder.
- Verify registration or licence status on [FoSCoS](https://foscos.fssai.gov.in/), and review the label and online product information against current requirements before accepting orders. Confirm pickup details, delivery fees, payment and replacement terms.
- Check the phone links in the HTML fallback when changing `businessPhone`. Disable JavaScript to test the fallback.
- The [business card](print/SuvarnAai-Card.pdf) links to the same WhatsApp chat as the store. Print at actual size, 3.5 by 2 inches. Test the QR code on your own phone before printing in bulk.
- Keep formula weights, customer information, bank details, identification records and filled logs outside the repository. Blank field sheets can be printed from the guide.

## Rebuild print materials

Run `python3 -m pip install reportlab pillow fonttools` with RAQM and WebP support in Pillow. Put the static fonts under a directory set by `FONT_ROOT`. The files are `dm-sans/DMSans_400Regular.ttf`, `dm-sans/DMSans_700Bold.ttf`, `fraunces/Fraunces_700Bold.ttf` and `eczar/Eczar_700Bold.ttf`. Then run `python3 tools/printkit.py` from the project root. Rebuilding uses the public businessPhone value from website/site.js for the printed phone number and WhatsApp QR code. Use country code 91 followed by 10 digits.
