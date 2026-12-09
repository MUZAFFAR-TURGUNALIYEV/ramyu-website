/* Menyu ma'lumotlari (DEMO). Almashtirish: faqat MENU massivini tahrirlang. */
const I=(id,cat,price,spice,img,name,d,g)=>({id,cat,price,spice,img,name,d:{uz:d[0],ru:d[1],en:d[2]},g:{uz:g[0],ru:g[1],en:g[2]}});
const MENU=[
I('s1','sig',78000,1,'ramen1','Ramyu Kuro',['Qora sarimsoq moyli boy sho\'rva (namuna).','Насыщенный бульон с чёрным чесночным маслом (пример).','Rich broth with black garlic oil (sample).'],['lag\'mon, sho\'rva, sarimsoq moyi, tuxum','лапша, бульон, чесночное масло, яйцо','noodles, broth, garlic oil, egg']),
I('s2','sig',84000,0,'ramen3','Ramyu Shiro',['Mayin kremsimon sho\'rva (namuna).','Нежный сливочный бульон (пример).','Silky creamy broth (sample).'],['lag\'mon, kremsimon sho\'rva, piyoz','лапша, сливочный бульон, лук','noodles, creamy broth, scallion']),
I('c1','cls',62000,0,'ramen2','Shoyu Classic',['Soya sousli toza sho\'rva (namuna).','Чистый бульон на соевом соусе (пример).','Clear soy-based broth (sample).'],['lag\'mon, soya sousi, nori','лапша, соевый соус, нори','noodles, soy tare, nori']),
I('c2','cls',64000,0,'ramen4','Miso Classic',['Issiq miso sho\'rva (namuna).','Тёплый мисо-бульон (пример).','Warming miso broth (sample).'],['lag\'mon, miso, makkajo\'xori','лапша, мисо, кукуруза','noodles, miso, corn']),
I('p1','spy',70000,3,'ramen5','Chili Fire',['Achchiq qizil sho\'rva (namuna).','Острый красный бульон (пример).','Fiery red broth (sample).'],['lag\'mon, chili moyi, go\'sht','лапша, масло чили, мясо','noodles, chili oil, pork']),
I('p2','spy',72000,2,'ramen1','Spicy Miso',['O\'rtacha achchiq miso (namuna).','Средне-острый мисо (пример).','Medium-hot miso (sample).'],['lag\'mon, miso, chili, tuxum','лапша, мисо, чили, яйцо','noodles, miso, chili, egg']),
I('d1','sid',28000,0,'veg','Gyoza',['Qovurilgan chuchvara (namuna).','Жареные пельмени (пример).','Pan-fried dumplings (sample).'],['xamir, go\'sht, karam','тесто, мясо, капуста','dough, filling, cabbage']),
I('b1','drk',18000,0,'room2','Iced Green Tea',['Sovuq yashil choy (namuna).','Холодный зелёный чай (пример).','Chilled green tea (sample).'],['yashil choy, muz','зелёный чай, лёд','green tea, ice'])];
const CATS=[['sig','c_sig'],['cls','c_cls'],['spy','c_spy'],['sid','c_sid'],['drk','c_drk']];
(function(){
const rail=document.getElementById('rail'); if(!rail) return;
let cat='sig';
const price=p=>p.toLocaleString('ru-RU').replace(/,/g,' ')+' '+t('cur');
function tabs(){const el=document.getElementById('tabs');el.innerHTML='';CATS.forEach(([k,l])=>{const b=document.createElement('button');b.textContent=t(l);b.setAttribute('aria-pressed',k===cat);b.onclick=()=>{cat=k;tabs();cards();};el.appendChild(b)});}
function cards(){rail.classList.add('swap');setTimeout(()=>{rail.innerHTML='';MENU.filter(m=>m.cat===cat).forEach(m=>{
 const a=document.createElement('button');a.className='card';a.setAttribute('aria-label',m.name+' — '+t('discover'));
 a.innerHTML=`<span class="ph"><img alt="${m.name}" loading="lazy"></span><span class="tx"><strong class="nm">${m.name}</strong><span class="ds">${m.d[lang]}</span><span class="pr2">${price(m.price)}</span></span>`;
 setImg(a.querySelector('img'),CFG.img[m.img]);a.onclick=()=>open(m);rail.appendChild(a);});rail.classList.remove('swap');},150);}
const dlg=document.getElementById('detail');let last;
function open(m){last=document.activeElement;dlg.innerHTML=`<div class="dbox"><button class="x" aria-label="${t('close')}">×</button><div class="ph"><img alt="${m.name}"></div><div class="tx"><h2 class="wm">${m.name}</h2><b class="pr">${price(m.price)}</b><p>${m.d[lang]}</p><h4>${t('ingr')}</h4><p>${m.g[lang]}</p><small>${t('demo')}</small></div></div>`;
 setImg(dlg.querySelector('img'),CFG.img[m.img]);dlg.classList.add('on');document.body.classList.add('lock');const x=dlg.querySelector('.x');x.focus();x.onclick=shut;}
function shut(){dlg.classList.remove('on');document.body.classList.remove('lock');if(last)last.focus();}
dlg.addEventListener('click',e=>{if(e.target===dlg)shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const draw=()=>{tabs();cards();};draw();window.addEventListener('langchange',draw);
})();
