// الأذكار من ملف حصن المسلم (github.com/rn0x/Adhkar-json)، بمواعيد تختارها
const AZ_URL='https://raw.githubusercontent.com/rn0x/Adhkar-json/main/adhkar.json';
const AZ={m:['أذكار الصباح','أذكار الصباح والمساء','06:00','🌅'],e:['أذكار المساء','أذكار الصباح والمساء','17:00','🌇'],s:['أذكار النوم','أذكار النوم','22:00','🌙']};
let azData=null,azKind='m';const azT=k=>(S.azt??={})[k]||AZ[k][2];
async function azLoad(){if(azData)return azData;const c=await caches.open('adhkar');let r=await c.match(AZ_URL);if(!r){await c.add(AZ_URL);r=await c.match(AZ_URL)}return azData=await r.json()}
const azNow=()=>{const n=new Date().toTimeString().slice(0,5);return Object.keys(AZ).filter(k=>n>=azT(k)).sort((a,b)=>azT(a)<azT(b)?-1:1).pop()};
TILES.push(['azkar','🤲','الأذكار']);
const prevA=draw;
draw=async function(){await prevA();
 if(tab=='today'){const k=azNow(),done=k&&(S.azd??={})[key()+k];v.querySelector('header').insertAdjacentHTML('afterend',k&&!done?`<button class="p" data-az="${k}">${AZ[k][3]} حان الآن وقت ${AZ[k][0]}، اقرأها</button>`:`<div class="seg">${Object.entries(AZ).map(([i,a])=>`<button data-az="${i}">${a[3]} ${a[0].replace('أذكار ','')}</button>`).join('')}</div>`)}
 if(tab=='more'&&page=='azkar'){const b=document.createElement('div');v.append(b);
  b.innerHTML=`<div class="seg">${Object.entries(AZ).map(([i,a])=>`<button class="${i==azKind?'on':''}" data-az="${i}">${a[3]} ${a[0]}</button>`).join('')}</div><div id="azl" class="card">بيحمّل…</div><div class="card">مواعيد التذكير${Object.entries(AZ).map(([i,a])=>`<label style="display:block">${a[0]} <input type="time" data-azt="${i}" value="${azT(i)}"></label><a class="rem" target="_blank" href="${gcal('سكينة: '+a[0],+azT(i).slice(0,2))}">🔔 فكّرني كل يوم (تقويم جوجل)</a>`).join('')}<button data-az="perm">فعّل التنبيه والتطبيق مفتوح</button></div>`;
  try{const d=await azLoad(),cat=d.find(x=>x.category==AZ[azKind][1]);const l=b.querySelector('#azl');l.className='';l.innerHTML=cat.array.map(z=>`<button class="card zk" data-zz="${z.count||1}"><span>${esc(z.text)}</span><b>${z.count||1}</b></button>`).join('')+`<button class="p" data-az="done">قرأتها ✅</button><small>المصدر: ملف «حصن المسلم» على GitHub، راجعه على الكتاب.</small>`}catch(e){const l=b.querySelector('#azl');if(l)l.textContent='محتاج نت أول مرة بس'}}};
document.addEventListener('click',e=>{const z=e.target.closest('[data-zz]');if(z){const n=Math.max(0,+z.dataset.zz-1);z.dataset.zz=n;z.querySelector('b').textContent=n||'✓';if(!n)z.style.opacity=.5;navigator.vibrate?.(30);return}
 const b=e.target.closest('[data-az]');if(!b)return;const k=b.dataset.az;
 if(k=='perm'){window.Notification?.requestPermission();return}
 if(k=='done'){(S.azd??={})[key()+azKind]=1;tab='today';page=''}else{azKind=k;tab='more';page='azkar'}
 save();draw()});
document.addEventListener('change',e=>{const k=e.target.dataset.azt;if(k&&e.target.value){(S.azt??={})[k]=e.target.value;save();draw()}});
setInterval(()=>{const n=new Date().toTimeString().slice(0,5);for(const k in AZ)if(azT(k)==n&&S.azn!=key()+k){S.azn=key()+k;save();const msg='حان الآن وقت '+AZ[k][0];if(window.Notification?.permission=='granted')navigator.serviceWorker.ready.then(r=>r.showNotification('سكينة',{body:msg,icon:'icon-192.png'}));draw()}},20000);
// المصحف والتفسير وأذكارك بينزلوا مرة واحدة لوحدهم
(async()=>{try{const c=await caches.open('quran');for(const u of['quran/quran-uthmani','quran/ar.muyassar'])if(!await c.match(API+u))await c.add(API+u);await azLoad()}catch(e){}})();
draw();
