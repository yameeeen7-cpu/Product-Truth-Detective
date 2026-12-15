# Product Truth Detective — Product Listing Draft

> **A lightweight browser-based product data checker for individual records and CSV catalogs.**

## Overview

Product Truth Detective helps e-commerce operators review product records, catch common data-entry problems, and identify selected inconsistencies before product information is published. It runs in a modern web browser and produces review results without automatically changing store data.

## Key features

- Validate one product record at a time.
- Review CSV files containing up to 100 product rows per run.
- Check required product name, price, description, availability, and image URL fields.
- Flag negative prices and warn about zero prices or very short descriptions.
- Accept HTTP and HTTPS image URL formats.
- Detect selected Arabic and English availability/description contradictions using explicit phrase rules.
- Optionally compare price and currency references when a supported currency is explicitly selected: USD, EUR, SAR, KWD, RUB, and CNY.
- Read quoted CSV fields, escaped quotation marks, commas, and line breaks inside quoted cells.
- Export an Arabic CSV review report with UTF-8 BOM and formula-injection mitigation.

## How it works

1. Open the HTML application in a current browser.
2. Enter one product record or select a CSV file.
3. Review the validation messages and any detected inconsistencies.
4. Export the CSV report when reviewing a batch.

No store credentials are requested. The current version does not connect to a Shopify store or any other e-commerce platform API.

## Included files

- `index.html` — the browser application.
- `ownership.html` — the ownership information page.
- `docs/USER-GUIDE-AR.md` — Arabic usage guide.
- `sample-data/sample-products.csv` — sample input file.
- `CHANGELOG.md` — project change history.
- `tests/product-rules.test.js` — automated regression tests.

## Requirements

- A current desktop or mobile browser with JavaScript enabled.
- CSV input files must use the required column names: `name, price, description, availability, image`.
- Optional `currency` column supports USD, EUR, SAR, KWD, RUB, and CNY.
- Maximum 100 product rows per CSV run.

## Important limitations

- The contradiction detector is rule-based and recognizes selected phrases; it is not a general semantic AI system.
- Results may miss unfamiliar wording or require human interpretation.
- Image validation checks URL syntax and HTTP/HTTPS protocol only. It does not confirm that an image loads, depicts the correct product, or is legally reusable.
- The tool does not import from, synchronize with, or update Shopify or another store.
- It does not automatically modify product records.
- It does not include accounts, subscriptions, hosted databases, or payment processing.

## Commercial publication checklist

This is listing copy for review, not a live marketplace offer. Before publication, confirm the marketplace's current category rules, seller support requirements, refund process, buyer license, payout eligibility, and the source-code distribution model. Do not promise unlimited detection, zero seller obligations, or guaranteed commercial outcomes.
