const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const html = fs.readFileSync("index.html", "utf8");
const match = html.match(/<script>([\\s\\S]*?)<\\/script>/);
assert.ok(match, "يجب أن يحتوي index.html على كود JavaScript");
const sandbox = {};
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
