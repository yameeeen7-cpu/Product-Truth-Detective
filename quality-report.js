(function () {
"use strict";
window.PRODUCT_QUALITY_REPORT = {
  "status": "pending",
  "product": "Product Truth Detective",
  "version": "نسخة الإصدار الجاري تجهيزها",
  "testedCommit": "سيُثبت بعد نجاح اختبارات الإصدار",
  "testDateUTC": "سيُثبت بعد نجاح اختبارات الإصدار",
  "internalTestsTotal": 36,
  "internalTestsPassed": 0,
  "internalTestsFailed": 0,
  "automationStatus": "قيد التحقق",
  "workflowRunId": null,
  "workflowUrl": "",
  "tests": [
    {
      "name": "الفردي: قبول منتج سليم",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: كشف اسم المنتج الفارغ",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: كشف السعر الفارغ",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: رفض السعر غير الرقمي",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: رفض السعر السالب",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: التنبيه عند السعر الصفري",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: كشف الوصف الفارغ",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: التنبيه عند قصر الوصف",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: كشف حالة التوفر الفارغة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: رفض حالة توفر غير معروفة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: كشف رابط الصورة الفارغ",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: قبول رابط HTTPS",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الفردي: رفض رابط JavaScript",
      "status": "بانتظار التحقق"
    },
    {
      "name": "التناقضات: كشف عدم التوفر في وصف منتج متوفر",
      "status": "بانتظار التحقق"
    },
    {
      "name": "التناقضات: كشف التوفر في وصف منتج غير متوفر",
      "status": "بانتظار التحقق"
    },
    {
      "name": "التناقضات: دعم عبارة عدم التوفر الإنجليزية",
      "status": "بانتظار التحقق"
    },
    {
      "name": "العملة: كشف اختلاف عملة الوصف",
      "status": "بانتظار التحقق"
    },
    {
      "name": "العملة: كشف اختلاف السعر المذكور",
      "status": "بانتظار التحقق"
    },
    {
      "name": "العملة: عدم فحص التناقض عند عدم تحديد العملة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "العملة: قراءة الأرقام العربية",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV: قراءة رأس الملف والصفوف",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV: قراءة فاصلة داخل حقل مقتبس",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV: قراءة سطر جديد داخل حقل مقتبس",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV: قراءة علامة اقتباس مزدوجة مهربة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV: رفض علامة اقتباس غير مغلقة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: فحص ملف تجريبي من منتجين",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: تطبيق العملة الافتراضية",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: أولوية عملة الصف على الافتراضية",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: دعم ملف قديم بخمسة أعمدة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: رفض عمود مطلوب مفقود",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: رفض الأعمدة المكررة",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: رفض اختلاف عدد الحقول",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: قبول الحد الأقصى 100 منتج",
      "status": "بانتظار التحقق"
    },
    {
      "name": "CSV الجماعي: رفض 101 منتج",
      "status": "بانتظار التحقق"
    },
    {
      "name": "التقرير: حماية تصدير CSV من الصيغ",
      "status": "بانتظار التحقق"
    },
    {
      "name": "الأمان: تهريب رموز HTML",
      "status": "بانتظار التحقق"
    }
  ],
  "coverage": [
    "التحقق من بيانات المنتج الفردي",
    "كشف تناقضات التوفر والوصف",
    "كشف تناقضات الأسعار والعملات المدعومة",
    "قراءة ملفات CSV والاقتباسات والأسطر الجديدة",
    "الفحص الجماعي وحد 100 منتج ورفض 101 منتج",
    "حماية تصدير CSV من الصيغ وتهريب HTML"
  ],
  "limitations": [
    "تثبت هذه الوثيقة نتائج الاختبارات الآلية المحددة لهذه النسخة، ولا تضمن اكتشاف كل خطأ محتمل.",
    "لا تختبر الوثيقة وحدها كل متصفح أو جهاز أو اتصال خارجي أو رابط صورة حقيقي.",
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
    html += '<p class="good"><b>حالة الاعتماد: اجتازت الاختبارات المحددة.</b></p>';
  }
  html += '<p><b>النسخة:</b> ' + esc(report.version) + '</p>';
  html += '<p><b>تاريخ الاختبار (UTC):</b> ' + esc(report.testDateUTC) + '</p>';
  html += '<p><b>معرّف النسخة المختبرة:</b> <code dir="ltr">' + esc(report.testedCommit) + '</code></p>';
  html += '<p><b>الاختبارات الداخلية:</b> ' + esc(report.internalTestsPassed) + ' ناجح من ' + esc(report.internalTestsTotal) + '، والفاشل: ' + esc(report.internalTestsFailed) + '.</p>';
  html += '<p><b>الاختبارات الآلية:</b> ' + esc(report.automationStatus) + '</p>';
  if (report.workflowUrl) html += '<p><a href="' + esc(report.workflowUrl) + '" target="_blank" rel="noopener noreferrer">عرض سجل التحقق الآلي على GitHub</a></p>';
  html += '<h3>تفاصيل الاختبارات الداخلية</h3><ol>';
  report.tests.forEach(item => { html += '<li class="' + (item.status === "ناجح" ? "good" : "warn") + '">' + esc(item.name) + ' — ' + esc(item.status) + '</li>'; });
  html += '</ol><h3>نطاق التغطية</h3><ul>';
  report.coverage.forEach(item => { html += '<li>' + esc(item) + '</li>'; });
  html += '</ul><h3>حدود الوثيقة</h3><ul>';
  report.limitations.forEach(item => { html += '<li>' + esc(item) + '</li>'; });
  html += '</ul><p class="small">هذه وثيقة ثابتة مضمّنة ضمن ملفات إصدار البرنامج، وليست سجلًا مركزيًا للمستخدمين ولا شهادة موقعة من جهة مستقلة.</p>';
  content.innerHTML = html;
  dialog.showModal();
};
})();