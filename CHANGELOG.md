# Changelog

All notable project changes will be documented here.

## Unreleased

- Added structured Arabic written-message review for up to 100 products.
- Fixed phantom empty product blocks caused by treating `اسم المنتج:` and `الاسم:` field labels as new product headings.
- Corrected historical/feminine availability phrase handling and added a 12-case written-message regression suite.
- Added UI-level single-product regression coverage without changing single-product behavior.

- Added direct CSV text paste as an alternative to file upload, using the same validation engine and 100-product limit.
- Added regression tests for 100/101 pasted products, empty pasted input, and stale report prevention after invalid file selection.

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
