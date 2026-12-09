const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const page=document.body.dataset.page;
let lang=localStorage.getItem('ramyu-lang')||'uz';
const t=k=>(TR[lang]&&TR[lang][k])||TR.en[k]||k;
function setImg(i,src){i.onerror=()=>{i.onerror=null;i.src=CFG.fallback};i.src=src;}
/* Navigatsiya va footer */
const LINKS=[['index.html','home'],['menu.html','menu'],['story.html','story'],['location.html','location']];
const cur=l=>l[0]===(location.pathname.split('/').pop()||'index.html');
function layout(){
 $('#nav').innerHTML=`<header class="nav"><a class="logo" href="index.html" aria-label="RAMYU">${CFG.wordmark()}</a>
 <nav id="links" aria-label="Main">${LINKS.map(l=>`<a href="${l[0]}" data-i18n="${l[1]}" ${cur(l)?'aria-current="page"':''}></a>`).join('')}</nav>
 <div class="tools"><div class="lang">${['uz','ru','en'].map(l=>`<button data-l="${l}">${l.toUpperCase()}</button>`).join('')}</div>
 <button id="snd" aria-pressed="false" aria-label="Sound">♪</button><button id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button></div></header>`;
 $('#footer').innerHTML=`<footer class="foot"><p class="ft rv" data-i18n="fT"></p><div class="big rv">${CFG.wordmark()}</div>
 <div class="fcols"><div><h4 data-i18n="lAddr"></h4><p>${CFG.location.address}</p><p>${CFG.location.hours}</p></div>
 <div><h4 data-i18n="lSoc"></h4>${CFG.social.map(s=>`<a href="${s.u}">${s.n}</a>`).join('')}</div>
 <div><h4>—</h4>${LINKS.map(l=>`<a href="${l[0]}" data-i18n="${l[1]}"></a>`).join('')}</div></div>
 <p class="copy">© 2026 RAMYU · <span data-i18n="rights"></span></p></footer>`;
 $$('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l));
 $('#burger').onclick=()=>{const o=document.body.classList.toggle('menu-open');$('#burger').setAttribute('aria-expanded',o)};
 $('#snd').onclick=toggleSound;
}
function setLang(l){lang=l;localStorage.setItem('ramyu-lang',l);document.documentElement.lang=l;
 $$('[data-i18n]').forEach(e=>e.textContent=t(e.dataset.i18n));
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
 document.title='RAMYU — '+t(page==='home'?'home':page);window.dispatchEvent(new Event('langchange'));}
/* Tovush: faqat foydalanuvchi bosgandan keyin */
let ac,on=false;
function tone(f=110,d=3,v=.035){if(!on)return;ac=ac||new (window.AudioContext||window.webkitAudioContext)();[f,f*1.5].forEach(fr=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=fr;o.type='sine';g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(v,ac.currentTime+d*.4);g.gain.linearRampToValueAtTime(0,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)});}
function toggleSound(){on=!on;$('#snd').setAttribute('aria-pressed',on);$('#snd').classList.toggle('on',on);tone();}
document.addEventListener('mouseover',e=>{if(on&&e.target.closest('a,button'))tone(220,.4,.01)});
/* Kirish animatsiyasi (sessiyada bir marta) */
function intro(){if(page!=='home'||sessionStorage.getItem('ramyu-intro')||reduced)return;
 const d=document.createElement('div');d.id='intro';d.innerHTML=`<div class="glow"></div><div class="mk">${CFG.wordmark()}</div><div class="ib"><button id="isk">${t('skip')}</button><button id="isn">${t('enter')}</button></div>`;document.body.appendChild(d);
 const end=()=>{sessionStorage.setItem('ramyu-intro',1);d.classList.add('out');setTimeout(()=>{d.remove();document.body.classList.add('ready')},900);clearTimeout(tm)};
 const tm=setTimeout(end,3600);$('#isk').onclick=end;$('#isn').onclick=()=>{on=true;$('#snd').setAttribute('aria-pressed',true);tone(98,4);end()};}
/* Kursor, magnit, reveal, parallax */
function bind(root=document){
 $$('[data-img]',root).forEach(i=>{if(!i.src)setImg(i,CFG.img[i.dataset.img])});
 if(matchMedia('(pointer:fine)').matches&&!reduced)$$('[data-mag]',root).forEach(b=>{if(b._m)return;b._m=1;b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.35}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
 $$('.rv',root).forEach(e=>io.observe(e));}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
function cursor(){if(!matchMedia('(pointer:fine)').matches||reduced)return;const c=document.createElement('div');c.className='cur';document.body.appendChild(c);document.body.classList.add('has-cur');let x=0,y=0,cx=0,cy=0;
 addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;c.classList.toggle('big',!!e.target.closest('a,button,[data-ing]'))});(function f(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;c.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(f)})();}
function parallax(){if(reduced||matchMedia('(pointer:coarse)').matches||innerWidth<900)return;const els=$$('[data-par]');if(!els.length)return;let q=false;addEventListener('scroll',()=>{if(q)return;q=true;requestAnimationFrame(()=>{els.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)e.style.transform=`translateY(${(r.top+r.height/2-innerHeight/2)*-parseFloat(e.dataset.par)}px) scale(1.15)`});q=false})},{passive:true});}
function ingredients(){const L=$$('[data-ing]');if(!L.length)return;const im=$('#ingImg'),tx=$('#ingTxt');const set=b=>{L.forEach(x=>x.setAttribute('aria-pressed',x===b));const n=b.dataset.ing;tx.dataset.i18n='d'+n;tx.textContent=t('d'+n);im.style.opacity=0;setTimeout(()=>{setImg(im,CFG.img[b.dataset.k]);im.style.opacity=1},200)};L.forEach(b=>{b.onclick=()=>set(b);b.onmouseenter=()=>matchMedia('(hover:hover)').matches&&set(b)});set(L[0]);}
/* Sahifa o'tishi */
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||/^(#|http|mailto|tel)/.test(a.getAttribute('href')))return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,reduced?0:380)});
function headerScroll(){const n=$('.nav');let y=scrollY;addEventListener('scroll',()=>{const d=scrollY-y;if(document.body.classList.contains('menu-open')){y=scrollY;return}
 if(scrollY<80||d<-6)n.classList.remove('hide');else if(d>6)n.classList.add('hide');y=scrollY},{passive:true});}
layout();headerScroll();setLang(lang);bind();cursor();parallax();ingredients();intro();
requestAnimationFrame(()=>document.body.classList.add(sessionStorage.getItem('ramyu-intro')||reduced||page!=='home'?'ready':'pre'));
if(!$('#intro'))document.body.classList.add('ready');
