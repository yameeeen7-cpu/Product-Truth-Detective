const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const context = {};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,"../natural-language-parser.js"),"utf8"),context);

test("parses two Arabic products separated by a divider",()=>{
 const raw="المنتج الأول: قميص قطني\nالسعر: ٢٥٠\nالوصف: قميص مريح للاستخدام اليومي.\nحالة التوفر: متوفر\nرابط الصورة: https://example.com/a.jpg\n---\nالمنتج الثاني: حذاء رياضي\nالسعر: 500\nالعملة: SAR\nالوصف: حذاء رياضي مناسب للمشي لمسافات طويلة.\nحالة التوفر: غير متوفر\nرابط الصورة: https://example.com/b.jpg";
 const blocks=context.splitNaturalLanguageProducts(raw); assert.equal(blocks.length,2);
 const a=context.parseNaturalLanguageProduct(blocks[0],"USD"); const b=context.parseNaturalLanguageProduct(blocks[1],"USD");
 assert.equal(a.name,"قميص قطني"); assert.equal(a.price,"250"); assert.equal(a.currency,"USD"); assert.equal(a.availability,"متوفر");
 assert.equal(b.name,"حذاء رياضي"); assert.equal(b.price,"500"); assert.equal(b.currency,"SAR"); assert.equal(b.availability,"غير متوفر");
});

test("recognizes bold Markdown product headings with and without a title",()=>{
 const raw="**المنتج 1**\nاسم المنتج: قميص قطني\nالسعر: 250\nالوصف: قميص قطني مريح للاستخدام اليومي.\nحالة التوفر: متوفر\nرابط الصورة: https://example.com/a.jpg\n**المنتج 2: حذاء رياضي**\nالسعر: 500\nالوصف: حذاء رياضي مناسب للمشي لمسافات طويلة.\nحالة التوفر: غير متوفر\nرابط الصورة: https://example.com/b.jpg";
 const blocks=context.splitNaturalLanguageProducts(raw);
 assert.equal(blocks.length,2);
 const a=context.parseNaturalLanguageProduct(blocks[0],"");
 const b=context.parseNaturalLanguageProduct(blocks[1],"");
 assert.equal(a.name,"قميص قطني");
 assert.equal(b.name,"حذاء رياضي");
 assert.equal(b.price,"500");
 assert.equal(b.availability,"غير متوفر");
});

test("accepts inline natural-language fields and Arabic currency names",()=>{
 const blocks=context.splitNaturalLanguageProducts("المنتج 1: حقيبة جلدية، السعر ٧٥٠، العملة: ريال سعودي، الوصف: حقيبة جلدية عملية ذات مساحة واسعة، الحالة: متوفر، رابط الصورة: https://example.com/bag.jpg");
 const p=context.parseNaturalLanguageProduct(blocks[0],"USD");
 assert.equal(p.name,"حقيبة جلدية"); assert.equal(p.price,"750"); assert.equal(p.currency,"SAR"); assert.equal(p.description,"حقيبة جلدية عملية ذات مساحة واسعة"); assert.equal(p.availability,"متوفر");
});

test("counts 100 and 101 bold Markdown product headings",()=>{
 const raw=Array.from({length:100},(_,i)=>"**المنتج "+(i+1)+"**\nاسم المنتج: منتج "+(i+1)+"\nالسعر: 10\nالوصف: وصف تجريبي طويل للمنتج رقم "+(i+1)+"\nالحالة: متوفر\nالصورة: https://example.com/"+(i+1)+".jpg").join("\n\n");
 assert.equal(context.splitNaturalLanguageProducts(raw).length,100);
 assert.equal(context.splitNaturalLanguageProducts(raw+"\n\n**المنتج 101**\nاسم المنتج: منتج إضافي").length,101);
});

test("supports the 100-product limit regardless of blank lines or divider separators",()=>{
 const products=Array.from({length:100},(_,i)=>"المنتج "+(i+1)+": منتج "+(i+1)+"\nالسعر: 10\nالوصف: وصف تجريبي طويل للمنتج رقم "+(i+1)+"\nالحالة: متوفر\nالصورة: https://example.com/"+(i+1)+".jpg");
 assert.equal(context.splitNaturalLanguageProducts(products.join("\n---\n")).length,100);
});

test("does not invent missing product fields",()=>{
 const p=context.parseNaturalLanguageProduct(["المنتج الأول: منتج ناقص","السعر: 20"],"");
 assert.equal(p.name,"منتج ناقص"); assert.equal(p.price,"20"); assert.equal(p.description,""); assert.equal(p.availability,""); assert.equal(p.image,"");
});

