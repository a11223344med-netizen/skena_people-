// المصحف: النص والتفسير من api.alquran.cloud، والتلاوة من cdn.islamic.network
const API='https://api.alquran.cloud/v1/';let surahs=null,aya=null,hold,au=new Audio(),found=null;
let get=async p=>{const r=await fetch(API+p);if(!r.ok)throw 0;return(await r.json()).data};
const RD={'ar.husary':'الحصري','ar.alafasy':'العفاسي','ar.minshawi':'المنشاوي','ar.abdulbasitmurattal':'عبد الباسط'};
async function quranDraw(){
 S.qp??=1;const pg=S.qp,w=(S.wird??={})[key()]??=[];
 v.innerHTML=head('القرآن','صفحة '+pg+' من 604')+'<div class="card" style="text-align:center">بيحمّل…</div>';
 try{surahs??=await get('surah');const d=await get('page/'+pg+'/quran-uthmani');if(tab!='quran'||S.qp!=pg)return;
  let last=0,h='';for(const a of d.ayahs){if(a.surah.number!=last){last=a.surah.number;h+=`<h2 class="sname">${a.surah.name}</h2>`}h+=`<span class="ay ${S.marks?.[a.number]?'mk':''}" data-q="${a.number}" data-ref="${a.surah.number}:${a.numberInSurah}">${a.text} <i>﴿${a.numberInSurah.toLocaleString('ar-EG')}﴾</i></span> `}
  v.innerHTML=head('القرآن','صفحة '+pg+' · الجزء '+d.ayahs[0].juz)+`<select id="qs" style="width:100%"><option value="">اختار سورة</option>${surahs.map(s=>`<option value="${s.number}">${s.number}. ${s.name}</option>`).join('')}</select><div class="seg"><input id="qf" placeholder="ابحث بكلمة من غير تشكيل"><button data-z="find">🔍</button></div>${found||''}<div class="mushaf">${h}</div><input type="range" id="qr" min="1" max="604" value="${pg}" style="width:100%"><div class="seg"><button data-z="prev">السابقة</button><button data-z="read" class="${w.includes(pg)?'on':''}">✓ قريتها</button><button data-z="next">التالية</button></div><div class="card">ورد النهارده: ${w.length} من 5 صفحات<div class="bar" style="background:var(--line)"><i style="width:${Math.min(100,w.length*20)}%"></i></div></div><small>دوسة مطولة على الآية للتفسير والتلاوة. محتاج نت لأول مرة.</small>`;
 }catch(e){v.innerHTML=head('القرآن')+'<div class="card">ماقدرتش أحمّل. اتأكد من النت.</div><button class="p" data-z="retry">حاول تاني</button>'}}
function play(n,cont){au.pause();au.src=`https://cdn.islamic.network/quran/audio/128/${S.rd||'ar.husary'}/${n}.mp3`;au.onended=cont&&n<6236?()=>play(n+1,true):null;au.play().catch(()=>{})}
async function ayaSheet(n,ref){
 aya={n,ref};let el=document.querySelector('#qsh');if(!el){el=document.createElement('div');el.id='qsh';document.body.append(el)}el.hidden=false;
 el.innerHTML=`<div><h2>آية ${ref}</h2><div class="card" id="tf">بيحمّل التفسير الميسر…</div><div class="seg"><button data-z="one">▶️ الآية</button><button data-z="cont">⏩ استمرار</button><button data-z="stop">⏸ وقف</button></div><select id="rd" style="width:100%">${Object.entries(RD).map(([k,l])=>`<option value="${k}" ${k==(S.rd||'ar.husary')?'selected':''}>${l}</option>`).join('')}</select><button data-z="mark">🔖 علامة</button><textarea id="qn" rows="3" style="width:100%" placeholder="ملاحظتك">${esc(S.qnotes?.[n]||'')}</textarea><button class="p" data-z="close">حفظ وإغلاق</button></div>`;
 try{const t=await get('ayah/'+n+'/ar.muyassar');if(aya.n==n)el.querySelector('#tf').textContent=t.text}catch(e){el.querySelector('#tf').textContent='التفسير محتاج نت'}}
document.addEventListener('pointerdown',e=>{const a=e.target.closest('[data-q]');if(a)hold=setTimeout(()=>ayaSheet(+a.dataset.q,a.dataset.ref),450)});
for(const t of ['pointerup','pointercancel','scroll'])document.addEventListener(t,()=>clearTimeout(hold),true);
document.addEventListener('contextmenu',e=>{if(e.target.closest('.mushaf'))e.preventDefault()});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-z]');if(!b)return;const z=b.dataset.z,go=p=>{S.qp=Math.min(604,Math.max(1,p));save();draw()};
 if(z=='next')go(S.qp+1);else if(z=='prev')go(S.qp-1);else if(z=='retry')draw();else if(z=='goto'){found=null;go(+b.dataset.p)}
 else if(z=='read'){const w=S.wird[key()];if(!w.includes(S.qp))w.push(S.qp);save();draw()}
 else if(z=='one')play(aya.n);else if(z=='cont')play(aya.n,true);else if(z=='stop')au.pause();
 else if(z=='mark'){(S.marks??={})[aya.n]=!S.marks[aya.n];b.textContent=S.marks[aya.n]?'🔖 اتحفظت':'🔖 علامة';save()}
 else if(z=='close'){(S.qnotes??={})[aya.n]=document.querySelector('#qn').value;document.querySelector('#qsh').hidden=true;save();draw()}
 else if(z=='find'){const q=document.querySelector('#qf').value.trim();if(!q)return;try{const r=await get('search/'+encodeURIComponent(q)+'/all/quran-simple-clean');found=`<div class="card">${r.count} نتيجة`+r.matches.slice(0,10).map(m=>`<button data-z="open" data-p="${m.number}">${m.surah.name} ${m.numberInSurah}</button>`).join('')+'</div>'}catch(x){found='<div class="card">مفيش نتايج</div>'}draw()}
 else if(z=='open'){try{const a=await get('ayah/'+b.dataset.p+'/quran-uthmani');found=null;go(a.page)}catch(x){}}});
document.addEventListener('change',async e=>{const t=e.target;if(t.id=='rd'){S.rd=t.value;save()}else if(t.id=='qr'){S.qp=+t.value;save();draw()}else if(t.id=='qs'&&t.value){try{const s=await get('surah/'+t.value+'/quran-uthmani');S.qp=s.ayahs[0].page;save();draw()}catch(x){}}});
