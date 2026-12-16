const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(/<script>([\s\S]*?)<\/script>/);
assert.ok(match, "يجب أن يحتوي index.html على كود JavaScript");

class MockImage {
  set src(value) {
    if(value.includes("broken")){
      queueMicrotask(()=>this.onerror && this.onerror());
    }else{
      this.naturalWidth=640;
      this.naturalHeight=480;
      queueMicrotask(()=>this.onload && this.onload());
    }
  }
}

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
    Image: MockImage,
    setTimeout,
    clearTimeout,
    document: {
      getElementById: id => elements[id] || null
    }
  };
  vm.runInNewContext(match[1], context);
  return { context, elements };
}

test("يعرض نتيجة الفحص الفردي الناجح للمنتج السليم", async () => {
  const harness = createSingleProductHarness();
  await harness.context.checkSingle();
  const result = harness.elements.singleResult;
  assert.equal(result.hidden, false);
  assert.match(result.innerHTML, /عدد المشكلات: 0/);
  assert.match(result.innerHTML, /التنبيهات: 0/);
  assert.match(result.innerHTML, /اجتازت البيانات جميع الفحوصات الأساسية/);
});

test("يكشف الحقول الإلزامية الفارغة في الفحص الفردي", async () => {
  const harness = createSingleProductHarness({
    name: "",
    price: "",
    description: "",
    availability: "",
    image: ""
  });
  await harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /اسم المنتج فارغ/);
  assert.match(output, /السعر فارغ/);
  assert.match(output, /وصف المنتج فارغ/);
  assert.match(output, /حالة التوفر غير محددة/);
  assert.match(output, /رابط صورة المنتج فارغ/);
  assert.match(output, /عدد المشكلات: 5/);
});

test("يرفض السعر السالب في الفحص الفردي", async () => {
  const harness = createSingleProductHarness({ price: "-25" });
  await harness.context.checkSingle();
  assert.match(harness.elements.singleResult.innerHTML, /السعر لا يمكن أن يكون سالباً/);
  assert.match(harness.elements.singleResult.innerHTML, /عدد المشكلات: 1/);
});

test("يعرض تحذيراً عند إدخال سعر صفري دون اعتباره خطأ", async () => {
  const harness = createSingleProductHarness({ price: "0" });
  await harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /عدد المشكلات: 0/);
  assert.match(output, /التنبيهات: 1/);
  assert.match(output, /السعر يساوي صفراً/);
});

test("يعرض رابط الصورة الفارغ مرة واحدة دون تنبيه تحميل مكرر", async () => {
  const harness = createSingleProductHarness({ image: "" });
  await harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /عدد المشكلات: 1/);
  assert.match(output, /التنبيهات: 0/);
  assert.match(output, /رابط صورة المنتج فارغ/);
  assert.doesNotMatch(output, /فحص تحميل الصورة/);
  assert.doesNotMatch(output, /⚠️ رابط الصورة فارغ/);
  assert.equal((output.match(/أدخل رابط صورة مباشر/g) || []).length, 1);
});

test("يرفض رابط الصورة غير الصالح في الفحص الفردي", async () => {
  const harness = createSingleProductHarness({ image: "javascript:alert(1)" });
  await harness.context.checkSingle();
  assert.match(harness.elements.singleResult.innerHTML, /رابط الصورة غير صالح/);
});

test("يكتشف تناقض حالة التوفر مع وصف المنتج ويطلب المراجعة فقط", async () => {
  const harness = createSingleProductHarness({
    availability: "متوفر",
    description: "هذا المنتج غير متوفر حاليا وقد نفد المخزون."
  });
  await harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /التناقضات السياقية: 1/);
  assert.match(output, /حالة المنتج «متوفر»/);
  assert.match(output, /نفد المخزون/);
  assert.match(output, /تنبيه للمراجعة وليس حكماً نهائياً/);
  assert.match(output, /لم يتم تعديل بيانات المنتج/);
});

test("يكشف التوفر الحالي في الوصف عندما تكون حالة المنتج غير متوفر", async () => {
  const harness = createSingleProductHarness({
    availability: "غير متوفر",
    description: "هذا المنتج متوفر للشراء الآن ويمكن طلبه."
  });
  await harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /التناقضات السياقية: 1/);
  assert.match(output, /حالة المنتج «غير متوفر»/);
  assert.match(output, /متوفر للشراء/);
  assert.match(output, /لم يتم تعديل بيانات المنتج/);
});

test("يكتشف اختلاف السعر المذكور في الوصف عن السعر المسجل", async () => {
  const harness = createSingleProductHarness({
    price: "250",
    currency: "USD",
    description: "قميص قطني مريح بسعر 300 دولار أمريكي ومناسب للاستخدام اليومي."
  });
  await harness.context.checkSingle();
  const output = harness.elements.singleResult.innerHTML;
  assert.match(output, /التناقضات السياقية: 1/);
  assert.match(output, /يختلف عن السعر المسجل/);
  assert.match(output, /300/);
});

test("يكتشف اختلاف العملة المذكورة في الوصف عن العملة المختارة", async () => {
  const harness = createSingleProductHarness({
    price: "250",
    currency: "SAR",
    description: "قميص قطني مريح بسعر 250 دولار أمريكي ومناسب للاستخدام اليومي."
  });
  await harness.context.checkSingle();
  assert.match(harness.elements.singleResult.innerHTML, /تختلف عن العملة المحددة/);
});

test("يتحقق من وجود عناصر واجهة الفحص الفردي وزر تشغيله", async () => {
  assert.match(html, /id="singleResult"/);
  assert.match(html, /onclick="checkSingle\(\)"/);
  for (const id of ["name", "price", "currency", "description", "availability", "image"]) {
    assert.match(html, new RegExp('id="' + id + '"'));
  }
});
