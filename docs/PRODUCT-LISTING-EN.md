# Product Truth Detective — Commercial Product Listing

## Product title
Product Truth Detective — E-commerce Product Data Quality Checker

## Short description
Review product records, detect common data-entry errors and selected availability or price inconsistencies, verify product-image loading in the browser, and export an Arabic CSV report. Supports one product or batches of up to 100 products.

## Full description

Product Truth Detective is a browser-based quality-review tool for e-commerce product information. It helps store operators inspect product records before publishing or updating catalog content.

### What the product does

- Reviews one product at a time.
- Imports CSV files by upload and reviews up to 100 product rows per run.
- Accepts a structured Arabic message pasted into the dedicated written-message field and reviews up to 100 products.
- Checks product name, price, description, availability, and image URL fields.
- Attempts to load product images directly in the browser, reports their pixel dimensions, and flags failed loads, timeouts, low-resolution images, and unusual aspect ratios.
- Detects selected Arabic and English contradictions between availability status and description using defined phrase rules.
- Optionally checks selected price and currency consistency for USD, EUR, SAR, KWD, RUB, and CNY.
- Exports an Arabic CSV review report with UTF-8 BOM and defensive spreadsheet-formula handling.
- Keeps all findings review-oriented; it does not automatically edit store records.

### What is included

- Product Truth Detective browser application.
- Arabic user guide.
- Sample CSV file and two sample product-image assets.
- Commercial end-user license.
- Quality assurance report and automated test evidence.
- Manual test plan and use/evidence protocol.
- Ownership notice and changelog.
- Release checksum manifest.

### How to use

1. Open the application in a current mobile or desktop browser with JavaScript enabled.
2. Choose single-product review, CSV file upload, or written-message review.
3. Enter or import product details.
4. Run the review and inspect all errors, warnings, and image results.
5. Export the CSV report for batch reviews.

### Input format

CSV upload requires these exact column names: `name, price, description, availability, image`. The optional `currency` column supports USD, EUR, SAR, KWD, RUB, and CNY. CSV is imported by file upload; the written-message box accepts structured product text, not raw CSV paste.

### Requirements and limits

- Current mobile or desktop browser with JavaScript enabled.
- Maximum 100 products per CSV or written-message batch.
- Image checks run from the customer's browser. Network conditions and remote-server restrictions can prevent a load result from being confirmed.
- The app checks product-image URLs; it does not perform server-side HTTP status checks for arbitrary web-page links.
- Availability and price contradictions are detected using defined phrase rules, not general semantic understanding.
- A successful image load does not prove that the image depicts the product or that the customer has usage rights.
- The application does not connect to Shopify or another store API, does not automatically change store records, and does not include customer accounts, subscriptions, payment processing, or license-server activation.
- The public demonstration and browser-delivered code are accessible to visitors; the public repository does not provide source-code confidentiality.

### License

One perpetual, non-exclusive, non-transferable license for internal use by one business entity, subject to the included commercial end-user license and mandatory consumer rights. Separate legal entities require separate licenses.

### Seller setup

Enter the selling price, supported payout details, platform-specific product category, tax information, and any platform-required refund/support terms in the selected marketplace's own listing form. Do not describe the product as a Shopify integration, a general-purpose URL scanner, or a paid authenticated SaaS service.
