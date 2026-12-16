// Regression suite includes shared availability rules, expanded currency support, and 500-row batches.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const selfTestSource = fs.readFileSync("self-test.js", "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, "يجب أن يحتوي index.html على كود JavaScript");
class MockImage {
  set src(value) {
    this._src=value;
    if(value.includes("low-res")){
      queueMicrotask(()=>{this.naturalWidth=80;this.naturalHeight=80;if(this.onload)this.onload();});
    }else if(value.includes("load-ok")){
      queueMicrotask(()=>{this.naturalWidth=640;this.naturalHeight=480;if(this.onload)this.onload();});
    }else if(value.includes("load-fail")){
      queueMicrotask(()=>{if(this.onerror)this.onerror();});
    }else if(!value.includes("no-response")){
      this.naturalWidth=640;
      this.naturalHeight=480;
      queueMicrotask(()=>{if(this.onload)this.onload();});
    }
  }
}
const sandbox = { URL, Image: MockImage, setTimeout, clearTimeout };
vm.runInNewContext(match[1], sandbox);
vm.runInNewContext(fs.readFileSync("natural-language-parser.js", "utf8"), sandbox);

test("لا يعتبر النفي العربي توفراً فعلياً", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "هذا المنتج غير متوفر حاليا وقد نفد المخزون."
  });
  assert.equal(findings.length, 0);
});

test("يكتشف وصف نفاد المخزون عندما تكون الحالة متوفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "متوفر",
    description: "هذا المنتج غير متوفر حاليا وقد نفد المخزون."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].evidence, /نفد المخزون/);
});

test("يكتشف التوفر المتعارض مع حالة غير متوفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "المنتج متوفر حاليا للشراء."
  });
  assert.equal(findings.length, 1);
});

test("لا يصدر تنبيهاً للوصف المحايد", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "قميص قطني عالي الجودة مصنوع من القطن الطبيعي ومناسب للاستخدام اليومي."
  });
  assert.equal(findings.length, 0);
});

test("يرفض الاسم الفارغ فعلياً في بيانات CSV", () => {
  const csv = 'name,price,description,availability,image\n,250,"A complete product description for testing.",متوفر,https://example.com/image.jpg';
  const analysis = sandbox.analyzeCSVText(csv, "");
  assert.ok(analysis.items[0].validation.errors.some(x => x.includes("اسم المنتج فارغ")));
  assert.equal(analysis.items[0].product.name, "");
  assert.equal(analysis.good, 0);
});

test("يميز فحص الصورة بين الرابط الفارغ والرابط غير الصالح", async () => {
  const missing = await sandbox.inspectImageUrl("   ");
  const invalid = await sandbox.inspectImageUrl("not-a-url");
  assert.equal(missing.status, "missing");
  assert.match(missing.message, /فارغ/);
  assert.equal(invalid.status, "invalid");
  assert.match(invalid.message, /غير صالحة/);
});

test("لا يحول الرابط الفارغ إلى تنبيه تحميل إضافي في تقرير CSV", () => {
  const validation = { errors: ["رابط صورة المنتج فارغ."], warnings: [] };
  const analysis = {
    items: [{ validation, contradictions: [] }],
    reportRows: [{ status: "يحتاج إلى مراجعة", warnings: "" }],
    good: 0,
    totalWarnings: 0
  };
  sandbox.appendImageCheckToAnalysis(analysis, [{
    status: "missing",
    message: "رابط الصورة فارغ؛ لم يتم إدخال رابط لفحصه."
  }]);
  assert.equal(validation.warnings.length, 0);
  assert.equal(analysis.totalWarnings, 0);
  assert.match(analysis.reportRows[0].imageCheck, /رابط الصورة فارغ/);
  assert.equal(analysis.reportRows[0].status, "يحتاج إلى مراجعة");
});

test("لا يكرر اقتراح إصلاح رابط الصورة عندما يكون الحقل فارغاً", () => {
  const product = {
    name: "Cotton shirt",
    price: "250",
    description: "A comfortable cotton shirt for everyday use.",
    availability: "متوفر",
    image: ""
  };
  const validation = sandbox.validateProduct(product);
  const suggestions = sandbox.buildReviewSuggestions(validation, [], { status: "invalid" });
  assert.equal(suggestions.filter(x => x.includes("رابط صورة")).length, 1);
});

test("يصنف التناقض السياقي على أنه يحتاج إلى مراجعة في CSV", () => {
  const result = { errors: [], warnings: [] };
  assert.equal(sandbox.getProductReviewStatus(result, [{ message: "تناقض" }]), "يحتاج إلى مراجعة");
  assert.equal(sandbox.getProductReviewStatus(result, []), "سليم");
});

test("يقرأ الفواصل داخل الحقول المحاطة بعلامات اقتباس", () => {
  const rows = sandbox.parseCSV('name,description\r\n"قميص, قطني","قماش, ناعم"');
  assert.equal(rows[1][0], "قميص, قطني");
  assert.equal(rows[1][1], "قماش, ناعم");
});

test("يتعامل مع علامات الاقتباس المزدوجة المهروبة", () => {
  const rows = sandbox.parseCSV('name,description\n"قميص ""ممتاز""","وصف"');
  assert.equal(rows[1][0], 'قميص "ممتاز"');
});

test("يحافظ على الأسطر الجديدة داخل الحقول المقتبسة", () => {
  const rows = sandbox.parseCSV('name,description\r\n"قميص","السطر الأول\nالسطر الثاني"');
  assert.equal(rows[1][1], "السطر الأول\nالسطر الثاني");
});

