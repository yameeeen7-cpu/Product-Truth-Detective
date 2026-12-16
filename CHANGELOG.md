# Changelog

All notable project changes will be documented here.

## 2026-12-16 — Verified main build
- Published the approved premium dark/light interface refresh.
- Kept the product workflow review-only; no automatic product changes were introduced.
- Verified commit: `a0a202bf8110d25e1b3d5835469bb42fb9201df1`.
- Product rules CI: 112/112 tests passed, 0 failed (Run #291).
- Release package workflow: verification, ZIP creation, and artifact upload succeeded (Run #216).

## 2026-12-16 — Product capability updates
- Added formatted price parsing for valid thousands separators, decimal fractions, and Arabic/Persian numerals and separators.
- Refined zero-price review guidance so intentionally free products are not incorrectly told to use a positive price.
- Added corrective review guidance for malformed image URLs and low-resolution or unusual-aspect-ratio images.
- Added advisory review suggestions to single-product, CSV, and written-message results, including a suggestions column in exported CSV reports.
- Added browser-side image loading checks, image dimensions, timeout/failure reporting, and image-quality warnings.
- Expanded selected price/currency consistency checks to EGP, GBP, and AED; supported currencies are USD, EUR, SAR, KWD, RUB, CNY, EGP, GBP, and AED.
- Raised CSV and structured written-message batch capacity to 500 products per run.
- Added the Arabic use, testing, and dispute-evidence protocol, user guide, sample CSV, QA report, manual test plan, and seller release checklist.
- Added an obfuscated buyer ZIP and SHA-256 integrity manifest. Obfuscation is a deterrent, not absolute copy protection.

## Current product scope and limitations
- CSV is imported by uploading a file; raw CSV text is not pasted into the CSV uploader.
- Structured product text can be pasted into the separate written-message review field, up to 500 products.
- The browser app does not connect directly to Shopify or another store and does not update product records automatically.
- Image checks attempt to load product images in the browser; they are not general HTTP checks for arbitrary web pages.
- Contradiction detection uses defined phrase rules and requires human review.
- The public GitHub repository and Pages demo expose published files; there is no authenticated SaaS, subscription billing, payment processing, or server-side license activation.
