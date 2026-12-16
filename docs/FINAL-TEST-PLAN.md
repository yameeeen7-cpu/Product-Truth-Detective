# Final Manual Test Plan — aligned 2026-12-16

Run this checklist on the published application after the final candidate is deployed. Automated unit tests do not replace browser-level checks.

## Premium interface checks\n\n- [ ] Confirm the premium header and ownership signature are visible.\n- [ ] Switch between dark and light themes and confirm the selection persists after refresh.\n- [ ] Check layout, contrast, focus visibility, and text wrapping on a narrow Android viewport.\n\n## Desktop and mobile smoke tests

- [ ] Open the application in a current desktop browser.
- [ ] Open the application on an Android mobile browser.
- [ ] Confirm all labels, inputs, buttons, and results remain readable at narrow widths.
- [ ] Confirm the CSV instructions dialog opens and closes.
- [ ] Confirm keyboard focus can reach the dialog controls and form controls.

## Single-product validation

- [ ] Submit a fully valid product and confirm no errors are shown.
- [ ] Submit each required field empty and confirm a useful validation error.
- [ ] Test a negative price, zero price, and non-numeric price.
- [ ] Confirm a valid image URL loads and the result shows its pixel dimensions and preview.
- [ ] Confirm broken image URLs and timeouts are reported clearly.
- [ ] Confirm low-resolution images and unusual aspect ratios produce quality warnings.
- [ ] Test invalid URLs and non-HTTP(S) schemes.
- [ ] Test availability values other than the two supported Arabic values.
- [ ] Test Arabic and English availability contradictions.
- [ ] Test each supported currency and an unspecified currency.

## CSV validation

- [ ] Import a valid file with the five required columns.
- [ ] Import a file with the optional currency column.
- [ ] Confirm row currency takes precedence over the selected default currency.
- [ ] Test a file with exactly 500 product rows.
- [ ] Test a file with 501 product rows and confirm it is rejected with a clear message.
- [ ] After a successful file scan, remove the file and confirm the previous report cannot still be downloaded.
- [ ] After a successful file scan, select a non-CSV file and confirm the previous report cannot still be downloaded.
- [ ] Test missing, empty, and duplicate headers.
- [ ] Test inconsistent row column counts.
- [ ] Test quoted commas, escaped quotes, and embedded newlines.
- [ ] Test a file with a UTF-8 BOM.
- [ ] Confirm CSV review checks each product image and includes image status in the exported report.
- [ ] Confirm the included sample CSV loads the bundled sample image assets.
- [ ] Test an unsupported currency code.
- [ ] Confirm malformed CSV does not produce a downloadable stale report.

## Written-message batch review

- [ ] Confirm the text box accepts pasted structured product messages (not raw CSV import) and that its instructions are visible.

- [ ] Paste a 12-product Arabic message using headings such as `المنتج T003` and a separate `الاسم:` field; confirm exactly 12 products and 12 report rows, with no blank phantom rows.
- [ ] Confirm `اسم المنتج:` and `الاسم:` are parsed as fields, not new product headings.
- [ ] Test current contradictions in both directions: status متوفر with sold-out wording, and status غير متوفر with current in-stock wording.
- [ ] Test historical language: `لم تعد ... غير متوفرة`, `كانت ... غير متوفرة سابقاً، لكنها متوفرة الآن`, and `نفدت الكمية السابقة ... وأصبح متاحاً للشراء`; these must not be flagged as current contradictions.
- [ ] Test variant-specific availability (one color or size unavailable while another remains available).
- [ ] Confirm exactly 500 products are accepted and 501 are rejected.
- [ ] Confirm incomplete fields are reported against the correct product and do not create phantom product rows.
- [ ] Confirm the written-message report contains the correct product order, names, prices, statuses, and evidence.

## Review suggestions and remediation guidance

- [ ] Submit a product with an empty name and confirm the result suggests adding a clear product name.
- [ ] Submit a product with a short description and confirm the result suggests useful product details to add.
- [ ] Submit a product with a missing or invalid image URL and confirm a direct, safe URL correction is suggested.
- [ ] Submit a product with a low-resolution image and confirm an image-quality suggestion appears.
- [ ] Submit a product with an availability contradiction and confirm the suggestion directs the operator to verify live stock and context.
- [ ] Submit a product with a price or currency contradiction and confirm the suggestion directs the operator to compare the recorded price and description.
- [ ] Confirm a clean product receives no unnecessary remediation suggestions.
- [ ] Confirm suggestions appear in single-product, CSV, and written-message results.
- [ ] Export a CSV report and confirm the new review-suggestions column contains the correct guidance for each affected product.
- [ ] Confirm the suggestions are advisory only and no product data is changed automatically.
- [ ] Confirm text resembling HTML or script markup is displayed as text, not executed.

## Report export

- [ ] Export a report containing Arabic product names and descriptions.
- [ ] Confirm the exported file opens correctly in a spreadsheet application.
- [ ] Confirm commas, quotes, and line breaks are preserved.
- [ ] Confirm formula-like values are prefixed defensively.
- [ ] Confirm the exported report contains the expected row count and status details.

## Release gate

- [ ] All automated tests pass on the release candidate.
- [ ] GitHub Pages deployment succeeds.
- [ ] Repeat the desktop and mobile smoke tests on the deployed URL.
- [ ] Review README, user guide, sample CSV, and changelog for consistency.
- [ ] Confirm the distribution model and source-code visibility are understood before accepting payment for a downloadable code product.