test("يرفض حقل الاقتباس غير المغلق", () => {
  assert.throws(() => sandbox.parseCSV('name,description\n"قميص,وصف'));
});

test("يرفض علامات الاقتباس غير الصحيحة داخل الحقول", () => {
  assert.throws(() => sandbox.parseCSV('name,description\nقمي"ص,وصف'));
});

test("يرفض النص غير المتوقع بعد إغلاق الحقل المقتبس", () => {
  assert.throws(() => sandbox.parseCSV('name,description\n"قميص"x,وصف'));
});

test("يحافظ على CRLF داخل الحقول المقتبسة", () => {
  const rows = sandbox.parseCSV('name,description\r\n"قميص","السطر الأول\r\nالسطر الثاني"');
  assert.equal(rows[1][1], "السطر الأول\r\nالسطر الثاني");
});

test("يحافظ على الحقول الفارغة في نهاية الصف", () => {
  const rows = sandbox.parseCSV('name,description,image\r\nقميص,وصف,');
  assert.equal(rows[1].length, 3);
  assert.equal(rows[1][2], "");
});

test("يتجاهل الصفوف الفارغة بين المنتجات", () => {
  const rows = sandbox.parseCSV('name,description\r\nقميص,وصف\r\n\r\nحذاء,وصف');
  assert.equal(rows.length, 3);
  assert.equal(rows[2][0], "حذاء");
});

test("يسمح بمسافات بعد إغلاق الحقل المقتبس", () => {
  const rows = sandbox.parseCSV('name,description\r\n"قميص"  ,"وصف"');
  assert.equal(rows[1][0], "قميص");
  assert.equal(rows[1][1], "وصف");
});

test("يهرب أسماء الأعمدة غير الموثوقة قبل عرضها في HTML", () => {
  const escaped = sandbox.escapeHTML('<img src=x onerror="alert(1)">');
  assert.equal(escaped, '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;');
});

test("يهرب أسماء الأعمدة المفقودة قبل عرضها في HTML", () => {
  assert.ok(html.includes("escapeHTML(error.message"));
  const maliciousHeader = '<svg onload="alert(1)">';
  assert.equal(
    sandbox.escapeHTML(maliciousHeader),
    '&lt;svg onload=&quot;alert(1)&quot;&gt;'
  );
});


test("يرفض السعر السالب ويحذر من السعر الصفري", () => {
  const base = {
    name: "قميص قطني",
    description: "قميص قطني عالي الجودة مناسب للاستخدام اليومي.",
    availability: "متوفر",
    image: "https://example.com/image.jpg"
  };
  assert.ok(sandbox.validateProduct({ ...base, price: "-1" }).errors.some(x => x.includes("سالب")));
  assert.ok(sandbox.validateProduct({ ...base, price: "0" }).warnings.some(x => x.includes("صفراً")));
});

test("يرفض روابط الصور غير الآمنة وغير الصالحة", () => {
  const base = {
    name: "قميص قطني",
    price: "100",
    description: "قميص قطني عالي الجودة مناسب للاستخدام اليومي.",
    availability: "متوفر"
  };
  for (const image of ["javascript:alert(1)", "data:image/png;base64,AA", "not-a-url"]) {
    assert.ok(sandbox.validateProduct({ ...base, image }).errors.some(x => x.includes("رابط الصورة")));
  }
});

test("يقبل روابط الصور عبر HTTP وHTTPS فقط", () => {
  const base = {
    name: "قميص قطني",
    price: "100",
    description: "قميص قطني عالي الجودة مناسب للاستخدام اليومي.",
    availability: "متوفر"
  };
  for (const image of ["http://example.com/image.jpg", "https://example.com/image.jpg"]) {
    assert.equal(sandbox.validateProduct({ ...base, image }).errors.length, 0);
  }
});


test("يرفض روابط الصور ذات صياغة HTTP غير المكتملة", () => {
  const base = {
    name: "قميص قطني",
    price: "100",
    description: "قميص قطني عالي الجودة مناسب للاستخدام اليومي.",
    availability: "متوفر"
  };
  for (const image of ["https:/example.com/a.jpg", "https://"]) {
    assert.ok(sandbox.validateProduct({ ...base, image }).errors.some(x => x.includes("رابط الصورة غير صالح")));
  }
});

test("يكتشف نفاد جميع الكميات وتعذر الشحن في وصف CSV", () => {
  const findings = sandbox.detectContradictions({
    availability: "متوفر",
    description: "نفدت جميع الكميات ولا يمكن الشحن الآن."
  });
  assert.equal(findings.length, 1);
});


test("يكتشف وصف المنتج المتاح للطلب الآن عند تعارض حالة التوفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "المنتج متاح للطلب الآن."
  });
  assert.equal(findings.length, 1);
});

test("يكتشف توفر المخزون وإمكانية إتمام الشراء", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "المخزون متوفر ويمكن إتمام الشراء."
  });
  assert.equal(findings.length, 1);
});

test("يكتشف إمكانية تنفيذ الطلبات حالياً", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "يمكن تنفيذ الطلبات حالياً دون تأخير."
  });
  assert.equal(findings.length, 1);
});

test("يحمي خلايا CSV التي قد تُفسر كصيغ جداول بيانات", () => {
  for (const value of ["=1+1", "+SUM(A1:A2)", "@SUM(A1:A2)", "-2", "  =1+1"]) {
    assert.ok(sandbox.csvEscape(value).startsWith('"\''));
  }
});


