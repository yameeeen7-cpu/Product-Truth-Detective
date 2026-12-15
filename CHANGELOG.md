# Changelog

All notable project changes will be documented here.

## Unreleased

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
