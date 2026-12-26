// الخطة، التعويض، الإحصائيات، الإعدادات، اللغة
{const c0=cap;cap=t=>c0(t)+(S.boost?.[key(new Date(t))]||0)}
const ringS=(p,label)=>`<div class="mini" style="--p:${p}%"><b>${Math.round(p)}%</b></div><small style="text-align:center">${label}</small>`;
let pct=s=>{const l=B.filter(x=>!s||x.s==s),t=l.reduce((a,x)=>a+x.h,0);return Math.min(100,l.reduce((a,x)=>a+Math.min(S.done[x.id]||0,x.h),0)/t*100)};
var missed=function(){const out=[],end=key();for(let d=new Date(START);key(d)<end;d.setDate(d.getDate()+1))if(!S.log[key(d)]&&!(S.made??={})[key(d)])out.push(new Date(d));return out.slice(-7)}
function makeUp(k){let left=cap(new Date(k+'T12:00').getTime());const d=new Date();S.boost??={};for(let i=0;i<30&&left>0;i++){d.setDate(d.getDate()+1);const add=Math.min(2,14-cap(d.getTime()),left);if(add>0){S.boost[key(d)]=(S.boost[key(d)]||0)+add;left-=add}}(S.made??={})[k]=1}
function planDays(n){const now=Date.now(),a=all(new Date(now+n*DAY)),out=[];today().forEach(p=>{const x=a.find(y=>y.id==p.id);if(x&&!p.ok)x.left-=p.h});out.push({t:now,l:today()});for(let i=1;i<n;i++){const t=now+i*DAY;out.push({t,l:fill(a.filter(x=>!x.at||x.at<=t),t)})}return out}
const dn=t=>DN[new Date(t).getDay()]+' '+new Date(t).getDate()+'/'+(new Date(t).getMonth()+1);
function planHTML(){const m=missed();return head('الخطة','رايح فين وجاي منين')+`<div class="g"><div class="card">${ringS(pct(),'من القديم خلص')}</div><div class="card"><small>متوقع تخلص</small><b>${finish()}</b></div></div><div class="seg"><button data-t="list">📚 التراكمات</button><button data-u="page" data-t="more" data-k="log">✅ اللي خلصته</button></div>`
+(m.length?'<h2>أيام فاتت</h2>'+m.map(d=>`<div class="row" style="--c:#c0563f"><span><b>${dn(d)}</b><small>ماتسجلش فيه مذاكرة</small></span><button data-n="mk" data-k="${key(d)}">عوّضه</button></div>`).join('')+'<small>التعويض بيزود لحد ساعتين في الأيام الجاية، من غير ما اليوم يعدي 14 ساعة.</small>':'')
+'<h2>الأسبوعين الجايين</h2>'+planDays(14).map((d,i)=>`<details class="card" ${i?'':'open'}><summary>${i?dn(d.t):'النهارده'} · ${hm(d.l.reduce((s,x)=>s+x.h,0))}${S.boost?.[key(new Date(d.t))]?' · 🔥 تعويض':''}</summary>${d.l.map(x=>`<p><i class="chip" style="--c:${COL[x.s]}">${x.s}</i> ${esc(x.n)} <small>${hm(x.h)}</small></p>`).join('')}</details>`).join('')}
const EN={'سكينة':'Sakina','اليوم':'Today','الخطة':'Plan','القرآن':'Quran','نذاكر':'Study','المزيد':'More','التراكمات':'Backlog','التركيز':'Focus','تركيز':'Focus','الإعدادات':'Settings','إحصائياتي':'My stats','الصلاة':'Prayer','جدول المحاضرات':'Lecture schedule','سجل اللي خلصته':'Completed log','رجوع':'Back','إغلاق':'Close','ابدأ':'Start','إيقاف':'Stop','مذاكرة':'Study','راحة':'Break','عوّضه':'Make up','النهارده':'Today','أيام فاتت':'Missed days','الأسبوعين الجايين':'Next two weeks','رايح فين وجاي منين':'Where you are heading','من القديم خلص':'of backlog done','متوقع تخلص':'Expected finish','خلصت الدرس 🎉':'Lesson done 🎉','📖 الشرح':'📖 Lesson','✍️ الحل':'✍️ Practice','🔁 المراجعة':'🔁 Review','+ أضف درس':'+ Add lesson','يلا نذاكر':'Let\'s study','الأحد':'Sunday','الاثنين':'Monday','الثلاثاء':'Tuesday','الأربعاء':'Wednesday','الخميس':'Thursday','الجمعة':'Friday','السبت':'Saturday'};
function translate(){const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(EN[t])n.nodeValue=n.nodeValue.replace(t,EN[t])}}
{const P={plan:['الخطة','M9 4h11M9 12h11M9 20h11M4 4h1M4 12h1M4 20h1'],quran:['القرآن','M5 3h14v18H5zM12 7l3 5-3 5-3-5z']};const o={...NAV};for(const k in NAV)delete NAV[k];Object.assign(NAV,{today:o.today,plan:P.plan,quran:P.quran,study:o.study,more:o.more})}
TILES.push(['focus','⏳','التركيز'],['list','📚','التراكمات']);
const prev=draw;
draw=async function(){
 if(tab=='more'&&(page=='focus'||page=='list')){tab=page;page=''}
 await prev();
 document.documentElement.dir=S.en?'ltr':'rtl';document.documentElement.style.fontSize=(S.fs||16)+'px';
 if(S.color)document.documentElement.style.setProperty('--ac',S.color);
 if(tab=='plan')v.innerHTML=planHTML();
 if(tab=='quran')await quranDraw();
 if(tab=='today')v.querySelector('header').insertAdjacentHTML('afterend',`<div class="g" style="margin-bottom:12px"><button class="card" data-t="focus">⏳ تركيز</button><div class="card">${ringS(pct(),'إنجازك الكلي')}</div></div>`);
 if(tab=='more'&&page=='stats'){const tot=Object.values(S.log).reduce((a,b)=>a+b,0);v.insertAdjacentHTML('beforeend',`<div class="g"><div class="card"><b>${hm(tot/60)}</b><small>كل مذاكرتك</small></div><div class="card"><b>🔥 ${streak()}</b><small>يوم ورا بعض</small></div>${['',...SUB].map(s=>`<div class="card">${ringS(pct(s),s||'الكل')}</div>`).join('')}</div>`)}
 if(tab=='more'&&page=='set')v.insertAdjacentHTML('beforeend',`<div class="card">اللغة / Language<div class="seg"><button class="${S.en?'':'on'}" data-n="ar">العربية</button><button class="${S.en?'on':''}" data-n="en">English</button></div></div><div class="card">حجم الخط<div class="seg">${[[14,'صغير'],[16,'متوسط'],[19,'كبير']].map(([n,l])=>`<button class="${(S.fs||16)==n?'on':''}" data-n="fs" data-k="${n}">${l}</button>`).join('')}</div></div><div class="card">لون التطبيق<div class="seg">${['#12857b','#4f6bd6','#8a54b8','#b8663a'].map(c=>`<button style="background:${c}" data-n="col" data-k="${c}">${S.color==c?'✓':''}</button>`).join('')}</div></div>`);
 if(S.en)translate()};
document.addEventListener('click',e=>{
 const g=e.target.closest('button[data-t]');if(g&&g.dataset.t!='more')page='';
 const b=e.target.closest('[data-n]');if(!b)return;const{n,k}=b.dataset;
 if(n=='mk')makeUp(k);else if(n=='ar'||n=='en')S.en=n=='en';else if(n=='fs')S.fs=+k;else if(n=='col')S.color=k;else return;
 save();draw()});
