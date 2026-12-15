(function(){
"use strict";
const KEY="ptd-first-use-onboarding-v1", $=id=>document.getElementById(id);
const state={guide:false,suite:false,practice:false},gate=$("firstUseGate"),workspace=$("applicationWorkspace");
if(!gate||!workspace)return;
function save(){try{localStorage.setItem(KEY,JSON.stringify({version:1,completedAt:new Date().toISOString(),guide:state.guide,suite:state.suite,practice:state.practice,quiz:"rules"}));return true;}catch(_){return false;}}
function update(){
$("runOnboardingSuite").disabled=!state.guide;
$("runOnboardingPractice").disabled=!state.suite;
$("completeOnboarding").disabled=!(state.guide&&state.suite&&state.practice&&$("onboardingQuiz").value==="rules");
$("guideStep").classList.toggle("done",state.guide);
$("suiteStep").classList.toggle("done",state.suite);
$("practiceStep").classList.toggle("done",state.practice);
$("knowledgeStep").classList.toggle("done",state.guide&&state.suite&&state.practice&&$("onboardingQuiz").value==="rules");
}
function unlock(){gate.hidden=true;workspace.hidden=false;window.scrollTo({top:0,behavior:"smooth"});}
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&saved.version===1&&saved.guide&&saved.suite&&saved.practice&&saved.quiz==="rules"){unlock();return;}}catch(_){}
$("guideAcknowledged").addEventListener("change",e=>{state.guide=e.target.checked;update();});
$("runOnboardingSuite").addEventListener("click",async()=>{
const btn=$("runOnboardingSuite"),out=$("onboardingSuiteResult");btn.disabled=true;btn.textContent="جارٍ تشغيل الاختبارات…";out.hidden=false;out.textContent="يتم تشغيل مجموعة الاختبارات الداخلية.";
try{const r=await window.runProductSelfTests();state.suite=!!r&&r.total>0&&r.failed===0;out.innerHTML=state.suite?'<p class="good"><b>نجح الفحص الشامل:</b> '+r.passed+' من '+r.total+' اختبارًا.</p><p>يمكنك الانتقال إلى التجربة العملية.</p>':'<p class="bad"><b>لم يجتز الفحص الشامل.</b> الناجح: '+(r?r.passed:0)+'، الفاشل: '+(r?r.failed:"غير متاح")+'. لا يمكن إكمال التهيئة حتى تُعالج المشكلة ويُعاد الفحص.</p>';}
catch(err){state.suite=false;out.innerHTML='<p class="bad">تعذر تشغيل الفحص: '+escapeHTML(err.message||err)+'</p>';}
finally{btn.textContent="إعادة تشغيل الفحص الشامل";update();}
});
$("runOnboardingPractice").addEventListener("click",()=>{
const out=$("onboardingPracticeResult");out.hidden=false;
try{
const p={name:"قميص قطني تجريبي",price:"250",currency:"USD",description:"Premium cotton shirt with comfortable durable fabric",availability:"متوفر",image:"https://example.com/sample-shirt.jpg"};
const v=validateProduct(p),c=[...detectContradictions(p),...detectPriceContradictions(p)];
const csv="name,price,description,availability,image,currency\nSample A,250,Premium cotton shirt with comfortable durable fabric,متوفر,https://example.com/a.jpg,USD\nSample B,180,Durable everyday cotton product with a clear description,متوفر,https://example.com/b.jpg,USD";
const batch=analyzeCSVText(csv,""),singleOk=v.errors.length===0&&v.warnings.length===0&&c.length===0,batchOk=batch.productCount===2&&batch.totalErrors===0&&batch.totalWarnings===0&&batch.good===2;
state.practice=singleOk&&batchOk;
out.innerHTML='<p class="'+(singleOk?"good":"bad")+'">الفحص الفردي: '+(singleOk?"اجتاز":"لم يجتز")+' — '+v.errors.length+' مشكلات، '+(v.warnings.length+c.length)+' تنبيهات.</p><p class="'+(batchOk?"good":"bad")+'">فحص CSV التجريبي: '+(batchOk?"اجتاز":"لم يجتز")+' — '+batch.productCount+' منتجين، '+batch.totalErrors+' مشكلات، '+batch.totalWarnings+' تنبيهات.</p><p class="small">تم تمرير بيانات التدريب إلى دوال الفحص المستخدمة في التطبيق نفسه.</p>';
}catch(err){state.practice=false;out.innerHTML='<p class="bad">تعذر إكمال التجربة العملية: '+escapeHTML(err.message||err)+'</p>';}
update();
});
$("onboardingQuiz").addEventListener("change",update);
$("completeOnboarding").addEventListener("click",()=>{
if(!(state.guide&&state.suite&&state.practice&&$("onboardingQuiz").value==="rules"))return;
const saved=save(),out=$("onboardingFinalResult");out.hidden=false;
out.innerHTML='<p class="'+(saved?"good":"warn")+'"><b>'+(saved?"اكتملت التهيئة بنجاح.":"اكتملت الخطوات، لكن تعذر حفظ حالتها على هذا المتصفح.")+'</b></p><p>افتح الآن أدوات البرنامج وابدأ بفحص بياناتك.</p>';
unlock();
});
update();
})();