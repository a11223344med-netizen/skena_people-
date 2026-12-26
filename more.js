// تفاصيل الأيام اللي فاتت، والجدول الكامل بأجزاء المحاضرات
const part=(total,from,len)=>from<.05&&len>=total-.05?'المحاضرة كاملة · '+hm(len):'ذاكر من '+hm(from).replace(' س','')+' لحد '+hm(from+len).replace(' س','')+' (من أصل '+hm(total)+')';
const line=(x,i)=>`<p style="margin:10px 0"><i class="chip" style="--c:${COL[x.s]}">${x.s}</i> <b>${esc(x.n)}</b><small>${i}</small></p>`;
function dayPlan(d){const k=key(d);if(S.plans?.[k])return S.plans[k];const a=all(d).map(x=>({...x,left:x.h}));let l=[];for(const t=new Date(START);key(t)<=k;t.setDate(t.getDate()+1))l=fill(a.filter(x=>!x.at||x.at<=+t),+t);return l}
function fullPlan(){const now=Date.now(),a=all(new Date(now+200*DAY)),map=Object.fromEntries(a.map(x=>[x.id,x])),pos={},out=[];
 const tl=today().map(p=>{const x=map[p.id],done=S.done[p.id]||0,from=p.ok?Math.max(0,done-p.h):done;if(!p.ok)x.left-=p.h;pos[p.id]=from+p.h;return{...p,info:(p.ok?'✅ خلصت · ':'')+part(x.h,from,p.h)}});
 out.push({t:now,l:tl});
 for(let i=1;i<150&&a.some(x=>!x.at&&open(x));i++){const t=now+i*DAY;out.push({t,l:fill(a.filter(x=>!x.at||x.at<=t),t).map(p=>{const x=map[p.id],from=pos[p.id]??(S.done[p.id]||0);pos[p.id]=from+p.h;return{...p,info:part(x.h,from,p.h)}})})}
 return out}
let days=14;
planHTML=function(){const m=missed(),p=fullPlan();return head('الخطة','رايح فين وجاي منين')+`<div class="g"><div class="card">${ringS(pct(),'من القديم خلص')}</div><div class="card"><small>متوقع تخلص</small><b>${finish()}</b></div></div><div class="seg"><button data-t="list">📚 التراكمات</button><button data-u="page" data-t="more" data-k="log">✅ اللي خلصته</button></div>`
+(m.length?'<h2>أيام فاتت</h2>'+m.map(d=>{const l=dayPlan(d);return`<details class="card" style="border-inline-start:6px solid #c0563f"><summary>${dn(d)} · ${hm(l.reduce((s,x)=>s+x.h,0))} · دوس تشوف اللي فاتك</summary>${l.map(x=>line(x,hm(x.h)+((S.done[x.id]||0)>.05?' · ذاكرت من الدرس '+hm(S.done[x.id]):''))).join('')}<small>الدروس دي لسه في جدولك. «عوّضه» بيزود ساعات في الأيام الجاية عشان تلحقها.</small><button class="p" data-n="mk" data-k="${key(d)}">عوّضه</button></details>`}).join(''):'')
+'<h2>جدولك يوم بيوم</h2>'+p.slice(0,days).map((d,i)=>`<div class="card"><h2 style="margin:0">${i?dn(d.t):'النهارده'} · ${hm(d.l.reduce((s,x)=>s+x.h,0))}</h2>${d.l.map(x=>line(x,x.info)).join('')}</div>`).join('')+(days<p.length?`<button class="p" data-m2="all">اعرض الجدول كله (${p.length} يوم)</button>`:'')};
const prev3=draw;
draw=async function(){await prev3();(S.plans??={})[S.day]=S.plan;
 if(tab=='today'){const t=fullPlan()[0].l;v.querySelectorAll('button.row[data-id]').forEach(b=>{const x=t.find(p=>p.id==b.dataset.id);if(x)b.querySelector('small').textContent=x.info})}
 save()};
document.addEventListener('click',e=>{if(e.target.closest('[data-m2]')){days=999;draw()}});
draw();
