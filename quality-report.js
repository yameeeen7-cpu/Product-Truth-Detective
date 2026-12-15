(function () {
"use strict";
window.PRODUCT_QUALITY_REPORT = {
  "status": "passed",
  "product": "Product Truth Detective",
  "version": "خط أساس التحقق الآلي — قبل إضافة اقتراحات المراجعة",
  "testedCommit": "8c721117e914e536fa7a8609bc84d2f1576999a7",
  "testDateUTC": "2026-12-15T23:41:22Z",
  "internalTestsTotal": 37,
  "internalTestsPassed": 37,
  "internalTestsFailed": 0,
  "automationStatus": "ناجحة — اجتازت النسخة المختبرة 106 من 106 اختبارات آلية، دون اختبارات فاشلة. تتضمن المجموعة تشغيل الاختبارات الداخلية الـ37 كاملة، إلى جانب اختبارات CSV والرسائل المكتوبة وفحص الصور والتقارير والأمان.",
  "workflowRunId": 49676179884,
  "workflowUrl": "https://github.com/yameeeen7-cpu/Product-Truth-Detective/actions/runs/49676179884",
  "tests": [
    {
      "name": "الفردي: قبول منتج سليم",
      "status": "ناجح"
    },
    {
      "name": "الفردي: كشف اسم المنتج الفارغ",
      "status": "ناجح"
    },
    {
      "name": "الفردي: كشف السعر الفارغ",
      "status": "ناجح"
    },
    {
      "name": "الفردي: رفض السعر غير الرقمي",
      "status": "ناجح"
    },
    {
      "name": "الفردي: رفض السعر السالب",
      "status": "ناجح"
    },
    {
      "name": "الفردي: التنبيه عند السعر الصفري",
      "status": "ناجح"
    },
    {
      "name": "الفردي: كشف الوصف الفارغ",
      "status": "ناجح"
    },
    {
      "name": "الفردي: التنبيه عند قصر الوصف",
      "status": "ناجح"
    },
    {
      "name": "الفردي: كشف حالة التوفر الفارغة",
      "status": "ناجح"
    },
    {
      "name": "الفردي: رفض حالة توفر غير معروفة",
      "status": "ناجح"
    },
    {
      "name": "الفردي: كشف رابط الصورة الفارغ",
      "status": "ناجح"
    },
    {
      "name": "الفردي: قبول رابط HTTPS",
      "status": "ناجح"
    },
    {
      "name": "الفردي: رفض رابط JavaScript",
      "status": "ناجح"
    },
    {
      "name": "التناقضات: كشف عدم التوفر في وصف منتج متوفر",
      "status": "ناجح"
    },
    {
      "name": "التناقضات: كشف التوفر في وصف منتج غير متوفر",
      "status": "ناجح"
    },
    {
      "name": "التناقضات: دعم عبارة عدم التوفر الإنجليزية",
      "status": "ناجح"
    },
    {
      "name": "العملة: كشف اختلاف عملة الوصف",
      "status": "ناجح"
    },
    {
      "name": "العملة: كشف اختلاف السعر المذكور",
      "status": "ناجح"
    },
    {
      "name": "العملة: عدم فحص التناقض عند عدم تحديد العملة",
      "status": "ناجح"
    },
    {
      "name": "العملة: قراءة الأرقام العربية",
      "status": "ناجح"
    },
    {
      "name": "العملة: دعم EGP وGBP وAED",
      "status": "ناجح"
    },
    {
      "name": "CSV: قراءة رأس الملف والصفوف",
      "status": "ناجح"
    },
    {
      "name": "CSV: قراءة فاصلة داخل حقل مقتبس",
      "status": "ناجح"
    },
    {
      "name": "CSV: قراءة سطر جديد داخل حقل مقتبس",
      "status": "ناجح"
    },
    {
      "name": "CSV: قراءة علامة اقتباس مزدوجة مهربة",
      "status": "ناجح"
    },
    {
      "name": "CSV: رفض علامة اقتباس غير مغلقة",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: فحص ملف تجريبي من منتجين",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: تطبيق العملة الافتراضية",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: أولوية عملة الصف على الافتراضية",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: دعم ملف قديم بخمسة أعمدة",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: رفض عمود مطلوب مفقود",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: رفض الأعمدة المكررة",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: رفض اختلاف عدد الحقول",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: قبول الحد الأقصى 500 منتج",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: رفض 501 منتج",
      "status": "ناجح"
    },
    {
      "name": "التقرير: حماية تصدير CSV من الصيغ",
      "status": "ناجح"
    },
    {
      "name": "الأمان: تهريب رموز HTML",
      "status": "ناجح"
    }
  ],
  "pendingVerification": [
    "اقتراحات المراجعة والإصلاح المضافة حديثاً في الفحص الفردي وCSV والرسائل المكتوبة وعمود الاقتراحات في تقرير CSV؛ لم تدخل ضمن تشغيل 106/106 المشار إليه أعلاه.",
    "أضيفت سبعة اختبارات انحدار داخلية لاقتراحات الإصلاح وتهريب HTML؛ لم تُشغّل بعد على الالتزام الأحدث."
  ],
  "coverage": [
    "التحقق من بيانات المنتج الفردي",
    "كشف تناقضات التوفر والوصف",
    "كشف تناقضات الأسعار والعملات المدعومة",
    "قراءة ملفات CSV والاقتباسات والأسطر الجديدة",
    "الفحص الجماعي وحد 500 منتج ورفض 501 منتج",
    "رفع ملفات CSV حتى 500 منتج ورفض تجاوز الحد",
    "حماية تصدير CSV من الصيغ وتهريب HTML",
    "فحص تحميل الصور فعلياً من المتصفح وقياس الأبعاد",
    "رصد فشل تحميل الصورة وانتهاء المهلة والروابط غير الصالحة",
    "التنبيه للصور منخفضة الدقة أو ذات نسب الأبعاد غير المعتادة",
    "تضمين صور SVG تجريبية فعلية في ملفات المشروع وملف CSV النموذجي",
    "تجنب تكرار التنبيه عند وجود رابط صورة غير صالح، ومعالجة المتصفحات التي لا تدعم واجهة تحميل الصور"
  ],
  "limitations": [
    "يُختبر تحميل الصور داخل متصفح المستخدم وتُعرض أبعاد الصورة وتنبيهات الدقة ونسبة الأبعاد؛ وقد تؤثر قيود الاستضافة أو الشبكة في إمكانية العرض المباشر.",
    "نجاح تحميل الصورة لا يثبت أن محتواها يطابق المنتج أو أن المستخدم يملك حقوق استخدامها.",
    "يعتمد كشف التناقضات على قواعد وعبارات محددة، وتظل النتائج مخصصة لدعم المراجعة البشرية.",
    "التطبيق يراجع البيانات ويصدر تقارير، ولا ينفذ تحديثات تلقائية أو اتصالاً مباشراً بمنصة متجر."
  ]
};
window.showQualityReport = function () {
  const report = window.PRODUCT_QUALITY_REPORT;
  const dialog = document.getElementById("qualityReportDialog");
  const content = document.getElementById("qualityReportContent");
  if (!dialog || !content) return;
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  let html = '<h3 id="qualityReportTitle">وثيقة الفحص والاعتماد — Product Truth Detective</h3>';
  if (report.status !== "passed") {
    html += '<p class="warn"><b>الوثيقة قيد الاعتماد.</b> لن تُعرض كوثيقة نجاح قبل اكتمال اختبارات الإصدار بنجاح.</p>';
  } else {
    html += '<p class="good"><b>نتيجة الاختبارات الآلية: ناجحة.</b></p>';
  }
  html += '<p><b>النسخة:</b> ' + esc(report.version) + '</p>';
  html += '<p><b>تاريخ الاختبار (UTC):</b> ' + esc(report.testDateUTC) + '</p>';
  html += '<p><b>معرّف النسخة المختبرة:</b> <code dir="ltr">' + esc(report.testedCommit) + '</code></p>';
  html += '<p><b>الاختبارات الداخلية:</b> ' + esc(report.internalTestsPassed) + ' ناجح من ' + esc(report.internalTestsTotal) + '، والفاشل: ' + esc(report.internalTestsFailed) + '.</p>';
  html += '<p><b>الاختبارات الآلية:</b> ' + esc(report.automationStatus) + '</p>';
  html += '<p><b>نمط التشغيل:</b> تطبيق متصفح مستقل لفحص بيانات المنتجات، والتحقق من تحميل الصور، وإصدار تقارير مراجعة دون تعديل سجلات المتجر.</p>';
  if (report.workflowUrl) html += '<p><a href="' + esc(report.workflowUrl) + '" target="_blank" rel="noopener noreferrer">عرض سجل التحقق الآلي على GitHub</a></p>';
  if (Array.isArray(report.pendingVerification) && report.pendingVerification.length) { html += '<h3>تغييرات تنتظر إعادة التحقق</h3><ul>'; report.pendingVerification.forEach(item => { html += '<li class="warn">' + esc(item) + '</li>'; }); html += '</ul>'; }
  html += '<h3>تفاصيل الاختبارات الداخلية</h3><ol>';
  report.tests.forEach(item => { html += '<li class="' + (item.status === "ناجح" ? "good" : "warn") + '">' + esc(item.name) + ' — ' + esc(item.status) + '</li>'; });
  html += '</ol><h3>نطاق التغطية</h3><ul>';
  report.coverage.forEach(item => { html += '<li>' + esc(item) + '</li>'; });
  html += '</ul><h3>نطاق التشغيل</h3><ul>';
  report.limitations.forEach(item => { html += '<li>' + esc(item) + '</li>'; });
  html += '</ul><p class="small">تعرض هذه الوثيقة نتائج الاختبارات الآلية ورقم النسخة التي خضعت لها.</p>';
  content.innerHTML = html;
  dialog.showModal();
};
})();