test("يحافظ على الحماية عندما يبدأ اسم المنتج باقتباس مفرد قبل صيغة", () => {
  const value = "'=HYPERLINK(\"https://example.com\",\"Open\")";
  const escaped = sandbox.csvEscape(value);
  assert.ok(escaped.startsWith('"\'=HYPERLINK('));
  assert.ok(escaped.endsWith('"'));
  assert.ok(escaped.includes('""https://example.com""'));
});

test("يؤخر إلغاء رابط تنزيل CSV حتى يبدأ التنزيل", () => {
  assert.ok(html.includes("setTimeout(() => URL.revokeObjectURL(url), 1000);"));
});

test("يهرب علامات الاقتباس والفواصل عند تصدير CSV", () => {
  assert.equal(sandbox.csvEscape('منتج, "مميز"'), '"منتج, ""مميز"""');
});


test("يكتشف صيغة التوفر المؤنثة المتعارضة مع حالة غير متوفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "ساعة رياضية أصلية، متوفرة حالياً وجاهزة للشحن الفوري."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].evidence, /متوفرة حالياً|جاهزة للشحن/);
});

test("يكتشف صيغ التوفر المؤنثة الأخرى", () => {
  for (const phrase of ["متوفرة الآن", "متاحة للشراء", "جاهزة للشحن"]) {
    const findings = sandbox.detectContradictions({
      availability: "غير متوفر",
      description: `هذه السلعة ${phrase}.`
    });
    assert.equal(findings.length, 1, `يجب اكتشاف العبارة: ${phrase}`);
  }
});

test("لا يعتبر النفي المؤنث دليلاً على التوفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "الساعة غير متوفرة حالياً وليست جاهزة للشحن."
  });
  assert.equal(findings.length, 0);
});


test("لا يصنف «لم تعد غير متوفرة» كتعارض في الرسائل المكتوبة", () => {
  const findings = sandbox.detectNaturalLanguageAvailabilityContradictions({
    availability: "متوفر",
    description: "لم تعد النظارة غير متوفرة، فقد أصبحت متوفرة الآن."
  });
  assert.equal(findings.length, 0);
});

test("لا يصنف عدم التوفر السابق مع توفر حالي كتعارض", () => {
  const findings = sandbox.detectNaturalLanguageAvailabilityContradictions({
    availability: "متوفر",
    description: "كانت المحفظة غير متوفرة سابقاً، لكنها متوفرة الآن ويمكن طلبها."
  });
  assert.equal(findings.length, 0);
});

test("يتعرف على متاحاً للشراء بعد وصول دفعة جديدة", () => {
  const findings = sandbox.detectNaturalLanguageAvailabilityContradictions({
    availability: "متوفر",
    description: "نفدت الكمية السابقة، لكن وصلت دفعة جديدة وأعيد توفير المنتج وأصبح متاحاً للشراء."
  });
  assert.equal(findings.length, 0);
});

test("يكتشف اختلاف مبلغ السعر المذكور في الوصف عن السعر المسجل", () => {
  const findings = sandbox.detectPriceContradictions({
    price: "2500", currency: "USD",
    description: "السماعة بسعر 250 دولار أمريكي فقط."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].message, /يختلف عن السعر المسجل/);
});

test("يكتشف اختلاف العملة بين الوصف والعملة المختارة", () => {
  const findings = sandbox.detectPriceContradictions({
    price: "250", currency: "SAR",
    description: "السعر 250 دولار أمريكي."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].message, /تختلف عن العملة المحددة/);
});

test("لا يصدر تنبيهاً عندما يتطابق السعر والعملة", () => {
  const findings = sandbox.detectPriceContradictions({
    price: "250", currency: "USD",
    description: "السعر 250 USD فقط."
  });
  assert.equal(findings.length, 0);
});

test("لا يفترض عملة عند ترك العملة غير محددة", () => {
  const findings = sandbox.detectPriceContradictions({
    price: "2500", currency: "",
    description: "السعر 250 دولار أمريكي فقط."
  });
  assert.equal(findings.length, 0);
});

test("يتعرف على الأرقام العربية مع العملة السعودية", () => {
  const findings = sandbox.detectPriceContradictions({
    price: "250", currency: "SAR",
    description: "السعر ٢٥٠ دولار أمريكي."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].message, /تختلف عن العملة المحددة/);
});


test("accepts a complete valid product without errors", () => {
  const result = sandbox.validateProduct({
    name: "Cotton shirt",
    price: "250",
    description: "A comfortable cotton shirt for everyday use.",
    availability: "متوفر",
    image: "https://example.com/shirt.jpg"
  });
  assert.deepEqual(Array.from(result.errors), []);
  assert.deepEqual(Array.from(result.warnings), []);
});

test("rejects unknown availability values", () => {
  const result = sandbox.validateProduct({
    name: "Cotton shirt",
    price: "250",
    description: "A comfortable cotton shirt for everyday use.",
    availability: "Maybe",
    image: "https://example.com/shirt.jpg"
  });
  assert.ok(result.errors.some(x => x.includes("حالة التوفر غير معروفة")));
});

test("detects English availability contradictions", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "This item is in stock and ready to ship."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].evidence, /in stock|ready to ship/);
});

test("does not treat a negated English phrase as availability", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "This item is not available and is out of stock."
  });
  assert.equal(findings.length, 0);
});

