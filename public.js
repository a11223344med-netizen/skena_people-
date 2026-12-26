// نسخة للجميع: كل مستخدم بمواده وجدوله، ومهام اليوم والتسبيح
const PAL=['#b5553a','#2f6fb5','#7a4fb3','#1f8a5f','#b07a12','#a33b6b','#3d6f7a'];
const applyPub=()=>{B.length=0;W.length=0;SUB.length=0;SUB.push(...(S.subs??=[]));SUB.forEach((s,i)=>COL[s]??=PAL[i%7]);W.push(...(S.weekly??=[]))};
if(S.pub){applyPub();
 const rel0=rel;rel=u=>rel0(u).filter(x=>x.at>=S.join);
 cap=()=>+S.hours||4;
 fill=function(items,t){let c=cap(t);const out=[],take=x=>{const h=Math.min(x.left,c,2);x.left-=h;c-=h;out.push({id:x.id,s:x.s,n:x.n,h})};
  for(const x of items.filter(x=>isNew(x,t)&&open(x))){if(c<.1)break;take(x)}
  for(let i=0;c>.4&&i<40&&SUB.length;i++){const x=items.find(x=>open(x)&&x.s==SUB[i%SUB.length]);if(x)take(x)}return out};
 pct=s=>{const l=all(new Date()).filter(x=>!s||x.s==s),t=l.reduce((a,x)=>a+x.h,0);return t?Math.min(100,l.reduce((a,x)=>a+Math.min(S.done[x.id]||0,x.h),0)/t*100):0};
 missed=()=>[];S.day=''}
go.textContent='ابدأ خطتي';
go.insertAdjacentHTML('afterend','<button id="mine">خطة تالتة ثانوي علمي رياضة</button>');
go.onclick=()=>{S.name=nm.value.trim()||'بطل';S.pub=true;S.join=Date.now();S.plan=[];S.day='';save();location.reload()};
document.querySelector('#mine').onclick=()=>{S.name=nm.value.trim()||'بطل';save();location.reload()};
TILES.push(['mine','🗂️','موادي وجدولي'],['todo','📝','مهام يومي'],['zikr','📿','التسبيح']);
const prev6=draw;
draw=async function(){await prev6();
 if(tab=='more'&&page=='mine')v.insertAdjacentHTML('beforeend',S.pub?`<div class="card">المواد: ${SUB.join('، ')||'لسه مفيش'}<input id="ms" placeholder="اسم المادة"><button class="p" data-g="sub">أضف مادة</button></div><div class="card">محاضرة بتنزل كل أسبوع<select id="wd">${DN.map((d,i)=>`<option value="${i}">${d}</option>`).join('')}</select><select id="ws">${SUB.map(s=>`<option>${s}</option>`).join('')}</select><input id="wh" type="number" step="0.5" placeholder="مدتها بالساعات"><button class="p" data-g="week">أضف للجدول</button></div><button class="p" data-u="addf">+ أضف درس متراكم</button>`:'<div class="card">إنت على خطة تالتة ثانوي الجاهزة.</div>');
 if(tab=='more'&&page=='todo')v.insertAdjacentHTML('beforeend',`<input id="td" placeholder="مهمة جديدة" style="width:100%"><button class="p" data-g="todo">أضف</button>`+(S.todo??=[]).map((t,i)=>`<button class="row ${t.d==key()?'ok':''}" data-g="tick" data-i="${i}"><span>${esc(t.t)}</span>${t.d==key()?'✅':'⬜'}</button>`).join(''));
 if(tab=='more'&&page=='zikr')v.insertAdjacentHTML('beforeend',['سبحان الله','الحمد لله','لا إله إلا الله','الله أكبر'].map(z=>`<button class="p" data-g="zk" data-i="${z}">${z} · ${(S.zk??={})[key()+z]||0}</button>`).join(''))};
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;const{g,i}=b.dataset,val=q=>document.querySelector(q).value.trim();
 if(g=='sub'){const n=val('#ms');if(!n||SUB.includes(n))return;S.subs.push(n);applyPub()}
 else if(g=='week'){const h=+val('#wh'),s=val('#ws');if(!s||!(h>0))return;S.weekly.push([+val('#wd'),0,s,'محاضرة',h]);applyPub();S.day=''}
 else if(g=='todo'){if(!val('#td'))return;S.todo.push({t:val('#td')})}
 else if(g=='tick')S.todo[i].d=S.todo[i].d==key()?'':key();
 else if(g=='zk')S.zk[key()+i]=(S.zk[key()+i]||0)+1;
 save();draw()});
draw();
