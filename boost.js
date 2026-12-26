// التثبيت، وضع المذاكرة، تذكيرات التقويم
let inst=null,lock=null,zen=null,zt=0;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;draw()});
const gcal=(title,h,days)=>{const d=new Date();d.setHours(h,0,0,0);const C=['SU','MO','TU','WE','TH','FR','SA'];if(days){while(d.getDay()!=days[0]||d<new Date())d.setDate(d.getDate()+1)}else if(d<new Date())d.setDate(d.getDate()+1);const f=x=>x.toISOString().replace(/[-:]|\.\d{3}/g,'');return'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(title)+'&dates='+f(d)+'/'+f(new Date(+d+18e5))+'&recur='+encodeURIComponent('RRULE:'+(days?'FREQ=WEEKLY;BYDAY='+C[days[0]]:'FREQ=DAILY'))};
function zenDraw(){let el=document.querySelector('#zen');if(!el){el=document.createElement('div');el.id='zen';document.body.append(el)}el.hidden=!zen;if(!zen)return;
 const s=Math.floor((Date.now()-zt)/1000),p=n=>String(n).padStart(2,'0');
 el.innerHTML=`<small>بتذاكر دلوقتي</small><h2>${esc(zen.s)} · ${esc(zen.n)}</h2><b>${p(Math.floor(s/3600))}:${p(Math.floor(s/60)%60)}:${p(s%60)}</b><p>${s%2700<2400?'ركّز، إنت قدّها 💪':'وقت راحة 5 دقايق: قوم واشرب مية'}</p><button data-b="stop">خلصت الجلسة</button>`}
setInterval(()=>{if(zen)zenDraw()},1000);
const prev2=draw;
draw=async function(){await prev2();
 if(tab=='today'){const x=today().find(p=>!p.ok);v.querySelector('header').insertAdjacentHTML('afterend',(inst?'<button class="p" data-b="inst">📲 ثبّت التطبيق</button>':'')+(x?`<button class="p go" data-b="zen">▶️ ابدأ المذاكرة: ${esc(x.s)} · ${esc(x.n)}</button>`:''))}
 if(tab=='more'&&page=='week')v.insertAdjacentHTML('beforeend','<h2>🔔 فكّرني</h2><small>كل زرار بيفتح تقويم جوجل، احفظ الميعاد وهيبعتلك إشعار.</small><div class="card">'+`<a class="rem" target="_blank" href="${gcal('سكينة: يلا نذاكر',9)}">⏰ كل يوم 9 الصبح</a>`+W.map(w=>`<a class="rem" target="_blank" href="${gcal('نزلت محاضرة '+w[2]+' ('+w[3]+')',w[1]||10,[w[0]])}">${DN[w[0]]}: ${w[2]} ${w[3]}</a>`).join('')+'</div>')};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-b]');if(!b)return;const k=b.dataset.b;
 if(k=='inst'){inst.prompt();inst=null;draw()}
 else if(k=='zen'){zen=today().find(p=>!p.ok);zt=Date.now();zenDraw();try{lock=await navigator.wakeLock.request('screen')}catch(x){}document.documentElement.requestFullscreen?.().catch(()=>{})}
 else if(k=='stop'){addLog(Math.round((Date.now()-zt)/6e4));save();zen=null;zenDraw();lock?.release();document.fullscreenElement&&document.exitFullscreen();draw()}});
draw();
