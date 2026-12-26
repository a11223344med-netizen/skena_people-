const COL={'عربي':'#b5553a','إنجليزي':'#2f6fb5','رياضة':'#7a4fb3','فيزياء':'#1f8a5f','كيمياء':'#b07a12'};
const ic=p=>`<svg viewBox="0 0 24 24"><path d="${p}"/></svg>`;
const NAV={today:['اليوم','M3 11l9-8 9 8M5 10v10h14V10'],list:['التراكمات','M4 4h16v4H4zM6 8v12h12V8M10 12h4'],study:['نذاكر','M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14'],focus:['تركيز','M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l3 2M9 2h6'],more:['المزيد','M4 6h16M4 12h16M4 18h16']};
const TILES=[['log','✅','سجل اللي خلصته'],['week','📅','جدول المحاضرات'],['stats','📊','إحصائياتي'],['pray','🕌','الصلاة'],['set','⚙️','الإعدادات']];
let page='',pick=null,fs='',rest=false,tEnd=0,flen=25;
const base=draw,find=id=>all(new Date(Date.now()+200*DAY)).find(x=>x.id==id);
const row=(x,extra,ok)=>`<button class="row ${ok?'ok':''}" style="--c:${COL[x.s]}" data-u="open" data-id="${esc(x.id)}"><span><i class="chip">${x.s}</i><br><b>${esc(x.n)}</b><small>${extra}</small></span>${ok?'✅':'‹'}</button>`;
const head=(t,s)=>`<header><h1>${t}</h1>${s||''}</header>`;
function sheet(){
 let el=document.querySelector('#sh');if(!el){el=document.createElement('div');el.id='sh';document.body.append(el)}
 el.hidden=!pick;if(!pick)return;
 if(pick=='add'){el.innerHTML=`<div><h2>درس جديد</h2><select id="as">${SUB.map(s=>`<option>${s}</option>`).join('')}</select><input id="an" placeholder="اسم الدرس"><input id="ah" type="number" step="0.5" placeholder="كام ساعة؟"><button class="p" data-u="addok">إضافة</button><button data-u="close">إغلاق</button></div>`;return}
 const x=find(pick),st=(S.steps??={})[pick]??={},m=(S.meta??={})[pick]??={},top=el.firstChild?.scrollTop||0;
 el.innerHTML=`<div><i class="chip" style="--c:${COL[x.s]}">${x.s}</i><h2>${esc(x.n)}</h2><small>باقي ${hm(Math.max(0,x.left))}</small><div class="seg">${[['a','📖 الشرح'],['b','✍️ الحل'],['c','🔁 المراجعة']].map(([k,n])=>`<button class="${st[k]?'on':''}" data-u="step" data-k="${k}">${st[k]?'✓ ':''}${n}</button>`).join('')}</div>
 <button class="p" data-u="done" ${st.a&&st.c?'':'disabled'}>خلصت الدرس 🎉</button>${st.a&&st.c?'':'<small>علّم على الشرح والمراجعة الأول · <a data-u="done">إغلاق يدوي</a></small>'}
 <div class="seg"><button data-u="gofocus">⏳ ابدأ تركيز</button><button data-u="later">نقل لبكرة</button></div>
 <small>المدة بالساعات</small><input type="number" step="0.25" data-f="dur" value="${+x.h.toFixed(2)}"><small>رابط المحاضرة</small><input dir="ltr" data-f="link" value="${esc(m.link||'')}">${/^https?:\/\//.test(m.link||'')?`<a href="${esc(m.link)}" target="_blank">▶️ افتح المحاضرة</a>`:''}<textarea data-f="note" rows="3" placeholder="ملاحظاتك وأخطاءك">${esc(m.note||'')}</textarea><button data-u="close">إغلاق</button></div>`;
 if(el.firstChild)el.firstChild.scrollTop=top}
