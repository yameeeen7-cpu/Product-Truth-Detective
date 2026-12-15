# Product Truth Detective — Commercial Product Listing (English & Arabic)

## Product title
Product Truth Detective — E-commerce Product Data Quality Checker

## Short description
Review product records, detect common data-entry errors and selected availability or price inconsistencies, verify product-image loading in the browser, and export an Arabic CSV report. Supports one product or batches of up to 500 products.

## Full description

Product Truth Detective is a browser-based quality-review tool for e-commerce product information. It helps store operators inspect product records before publishing or updating catalog content.

### What the product does

- Reviews one product at a time.
- Imports CSV files by upload and reviews up to 500 product rows per run.
- Accepts a structured Arabic message pasted into the dedicated written-message field and reviews up to 500 products.
- Checks product name, price, description, availability, and image URL fields.
- Attempts to load product images directly in the browser, reports their pixel dimensions, and flags failed loads, timeouts, low-resolution images, and unusual aspect ratios.
- Detects selected Arabic and English contradictions between availability status and description using defined phrase rules.
- Optionally checks selected price and currency consistency for USD, EUR, SAR, KWD, RUB, CNY, EGP, GBP, and AED.
- Provides actionable, rule-based review suggestions for missing or invalid fields, short descriptions, image issues, and selected price or availability contradictions; suggestions never modify product records.
- Exports an Arabic CSV review report with UTF-8 BOM, defensive spreadsheet-formula handling, and a dedicated suggestions column.
- Keeps all findings review-oriented; it does not automatically edit store records.

### What is included

- Product Truth Detective browser application.
- Arabic user guide.
- Sample CSV file and two sample product-image assets.
- Commercial end-user license.
- Obfuscated runtime bundle for the buyer ZIP; standalone readable parser and QA source files are excluded.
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

CSV upload requires these exact column names: `name, price, description, availability, image`. The optional `currency` column supports USD, EUR, SAR, KWD, RUB, CNY, EGP, GBP, and AED. CSV is imported by file upload; the written-message box accepts structured product text, not raw CSV paste.

### Requirements and limits

- Current mobile or desktop browser with JavaScript enabled.
- Maximum 500 products per CSV or written-message batch.
- Image checks run from the customer's browser. Network conditions and remote-server restrictions can prevent a load result from being confirmed.
- The app checks product-image URLs; it does not perform server-side HTTP status checks for arbitrary web-page links.
- Availability and price contradictions are detected using defined phrase rules, not general semantic understanding.
- A successful image load does not prove that the image depicts the product or that the customer has usage rights.
- The application does not connect to Shopify or another store API, does not automatically change store records, and does not include customer accounts, subscriptions, payment processing, or license-server activation.
- The public demonstration and browser-delivered code are accessible to visitors; the public repository does not provide source-code confidentiality.

### License

One perpetual, non-exclusive, non-transferable license for internal use by one business entity, subject to the included commercial end-user license and mandatory consumer rights. Separate legal entities require separate licenses.

### Core delivery and optional services

The included browser application can be used for its listed review functions without purchasing a server, domain, API subscription, or payment gateway. Private hosting, a server-side general URL checker, store/API integration, payment processing, license activation, and custom development are optional separate projects only if requested and approved by the buyer in advance. No external service fee is created merely by purchasing the core product. Mandatory consumer rights and marketplace rules remain unaffected.

### Seller setup

Enter the selling price, supported payout details, platform-specific product category, tax information, and any platform-required refund/support terms in the selected marketplace's own listing form. Do not describe the product as a Shopify integration, a general-purpose URL scanner, or a paid authenticated SaaS service.


---

# النسخة العربية — نص العرض التجاري

## اسم المنتج
Product Truth Detective — أداة تدقيق جودة بيانات المنتجات للمتاجر الإلكترونية

## الوصف المختصر
أداة تعمل في المتصفح لمراجعة بيانات المنتجات، واكتشاف أخطاء الإدخال وبعض تناقضات التوفر والسعر، واختبار تحميل صور المنتجات وإظهار أبعادها، ثم تصدير تقرير مراجعة CSV باللغة العربية. تدعم فحص منتج واحد أو دفعات تصل إلى 500 منتج.

## الوصف الكامل

يساعدك Product Truth Detective على مراجعة بيانات كتالوج متجرك الإلكتروني قبل نشرها أو تحديثها. يجمع التطبيق فحوصات الحقول الأساسية وقواعد التناقض المحددة في واجهة واحدة، ويعرض النتائج بوضوح لتسهيل المراجعة.

### الوظائف