test("recognizes matching amounts and currencies for all six supported currencies", () => {
  const examples = [
    ["USD", "250 USD"],
    ["EUR", "250 EUR"],
    ["SAR", "250 ريال سعودي"],
    ["KWD", "250 دينار كويتي"],
    ["RUB", "250 RUB"],
    ["CNY", "250 yuan"],
    ["EGP", "250 جنيه مصري"],
    ["GBP", "250 GBP"],
    ["AED", "250 درهم إماراتي"]
  ];
  for (const [currency, description] of examples) {
    assert.equal(
      sandbox.detectPriceContradictions({ price: "250", currency, description }).length,
      0,
      `Expected matching ${currency} amount to pass`
    );
  }
});

test("detects a different amount for every supported currency", () => {
  const examples = [
    ["USD", "300 USD"],
    ["EUR", "300 EUR"],
    ["SAR", "300 ريال سعودي"],
    ["KWD", "300 دينار كويتي"],
    ["RUB", "300 RUB"],
    ["CNY", "300 yuan"],
    ["EGP", "300 جنيه مصري"],
    ["GBP", "300 GBP"],
    ["AED", "300 درهم إماراتي"]
  ];
  for (const [currency, description] of examples) {
    assert.equal(
      sandbox.detectPriceContradictions({ price: "250", currency, description }).length,
      1,
      `Expected a price mismatch for ${currency}`
    );
  }
});

test("does not run currency comparisons for unsupported or missing currency", () => {
  for (const currency of ["", "JPY", "UNKNOWN"]) {
    assert.equal(
      sandbox.detectPriceContradictions({
        price: "250",
        currency,
        description: "The price is 300 USD."
      }).length,
      0
    );
  }
});

test("recognizes Arabic-Indic and Persian digits in described prices", () => {
  const arabic = sandbox.detectPriceContradictions({
    price: "250",
    currency: "USD",
    description: "السعر ٣٠٠ دولار أمريكي."
  });
  const persian = sandbox.detectPriceContradictions({
    price: "250",
    currency: "USD",
    description: "السعر ۳۰۰ دولار أمريكي."
  });
  assert.equal(arabic.length, 1);
  assert.equal(persian.length, 1);
});

test("ignores empty CSV lines and does not create a phantom row after a final newline", () => {
  const rows = sandbox.parseCSV("name,description\r\nshirt,description\r\n");
  assert.equal(rows.length, 2);
  assert.equal(rows[1][0], "shirt");
});

test("protects spreadsheet formula prefixes after tabs and line breaks", () => {
  for (const value of ["\t=1+1", "\r=1+1", "\n@SUM(A1:A2)", "  +SUM(A1:A2)"]) {
    assert.ok(sandbox.csvEscape(value).startsWith('"\''));
  }
});

test("reports a product as requiring review when it has errors or warnings", () => {
  assert.equal(
    sandbox.getProductReviewStatus({ errors: ["missing"], warnings: [] }, []),
    "يحتاج إلى مراجعة"
  );
  assert.equal(
    sandbox.getProductReviewStatus({ errors: [], warnings: ["check"] }, []),
    "يحتاج إلى مراجعة"
  );
});


function createCsvUiHarness(csvText, defaultCurrency = "") {
  const elements = {
    csvFile: {
      files: [{
        name: "products.csv",
        text: async () => csvText
      }]
    },
    csvResult: { hidden: true, innerHTML: "" },
    downloadReport: { hidden: false },
    csvDefaultCurrency: { value: defaultCurrency }
  };
  const context = {
    URL,
    Image: MockImage,
    setTimeout,
    clearTimeout,
    document: {
      getElementById: id => elements[id]
    }
  };
  vm.runInNewContext(match[1], context);
  return { context, elements };
}

function makeCsvProductRow(name = "Cotton shirt", currency = "") {
  return [
    name,
    "250",
    "A comfortable cotton shirt made for everyday use.",
    "متوفر",
    "https://example.com/product.jpg",
    currency
  ];
}

test("accepts exactly 500 product rows in CSV", async () => {
  const header = "name,price,description,availability,image,currency";
  const rows = Array.from({ length: 500 }, (_, i) => makeCsvProductRow(`Product ${i + 1}`).join(","));
  const harness = createCsvUiHarness([header, ...rows].join("\n"));
  await harness.context.checkCSV();
  assert.match(harness.elements.csvResult.innerHTML, /عدد المنتجات: 500/);
  assert.equal(harness.elements.downloadReport.hidden, false);
  assert.equal(vm.runInNewContext("csvReportRows", harness.context).length, 500);
});

test("rejects 501 product rows in CSV and does not expose a report download", async () => {
  const header = "name,price,description,availability,image,currency";
  const rows = Array.from({ length: 501 }, (_, i) => makeCsvProductRow(`Product ${i + 1}`).join(","));
  const harness = createCsvUiHarness([header, ...rows].join("\n"));
  await harness.context.checkCSV();
  assert.match(harness.elements.csvResult.innerHTML, /الحد الأقصى هو 500/);
  assert.equal(harness.elements.downloadReport.hidden, true);
  assert.equal(vm.runInNewContext("csvReportRows", harness.context).length, 0);
});

test("uses row currency before the selected default CSV currency", async () => {
  const header = "name,price,description,availability,image,currency";
  const product = makeCsvProductRow("Currency priority", "SAR");
  product[2] = "A comfortable shirt priced at 250 USD.";
  const row = product.join(",");
  const harness = createCsvUiHarness([header, row].join("\n"), "USD");
  await harness.context.checkCSV();
  assert.equal(vm.runInNewContext("csvReportRows", harness.context)[0].currency, "SAR");
  assert.match(vm.runInNewContext("csvReportRows", harness.context)[0].contradictions, /تختلف عن العملة المحددة/);
});

