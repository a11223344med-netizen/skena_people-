// نذاكر في الرئيسية، التثبيت في العنوان، البحث بالصفحة، تفسير الصفحة، المصحف من غير نت
{const o={...NAV};for(const k in NAV)delete NAV[k];Object.assign(NAV,{today:o.today,plan:o.plan,quran:o.quran,focus:['تركيز','M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2M9 2h6'],more:o.more})}
const ICO={'عربي':'ض','إنجليزي':'A','رياضة':'∑','فيزياء':'⚛','كيمياء':'⚗'};
const get0=get,full=ed=>caches.match(API+'quran/'+ed).then(r=>r?r.json():null).then(j=>j&&j.data.surahs);
get=async function(p){try{return await get0(p)}catch(err){const [a,n,ed='quran-uthmani']=p.split('/'),s=await full(ed);if(!s)throw err;
 if(a=='surah')return n?s[n-1]:s;const all_=s.flatMap(x=>x.ayahs.map(y=>({...y,surah:{number:x.number,name:x.name}})));
 if(a=='page')return{ayahs:all_.filter(y=>y.page==n)};if(a=='ayah')return all_[n-1];throw err}};
const prev5=draw;
draw=async function(){await prev5();
 if(tab=='today'){const hd=v.querySelector('header'),ib=v.querySelector('[data-b="inst"]');if(ib){ib.className='inst';ib.textContent='📲 تثبيت';hd.append(ib)}
  let f=[];try{f=await db('readonly',s=>s.getAll())}catch(e){}
  if(tab=='today')v.insertAdjacentHTML('beforeend',`<h2>✏️ يلا نذاكر</h2><div class="strip">${SUB.map(s=>`<button class="sub" style="--c:${COL[s]}" data-o="${s}"><b>${ICO[s]||'📘'}</b>${s}<small>${f.filter(x=>x.sub==s).length} ملف</small></button>`).join('')}</div>`)}
 if(tab=='study'&&sub){v.insertAdjacentHTML('beforeend',`<div class="card"><b>📌 دروس ${sub} اللي عليك</b>${all(new Date()).filter(x=>x.s==sub&&open(x)).slice(0,5).map(x=>row(x,'باقي '+hm(x.left))).join('')||'<small>مفيش</small>'}</div>`)}
 if(tab=='quran'){const r=v.querySelector('#qr');if(r)r.insertAdjacentHTML('beforebegin',`<div class="pgn" id="pgn">صفحة ${S.qp}</div>`);
  const m=v.querySelector('.mushaf');if(m){m.insertAdjacentHTML('beforebegin','<div class="seg"><input id="pj" type="number" min="1" max="604" placeholder="رقم الصفحة"><button data-o2="jump">روح للصفحة</button></div>');
  m.insertAdjacentHTML('afterend','<button class="p" data-o2="taf">📖 تفسير الصفحة كلها</button><div id="taf"></div><button data-o2="dl">⬇️ نزّل المصحف والتفسير (من غير نت)</button>')}}
 if(S.en)translate()};
Object.assign(EN,{'يلا نبدأ':'Start','📲 تثبيت':'📲 Install','✏️ يلا نذاكر':'✏️ Study','⏳ تركيز':'⏳ Focus','إنجازك الكلي':'Overall progress','عربي':'Arabic','إنجليزي':'English','رياضة':'Math','فيزياء':'Physics','كيمياء':'Chemistry','جدولك يوم بيوم':'Day by day','📚 التراكمات':'📚 Backlog','✅ اللي خلصته':'✅ Completed','🆕 الجديد':'🆕 New','📦 القديم':'📦 Backlog','ساعات المذاكرة':'Study hours','ميعاد الامتحان':'Exam date','حجم الخط':'Font size','صغير':'Small','متوسط':'Medium','كبير':'Large','لون التطبيق':'Theme','🌓 ليلي / نهاري':'🌓 Dark / Light','💾 نسخة احتياطية':'💾 Backup','الأدوات':'Tools','الفجر':'Fajr','الظهر':'Dhuhr','العصر':'Asr','المغرب':'Maghrib','العشاء':'Isha','السابقة':'Previous','التالية':'Next','✓ قريتها':'✓ Read','روح للصفحة':'Go to page','📖 تفسير الصفحة كلها':'📖 Page tafsir','☀️ مصحف نهاري':'☀️ Day mushaf','🌙 مصحف ليلي':'🌙 Night mushaf','اختار سورة':'Choose surah','🔔 فكّرني':'🔔 Remind me','نقل لبكرة':'Move to tomorrow','⏳ ابدأ تركيز':'⏳ Start focus','المدة بالساعات':'Hours','رابط المحاضرة':'Lecture link','خلصت الجلسة':'End session','بتذاكر دلوقتي':'Studying now','اعرض الجدول كله':'Show full plan'});
document.addEventListener('input',e=>{if(e.target.id=='qr')document.querySelector('#pgn').textContent='صفحة '+e.target.value});
document.addEventListener('click',async e=>{const s=e.target.closest('[data-o]');if(s){tab='study';sub=s.dataset.o;draw();return}
 const b=e.target.closest('[data-o2]');if(!b)return;const k=b.dataset.o2;
 if(k=='jump'){const n=+document.querySelector('#pj').value;if(n>=1&&n<=604){S.qp=n;save();draw()}}
 else if(k=='taf'){const el=document.querySelector('#taf');el.textContent='بيحمّل…';try{const d=await get('page/'+S.qp+'/ar.muyassar');el.innerHTML=d.ayahs.map(a=>`<div class="card"><small>${a.surah.name} · ${a.numberInSurah}</small>${esc(a.text)}</div>`).join('')}catch(x){el.textContent='محتاج نت، أو نزّل المصحف الأول'}}
 else if(k=='dl'){b.textContent='بينزّل…';try{const c=await caches.open('quran');await c.add(API+'quran/quran-uthmani');await c.add(API+'quran/ar.muyassar');b.textContent='✅ اتنزّل، يشتغل من غير نت'}catch(x){b.textContent='ماتنزّلش، اتأكد من النت'}}});
draw();
