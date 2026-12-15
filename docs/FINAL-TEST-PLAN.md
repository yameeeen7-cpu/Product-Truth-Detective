# Final Manual Test Plan

Run this checklist on the published application after the final candidate is deployed. Automated unit tests do not replace browser-level checks.

## Desktop and mobile smoke tests

- [ ] Open the application in a current desktop browser.
- [ ] Open the application on an Android mobile browser.
- [ ] Confirm all labels, inputs, buttons, and results remain readable at narrow widths.
- [ ] Confirm the CSV instructions dialog opens and closes.
- [ ] Confirm keyboard focus can reach the dialog controls and form controls.

## Single-product validation

- [ ] Submit a fully valid product and confirm no errors are shown.
- [ ] Submit each required field empty and confirm a useful validation error.
- [ ] Test a negative price, zero price, and non-numeric price.
- [ ] Test valid HTTP and HTTPS image URLs.
- [ ] Test invalid URLs and non-HTTP(S) schemes.
- [ ] Test availability values other than the two supported Arabic values.
- [ ] Test Arabic and English availability contradictions.
- [ ] Test each supported currency and an unspecified currency.

## CSV validation

- [ ] Import a valid file with the five required columns.
- [ ] Paste valid CSV text with the header row and confirm the same analysis is used.
- [ ] Paste exactly 100 products and confirm the report includes 100 rows.
- [ ] Paste 101 products and confirm rejection with no downloadable report.
- [ ] Paste empty text and confirm a clear message with no stale report.
- [ ] Import a file with the optional currency column.
- [ ] Confirm row currency takes precedence over the selected default currency.
- [ ] Test a file with exactly 100 product rows.
- [ ] Test a file with 101 product rows and confirm it is rejected with a clear message.
- [ ] After a successful file scan, remove the file and confirm the previous report cannot still be downloaded.
- [ ] After a successful file scan, select a non-CSV file and confirm the previous report cannot still be downloaded.
- [ ] Test missing, empty, and duplicate headers.
- [ ] Test inconsistent row column counts.
- [ ] Test quoted commas, escaped quotes, and embedded newlines.
- [ ] Test a file with a UTF-8 BOM.
- [ ] Test an unsupported currency code.
- [ ] Confirm malformed CSV does not produce a downloadable stale report.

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
