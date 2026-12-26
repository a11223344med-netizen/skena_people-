// الثيمات، النهاري الهادي، ووضع القرآن المستقل
// [تدرج1، تدرج2، تمييز نهاري، تمييز ليلي، ذهبي، [خلفية، كارت، خط] نهاري، [..] ليلي]
const TH={'#12857b':['#0d4f4b','#249e92','#0f6f66','#3cc4b7','#d9a441',['#d6dfd9','#e6ebe3','#c3d0c8'],['#142522','#1d332f','#2e4a45']],
'#4f6bd6':['#1c2a5e','#4f6bd6','#3a52b0','#93a8ff','#e3b34f',['#d7dbe6','#e7e9ef','#c4c9da'],['#121729','#1b2340','#2d3860']],
'#8a54b8':['#3b1f5c','#8a54b8','#6d3c9a','#c79cf0','#e8a13a',['#ddd7e2','#ebe6ec','#ccc2d4'],['#1a1326','#261c38','#3b2d54']],
'#b8663a':['#5a2b17','#b8663a','#96491f','#f0a578','#e2b04a',['#e0d5c9','#ece3d6','#d0c0ae'],['#221812','#31231a','#4c3829']]};
const prev4=draw;
draw=async function(){await prev4();
 const t=TH[S.color]||TH['#12857b'],c=t[S.dark?6:5],st=document.body.style;
 for(const[k,val]of Object.entries({'--g1':t[0],'--g2':t[1],'--ac':t[S.dark?3:2],'--gold':t[4],'--bg':c[0],'--card':c[1],'--line':c[2],'--ink':S.dark?'#eef1f4':'#1f2a2b','--mute':S.dark?'#a9b4bb':'#56646a'}))st.setProperty(k,val);
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',t[0]);
 if(tab=='more'&&page=='set'){v.querySelector('#imp')?.closest('.card').remove();v.querySelectorAll('[data-n="col"]').forEach(b=>b.textContent=(S.color==b.dataset.k?'✓ ':'')+({'#12857b':'زمردي','#4f6bd6':'ليلي أزرق','#8a54b8':'بنفسجي','#b8663a':'دافي'})[b.dataset.k])}
 if(tab=='quran'){const m=v.querySelector('.mushaf');if(m){m.classList.toggle('qnight',!!S.qnight);m.insertAdjacentHTML('beforebegin',`<div class="seg"><button class="${S.qnight?'':'on'}" data-q2="day">☀️ مصحف نهاري</button><button class="${S.qnight?'on':''}" data-q2="night">🌙 مصحف ليلي</button></div>`)}}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-q2]');if(!b)return;S.qnight=b.dataset.q2=='night';save();draw()});
draw();
