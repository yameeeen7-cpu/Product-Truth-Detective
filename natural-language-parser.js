var PTD_NATURAL_LANGUAGE_PARSER_VERSION = "2026.12.15-arabic-ordinal-template-1";

function cleanNaturalLanguageHeading(line){
  return String(line ?? "")
    .replace(/^\s*(?:\*{1,2}|_{1,2})\s*/u,"")
    .replace(/\s*(?:\*{1,2}|_{1,2})\s*$/u,"")
    .replace(/^\s*>\s?/u,"")
    .replace(/^\s*(?:[-+•]\s+)?/u,"")
    .trim();
}

function naturalLanguageHeadingName(line){
  const cleaned=cleanNaturalLanguageHeading(line);
  const labelled=cleaned.match(/^(?:[0-9٠-٩۰-۹]{1,3}\s*[.)、-]\s*)?(?:اسم المنتج|الاسم|اسم)\s*[:：]\s*([^\n،,;؛|]+)/iu);
  if(labelled && labelled[1].trim()) return labelled[1].trim();
  const match=cleaned.match(/^(?:[0-9٠-٩۰-۹]{1,3}\s*[.)、-]\s*|(?:المنتج|منتج)\s+(?:(?:رقم)\s*)?[\p{L}\d٠-٩۰-۹]+(?:[ \t]+[\p{L}\d٠-٩۰-۹]+)*(?:[ \t]*[:：-][ \t]*|[ \t]*$))([^\n،,;؛|]*)/iu);
  return match ? match[1].trim() : null;
}

function isNaturalLanguageProductHeading(line){
  const cleaned=cleanNaturalLanguageHeading(line);
  // A product-name field is data inside the current product, not a new heading.
  if(/^(?:[0-9٠-٩۰-۹]{1,3}\s*[.)、-]\s*)?(?:اسم المنتج|الاسم|اسم)\s*[:：]/iu.test(cleaned)) return false;
  return naturalLanguageHeadingName(cleaned)!==null;
}

function splitNaturalLanguageProducts(raw){
  const normalized=String(raw ?? "").replace(/\r\n?/g,"\n").trim();
  if(!normalized) throw new Error("يرجى لصق رسالة المنتجات أولاً.");
  const lines=normalized.split("\n");
  const nonEmpty=lines.filter(line=>line.trim());
  const labelledRows=nonEmpty.filter(line=>/^\s*(?:[0-9٠-٩۰-۹]{1,3}\s*[.)、-]\s*)?(?:اسم المنتج|الاسم|اسم)\s*[:：]/iu.test(cleanNaturalLanguageHeading(line)));
  const looksLikeInlineRecords=nonEmpty.length>1 && labelledRows.length===nonEmpty.length;
  if(looksLikeInlineRecords) return nonEmpty.map(line=>[line.trim()]);

  const blocks=[];
  let current=[];
  const flush=()=>{
    if(current.some(line=>line.trim())) blocks.push(current);
    current=[];
  };
  for(const line of lines){
    if(/^\s*(?:---+|===+)\s*$/.test(line)){flush();continue;}
    if(isNaturalLanguageProductHeading(line) && current.some(x=>x.trim())) flush();
    current.push(line);
  }
  flush();
  return blocks;
}

function parseNaturalLanguageProduct(lines,defaultCurrency){
  const raw=lines.join("\n").trim();
  const keys=["اسم المنتج","الاسم","اسم","السعر","الثمن","العملة","عملة السعر","وصف المنتج","الوصف","وصف","حالة التوفر","التوفر","الحالة","رابط صورة المنتج","رابط الصورة","الصورة"];
  const keyAlt=keys.sort((a,b)=>b.length-a.length).join("|");
  const nextKey="(?=(?:[\\n،,;؛|][ \\t]*)(?:"+keyAlt+")[ \\t]*[:：]?|$)";
  const extract=(labels)=>{
    const alt=[...labels].sort((a,b)=>b.length-a.length).join("|");
    const pattern="(?:^|[\\n،,;؛|][ \\t]*)(?:[0-9٠-٩۰-۹]{1,3}[.)、-][ \\t]*)?(?:"+alt+")[ \\t]*[:：]?[ \\t]*([\\s\\S]*?)"+nextKey;
    const match=raw.match(new RegExp(pattern,"iu"));
    return match?match[1].trim().replace(/^[،,;؛|\\s]+|[،,;؛|\\s]+$/g,""):"";
  };

  const headingName=naturalLanguageHeadingName(raw.split("\n")[0]||"");
  let name=extract(["اسم المنتج","الاسم","اسم"]);
  if(!name && headingName) name=headingName;

  const rawPrice=extract(["السعر","الثمن"]);
  const normalizedPrice=rawPrice.replace(/[٠-٩۰-۹]/g,ch=>{
    const ar="٠١٢٣٤٥٦٧٨٩",fa="۰۱۲۳۴۵۶۷۸۹";
    return String(ar.includes(ch)?ar.indexOf(ch):fa.indexOf(ch));
  }).replace(/,/g,"").trim();
  const price=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalizedPrice) ? normalizedPrice : rawPrice;

  let currency=extract(["العملة","عملة السعر"]).toUpperCase();
  const currencyMap={"الدولار الأمريكي":"USD","دولار أمريكي":"USD","الدولار الامريكي":"USD","دولار امريكي":"USD","الدولار":"USD","اليورو":"EUR","يورو":"EUR","الريال السعودي":"SAR","ريال سعودي":"SAR","الدينار الكويتي":"KWD","دينار كويتي":"KWD","الروبل الروسي":"RUB","روبل روسي":"RUB","اليوان الصيني":"CNY","يوان صيني":"CNY","الجنيه المصري":"EGP","جنيه مصري":"EGP","الجنيه المصرى":"EGP","الجنيه الإسترليني":"GBP","الجنيه الاسترليني":"GBP","جنيه استرليني":"GBP","الدرهم الإماراتي":"AED","الدرهم الاماراتي":"AED","درهم إماراتي":"AED","درهم اماراتي":"AED"};
  if(currency) currency=currencyMap[currency.toLowerCase()]||((currency.match(/\b(?:USD|EUR|SAR|KWD|RUB|CNY|EGP|GBP|AED)\b/i)||[])[0]||currency).toUpperCase();
  else currency=String(defaultCurrency||"").trim().toUpperCase();

  const description=extract(["وصف المنتج","الوصف","وصف"]);
  const rawAvailability=extract(["حالة التوفر","التوفر","الحالة"]).toLowerCase();
  let availability="";
  if(/غير\s*(?:متوفر|متاح)|نفد(?:ت)?\s*(?:المخزون|الكمية)|out of stock|sold out|unavailable/.test(rawAvailability)) availability="غير متوفر";
  else if(/متوفر|متاحة|متاح|available|in stock/.test(rawAvailability)) availability="متوفر";
  else availability=rawAvailability;

  const rawImage=extract(["رابط صورة المنتج","رابط الصورة","الصورة"]);
  const image=(rawImage.match(/https?:\/\/[^\s"'<>،,;؛|]+/i)||[])[0]||rawImage;
  return {name,price,currency,description,availability,image};
}
