var PTD_NATURAL_LANGUAGE_PARSER_VERSION = "2026.12.15-strict-price-fix-1";
function splitNaturalLanguageProducts(raw){
  const normalized=String(raw ?? "").replace(/\r\n?/g,"\n").trim();
  if(!normalized) throw new Error("يرجى لصق رسالة المنتجات أولاً.");
  const blocks=[]; let current=[];
  const flush=()=>{if(current.some(line=>line.trim())) blocks.push(current);current=[];};
  for(const line of normalized.split("\n")){
    if(/^\s*(?:---+|===+)\s*$/.test(line)){flush();continue;}
    const numberedHeading=/^\s*[0-9٠-٩۰-۹]{1,3}\s*[.)、-]\s*\S/u.test(line);
    const arabicHeading=/^\s*(?:المنتج|منتج)\s+(?:(?:رقم)\s*)?[\p{L}\d٠-٩۰-۹]+\s*[:：-]/u.test(line);
    if((numberedHeading||arabicHeading) && current.some(x=>x.trim())) flush();
    current.push(line);
  }
  flush(); return blocks;
}
function parseNaturalLanguageProduct(lines,defaultCurrency){
  const raw=lines.join("\n").trim();
  const keys=["اسم المنتج","الاسم","اسم","السعر","الثمن","العملة","عملة السعر","وصف المنتج","الوصف","وصف","حالة التوفر","التوفر","الحالة","رابط صورة المنتج","رابط الصورة","الصورة"];
  const keyAlt=keys.sort((a,b)=>b.length-a.length).join("|");
  // Use horizontal whitespace around labels. \s* can cross a newline after
  // an empty field and mistakenly consume the next field as its value.
  const nextKey="(?=(?:[\\n،,;؛][ \\t]*)(?:"+keyAlt+")\\s*[:：]?|$)";
  const extract=(labels)=>{
    const alt=[...labels].sort((a,b)=>b.length-a.length).join("|");
    const re=new RegExp("(?:^|[\\n،,;؛][ \\t]*)(?:"+alt+")[ \\t]*[:：]?[ \\t]*([\\s\\S]*?)"+nextKey,"iu");
    const match=raw.match(re);
    return match?match[1].trim().replace(/^[،,;؛\\s]+|[،,;؛\\s]+$/g,""):"";
  };
  const heading=raw.match(/^\s*(?:[0-9٠-٩۰-۹]{1,3}\s*[.)、-]\s*|(?:المنتج|منتج)\s+(?:(?:رقم)\s*)?[\p{L}\d٠-٩۰-۹]+\s*[:：-]\s*)([^\n،,;؛]*)/iu);
  let name=extract(["اسم المنتج","الاسم","اسم"]);
  if(!name&&heading) name=heading[1].trim();
  const rawPrice=extract(["السعر","الثمن"]);
  const normalizedPrice=rawPrice.replace(/[٠-٩۰-۹]/g,ch=>{
    const ar="٠١٢٣٤٥٦٧٨٩",fa="۰۱۲۳۴۵۶۷۸۹";
    return String(ar.includes(ch)?ar.indexOf(ch):fa.indexOf(ch));
  }).replace(/,/g,"").trim();
  // Accept only a complete numeric value. Never salvage digits from mixed
  // text such as "abc123", because that can turn invalid prices into valid ones.
  const price=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalizedPrice)
    ? normalizedPrice
    : rawPrice;
  let currency=extract(["العملة","عملة السعر"]).toUpperCase();
  const currencyMap={"الدولار الأمريكي":"USD","دولار أمريكي":"USD","الدولار الامريكي":"USD","دولار امريكي":"USD","اليورو":"EUR","يورو":"EUR","الريال السعودي":"SAR","ريال سعودي":"SAR","الدينار الكويتي":"KWD","دينار كويتي":"KWD","الروبل الروسي":"RUB","روبل روسي":"RUB","اليوان الصيني":"CNY","يوان صيني":"CNY"};
  if(currency) currency=currencyMap[currency.toLowerCase()]||currency.match(/\b(?:USD|EUR|SAR|KWD|RUB|CNY)\b/i)?.[0]?.toUpperCase()||currency;
  else currency=String(defaultCurrency||"").trim().toUpperCase();
  const description=extract(["وصف المنتج","الوصف","وصف"]);
  const rawAvailability=extract(["حالة التوفر","التوفر","الحالة"]).toLowerCase();
  let availability="";
  if(/غير\s*(?:متوفر|متاح)|نفد(?:ت)?\s*(?:المخزون|الكمية)|out of stock|sold out|unavailable/.test(rawAvailability)) availability="غير متوفر";
  else if(/متوفر|متاحة|متاح|available|in stock/.test(rawAvailability)) availability="متوفر";
  const rawImage=extract(["رابط صورة المنتج","رابط الصورة","الصورة"]);
  const image=rawImage.match(/https?:\/\/[^\s"'<>،,;؛]+/i)?.[0]||rawImage;
  return {name,price,currency,description,availability,image};
}