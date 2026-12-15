const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, "يجب أن يحتوي index.html على كود JavaScript");

function createSingleProductHarness(overrides = {}) {
  const values = {
    name: "قميص قطني",
    price: "250",
    currency: "",
    description: "قميص قطني مريح وعالي الجودة مناسب للاستخدام اليومي.",
    availability: "متوفر",
    image: "https://example.com/shirt.jpg",
    ...overrides
  };
  const elements = {
    singleResult: { hidden: true, innerHTML: "" }
  };
  for (const [id, value] of Object.entries(values)) {
    elements[id] = { value };
  }
  const context = {
    URL,
    document: {
      getElementById: id => elements[id] || null
    }
  };
  vm.runInNewContext(match[1], context);
  return { context, elements };
}

test("يعرض نتيجة الفحص الفردي الناجح للمنتج السليم", () => {
  const harness = createSingleProductHarness();
  harness.context.checkSingle();
  const result = harness.elements.singleResult;
  assert.equal(result.hidden, false);
  assert.match(result.innerHTML, /عدد المشكلات: 0/);
  assert.match(result.innerHTML, /التنبيهات: 0/);
  assert.match(result.innerHTML, /اجتازت البيانات جميع الفحوصات الأساسية/);
});

test("يكشف الحقول الإلزامية الفارغة في الفحص الفردي", () => {
  const harness = createSingleProductHarness({
    name: "",
    price: "",
    description: "",
    availability: "",
    image: ""
  });
  harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /اسم المنتج فارغ/);
  assert.match(output, /السعر فارغ/);
  assert.match(output, /وصف المنتج فارغ/);
  assert.match(output, /حالة التوفر غير محددة/);
  assert.match(output, /رابط صورة المنتج فارغ/);
  assert.match(output, /عدد المشكلات: 5/);
});

test("يرفض السعر السالب في الفحص الفردي", () => {
  const harness = createSingleProductHarness({ price: "-25" });
  harness.context.checkSingle();
  assert.match(harness.elements.singleResult.innerHTML, /السعر لا يمكن أن يكون سالباً/);
  assert.match(harness.elements.singleResult.innerHTML, /عدد المشكلات: 1/);
});

test("يعرض تحذيراً عند إدخال سعر صفري دون اعتباره خطأ", () => {
  const harness = createSingleProductHarness({ price: "0" });
  harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /عدد المشكلات: 0/);
  assert.match(output, /التنبيهات: 1/);
  assert.match(output, /السعر يساوي صفراً/);
});

test("يرفض رابط الصورة غير الصالح في الفحص الفردي", () => {
  const harness = createSingleProductHarness({ image: "javascript:alert(1)" });
  harness.context.checkSingle();
  assert.match(harness.elements.singleResult.innerHTML, /رابط الصورة غير صالح/);
});

test("يكتشف تناقض حالة التوفر مع وصف المنتج ويطلب المراجعة فقط", () => {
  const harness = createSingleProductHarness({
    availability: "متوفر",
    description: "هذا المنتج غير متوفر حاليا وقد نفد المخزون."
  });
  harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /التناقضات السياقية: 1/);
  assert.match(output, /حالة المنتج «متوفر»/);
  assert.match(output, /نفد المخزون/);
  assert.match(output, /تنبيه للمراجعة وليس حكماً نهائياً/);
  assert.match(output, /لم يتم تعديل بيانات المنتج/);
});

test("يكشف التوفر الحالي في الوصف عندما تكون حالة المنتج غير متوفر", () => {
  const harness = createSingleProductHarness({
    availability: "غير متوفر",
    description: "هذا المنتج متوفر للشراء الآن ويمكن طلبه."
  });
  harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /التناقضات السياقية: 1/);
  assert.match(output, /حالة المنتج «غير متوفر»/);
  assert.match(output, /متوفر للشراء/);
  assert.match(output, /لم يتم تعديل بيانات المنتج/);
});

test("يكتشف اختلاف السعر المذكور في الوصف عن السعر المسجل", () => {
  const harness = createSingleProductHarness({
    price: "250",
    currency: "USD",
    description: "قميص قطني مريح بسعر 300 دولار أمريكي ومناسب للاستخدام اليومي."
  });
  harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /التناقضات السياقية: 1/);
  assert.match(output, /يختلف عن السعر المسجل/);
  assert.match(output, /300/);
});

test("يكتشف اختلاف العملة المذكورة في الوصف عن العملة المختارة", () => {
  const harness = createSingleProductHarness({
    price: "250",
    currency: "SAR",
    description: "قميص قطني مريح بسعر 250 دولار أمريكي ومناسب للاستخدام اليومي."
  });
  harness.context.checkSingle();
  assert.match(harness.elements.singleResult.innerHTML, /تختلف عن العملة المحددة/);
});

test("يتحقق من وجود عناصر واجهة الفحص الفردي وزر تشغيله", () => {
  assert.match(html, /id="singleResult"/);
  assert.match(html, /onclick="checkSingle\(\)"/);
  for (const id of ["name", "price", "currency", "description", "availability", "image"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});
