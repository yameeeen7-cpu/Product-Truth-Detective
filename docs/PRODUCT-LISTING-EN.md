# Product Truth Detective — Product Listing Draft

> **A focused browser-based product-data quality checker for individual records and e-commerce catalogs.**

## Overview

Product Truth Detective helps e-commerce operators review product records, identify common data-entry errors, and flag selected inconsistencies before product information is published. The application runs in a modern browser and presents findings for review without changing store data.

## Core capabilities

- Validate an individual product record.
- Review CSV files containing up to 100 product rows per run by uploading a CSV file.
- Review up to 100 products from a structured Arabic written message pasted into the dedicated message field.
- Check product names, prices, descriptions, and availability values.
- Validate image URL formats and attempt an actual browser-side image load; report pixel dimensions, failed loads, timeouts, low-resolution images, and unusual aspect ratios.
- Flag negative prices and provide warnings for zero prices or descriptions that are too short.
- Detect selected Arabic and English availability/description contradictions using defined phrase rules.
- Optionally compare stated prices and currencies when a supported currency is selected: USD, EUR, SAR, KWD, RUB, and CNY.
- Parse quoted CSV fields, escaped quotation marks, commas, and line breaks inside quoted cells.
- Export an Arabic CSV review report with UTF-8 BOM and spreadsheet-formula-injection mitigation.

## How it works

1. Open the application in a current browser.
2. Choose the workflow: one product, an uploaded CSV file, or a structured written message.
3. Enter or provide the product data and run the review.
4. Review the findings and export the report for batch reviews.

**Input distinction:** CSV data is imported through file upload. The written-message field accepts pasted, structured product details; it is not a raw CSV paste/import field.

No store credentials are requested. The current application does not connect to Shopify or another e-commerce platform API, and it does not automatically modify product records.

## Intended delivery

The downloadable release is to contain the complete browser application, its user guide, a sample CSV file, and the applicable buyer license. The final package and license must be approved before this listing is published as a live sales offer.

## Requirements

- A current desktop or mobile browser with JavaScript enabled.
- CSV files use the required columns: `name, price, description, availability, image`.
- The optional `currency` column supports USD, EUR, SAR, KWD, RUB, and CNY.
- Maximum 100 product rows per CSV review or structured written-message review.

## Technical scope

- The written-message parser and contradiction detector use supported labels, structure, and defined phrases. They are deterministic rule-based checks, not a general semantic AI system.
- Findings are intended to support human review; unfamiliar wording or ambiguous product context may require manual interpretation.
- Image checks run in the customer’s browser and report whether the image loaded, its dimensions, and selected quality warnings. Remote hosting restrictions or network conditions can affect the result. A successful load does not prove that the image matches the product or that the user owns its rights.
- The current browser-only build checks product image resources; it does not perform server-side HTTP status verification for arbitrary web-page links.
- The application does not import from, synchronize with, or update Shopify or another store.
- The current GitHub Pages demonstration is a public client-side application. Browser-delivered code can be inspected; the public demo is not a source-code protection mechanism.
- The current build does not include user accounts, subscriptions, hosted databases, or payment processing.

## Seller release preparation

Before accepting orders, finalize the delivery package and buyer license, review third-party component licenses, select the distribution and source-protection model, and configure the chosen sales platform, payouts, refund terms, and support process. Product claims must match the exact delivered build.
