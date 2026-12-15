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
    const rows = parseCSV(csvText.replace(/^\uFEFF/, ""));
    if (rows.length < 2) throw new Error("الملف لا يحتوي على منتجات.");
    const headers = rows[0].map(h => h.trim().toLowerCase());
    const required = ["name", "price", "description", "availability", "image"];
    if (headers.some(h => !h)) throw new Error("اسم عمود فارغ.");
    if (headers.filter((h, i) => headers.indexOf(h) !== i).length) {
      throw new Error("توجد أعمدة مكررة.");
    }
    const missing = required.filter(h => !headers.includes(h));
    if (missing.length) throw new Error("أعمدة مطلوبة غير موجودة.");
    const products = rows.slice(1);
    if (products.length > 100) throw new Error("تجاوز الحد الأقصى.");
    const invalid = products.findIndex(row => row.length !== headers.length);
    if (invalid !== -1) throw new Error("عدد الحقول غير متطابق.");
    const supported = ["USD", "EUR", "SAR", "KWD", "RUB", "CNY"];
    return products.map(row => {
      const product = {};
      required.forEach(key => product[key] = row[headers.indexOf(key)] ?? "");
      const rowCurrency = headers.includes("currency")
        ? (row[headers.indexOf("currency")] || "").trim().toUpperCase()
        : "";
      product.currency = rowCurrency || (defaultCurrency || "");
      const validation = validateProduct(product);
      if (rowCurrency && !supported.includes(rowCurrency)) {
        validation.errors.push("رمز العملة غير مدعوم.");
      }
      const contradictions = [
        ...detectContradictions(product),
        ...detectPriceContradictions(product)
      ];
      return { product, validation, contradictions };
    });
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
    const downloadButton = document.getElementById("downloadSelfTestReport");
    const runButton = document.getElementById("runSelfTests");
    if (!output || !downloadButton || !runButton) return;

    runButton.disabled = true;
    runButton.textContent = "جارٍ تشغيل الاختبارات…";
    downloadButton.hidden = true;
    output.hidden = false;
    output.textContent = "يتم الآن تشغيل اختبارات الفحص الفردي والجماعي…";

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
      ["CSV الجماعي: قبول الحد الأقصى 100 منتج", () => {
        equal(analyzeCsvFixture(buildCsvRows(100), "USD").length, 100);
      }],
      ["CSV الجماعي: رفض 101 منتج", () => {
        let failed = false;
        try { analyzeCsvFixture(buildCsvRows(101), "USD"); } catch (_) { failed = true; }
        assert(failed);
      }],
      ["التقرير: حماية تصدير CSV من الصيغ", () => {
        assert(csvEscape("=1+1").includes("'=1+1"));
        assert(csvEscape("+SUM(A1:A2)").includes("'+SUM"));
      }],
      ["الأمان: تهريب رموز HTML", () => {
        equal(escapeHTML('<script>"x"</script>'), "&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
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
    let report = '<h3>نتائج الاختبار الذاتي</h3>';
    report += '<p><b>تاريخ التشغيل:</b> ' + escapeHTML(date) + '</p>';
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
    downloadButton.hidden = false;
    runButton.disabled = false;
    runButton.textContent = "إعادة تشغيل جميع الاختبارات";
  }

  function downloadSelfTestReport() {
    if (!lastSelfTestResults.length) return;
    const passed = lastSelfTestResults.filter(x => x.status === "ناجح").length;
    const failed = lastSelfTestResults.length - passed;
    const lines = [
      "Product Truth Detective - Self Test Report",
      "تاريخ التشغيل: " + new Date().toISOString(),
      "إجمالي الاختبارات: " + lastSelfTestResults.length,
      "الناجحة: " + passed,
      "الفاشلة: " + failed,
      "",
      "النتائج:"
    ];
    lastSelfTestResults.forEach((x, i) => {
      lines.push((i + 1) + ". [" + x.status + "] " + x.name + (x.error ? " — " + x.error : ""));
    });
    lines.push("", "تنبيه: نتائج الاختبارات الداخلية لا تثبت وحدها سبب شكوى مشتري بعينه ولا تحسم استحقاق الاسترداد.");
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], {type:"text/plain;charset=utf-8"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "product-truth-self-test-report.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  window.runProductSelfTests = runProductSelfTests;
  window.downloadSelfTestReport = downloadSelfTestReport;
})();