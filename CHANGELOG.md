# Changelog

All notable project changes will be documented here.

## Verified improvements — 2026-12-16
- Added formatted price parsing for valid thousands separators, decimal fractions, and Arabic/Persian numerals and separators.
- Refined zero-price review guidance so free or intentionally zero-priced products are not incorrectly told to use a positive price.
- Added corrective review guidance for malformed image URLs and direct low-resolution/aspect-ratio findings.
- Expanded the in-app regression suite to 50 tests; all 50 passed. The full CI suite passed 106/106 tests, and the release package build completed successfully.

## Free professional improvements — 2026-12-16
- Added contextual review and remediation suggestions to single-product, CSV, and written-message results.
- Added a review-suggestions column to exported Arabic CSV reports.\n- Added seven internal regression cases for remediation suggestions and safe HTML rendering; these await a fresh CI run.
- Kept all recommendations advisory; no automatic product changes or paid services were introduced.

## Unreleased

- Documented the commercial delivery model: the core browser product requires no buyer-purchased server, payment gateway, or API subscription; optional hosting, integrations, payment processing, and custom development require a separate request and prior approval. Updated the bilingual sales copy, README, seller checklist, and commercial license without waiving mandatory consumer rights.

- Added live browser-side image loading checks to single-product, CSV, and written-message workflows.
- Added image load timeout and failure reporting, pixel-dimension display, low-resolution and unusual-aspect-ratio warnings, and image status in exported CSV reports.
- Added regression coverage for image load success, failure, timeout, invalid URLs, low-resolution warnings, and batch report integration.

- Added structured Arabic written-message review for up to 100 products.
- Fixed phantom empty product blocks caused by treating `اسم المنتج:` and `الاسم:` field labels as new product headings.
- Corrected historical/feminine availability phrase handling and added a 12-case written-message regression suite.
- Added UI-level single-product regression coverage without changing single-product behavior.

- The current CSV interface uses file upload; structured product text can be pasted in the separate written-message review area (up to 100 products).

- Unified CSV batch validation into a shared analysis function used by both the live CSV workflow and in-app self-tests.
- Renamed the in-app suite entry point to a comprehensive product check and expanded report timestamps with explicit local-clock disclosure.
- Added an Arabic use, testing, and dispute-evidence protocol, including clear limitations of local reports and fair complaint handling.

- Added an Arabic user guide covering single-product checks, CSV structure, report export, and product limitations.
- Added a sample CSV file for manual verification.
- Expanded automated regression coverage for validation, availability phrases, all six supported currencies, Arabic/Persian numerals, CSV parsing, and CSV formula-injection mitigation.

## Existing application baseline

- Single-product validation.
- CSV review for up to 100 products.
- Optional currency comparison for USD, EUR, SAR, KWD, RUB, and CNY.
- Arabic CSV report export.
- Browser-based operation without a product-data backend.


## Commercial hardening update — 2026-12-16
- Unified availability contradiction detection across single-product, CSV, and structured-message workflows.
- Expanded selected price/currency consistency checks to EGP, GBP, and AED.
- Increased CSV and structured-message batch capacity from 100 to 500 products per run.
- Updated buyer-facing documentation and release metadata to match the implemented scope.


## Verified commercial release — 2026-12-16
- Unified the availability contradiction engine across single-product, CSV, and structured-message review.
- Added EGP, GBP, and AED to selected price/currency consistency checks.
- Raised CSV and structured-message batch capacity to 500 products.
- Added an obfuscated buyer ZIP that excludes standalone readable parser and QA source files.
- Added SHA-256 integrity manifest, IP/distribution policy, and a private per-purchase license record template.
- Latest verified CI: 106/106 automated tests passed, 0 failed (workflow run 49674082471).