test("uses the selected default currency when the optional row currency is empty", async () => {
  const header = "name,price,description,availability,image,currency";
  const row = makeCsvProductRow("Default currency").join(",");
  const harness = createCsvUiHarness([header, row].join("\n"), "USD");
  await harness.context.checkCSV();
  assert.equal(vm.runInNewContext("csvReportRows", harness.context)[0].currency, "USD");
});

test("strips a UTF-8 BOM before validating CSV headers", async () => {
  const header = "\uFEFFname,price,description,availability,image";
  const row = makeCsvProductRow().slice(0, 5).join(",");
  const harness = createCsvUiHarness([header, row].join("\n"));
  await harness.context.checkCSV();
  assert.match(harness.elements.csvResult.innerHTML, /عدد المنتجات: 1/);
  assert.equal(harness.elements.downloadReport.hidden, false);
});


test("يستخدم الفحص الجماعي ومحرك الاختبار الذاتي محلل CSV مشتركاً", () => {
  assert.ok(html.includes("function analyzeCSVText("));
  assert.ok(html.includes("runCSVAnalysis(await file.text())"));
  assert.ok(html.includes("function checkCSV()"));
  assert.ok(html.includes("runCSVAnalysis(await file.text())"));
  assert.doesNotMatch(html, /csvPaste|checkPastedCSV/);
  assert.match(html, /id="naturalLanguagePaste"/);
  assert.match(html, /checkNaturalLanguageBulk\(\)/);
  const helper = fs.readFileSync("self-test.js", "utf8");
  assert.ok(helper.includes("return analyzeCSVText(csvText, defaultCurrency).items"));
});

test("يرفض محلل CSV المشترك الملف الذي يتجاوز 500 منتج", () => {
  const header = "name,price,description,availability,image";
  const rows = Array.from({length:501}, (_,i)=>"P"+i+",10,Long enough product description,متوفر,https://example.com/"+i+".jpg");
  assert.match(html, /function analyzeCSVText\(/);
  const script = html.slice(html.indexOf("<script>") + 8, html.indexOf("</script>"));
  const sandbox2 = { URL };
  vm.runInNewContext(script, sandbox2);
  assert.throws(() => sandbox2.analyzeCSVText([header,...rows].join("\n"), ""), /500/);
});



test("opens the app directly without mandatory buyer-side onboarding", () => {
  assert.doesNotMatch(html, /firstUseGate|runOnboardingSuite|runOnboardingPractice|onboarding\.js/);
  assert.match(html, /id="applicationWorkspace">/);
  assert.match(html, /id="qualityReportSection"/);
  assert.match(html, /id="viewQualityReport"/);
  assert.doesNotMatch(html, /downloadSelfTestReport/);
});

test("runs all in-app self-tests in the release verification environment", async () => {
  const elements = new Map();
  for (const id of ["selfTestResult", "runSelfTests"]) {
    elements.set(id, { hidden: true, innerHTML: "", textContent: "", disabled: false });
  }
  const context = {
    URL,
    document: { getElementById: id => elements.get(id) || null },
    window: {}
  };
  vm.runInNewContext(match[1], context);
  vm.runInNewContext(selfTestSource, context);
  const result = await context.window.runProductSelfTests();
  assert.equal(result.total, result.results.length);
  assert.equal(result.passed, result.total, "اختبارات فاشلة: " + JSON.stringify(result.results.filter(item => item.status === "فاشل")));
  assert.equal(result.failed, 0, "فشل اختبار داخلي: " + JSON.stringify(result.results.filter(item => item.status === "فاشل")));
});

test("contains a bundled quality report viewer without local or server storage", () => {
  const report = fs.readFileSync("quality-report.js", "utf8");
  assert.match(html, /src="\.\/quality-report\.js"/);
  assert.match(report, /PRODUCT_QUALITY_REPORT/);
  assert.match(report, /"status": "passed"/);
  assert.match(report, /"internalTestsPassed": 50/);
  const runId = report.match(/"workflowRunId": (\d+)/);
  const runUrl = report.match(/"workflowUrl": "([^"]+)"/);
  assert.ok(runId, "quality report must include a workflow run ID");
  assert.ok(runUrl, "quality report must include a workflow URL");
  assert.ok(runUrl[1].endsWith("/actions/runs/" + runId[1]), "workflow URL must match the run ID");
  assert.doesNotMatch(report, /"status": "pending"/);
  assert.match(report, /showQualityReport/);
  assert.doesNotMatch(report, /localStorage|indexedDB|fetch\s*\(/);
});



test("يخفي التقرير السابق عند عدم اختيار ملف CSV", async () => {
  const header = "name,price,description,availability,image";
  const row = makeCsvProductRow().slice(0, 5).join(",");
  const harness = createCsvUiHarness([header, row].join("\n"));
  await harness.context.checkCSV();
  assert.equal(harness.elements.downloadReport.hidden, false);
  harness.elements.csvFile.files = [];
  await harness.context.checkCSV();
  assert.match(harness.elements.csvResult.innerHTML, /يرجى اختيار ملف CSV أولاً/);
  assert.equal(harness.elements.downloadReport.hidden, true);
  assert.equal(vm.runInNewContext("csvReportRows", harness.context).length, 0);
});

test("يخفي التقرير السابق عند اختيار امتداد غير CSV", async () => {
  const header = "name,price,description,availability,image";
  const row = makeCsvProductRow().slice(0, 5).join(",");
  const harness = createCsvUiHarness([header, row].join("\n"));
  await harness.context.checkCSV();
  assert.equal(harness.elements.downloadReport.hidden, false);
  harness.elements.csvFile.files = [{ name: "products.txt", text: async () => "not csv" }];
  await harness.context.checkCSV();
  assert.match(harness.elements.csvResult.innerHTML, /يرجى اختيار ملف بصيغة CSV/);
  assert.equal(harness.elements.downloadReport.hidden, true);
  assert.equal(vm.runInNewContext("csvReportRows", harness.context).length, 0);
});


test("يكتشف صياغة نفد من المخزون مع حالة متوفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "متوفر",
    description: "المنتج نفد من المخزون ولا يمكن طلبه حالياً."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].evidence, /نفد من المخزون/);
});

