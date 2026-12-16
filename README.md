# Product Truth Detective

**A product-data quality and consistency checker for e-commerce catalogs.**

[Open the live application](https://yameeeen7-cpu.github.io/Product-Truth-Detective/) · [Ownership & IP notice](https://yameeeen7-cpu.github.io/Product-Truth-Detective/ownership.html)

## Overview

Product Truth Detective helps store owners and e-commerce teams review product records, identify common data-quality problems, and export a structured review report. The current web version runs in the browser and does not automatically modify live store data.

## Current capabilities

- Validate an individual product record.
- Review CSV files containing up to 500 products by uploading a file.
- Review up to 500 products from a structured Arabic written message with product headings and labeled fields.
- Check required fields: name, price, description, availability, and image URL.
- Attempt to load each product image directly in the browser, report its pixel dimensions, and flag failed loads, timeouts, low resolution, and unusual aspect ratios in single and batch workflows.
- Accept valid formatted prices with thousands separators and decimal fractions (for example, `1,250.50`), including Arabic/Persian digits and separators.
- Optionally compare a product price and its description using USD, EUR, SAR, KWD, RUB, CNY, EGP, GBP, and AED. Currency checks run only when a supported currency is explicitly selected or provided in the optional CSV `currency` column.
- Detect selected availability/description contradictions in Arabic and English using explicit phrase-matching rules.
- Parse quoted CSV fields, escaped quotes, commas inside quoted fields, and embedded newlines.
- Reject malformed CSV structures and inconsistent column counts.
- Generate rule-based, actionable review suggestions for missing or invalid fields, short descriptions, image problems, and selected price or availability contradictions. Suggestions are advisory only and never modify product records.
- Export an Arabic CSV report with UTF-8 BOM, spreadsheet-formula-injection mitigation, and a dedicated review-suggestions column.
- Keep the workflow review-oriented: findings are reported for human review; product data is not automatically changed.

## Commercial distribution and intellectual property

The official buyer ZIP is built with an obfuscated runtime bundle and excludes standalone readable parser and QA source files. This is a deterrent, not absolute copy protection: code delivered to a browser can still be analyzed. The current public GitHub repository and Pages demonstration expose their published files and must not be represented as a private source repository. See [the Arabic protection and distribution policy](docs/PROTECTION-AND-DISTRIBUTION-AR.md).

## Important scope and limitations

The contradiction detector currently uses defined phrase rules. It is not a general-purpose semantic AI system and may miss wording it does not recognize or flag context that requires human interpretation. Product image URLs are validated and then loaded by the user’s browser. The app reports load results and dimensions, and flags low-resolution or unusual-aspect images. Remote host restrictions and network policies can affect loading; a successful load does not prove the image matches the product or that the user owns its rights. General web-page HTTP status checks are not part of this browser-only build. The current GitHub Pages build is a public client-side web application, not an authenticated paid SaaS service.

## Documentation

- [Arabic user guide](docs/USER-GUIDE-AR.md)
- [Final manual test plan](docs/FINAL-TEST-PLAN.md)
- [Use, testing, and dispute-evidence protocol](docs/PROOF-AND-USE-PROTOCOL-AR.md)
- [Quality assurance report](docs/QA-AUDIT-AR.md)
- [Seller release checklist](docs/SELLER-RELEASE-CHECKLIST-AR.md)
- [Product listing copy](docs/PRODUCT-LISTING-EN.md)
- [Commercial delivery model and optional services (Arabic)](docs/COMMERCIAL-DELIVERY-MODEL-AR.md)
- [Sample CSV file](sample-data/sample-products.csv)
- [Changelog](CHANGELOG.md)

## Product access

Live application: https://yameeeen7-cpu.github.io/Product-Truth-Detective/

## Ownership

Created and maintained under the public signature **Y.K.H.**.

The ownership page is an informational notice, not a government registration certificate. Commercial use is governed by the included buyer license and applicable third-party component licenses. The current public demonstration and its browser-delivered code are accessible to visitors; the public repository is not an access-control or source-protection mechanism.

- [Ownership and intellectual-property notice](https://yameeeen7-cpu.github.io/Product-Truth-Detective/ownership.html)
- [Commercial end-user license](LICENSE-COMMERCIAL.md)
- [GitHub repository](https://github.com/yameeeen7-cpu/Product-Truth-Detective)

---

## العربية

### نبذة

Product Truth Detective أداة لمراجعة جودة بيانات المنتجات في المتاجر الإلكترونية، واكتشاف بعض الأخطاء والتناقضات، وإعداد تقارير تساعد على اتخاذ قرار المراجعة. النسخة الحالية لا تعدّل بيانات المتجر تلقائياً.

### الإمكانات الحالية

- فحص بيانات منتج واحد، أو رفع ملف CSV حتى 500 منتج.
- فحص حتى 500 منتج من رسالة عربية مكتوبة ومنظمة بعناوين مستقلة وتسميات حقول واضحة.
- التحقق من الاسم والسعر والوصف وحالة التوفر ورابط الصورة، مع محاولة تحميل الصورة فعلياً وقياس أبعادها.
- مقارنة السعر والعملة المذكورين في الوصف اختيارياً باستخدام USD وEUR وSAR وKWD وRUB وCNY وEGP وGBP وAED. لا يفترض النظام عملة تلقائياً، ويظل عمود `currency` اختيارياً في ملفات CSV للحفاظ على توافق الملفات القديمة.
- كشف بعض التناقضات بين حالة التوفر وعبارات الوصف بالعربية والإنجليزية وفق قواعد وعبارات محددة.
- قراءة حقول CSV المحاطة بعلامات اقتباس، والفواصل داخل الحقول، وعلامات الاقتباس المكررة، والأسطر الجديدة داخل الحقول.
- اكتشاف بعض أخطاء بنية CSV وعدم تطابق عدد الأعمدة.
- تصدير تقرير CSV عربي مع ترميز مناسب وإجراءات للحد من مخاطر حقن صيغ جداول البيانات.
- عرض النتائج للمراجعة البشرية دون تعديل تلقائي لبيانات المنتجات.
- تقديم اقتراحات عملية لمعالجة المشكلات والتنبيهات والتناقضات، وإظهارها في النتائج وتقارير CSV دون تعديل البيانات تلقائياً.

### حدود النسخة الحالية

يعتمد محلل الرسائل المكتوبة وكشف التناقضات على قواعد وصيغ وعبارات محددة، وليس على فهم دلالي شامل أو ذكاء اصطناعي عام. يختبر التطبيق تحميل صور المنتجات داخل المتصفح ويعرض أبعادها، وينبه إلى الصور منخفضة الدقة أو غير المعتادة في النسبة. قد تؤثر قيود الخادم أو الشبكة في التحميل، ولا يثبت نجاحه تطابق الصورة مع المنتج أو ملكيتها. لا يشمل هذا الإصدار فحص حالة HTTP العام لكل صفحة ويب. التطبيق الحالي منشور كواجهة عامة على GitHub Pages، ولا يتضمن حتى الآن نظام حسابات أو اشتراكات أو تحصيل مدفوعات.

### نموذج التسليم التجاري

النسخة الأساسية تعمل دون شراء خادم أو بوابة دفع أو اشتراك API. أي استضافة خاصة أو تكامل متجر أو نظام دفع أو تطوير إضافي خدمة اختيارية مستقلة، ولا تُطلب ولا تُحمّل تكلفتها للمشتري إلا بطلبه وموافقته المسبقة. راجع [نموذج التسليم التجاري](docs/COMMERCIAL-DELIVERY-MODEL-AR.md). وتظل حقوق المستهلك وشروط منصة البيع والقواعد الإلزامية نافذة.

### الملكية الفكرية

التوقيع العلني للملكية: **Y.K.H.**. يحدد ملف الترخيص التجاري المرفق حقوق الاستخدام والقيود على إعادة التوزيع، مع مراعاة تراخيص مكونات الأطراف الأخرى. النسخة التجريبية والمصدر المنشوران للعامة يمكن للزوار الوصول إليهما؛ ولا يمثل المستودع العام وسيلة لمنع الوصول أو حماية الشيفرة.

© 2026 Y.K.H. All rights reserved for original materials, subject to third-party licenses.