draw=async function(){
 document.body.className=S.dark?'dark':'';
 const now=Date.now(),a=all(new Date());
 if(tab=='study'){await base();v.insertAdjacentHTML('afterbegin',head('يلا نذاكر','ملفاتك وسبورتك في مكان واحد'))}
 else{let h='';
 if(tab=='today'){const p=today(),d=p.filter(x=>x.ok).length,pc=p.length?Math.round(d/p.length*100):0;
  h=head('سكينة','أهلاً يا '+esc(S.name)+' · 🔥 '+streak()+' يوم')+`<div class="card hero"><b>${pc}%</b><div class="bar"><i style="width:${pc}%"></i></div>${pc==100?'ما شاء الله، يومك اكتمل 🎉':d?'عاش! كمّل اللي بعده':'ابدأ بأول درس، والباقي هيسهل'}<br>المطلوب ${hm(p.reduce((s,x)=>s+x.h,0))}${S.exam?' · باقي '+Math.ceil((new Date(S.exam)-now)/DAY)+' يوم':''}</div>`+p.map(x=>row(x,hm(x.h),x.ok)).join('')+`<small>القديم هيخلص تقريباً: ${finish()}</small>`}
 if(tab=='list'){const o=a.filter(open),n=o.filter(x=>isNew(x,now)),old=o.filter(x=>!isNew(x,now));
  h=head('التراكمات','القديم '+hm(old.reduce((s,x)=>s+x.left,0))+' · خطوة خطوة')+`<h2>🆕 الجديد (${n.length})</h2>${n.map(x=>row(x,hm(x.left))).join('')||'<small>مفيش جديد دلوقتي</small>'}<h2>📦 القديم</h2>`+SUB.map(s=>{const l=old.filter(x=>x.s==s);return`<details class="card" data-s2="${s}" ${fs==s?'open':''}><summary><i class="chip" style="--c:${COL[s]}">${s}</i> ${l.length} درس</summary>${l.map(x=>row(x,'باقي '+hm(x.left))).join('')}</details>`}).join('')+'<button class="p" data-u="addf">+ أضف درس</button>'}
 if(tab=='focus'){const s=tEnd?Math.max(0,Math.round((tEnd-now)/1000)):flen*60;
  h=head('التركيز',rest?'ريّح عينك وقوم اتحرك':'اختار المادة وابدأ')+`<div class="seg"><button class="${rest?'':'on'}" data-u="mode">مذاكرة</button><button class="${rest?'on':''}" data-u="mode" data-k="r">راحة</button></div>${rest?'':`<div class="seg">${SUB.map(n=>`<button class="${fs==n?'on':''}" data-u="sub" data-k="${n}">${n}</button>`).join('')}</div>`}<div class="ring" id="rg" style="--p:${100-s/flen/.6}%"><b id="tx">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</b></div><div class="seg">${(rest?[5,10,15]:[15,25,45,60,90]).map(m=>`<button class="${flen==m?'on':''}" data-u="len" data-k="${m}">${m} د</button>`).join('')}</div><button class="p" data-u="run" ${!rest&&!fs?'disabled':''}>${tEnd?'إيقاف':!rest&&!fs?'اختار المادة الأول':'ابدأ'}</button><small>النهارده: ${S.log[key()]||0} دقيقة</small>`}
 if(tab=='more'){h=head(page?TILES.find(t=>t[0]==page)[2]:'المزيد');
  if(!page)h+='<div class="g">'+TILES.map(t=>`<button class="card" data-u="page" data-k="${t[0]}"><span style="font-size:2.2rem">${t[1]}</span>${t[2]}</button>`).join('')+'</div>';
  else h+='<button data-u="page" data-k="">رجوع</button>';
  if(page=='log'){const l=a.filter(x=>S.done[x.id]>.01);h+=l.map(x=>`<div class="row" style="--c:${COL[x.s]}"><span><i class="chip">${x.s}</i><br><b>${esc(x.n)}</b><small>تم ${hm(S.done[x.id])} من ${hm(x.h)}</small></span><button data-u="undo" data-id="${esc(x.id)}">↩️ رجّعه</button></div>`).join('')||'<div class="card">لسه فاضي، أول درس تخلصه هيظهر هنا</div>'}
  if(page=='week'){const td=new Date().getDay();h+=[6,0,1,2,3,4,5].map(i=>{const l=W.filter(w=>w[0]==i);return`<div class="card ${i==td?'hero':''}"><h2 style="margin:0">${DN[i]}${i==td?' · النهارده':''}</h2>${l.map(w=>`<p style="margin:8px 0"><i class="chip" style="--c:${COL[w[2]]}">${w[2]}</i> ${w[3]}${w[1]?' · '+(w[1]-12)+' '+(w[1]>15?'مساءً':'ظهراً'):''}</p>`).join('')||'<p>مفيش نزول، فرصة تاكل من القديم 💪</p>'}</div>`}).join('')}
  if(page=='stats'){const d=[...Array(7)].map((_,i)=>new Date(now-(6-i)*DAY)),mx=Math.max(60,...d.map(x=>S.log[key(x)]||0));h+='<div class="card">'+d.map(x=>{const n=S.log[key(x)]||0;return`<small>${DN[x.getDay()]} · ${n} دقيقة</small><div class="bar" style="background:var(--line)"><i style="width:${n/mx*100}%"></i></div>`}).join('')+'</div>'}
  if(page=='pray'){const pr=S.pray[key()]||[];h+=['الفجر','الظهر','العصر','المغرب','العشاء'].map((p,i)=>`<label class="row"><input type="checkbox" data-p="${i}" ${pr[i]?'checked':''}><span>${p}</span></label>`).join('')}
  if(page=='set')h+=`<div class="card">ساعات المذاكرة<select id="hr" style="width:100%">${[0,6,8,10,12,14].map(n=>`<option value="${n}" ${n==S.hours?'selected':''}>${n?n+' ساعات':'الخطة المتدرجة'}</option>`).join('')}</select></div><div class="card">ميعاد الامتحان<input type="date" id="ex" value="${S.exam}" style="width:100%"></div><button class="p" data-a="dark">🌓 ليلي / نهاري</button><button class="p" data-a="exp">💾 نسخة احتياطية</button><div class="card">استرجاع نسخة<input type="file" id="imp" accept=".json"></div>`}
 v.innerHTML=h}
 nav.innerHTML=Object.entries(NAV).map(([k,[n,p]])=>`<button data-t="${k}" class="${k==tab?'on':''}">${ic(p)}${n}</button>`).join('');sheet()};