test("يكتشف صياغة متوفر في المستودع ويمكن طلبه الآن", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "متوفر في المستودع ويمكن طلبه الآن مع شحن خلال 24 ساعة."
  });
  assert.equal(findings.length, 1);
  assert.match(findings[0].evidence, /متوفر في المستودع|يمكن طلبه الآن/);
});

test("لا يصنف العبارات المنفية صراحة على أنها توفر", () => {
  const findings = sandbox.detectContradictions({
    availability: "غير متوفر",
    description: "المنتج غير متوفر في المستودع ولا يمكن طلبه الآن."
  });
  assert.equal(findings.length, 0);
});


function makeMarkdownMessageProduct(index, overrides = {}) {
  const product = {
    name: "منتج تجريبي " + index,
    price: "250",
    description: "وصف تفصيلي مناسب للمنتج التجريبي رقم " + index + " للاستخدام اليومي.",
    availability: "متوفر",
    image: "https://example.com/product-" + index + ".jpg",
    ...overrides
  };
  return [
    "**المنتج " + index + "**",
    "اسم المنتج: " + product.name,
    "السعر: " + product.price,
    "الوصف: " + product.description,
    "حالة التوفر: " + product.availability,
    "رابط الصورة: " + product.image
  ].join("\n");
}

test("يفحص حالات الاختبار الاثنتي عشرة بصيغة العناوين الرمزية دون كتل أو تناقضات وهمية", () => {
  const fixtures = [
    ["T003","قميص قطني","250","المنتج غير متوفر حالياً وقد نفد المخزون بالكامل.","متوفر",true],
    ["T004","حذاء رياضي","450","المنتج غير متوفر حالياً ونفد المخزون بالكامل.","غير متوفر",false],
    ["T005","ساعة يد","600","المنتج غير متوفر، لكن توجد كمية جاهزة للشحن ويمكن تنفيذ الطلبات فوراً.","غير متوفر",true],
    ["T011","حقيبة جلدية","800","المنتج ليس غير متوفر، بل متوفر حالياً ويمكن شراؤه.","متوفر",false],
    ["T012","سماعة لاسلكية","350","المنتج ليست غير متوفرة، وهي متاحة حالياً للشراء.","متوفر",false],
    ["T013","نظارة شمسية","200","لم تعد النظارة غير متوفرة، فقد أصبحت متوفرة الآن.","متوفر",false],
    ["T014","محفظة رجالية","180","كانت المحفظة غير متوفرة سابقاً، لكنها متوفرة الآن ويمكن طلبها.","متوفر",false],
    ["T018","قميص متعدد الألوان","300","اللون الأسود متوفر حالياً، أما اللون الأحمر فهو غير متوفر.","متوفر",false],
    ["T019","بنطال قطني","400","المقاس المتوسط متوفر، بينما المقاس الكبير غير متوفر حالياً.","متوفر",false],
    ["T023","طاولة خشبية","1200","المنتج متوفر حالياً ويمكن شراؤه وإتمام الطلبات فوراً.","غير متوفر",true],
    ["T027","عطر رجالي","550","نفدت الكمية السابقة، لكن وصلت دفعة جديدة وأعيد توفير المنتج وأصبح متاحاً للشراء.","متوفر",false],
    ["T029","جهاز إلكتروني","950","المنتج غير متوفر، ومع ذلك توجد كمية جاهزة للشحن ويمكن تنفيذ الطلبات فوراً.","غير متوفر",true]
  ];
  const raw = fixtures.map(([id,name,price,description,availability]) => [
    "المنتج " + id,
    "الاسم: " + name,
    "السعر: " + price,
    "الوصف: " + description,
    "حالة التوفر: " + availability,
    "رابط الصورة: https://example.com/" + id.toLowerCase() + ".jpg"
  ].join("\n")).join("\n\n");
  const analysis = sandbox.analyzeNaturalLanguageText(raw, "");
  assert.equal(analysis.productCount, 12);
  assert.equal(analysis.items.length, 12);
  assert.equal(analysis.reportRows.length, 12);
  assert.deepEqual(
    Array.from(analysis.items, item => item.product.name),
    fixtures.map(item => item[1])
  );
  assert.deepEqual(
    Array.from(analysis.items, item => item.contradictions.length > 0),
    fixtures.map(item => item[5])
  );
  assert.equal(analysis.good, 8);
});