- فحص سجل منتج واحد.
- رفع ملف CSV وفحص حتى 500 منتج في العملية الواحدة.
- لصق رسالة عربية منظمة في الحقل المخصص وفحص حتى 500 منتج.
- مراجعة اسم المنتج والسعر والوصف وحالة التوفر ورابط الصورة.
- محاولة تحميل صورة المنتج فعلياً من المتصفح، وعرض أبعادها بالبكسل، والتنبيه عند فشل التحميل أو انتهاء المهلة أو انخفاض الدقة أو غرابة نسبة الأبعاد.
- اكتشاف بعض التناقضات بين حالة التوفر وعبارات الوصف بالعربية والإنجليزية وفق قواعد محددة.
- مقارنة السعر والعملة اختيارياً عند اختيار إحدى العملات المدعومة: USD وEUR وSAR وKWD وRUB وCNY وEGP وGBP وAED.
- تقديم اقتراحات مراجعة عملية لمعالجة الحقول الناقصة أو غير الصالحة، والوصف القصير، ومشكلات الصور وبعض تناقضات السعر والتوفر، دون تعديل تلقائي.
- تصدير تقرير CSV عربي يوضح المشكلات والتنبيهات ونتيجة فحص الصور ويضيف عموداً لاقتراحات المراجعة.

### ما الذي تستلمه؟

- تطبيق Product Truth Detective.
- دليل استخدام باللغة العربية.
- ملف CSV تجريبي وصورتان تجريبيتان.
- ترخيص استخدام تجاري لمؤسسة واحدة وفق الشروط المرفقة.
- تقرير ضمان الجودة ونتائج الاختبارات.
- خطة الاختبار اليدوي وبروتوكول الاستخدام وتوثيق المشكلات.
- صفحة الملكية وسجل التغييرات وملف بصمات SHA-256.

### طريقة الاستخدام

1. افتح التطبيق في متصفح حديث على الهاتف أو الحاسوب مع تفعيل JavaScript.
2. اختر فحص منتج واحد، أو رفع CSV، أو فحص رسالة مكتوبة.
3. أدخل البيانات أو ارفع الملف.
4. شغّل الفحص وراجع المشكلات والتنبيهات ونتائج الصور.
5. نزّل تقرير CSV عند استخدام الفحص الجماعي.

### متطلبات الإدخال

يجب أن يحتوي ملف CSV على الأعمدة التالية بأسمائها الإنجليزية: `name, price, description, availability, image`. ويمكن إضافة عمود `currency` اختيارياً. أما لصق البيانات فيكون من خلال حقل الرسائل المنظمة، وليس عبر لصق CSV خام.

### حماية الملكية والتوزيع

تتضمن حزمة ZIP الرسمية نسخة تشغيل مموهة ولا تتضمن ملفات المصدر المنفصلة المقروءة للمحلل وتقرير الجودة. هذا التدبير يصعّب النسخ المباشر لكنه لا يمنع التحليل التقني بشكل مطلق؛ فالبرنامج الذي يعمل داخل المتصفح يمكن فحصه. المستودع والعرض التجريبي العامان يظلان متاحين للزوار.

### نطاق العمل وحدوده

- الحد الأقصى 500 منتج لكل عملية CSV أو رسالة مكتوبة.
- فحص الصور يتم داخل متصفح المستخدم؛ وقد تؤثر الشبكة أو سياسات خادم الصور في نتيجة التحميل.
- فحص الروابط الحالي مخصص لروابط صور المنتجات، ولا يقدم فحص حالة HTTP موثوقاً لكل صفحات الويب العامة.
- كشف التناقضات يعتمد على عبارات وقواعد محددة، وليس فهماً لغوياً شاملاً.
- نجاح تحميل الصورة لا يثبت أنها تخص المنتج أو أن للمستخدم حق استخدامها.
- لا يتصل التطبيق بـ Shopify أو منصات المتاجر الأخرى، ولا يعدّل بيانات المتجر تلقائياً.
- لا يتضمن الإصدار حسابات مشترين أو اشتراكات أو مدفوعات إلكترونية أو تفعيل تراخيص عبر خادم.
- العرض التجريبي والمستودع المنشوران للعامة؛ ويمكن الاطلاع على الشيفرة التي تصل إلى المتصفح.

### الترخيص

يتضمن التسليم ترخيصاً دائماً وغير حصري وغير قابل للتحويل للاستخدام الداخلي لدى كيان تجاري واحد، وفق ملف الترخيص المرفق، مع بقاء الحقوق الإلزامية للمستهلك وتراخيص الأطراف الأخرى نافذة.

### بيانات منصة البيع

يُدخل السعر والعملة وبيانات استلام المدفوعات وفئة المنتج الرقمي وأي حقول تطلبها المنصة المختارة في نموذجها الخاص. لا يُعرض المنتج على أنه تكامل Shopify أو ماسح عام لكل روابط الويب أو خدمة SaaS تتطلب تسجيل دخول.
