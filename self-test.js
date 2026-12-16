(function () {
  "use strict";

  let lastSelfTestResults = [];

  function assert(condition, message) {
    if (!condition) throw new Error(message || "لم يتحقق الشرط المتوقع.");
  }

  function equal(actual, expected, message) {
    if (actual !== expected) {
      throw new Error((message ? message + ": " : "") +
        "المتوقع " + JSON.stringify(expected) +
        " لكن النتيجة " + JSON.stringify(actual));
    }
  }

  function sampleProduct(overrides) {
    return Object.assign({
      name: "قميص قطني",
      price: "250",
      currency: "USD",
      description: "Premium cotton shirt with comfortable fabric",
      availability: "متوفر",
      image: "https://example.com/product.jpg"
    }, overrides || {});
  }

  function analyzeCsvFixture(csvText, defaultCurrency) {
    if (typeof analyzeCSVText !== "function") throw new Error("محرك تحليل CSV المشترك غير متاح.");
    return analyzeCSVText(csvText, defaultCurrency).items;
  }

  function buildCsvRows(count, headers) {
    const cols = headers || "name,price,description,availability,image,currency";
    const hasCurrency = cols.split(",").map(x => x.trim().toLowerCase()).includes("currency");
    const rows = [cols];
    for (let i = 1; i <= count; i++) {
      const row = "Product " + i + ",250,Premium cotton shirt with durable fabric,متوفر,https://example.com/" + i + ".jpg";
      rows.push(hasCurrency ? row + ",USD" : row);
    }
    return rows.join("\n");
  }

  async function runProductSelfTests() {
    const output = document.getElementById("selfTestResult");
    const runButton = document.getElementById("runSelfTests");
    if (!output || !runButton) return;

    runButton.disabled = true;
    runButton.textContent = "جارٍ تشغيل الفحص الشامل…";
    output.hidden = false;
    output.textContent = "يتم الآن فحص جميع وحدات المنتج، بما فيها مسار CSV المستخدم في التطبيق…";

    const tests = [
      ["الفردي: قبول منتج سليم", () => {
        const p = sampleProduct();
        const r = validateProduct(p);
        equal(r.errors.length, 0);
        equal(r.warnings.length, 0);
        equal(detectContradictions(p).length, 0);
        equal(detectPriceContradictions(p).length, 0);
      }],
      ["الفردي: كشف اسم المنتج الفارغ", () => {
        assert(validateProduct(sampleProduct({name:""})).errors.some(x => x.includes("اسم المنتج")));
      }],
      ["الفردي: كشف السعر الفارغ", () => {
        assert(validateProduct(sampleProduct({price:""})).errors.some(x => x.includes("السعر فارغ")));
      }],
      ["الفردي: رفض السعر غير الرقمي", () => {
        assert(validateProduct(sampleProduct({price:"abc"})).errors.some(x => x.includes("ليس رقماً")));
      }],
      ["السعر: قبول فواصل الآلاف والكسور", () => {
        equal(normalizePriceValue("1,250.50"), 1250.5);
        equal(validateProduct(sampleProduct({price:"1,250.50"})).errors.length, 0);
      }],
      ["السعر: دعم الأرقام والفواصل العربية", () => {
        equal(normalizePriceValue("١٬٢٥٠٫٥٠"), 1250.5);
        equal(validateProduct(sampleProduct({price:"١٬٢٥٠٫٥٠"})).errors.length, 0);
      }],
      ["السعر: مطابقة السعر المنسق في تناقضات الوصف", () => {
        const p = sampleProduct({price:"1,250.50",description:"Price 1,250.50 USD"});
        equal(detectPriceContradictions(p).length, 0);
      }],
      ["اقتراحات المراجعة: تفسير السعر الصفري دون اشتراط سعر موجب", () => {
        const p = sampleProduct({price:"0"});
        const r = buildReviewSuggestions(validateProduct(p), [], null);
        assert(r.some(x => x.includes("منتج مجاني")));
        assert(!r.some(x => x.includes("رقم موجب")));
      }],
      ["اقتراحات المراجعة: إرشاد الرابط غير الصالح", () => {
        const p = sampleProduct({image:"not-a-valid-url"});
        const r = buildReviewSuggestions(validateProduct(p), [], {status:"invalid"});
        assert(r.some(x => x.includes("صحح عنوان الصورة")));
      }],
      ["الفردي: رفض السعر السالب", () => {
        assert(validateProduct(sampleProduct({price:"-1"})).errors.some(x => x.includes("سالب")));
      }],
      ["الفردي: التنبيه عند السعر الصفري", () => {
        assert(validateProduct(sampleProduct({price:"0"})).warnings.some(x => x.includes("صفراً")));
      }],
      ["الفردي: كشف الوصف الفارغ", () => {
        assert(validateProduct(sampleProduct({description:""})).errors.some(x => x.includes("وصف المنتج فارغ")));
      }],
      ["الفردي: التنبيه عند قصر الوصف", () => {
        assert(validateProduct(sampleProduct({description:"قصير"})).warnings.some(x => x.includes("قصير")));
      }],
      ["الفردي: كشف حالة التوفر الفارغة", () => {
        assert(validateProduct(sampleProduct({availability:""})).errors.some(x => x.includes("غير محددة")));
      }],
      ["الفردي: رفض حالة توفر غير معروفة", () => {
        assert(validateProduct(sampleProduct({availability:"قريباً"})).errors.some(x => x.includes("غير معروفة")));
      }],
      ["الفردي: كشف رابط الصورة الفارغ", () => {
        assert(validateProduct(sampleProduct({image:""})).errors.some(x => x.includes("رابط صورة المنتج فارغ")));
      }],
      ["الفردي: قبول رابط HTTPS", () => {
        equal(validateProduct(sampleProduct({image:"https://example.com/a.jpg"})).errors.length, 0);
      }],
      ["الفردي: رفض رابط JavaScript", () => {
        assert(validateProduct(sampleProduct({image:"javascript:alert(1)"})).errors.some(x => x.includes("رابط الصورة غير صالح")));
      }],
      ["التناقضات: كشف عدم التوفر في وصف منتج متوفر", () => {
        assert(detectContradictions(sampleProduct({description:"هذا المنتج نفد المخزون حالياً"})).length > 0);
      }],
      ["التناقضات: كشف التوفر في وصف منتج غير متوفر", () => {
        assert(detectContradictions(sampleProduct({availability:"غير متوفر",description:"متوفر الآن للشراء"})).length > 0);
      }],
      ["التناقضات: دعم عبارة عدم التوفر الإنجليزية", () => {
        assert(detectContradictions(sampleProduct({description:"This item is sold out"})).length > 0);
      }],
      ["العملة: كشف اختلاف عملة الوصف", () => {
        assert(detectPriceContradictions(sampleProduct({currency:"USD",description:"Price 250 Saudi riyals"})).some(x => x.message.includes("تختلف")));
      }],
      ["العملة: كشف اختلاف السعر المذكور", () => {
        assert(detectPriceContradictions(sampleProduct({currency:"USD",price:"250",description:"Price 300 USD"})).some(x => x.message.includes("يختلف")));
      }],
      ["العملة: عدم فحص التناقض عند عدم تحديد العملة", () => {
        equal(detectPriceContradictions(sampleProduct({currency:"",description:"Price 300 USD"})).length, 0);
      }],
      ["العملة: قراءة الأرقام العربية", () => {
        assert(detectPriceContradictions(sampleProduct({currency:"USD",price:"250",description:"السعر ٣٠٠ دولار أمريكي"})).length > 0);
      }],
      ["العملة: دعم EGP وGBP وAED", () => {
        assert(detectPriceContradictions(sampleProduct({currency:"EGP",price:"250",description:"السعر 300 جنيه مصري"})).length > 0);
        assert(detectPriceContradictions(sampleProduct({currency:"GBP",price:"250",description:"Price 300 GBP"})).length > 0);
        assert(detectPriceContradictions(sampleProduct({currency:"AED",price:"250",description:"السعر 300 درهم إماراتي"})).length > 0);
      }],
      ["CSV: قراءة رأس الملف والصفوف", () => {
        const rows = parseCSV("name,price\nA,10");
        equal(rows.length, 2);
        equal(rows[1][0], "A");
      }],
      ["CSV: قراءة فاصلة داخل حقل مقتبس", () => {
        const rows = parseCSV('name,description\nA,"قميص، أزرق, قطني"');
        equal(rows[1][1], "قميص، أزرق, قطني");
      }],
      ["CSV: قراءة سطر جديد داخل حقل مقتبس", () => {
        const rows = parseCSV('name,description\nA,"سطر أول\nسطر ثان"');
        assert(rows[1][1].includes("\n"));
      }],
      ["CSV: قراءة علامة اقتباس مزدوجة مهربة", () => {
        const rows = parseCSV('name,description\nA,"قميص ""ممتاز"""');
        equal(rows[1][1], 'قميص "ممتاز"');
      }],
      ["CSV: رفض علامة اقتباس غير مغلقة", () => {
        let failed = false;
        try { parseCSV('name,price\n"A,10'); } catch (_) { failed = true; }
        assert(failed);
      }],
      ["CSV الجماعي: فحص ملف تجريبي من منتجين", () => {
        const result = analyzeCsvFixture(buildCsvRows(2), "");
        equal(result.length, 2);
        assert(result.every(x => x.validation.errors.length === 0));
      }],
      ["CSV الجماعي: تطبيق العملة الافتراضية", () => {
        const result = analyzeCsvFixture(buildCsvRows(1, "name,price,description,availability,image"), "EUR");
        equal(result[0].product.currency, "EUR");
      }],
      ["CSV الجماعي: أولوية عملة الصف على الافتراضية", () => {
        const result = analyzeCsvFixture("name,price,description,availability,image,currency\nA,250,Premium cotton shirt with durable fabric,متوفر,https://example.com/a.jpg,SAR", "USD");
        equal(result[0].product.currency, "SAR");
      }],
      ["CSV الجماعي: دعم ملف قديم بخمسة أعمدة", () => {
        const result = analyzeCsvFixture("name,price,description,availability,image\nA,250,Premium cotton shirt with durable fabric,متوفر,https://example.com/a.jpg", "");
        equal(result.length, 1);
      }],
      ["CSV الجماعي: رفض عمود مطلوب مفقود", () => {
        let failed = false;
        try { analyzeCsvFixture("name,price\nA,10", ""); } catch (_) { failed = true; }
        assert(failed);
      }],
      ["CSV الجماعي: رفض الأعمدة المكررة", () => {
        let failed = false;
        try { analyzeCsvFixture("name,name,price,description,availability,image\nA,A,10,Long product description here,متوفر,https://example.com/a.jpg", ""); } catch (_) { failed = true; }
        assert(failed);
      }],
      ["CSV الجماعي: رفض اختلاف عدد الحقول", () => {
        let failed = false;
        try { analyzeCsvFixture("name,price,description,availability,image\nA,10,Long product description here,متوفر", ""); } catch (_) { failed = true; }
        assert(failed);
      }],
      ["CSV الجماعي: قبول الحد الأقصى 500 منتج", () => {
        equal(analyzeCsvFixture(buildCsvRows(500), "USD").length, 500);
      }],
      ["CSV الجماعي: رفض 501 منتج", () => {
        let failed = false;
        try { analyzeCsvFixture(buildCsvRows(501), "USD"); } catch (_) { failed = true; }
        assert(failed);
      }],
      ["التقرير: حماية تصدير CSV من الصيغ", () => {
        assert(csvEscape("=1+1").includes("'=1+1"));
        assert(csvEscape("+SUM(A1:A2)").includes("'+SUM"));
      }],
      ["التقرير: حماية قيمة تبدأ باقتباس مفرد قبل صيغة", () => {
        const escaped = csvEscape("'=HYPERLINK(\"https://example.com\",\"Open\")");
        assert(escaped.startsWith('"\'=HYPERLINK('));
        assert(escaped.endsWith('"'));
      }],
      ["الأمان: تهريب رموز HTML", () => {
        equal(escapeHTML('<script>"x"</script>'), "&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
      }],
      ["اقتراحات المراجعة: اقتراح استكمال اسم المنتج", () => {
        const r = buildReviewSuggestions(validateProduct(sampleProduct({name:""})), [], null);
        assert(r.some(x => x.includes("اسماً واضحاً")));
      }],
      ["اقتراحات المراجعة: اقتراح تحسين الوصف القصير", () => {
        const r = buildReviewSuggestions(validateProduct(sampleProduct({description:"قصير"})), [], null);
        assert(r.some(x => x.includes("وسّع الوصف")));
      }],
      ["اقتراحات المراجعة: اقتراح مطابقة السعر والعملة", () => {
        const p = sampleProduct({price:"250",currency:"USD",description:"Price 300 USD"});
        const r = buildReviewSuggestions(validateProduct(p), detectPriceContradictions(p), null);
        assert(r.some(x => x.includes("قارن السعر والعملة")));
      }],
      ["اقتراحات المراجعة: اقتراح مراجعة حالة المخزون", () => {
        const p = sampleProduct({availability:"متوفر",description:"This item is sold out"});
        const r = buildReviewSuggestions(validateProduct(p), detectContradictions(p), null);
        assert(r.some(x => x.includes("راجع حالة المخزون")));
      }],
      ["اقتراحات المراجعة: اقتراح تحسين دقة الصورة", () => {
        const p = sampleProduct();
        const r = buildReviewSuggestions(validateProduct(p), [], {status:"loaded",qualityWarnings:["أبعاد الصورة أقل من 300×300 بكسل"]});
        assert(r.some(x => x.includes("استبدل الصورة")));
      }],
      ["اقتراحات المراجعة: اقتراح مراجعة نسبة أبعاد الصورة", () => {
        const p = sampleProduct();
        const r = buildReviewSuggestions(validateProduct(p), [], {status:"loaded",qualityWarnings:["نسبة أبعاد الصورة غير معتادة"]});
        assert(r.some(x => x.includes("راجع قصّ الصورة")));
      }],
      ["اقتراحات المراجعة: عدم اقتراح إصلاح عند خلو المنتج من الملاحظات", () => {
        const p = sampleProduct();
        equal(buildReviewSuggestions(validateProduct(p), [], {status:"loaded",qualityWarnings:[]}).length, 0);
      }],
      ["اقتراحات المراجعة: عرض تنبيه عدم التعديل وتهريب HTML", () => {
        const html = renderReviewSuggestions(["<script>alert(1)</script>"]);
        assert(html.includes("لن يتم تعديل بيانات المنتج تلقائياً"));
        assert(!html.includes("<script>"));
        assert(html.includes("&lt;script&gt;"));
      }]
    ];

    const results = [];
    for (const item of tests) {
      try {
        await Promise.resolve().then(item[1]);
        results.push({name:item[0],status:"ناجح",error:""});
      } catch (error) {
        results.push({name:item[0],status:"فاشل",error:String(error && error.message || error)});
      }
    }

    lastSelfTestResults = results;
    const passed = results.filter(x => x.status === "ناجح").length;
    const failed = results.length - passed;
    const now = new Date();
    const date = now.toLocaleString("ar");
    const utcDate = now.toISOString();
    let report = '<h3>نتائج الاختبار الذاتي</h3>';
    report += '<p><b>تاريخ التشغيل حسب ساعة الجهاز:</b> ' + escapeHTML(date) + '</p>';
    report += '<p><b>وقت UTC المسجل من الجهاز:</b> ' + escapeHTML(utcDate) + '</p>';
    report += '<p><b>إجمالي الاختبارات:</b> ' + results.length +
      ' | <span class="good">الناجحة: ' + passed + '</span> | ' +
      '<span class="bad">الفاشلة: ' + failed + '</span></p>';
    report += '<p class="small">يشمل التقرير اختبارات الفحص الفردي، والتناقضات، والعملات، وقراءة CSV والفحص الجماعي وحدود الملف، والتصدير والأمان.</p>';
    report += '<div class="result"><b class="' + (failed ? "bad" : "good") + '">' +
      (failed ? "توجد اختبارات تحتاج إلى مراجعة." : "اجتازت جميع الاختبارات.") +
      '</b></div><h3>تفاصيل جميع الاختبارات</h3>';
    results.forEach((item, index) => {
      report += '<p class="' + (item.status === "ناجح" ? "good" : "bad") + '">' +
        (index + 1) + '. ' + (item.status === "ناجح" ? "✓ " : "✗ ") +
        escapeHTML(item.name) +
        (item.error ? '<br><span class="small">' + escapeHTML(item.error) + '</span>' : '') +
        '</p>';
    });
    report += '<p class="small">ملاحظة: هذا تقرير اختبارات داخلية ببيانات تجريبية، ولا يثبت وحده سبب مشكلة لدى مشتري معين ولا يحسم استحقاق طلب الاسترداد.</p>';
    output.innerHTML = report;
    runButton.disabled = false;
    runButton.textContent = "إعادة تشغيل الفحص الشامل";
    return {total:results.length,passed,failed,results};
  }

  window.runProductSelfTests = runProductSelfTests;
})();