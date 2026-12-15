# Product Truth Detective

**A product-data quality and consistency checker for e-commerce catalogs.**

[Open the live application](https://yameeeen7-cpu.github.io/Product-Truth-Detective/) · [Ownership & IP notice](https://yameeeen7-cpu.github.io/Product-Truth-Detective/ownership.html)

## Overview

Product Truth Detective helps store owners and e-commerce teams review product records, identify common data-quality problems, and export a structured review report. The current web version runs in the browser and does not automatically modify live store data.

## Current capabilities

- Validate an individual product record.
- Review CSV files containing up to 100 products, either by uploading a file or pasting CSV text.
- Review up to 100 products from a structured Arabic written message with product headings and labeled fields.
- Check required fields: name, price, description, availability, and image URL.
- Optionally compare a product price and its description using USD, EUR, SAR, KWD, RUB, and CNY. Currency checks run only when a supported currency is explicitly selected or provided in the optional CSV `currency` column.
- Detect selected availability/description contradictions in Arabic and English using explicit phrase-matching rules.
- Parse quoted CSV fields, escaped quotes, commas inside quoted fields, and embedded newlines.
- Reject malformed CSV structures and inconsistent column counts.
- Export an Arabic CSV report with UTF-8 BOM and spreadsheet-formula-injection mitigation.
- Keep the workflow review-oriented: findings are reported for human review; product data is not automatically changed.

## Important scope and limitations

The contradiction detector currently uses defined phrase rules. It is not a general-purpose semantic AI system and may miss wording it does not recognize or flag context that requires human interpretation. Image URLs are validated for URL format; the application does not certify image ownership, image accuracy, or remote image availability. The current GitHub Pages build is a public client-side web application, not an authenticated paid SaaS service.

## Documentation

- [Arabic user guide](docs/USER-GUIDE-AR.md)
- [Final manual test plan](docs/FINAL-TEST-PLAN.md)
- [Use, testing, and dispute-evidence protocol](docs/PROOF-AND-USE-PROTOCOL-AR.md)
- [Sample CSV file](sample-data/sample-products.csv)
- [Changelog](CHANGELOG.md)

## Product access

Live application: https://yameeeen7-cpu.github.io/Product-Truth-Detective/

## Ownership

Created and maintained by **Yazan Khuzam (يزن خزام)**.

The ownership page is an informational notice, not a government registration certificate or a substitute for legal advice. Use, commercial licensing, and redistribution require separate written authorization from the rights holder, subject to third-party component licenses.

- [Ownership and intellectual-property notice](https://yameeeen7-cpu.github.io/Product-Truth-Detective/ownership.html)
- [GitHub repository](https://github.com/yameeeen7-cpu/Product-Truth-Detective)

---

## العربية

### نبذة

Product Truth Detective أداة لمراجعة جودة بيانات المنتجات في المتاجر الإلكترونية، واكتشاف بعض الأخطاء والتناقضات، وإعداد تقارير تساعد على اتخاذ قرار المراجعة. النسخة الحالية لا تعدّل بيانات المتجر تلقائياً.

### الإمكانات الحالية

- فحص بيانات منتج واحد، أو رفع ملف CSV أو لصق بيانات CSV حتى 100 منتج.
- فحص حتى 100 منتج من رسالة عربية مكتوبة ومنظمة بعناوين مستقلة وتسميات حقول واضحة.
- التحقق من الاسم والسعر والوصف وحالة التوفر ورابط الصورة.
- مقارنة السعر والعملة المذكورين في الوصف اختيارياً باستخدام USD وEUR وSAR وKWD وRUB وCNY. لا يفترض النظام عملة تلقائياً، ويظل عمود `currency` اختيارياً في ملفات CSV للحفاظ على توافق الملفات القديمة.
- كشف بعض التناقضات بين حالة التوفر وعبارات الوصف بالعربية والإنجليزية وفق قواعد وعبارات محددة.
- قراءة حقول CSV المحاطة بعلامات اقتباس، والفواصل داخل الحقول، وعلامات الاقتباس المكررة، والأسطر الجديدة داخل الحقول.
- اكتشاف بعض أخطاء بنية CSV وعدم تطابق عدد الأعمدة.
- تصدير تقرير CSV عربي مع ترميز مناسب وإجراءات للحد من مخاطر حقن صيغ جداول البيانات.
- عرض النتائج للمراجعة البشرية دون تعديل تلقائي لبيانات المنتجات.

### حدود النسخة الحالية

يعتمد محلل الرسائل المكتوبة وكشف التناقضات على قواعد وصيغ وعبارات محددة، وليس على فهم دلالي شامل أو ذكاء اصطناعي عام. كما أن التحقق من رابط الصورة لا يثبت ملكية الصورة أو دقتها أو إمكانية الوصول إليها. التطبيق الحالي منشور كواجهة عامة على GitHub Pages، ولا يتضمن حتى الآن نظام حسابات أو اشتراكات أو تحصيل مدفوعات.

### الملكية الفكرية

صاحب المنتج: **يزن خزام**. لا يمنح استخدام التطبيق أو الاشتراك فيه ملكية المنتج أو حق إعادة نشره أو بيعه أو توزيعه. أي ترخيص تجاري أو حق إعادة توزيع يتطلب موافقة كتابية منفصلة، مع مراعاة تراخيص المكونات التابعة لأطراف أخرى.

© 2026 Yazan Khuzam. All rights reserved for original materials, subject to third-party licenses.
