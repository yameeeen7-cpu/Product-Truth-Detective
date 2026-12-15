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
test("accepts inline natural-language fields and Arabic currency names",()=>{
 const blocks=context.splitNaturalLanguageProducts("المنتج 1: حقيبة جلدية، السعر ٧٥٠، العملة: ريال سعودي، الوصف: حقيبة جلدية عملية ذات مساحة واسعة، الحالة: متوفر، رابط الصورة: https://example.com/bag.jpg");
 const p=context.parseNaturalLanguageProduct(blocks[0],"USD");
 assert.equal(p.name,"حقيبة جلدية"); assert.equal(p.price,"750"); assert.equal(p.currency,"SAR"); assert.equal(p.description,"حقيبة جلدية عملية ذات مساحة واسعة"); assert.equal(p.availability,"متوفر");
});
test("counts 100 and 101 product blocks",()=>{
 const raw=Array.from({length:100},(_,i)=>"المنتج "+(i+1)+": منتج "+(i+1)+"\nالسعر: 10\nالوصف: وصف تجريبي طويل للمنتج رقم "+(i+1)+"\nالحالة: متوفر\nالصورة: https://example.com/"+(i+1)+".jpg").join("\n---\n");
 assert.equal(context.splitNaturalLanguageProducts(raw).length,100); assert.equal(context.splitNaturalLanguageProducts(raw+"\n---\nالمنتج 101: منتج إضافي").length,101);
});
test("does not invent missing product fields",()=>{
 const p=context.parseNaturalLanguageProduct(["المنتج الأول: منتج ناقص","السعر: 20"],"");
 assert.equal(p.name,"منتج ناقص"); assert.equal(p.price,"20"); assert.equal(p.description,""); assert.equal(p.availability,""); assert.equal(p.image,"");
});