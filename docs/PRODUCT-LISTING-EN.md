# Product Truth Detective — Product Listing Draft

> **A lightweight browser-based product data checker for individual records and CSV catalogs.**

## Overview

Product Truth Detective helps e-commerce operators review product records, catch common data-entry problems, and identify selected inconsistencies before product information is published. It runs locally in a modern browser and does not automatically change store data.

## Key features

- Validate one product record at a time.
- Review CSV files containing up to 100 product rows per run, either by file upload or direct CSV text paste.
- Review up to 100 products from a structured Arabic written message with separate product headings and labeled fields.
- Check required product name, price, description, availability, and image URL fields.
- Flag negative prices and warn about zero prices or very short descriptions.
- Detect selected Arabic and English availability/description contradictions using explicit phrase rules.
- Optionally compare price and currency references when a supported currency is explicitly selected: USD, EUR, SAR, KWD, RUB, and CNY.
- Parse quoted CSV fields, escaped quotation marks, commas, and line breaks inside quoted cells.
- Export an Arabic CSV review report with UTF-8 BOM and formula-injection mitigation.

## How it works

1. Open the supplied HTML application in a current browser.
2. Enter one product record, upload a CSV file, or paste CSV text.
3. Review validation messages and detected inconsistencies.
4. Export the CSV report when reviewing a batch.

No store credentials are requested. The current version does not connect to Shopify or another e-commerce platform API, and it does not automatically modify product records.

## What the buyer receives

The final downloadable package must be defined before this listing is published. The intended package is the complete browser application, its user documentation, a sample CSV, and the applicable buyer license. Do not publish this paragraph as a final promise until the ZIP has been created and inspected.

## Requirements

- A current desktop or mobile browser with JavaScript enabled.
- CSV input files use the required column names: `name, price, description, availability, image`.
- Optional `currency` column supports USD, EUR, SAR, KWD, RUB, and CNY.
- Maximum 100 product rows per CSV run, whether uploaded or pasted.

## Important limitations

- The written-message parser and contradiction detector rely on supported labels, structure, and selected phrases; they are not general semantic AI systems.
- Results may miss unfamiliar wording or require human interpretation.
- Image validation checks URL syntax and HTTP/HTTPS protocol only. It does not confirm that an image loads, depicts the correct product, or is legally reusable.
- The tool does not import from, synchronize with, or update Shopify or another store.
- The application runs in the browser; its client-side code can be inspected by users. A public demo is not technical source-code protection.
- It does not include accounts, subscriptions, hosted databases, payment processing, or guaranteed future updates.

## Seller publication checks

Before publication, confirm the exact downloadable files, buyer license, marketplace category rules, seller support requirements, refund process, payout eligibility in the seller's country, and the public-demo/source-code distribution model. Do not promise unlimited detection, complete source-code protection, zero seller obligations, or guaranteed sales.
