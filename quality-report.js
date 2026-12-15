(function () {
"use strict";
window.PRODUCT_QUALITY_REPORT = {
  "status": "passed",
  "product": "Product Truth Detective",
  "version": "نسخة main بعد إصلاحات CSV وتوسيع كشف عبارات التوفر",
  "testedCommit": "b2e7566c3d0e5d4d72bfaffbd27a187ce9939a69",
  "testDateUTC": "2026-12-15T21:41:34Z",
  "internalTestsTotal": 36,
  "internalTestsPassed": 36,
  "internalTestsFailed": 0,
  "automationStatus": "ناجحة — اجتازت النسخة المحددة 94 من 94 اختباراً آلياً، دون اختبارات فاشلة أو متخطاة. تشمل الاختبارات الفحص الفردي وCSV والرسائل المكتوبة والعملات والتصدير وحدود 100/101 منتج.",
  "workflowRunId": 49654370779,
  "workflowUrl": "https://github.com/yameeeen7-cpu/Product-Truth-Detective/actions/runs/49654370779",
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
      "name": "CSV الجماعي: قبول الحد الأقصى 100 منتج",
      "status": "ناجح"
    },
    {
      "name": "CSV الجماعي: رفض 101 منتج",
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
  "coverage": [
    "التحقق من بيانات المنتج الفردي",
    "كشف تناقضات التوفر والوصف",
    "كشف تناقضات الأسعار والعملات المدعومة",
    "قراءة ملفات CSV والاقتباسات والأسطر الجديدة",
    "الفحص الجماعي وحد 100 منتج ورفض 101 منتج",
    "رفع ملفات CSV حتى 100 منتج ورفض تجاوز الحد",
    "حماية تصدير CSV من الصيغ وتهريب HTML"
  ],
  "limitations": [
    "تثبت هذه الوثيقة نتائج الاختبارات الآلية المحددة لهذه النسخة، ولا تضمن اكتشاف كل خطأ محتمل.",
    "لا تختبر الوثيقة وحدها كل متصفح أو جهاز أو اتصال خارجي أو رابط صورة حقيقي.",
    "لم يكتمل بعد اختبار تفاعلي شامل على متصفح حاسوب، أو فتح تقرير CSV في Google Sheets أو Excel، أو التحقق من عمل روابط صور عامة فعلية.",
    "نجاح الاختبارات الآلية لا يمثل اعتماداً تجارياً نهائياً أو شهادة مستقلة أو ضماناً بخلو البرنامج من كل عيب.",
    "لا تعني نتيجة النجاح أن بيانات المنتجات التي يدخلها المستخدم صحيحة تلقائيًا."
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
  html += '<p><b>حالة الاعتماد التجاري:</b> ما زالت معلّقة حتى استكمال الفحوصات اليدوية ومراجعة التراخيص وتجهيز حزمة التسليم وشروط البيع.</p>';
  if (report.workflowUrl) html += '<p><a href="' + esc(report.workflowUrl) + '" target="_blank" rel="noopener noreferrer">عرض سجل التحقق الآلي على GitHub</a></p>';
  html += '<h3>تفاصيل الاختبارات الداخلية</h3><ol>';
  report.tests.forEach(item => { html += '<li class="' + (item.status === "ناجح" ? "good" : "warn") + '">' + esc(item.name) + ' — ' + esc(item.status) + '</li>'; });
  html += '</ol><h3>نطاق التغطية</h3><ul>';
  report.coverage.forEach(item => { html += '<li>' + esc(item) + '</li>'; });
  html += '</ul><h3>حدود الوثيقة</h3><ul>';
  report.limitations.forEach(item => { html += '<li>' + esc(item) + '</li>'; });
  html += '</ul><p class="small">هذه وثيقة ثابتة مضمّنة ضمن ملفات إصدار البرنامج، وليست سجلًا مركزياً للمستخدمين ولا شهادة موقعة من جهة مستقلة أو موافقة على البيع.</p>';
  content.innerHTML = html;
  dialog.showModal();
};
})();