function finishIt(id){const x=find(id),pl=S.plan.filter(p=>p.id==id&&!p.ok),h=pl.length?pl.reduce((s,p)=>s+p.h,0):Math.max(0,x.left);S.done[id]=(S.done[id]||0)+h;pl.forEach(p=>p.ok=true);const min=Math.round(h*60);addLog(min);(S.hist??={})[id]={day:key(),min:(S.hist?.[id]?.min||0)+min}}
document.addEventListener('click',e=>{
 if(e.target.closest('nav button'))page='';
 const b=e.target.closest('[data-u]');if(!b)return;const{u,id,k}=b.dataset;
 if(u=='open')pick=id;else if(u=='close')pick=null;else if(u=='addf')pick='add';
 else if(u=='addok'){const n=document.querySelector('#an').value.trim(),h=+document.querySelector('#ah').value;if(!n||!(h>0))return;S.custom.push({id:'c'+Date.now(),s:document.querySelector('#as').value,n,h});S.day='';pick=null}
 else if(u=='step')S.steps[pick][k]=!S.steps[pick][k];
 else if(u=='done'){finishIt(pick);pick=null}
 else if(u=='later'){S.plan=S.plan.filter(p=>p.id!=pick||p.ok);pick=null}
 else if(u=='gofocus'){fs=find(pick).s;pick=null;tab='focus';rest=false;flen=25}
 else if(u=='undo'){const r=S.hist?.[id];if(r){S.log[r.day]=Math.max(0,(S.log[r.day]||0)-r.min);delete S.hist[id]}delete S.done[id];delete S.steps?.[id];S.plan.forEach(p=>{if(p.id==id)p.ok=false});S.day=''}
 else if(u=='page')page=k
 else if(u=='mode'){rest=!!k;flen=rest?5:25;tEnd=0}else if(u=='len'){flen=+k;tEnd=0}else if(u=='sub')fs=k;
 else if(u=='run')tEnd=tEnd?0:Date.now()+flen*6e4;
 save();draw()});
document.addEventListener('change',e=>{const f=e.target.dataset.f;if(!f||!pick)return;const val=e.target.value;if(f=='dur'){if(!(+val>0))return;S.edit[pick]=+val;S.day=''}else S.meta[pick][f]=val;save();draw()});
setInterval(()=>{if(!tEnd)return;const s=Math.max(0,Math.round((tEnd-Date.now())/1000)),t=document.querySelector('#tx');if(t){t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');document.querySelector('#rg').style.setProperty('--p',100-s/flen/.6+'%')}if(!s){tEnd=0;if(!rest)addLog(flen);save();navigator.vibrate?.(600);alert(rest?'يلا نرجع نذاكر 💪':'برافو! خد راحة');draw()}},1000);
draw();