test("يفحص 12 منتجاً من رسالة Markdown ويستخرج كل منتج مستقلاً", () => {
  const entries = Array.from({length:12}, (_,i) => makeMarkdownMessageProduct(i+1));
  const analysis = sandbox.analyzeNaturalLanguageText(entries.join("\n\n"), "");
  assert.equal(analysis.productCount, 12);
  assert.equal(analysis.items.length, 12);
  assert.equal(analysis.reportRows.length, 12);
  assert.deepEqual(
    Array.from(analysis.items, item => item.product.name),
    Array.from({length:12}, (_,i) => "منتج تجريبي " + (i+1))
  );
  assert.equal(analysis.good, 12);
});

test("يفحص أخطاء وتناقضات المنتجات المكتوبة عبر محرك CSV المشترك", () => {
  const entries = [
    makeMarkdownMessageProduct(1),
    makeMarkdownMessageProduct(2, {price:"-25"}),
    makeMarkdownMessageProduct(3, {price:"abc123"}),
    makeMarkdownMessageProduct(4, {availability:"Maybe"}),
    makeMarkdownMessageProduct(5, {description:"وصف قصير", availability:"متوفر"}),
    makeMarkdownMessageProduct(6, {description:"هذا المنتج نفد من المخزون ولا يمكن طلبه حاليا."})
  ];
  const analysis = sandbox.analyzeNaturalLanguageText(entries.join("\n"), "");
  assert.equal(analysis.productCount, 6);
  assert.equal(analysis.items.length, 6);
  assert.ok(analysis.items[1].validation.errors.some(x => x.includes("سالب")));
  assert.ok(analysis.items[2].validation.errors.some(x => x.includes("ليس رقماً صالحاً")));
  assert.ok(analysis.items[3].validation.errors.some(x => x.includes("حالة التوفر غير معروفة")));
  assert.ok(analysis.items[4].validation.warnings.some(x => x.includes("قصير")));
  assert.equal(analysis.items[5].contradictions.length, 1);
  assert.equal(analysis.reportRows[1].status, "يحتاج إلى مراجعة");
});

test("يقبل 500 منتج في رسالة Markdown ويرفض 501", () => {
  const hundred = Array.from({length:500}, (_,i) => makeMarkdownMessageProduct(i+1)).join("\n");
  const analysis = sandbox.analyzeNaturalLanguageText(hundred, "");
  assert.equal(analysis.productCount, 500);
  assert.equal(analysis.items.length, 500);
  assert.equal(analysis.reportRows.length, 500);
  const fiveHundredAndOne = hundred + "\n" + makeMarkdownMessageProduct(501);
  assert.throws(() => sandbox.analyzeNaturalLanguageText(fiveHundredAndOne, ""), /الحد الأقصى هو 500/);
});

test("لا يصدر نجاحاً جزئياً عند اختلاف عدد العناوين عن الكتل المستخرجة", () => {
  const raw = [
    "**المنتج 1**\nاسم المنتج: الأول",
    "**المنتج 2**\nاسم المنتج: الثاني",
    "**المنتج 3**\nاسم المنتج: الثالث"
  ].join("\n");
  const analysis = sandbox.analyzeNaturalLanguageText(raw, "");
  assert.equal(analysis.productCount, 3);
  assert.equal(analysis.items.length, 3);
});

test("يحتفظ فحص CSV بنتيجة حد 500 منتج بعد مشاركة محرك التحقق", () => {
  const header = "name,price,description,availability,image";
  const rows = Array.from({length:500}, (_,i) => makeCsvProductRow("CSV Product " + (i+1)).slice(0,5).join(","));
  const analysis = sandbox.analyzeCSVText([header,...rows].join("\n"), "");
  assert.equal(analysis.productCount, 500);
  assert.equal(analysis.items.length, 500);
});


test("includes the external written-message parser in the commercial review package", () => {
  const workflow = fs.readFileSync(".github/workflows/release-candidate.yml", "utf8");
  assert.match(workflow, /node --check natural-language-parser\.js/);
  assert.match(workflow, /node build-commercial-release\.mjs/);
  assert.match(workflow, /cp README\.md CHANGELOG\.md ownership\.html LICENSE-COMMERCIAL\.md/);
  assert.doesNotMatch(workflow, /cp index\.html natural-language-parser\.js/);
});

test("يفحص تحميل الصورة الفعلي ويعيد أبعادها", async () => {
  const result = await sandbox.inspectImageUrl("https://example.com/load-ok.jpg", 100);
  assert.equal(result.status, "loaded");
  assert.equal(result.width, 640);
  assert.equal(result.height, 480);
});

test("يرصد تعذر تحميل الصورة من المتصفح", async () => {
  const result = await sandbox.inspectImageUrl("https://example.com/load-fail.jpg", 100);
  assert.equal(result.status, "failed");
});

test("ينهي فحص الصورة عند انتهاء المهلة", async () => {
  const result = await sandbox.inspectImageUrl("https://example.com/no-response.jpg", 10);
  assert.equal(result.status, "timeout");
});

test("يرفض صيغة رابط الصورة غير الصالحة قبل محاولة التحميل", async () => {
  const result = await sandbox.inspectImageUrl("javascript:alert(1)", 100);
  assert.equal(result.status, "invalid");
});

test("يضيف فشل تحميل الصورة إلى تحذيرات التقرير الجماعي", () => {
  const analysis = sandbox.analyzeCSVText(
    ["name,price,description,availability,image","A,250,Premium cotton shirt with durable fabric,متوفر,https://example.com/a.jpg"].join("\n"),
    ""
  );
  sandbox.appendImageCheckToAnalysis(analysis, [{status:"failed",message:"تعذر التحميل"}]);
  assert.equal(analysis.good, 0);
  assert.equal(analysis.totalWarnings, 1);
  assert.match(analysis.reportRows[0].warnings, /فحص تحميل الصورة/);
  assert.equal(analysis.reportRows[0].imageCheck, "تعذر التحميل");
});