test("preserves invalid price text instead of extracting digits from it",()=>{
 const p=context.parseNaturalLanguageProduct(["**المنتج 1**","السعر: abc123"],"");
 assert.equal(p.price,"abc123");
});

test("does not treat product-name field labels as new product headings",()=>{
 const raw=[
  "المنتج T003",
  "الاسم: قميص قطني",
  "السعر: 250",
  "الوصف: قميص قطني مريح ومناسب للاستخدام اليومي.",
  "حالة التوفر: متوفر",
  "رابط الصورة: https://example.com/t003.jpg",
  "",
  "المنتج T004",
  "الاسم: حذاء رياضي",
  "السعر: 450",
  "الوصف: حذاء رياضي مريح ومناسب للمشي اليومي.",
  "حالة التوفر: غير متوفر",
  "رابط الصورة: https://example.com/t004.jpg"
].join("\n");
 const blocks=context.splitNaturalLanguageProducts(raw);
 assert.equal(blocks.length,2);
 assert.equal(context.isNaturalLanguageProductHeading("المنتج T003"),true);
 assert.equal(context.isNaturalLanguageProductHeading("الاسم: قميص قطني"),false);
 assert.equal(context.isNaturalLanguageProductHeading("اسم المنتج: قميص قطني"),false);
 const first=context.parseNaturalLanguageProduct(blocks[0],"");
 const second=context.parseNaturalLanguageProduct(blocks[1],"");
 assert.equal(first.name,"قميص قطني");
 assert.equal(second.name,"حذاء رياضي");
});

test("recognizes numeric headings and Markdown-wrapped Arabic headings",()=>{
 const raw="**1. قميص قطني**\nالسعر: 250\n**2. حذاء رياضي**\nالسعر: 500";
 const blocks=context.splitNaturalLanguageProducts(raw);
 assert.equal(blocks.length,2);
 assert.equal(context.parseNaturalLanguageProduct(blocks[0],"").name,"قميص قطني");
 assert.equal(context.parseNaturalLanguageProduct(blocks[1],"").name,"حذاء رياضي");
});
test("preserves an explicitly blank product-name field for validation",()=>{
 const blocks=context.splitNaturalLanguageProducts("المنتج 2\nاسم المنتج:\nالسعر: 150\nالوصف: وصف تجريبي واضح لهذا المنتج.\nالحالة: متوفر");
 assert.equal(blocks.length,1);
 const p=context.parseNaturalLanguageProduct(blocks[0],"");
 assert.equal(p.name,"");
 assert.equal(p.price,"150");
 assert.equal(p.availability,"متوفر");
});


test("recognizes multi-word Arabic ordinal headings in the standardized template for 20 products",()=>{
 const ordinals=["الأول","الثاني","الثالث","الرابع","الخامس","السادس","السابع","الثامن","التاسع","العاشر","الحادي عشر","الثاني عشر","الثالث عشر","الرابع عشر","الخامس عشر","السادس عشر","السابع عشر","الثامن عشر","التاسع عشر","العشرون"];
 const raw=ordinals.map((ordinal,i)=>[
  "المنتج "+ordinal+" :",
  "",
  "اسم المنتج : منتج اختباري "+(i+1),
  "",
  "السعر : "+(100+i),
  "",
  "العملة : USD",
  "",
  "الوصف : وصف تفصيلي مناسب لاختبار المنتج رقم "+(i+1)+".",
  "",
  "حالة التوفر : متوفر",
  "",
  "رابط الصورة :",
  "https://example.com/product-"+(i+1)+".jpg"
 ].join("\n")).join("\n\n---\n\n");
 const blocks=context.splitNaturalLanguageProducts(raw);
 assert.equal(blocks.length,20);
 const products=blocks.map(block=>context.parseNaturalLanguageProduct(block,""));
 assert.equal(products[0].name,"منتج اختباري 1");
 assert.equal(products[10].name,"منتج اختباري 11");
 assert.equal(products[10].price,"110");
 assert.equal(products[10].currency,"USD");
 assert.equal(products[19].name,"منتج اختباري 20");
 assert.equal(products[19].image,"https://example.com/product-20.jpg");
});

test("accepts the standardized product heading when quoted or Markdown formatted",()=>{
 for(const heading of ["> المنتج الحادي عشر :", "**المنتج الحادي عشر :**", "المنتج الحادي عشر :"]){
  assert.equal(context.isNaturalLanguageProductHeading(heading),true);
 }
});
