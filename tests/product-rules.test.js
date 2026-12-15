const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, "يجب أن يحتوي index.html على كود JavaScript");
const sandbox = { URL };
vm.runInNewContext(match[1], sandbox);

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
  assert.ok(html.includes('escapeHTML(missing.join(", "))'));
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

test("يحمي خلايا CSV التي قد تُفسر كصيغ جداول بيانات", () => {
  for (const value of ["=1+1", "+SUM(A1:A2)", "@SUM(A1:A2)", "-2", "  =1+1"]) {
    assert.ok(sandbox.csvEscape(value).startsWith('"\''));
  }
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