test("يحذر من الصور منخفضة الدقة بعد نجاح التحميل", async () => {
  const result = await sandbox.inspectImageUrl("https://example.com/low-res.jpg", 100);
  assert.equal(result.status, "loaded");
  assert.ok(result.qualityWarnings.some(warning => /أقل من 300/.test(warning)));
});

test("يتضمن ملف CSV التجريبي صوراً محلية فعلية ضمن حزمة المشروع", () => {
  const sample = fs.readFileSync("sample-data/sample-products.csv", "utf8");
  for (const filename of ["sample-shirt.svg", "sample-headphones.svg"]) {
    assert.ok(sample.includes("/sample-data/images/" + filename));
    const svg = fs.readFileSync("sample-data/images/" + filename, "utf8");
    assert.match(svg, /<svg[^>]+width="600"[^>]+height="600"/);
  }
});

test("لا يكرر تحذير تحميل الصورة عندما يكون رابطها غير صالح أصلاً", () => {
  const csv = [
    "name,price,description,availability,image",
    "A,250,Premium cotton shirt with durable fabric,متوفر,javascript:alert(1)"
  ].join("\n");
  const analysis = sandbox.analyzeCSVText(csv, "");
  sandbox.appendImageCheckToAnalysis(analysis, [{status:"invalid",message:"صيغة الرابط غير صالحة."}]);
  assert.equal(analysis.totalErrors, 1);
  assert.equal(analysis.totalWarnings, 0);
});


test("يشغّل الاختبار الذاتي الداخلي كاملاً ضمن مجموعة CI", async () => {
  const elements = {
    selfTestResult: { hidden: true, innerHTML: "", textContent: "" },
    runSelfTests: { disabled: false, textContent: "" }
  };
  const selfTestSandbox = {
    ...sandbox,
    document: { getElementById: id => elements[id] || null },
    window: {}
  };
  vm.runInNewContext(selfTestSource, selfTestSandbox);
  const result = await selfTestSandbox.window.runProductSelfTests();
  assert.equal(result.total, result.results.length);
  assert.equal(result.passed, result.total, "اختبارات فاشلة: " + JSON.stringify(result.results.filter(item => item.status === "فاشل")));
  assert.equal(result.failed, 0, "فشل اختبار داخلي: " + JSON.stringify(result.results.filter(item => item.status === "فاشل")));
  assert.equal(result.results.length, result.total);
});


test("توحيد كشف تناقضات التوفر بين الفحص الفردي وCSV والرسائل المكتوبة", () => {
  const product = {
    name: "منتج تجريبي", price: "250",
    description: "هذا المنتج متاح للبيع الآن ويمكن شراؤه.",
    availability: "غير متوفر",
    image: "https://example.com/product.jpg", currency: "EGP"
  };
  const direct = sandbox.detectContradictions(product);
  const csv = sandbox.analyzeCSVText(
    "name,price,description,availability,image,currency\n" +
    [product.name,product.price,product.description,product.availability,product.image,product.currency].join(","),
    ""
  ).items[0].contradictions;
  const message = [
    "المنتج الأول :",
    "اسم المنتج : " + product.name,
    "السعر : " + product.price,
    "العملة : EGP",
    "الوصف : " + product.description,
    "حالة التوفر : " + product.availability,
    "رابط الصورة : " + product.image
  ].join("\n");
  const written = sandbox.analyzeNaturalLanguageText(message, "").items[0].contradictions;
  assert.equal(JSON.stringify(csv), JSON.stringify(direct));
  assert.equal(JSON.stringify(written), JSON.stringify(direct));
});

test("توحيد كشف التوفر عند وجود عبارة نفاد مخزون في المسارات الثلاثة", () => {
  const product = {
    name: "منتج تجريبي", price: "250",
    description: "لا توجد أي كمية متاحة للبيع حالياً.",
    availability: "متوفر",
    image: "https://example.com/product.jpg", currency: "EGP"
  };
  const direct = sandbox.detectContradictions(product);
  const csv = sandbox.analyzeCSVText(
    "name,price,description,availability,image,currency\n" +
    [product.name,product.price,product.description,product.availability,product.image,product.currency].join(","),
    ""
  ).items[0].contradictions;
  const message = [
    "المنتج الأول :",
    "اسم المنتج : " + product.name,
    "السعر : " + product.price,
    "العملة : EGP",
    "الوصف : " + product.description,
    "حالة التوفر : " + product.availability,
    "رابط الصورة : " + product.image
  ].join("\n");
  const written = sandbox.analyzeNaturalLanguageText(message, "").items[0].contradictions;
  assert.equal(JSON.stringify(csv), JSON.stringify(direct));
  assert.equal(JSON.stringify(written), JSON.stringify(direct));
});

test("يدعم مقارنة الأسعار للعملات EGP وGBP وAED", () => {
  const cases = [
    ["EGP", "السعر 300 جنيه مصري."],
    ["GBP", "Price 300 GBP."],
    ["AED", "السعر 300 درهم إماراتي."]
  ];
  for (const [currency, description] of cases) {
    const findings = sandbox.detectPriceContradictions({price:"250",currency,description});
    assert.equal(findings.length, 1, "يجب كشف اختلاف مبلغ " + currency);
  }
});
