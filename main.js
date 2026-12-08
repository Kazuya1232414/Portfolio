/* ===== EDIT HERE: replace src paths with your own video files. Add entries to add projects. ===== */
var CATS=[
{id:'ugc',name:'AI UGC',n:'01',desc:'Realistic AI-generated UGC, talking-head content, product demos and testimonial-style ads.'},
{id:'anim',name:'AI Animation',n:'02',desc:'Creative AI animation, cinematic sequences, character animation and imaginative visual storytelling.'},
{id:'song',name:'AI Song Animation',n:'03',desc:'Music-driven animation, rhythm-based storytelling, character movement and creative song visuals.'},
{id:'clay',name:'AI Claymation',n:'04',desc:'Claymation-inspired AI visuals with a tactile, handmade look and playful character storytelling.'},
{id:'vsl',name:'AI VSL',n:'05',desc:'AI-powered video sales letters: story-led, persuasive videos made to hold attention and drive action.'}
];
var PROJECTS=[
{c:'ugc',t:'UGC Project 01',d:'Direct-to-camera talking head in a bright home kitchen, with bold word-by-word captions.',src:'assets/videos/UGC 1.mp4'},
{c:'ugc',t:'UGC Project 02',d:'Selfie-style car video with natural delivery and highlighted keyword captions.',src:'assets/videos/UGC 2.mp4'},
{c:'ugc',t:'UGC Project 03',d:'Opens on a 3D artery visual, then cuts to a presenter in a rustic workshop.',src:'assets/videos/UGC 3.mp4'},
{c:'ugc',t:'UGC Project 04',d:'Short cinematic testimonial with a moody night scene and a hopeful handshake finish.',src:'assets/videos/UGC 4.mp4'},
{c:'ugc',t:'UGC Project 05',d:'Expert-style talking head in a herbal apothecary, with b-roll inserts and bold captions.',src:'assets/videos/UGC 5.mp4'},
{c:'ugc',t:'UGC Project 06',d:'Outdoor talking head in work gear, showing the product bottle straight to camera.',src:'assets/videos/UGC 6.mp4'},
{c:'ugc',t:'UGC Project 07',d:'Everyday crowd scene into a glowing 3D body graphic that explains the idea.',src:'assets/videos/UGC 7.mp4'},
{c:'ugc',t:'UGC Project 08',d:'Day-in-the-life style: laptop work, coffee in the kitchen and kinetic captions.',src:'assets/videos/UGC 8.mp4'},
{c:'anim',t:'Animation Project 01',d:'Blueprint-style 3D explainer with a seated character, floating molecules and captions.',src:'assets/videos/AI ANIM 1.mp4'},
{c:'anim',t:'Animation Project 02',d:'Glossy abstract visuals flowing into a living-room character story.',src:'assets/videos/AI ANIM 2.mp4'},
{c:'anim',t:'Animation Project 03',d:'Stylized 3D cat character, from driving to a sit-down chat, with expressive acting.',src:'assets/videos/AI ANIM 3.mp4'},
{c:'anim',t:'Animation Project 04',d:'Stylized 3D story of a tired workshop worker finding a brighter day.',src:'assets/videos/AI ANIM 4.mp4'},
{c:'song',t:'Song Animation 01',d:'Warm 3D family scene in a kitchen, with rhythmic captions highlighting key words.',src:'assets/videos/AI SONG 1.mp4'},
{c:'song',t:'Song Animation 02',d:'Stylized 3D character scenes, from a workshop tape measure to a quiet night-time bedroom.',src:'assets/videos/AI SONG 2.mp4'},
{c:'song',t:'Song Animation 03',d:'Friendly 3D shop-assistant character in a supplement store, with close-up visual inserts.',src:'assets/videos/AI SONG 3.mp4'},
{c:'clay',t:'Claymation Project 01',d:'Handmade-style clay look: a warm kitchen chat that opens into a neighborhood walk.',src:'assets/videos/Claymation 1.mp4'},
{c:'clay',t:'Claymation Project 02',d:'Cozy clay-style bedroom scene with a sleeping character and playful icon effects.',src:'assets/videos/Claymation 2.mp4'},
{c:'vsl',t:'VSL Project 01',d:'Long-form VSL: calm, direct-to-camera presenter in a car, with emphasis captions.',src:'assets/videos/VSL 1.mp4'},
{c:'vsl',t:'VSL Project 02',d:'Lab-coat presenter in a bright kitchen, with a hands-on food demo and clear captions.',src:'assets/videos/VSL 2.mp4'},
{c:'vsl',t:'VSL Project 03',d:'Pharmacy-set presenter in a white coat, with product and food overlays.',src:'assets/videos/VSL 3.mp4'},
{c:'vsl',t:'VSL Project 04',d:'Glowing anatomy visuals and everyday home scenes supporting a story-led pitch.',src:'assets/videos/VSL 4.mp4'},
{c:'vsl',t:'VSL Project 05',d:'Friendly talking-head presenter with an on-screen science diagram and clean captions.',src:'assets/videos/VSL 5.mp4'}
];
var MORE=[
{t:'Spanish AI UGC',d:'Spanish-language talking head in a rustic herbal shop, with product inserts and captions.',tag:'Other style',src:'assets/videos/MORE 1.mp4'},
{t:'Spanish AI Animation',d:'Spanish-language explainer mixing an AI presenter with futuristic HUD and organ graphics.',tag:'Experiment',src:'assets/videos/MORE 2.mp4'},
{t:'Spanish AI Animation',d:'Spanish-language 3D story with quirky fruit-headed characters and a before-to-after arc.',tag:'Experiment',src:'assets/videos/MORE 3.mp4'}
];
/* ========================================================================================== */
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function card(p,tag,i){return '<article class="card rv"><button class="tile" data-src="'+esc(p.src)+'" data-title="'+esc(p.t)+'"'+''+' aria-label="Play '+esc(p.t)+'"><video muted loop playsinline preload="none" data-src="'+esc(p.src)+'"></video><span class="ph">VIDEO COMING SOON<br>'+esc(p.src)+'</span><span class="play"></span></button><h4>'+esc(p.t)+'</h4><p>'+esc(p.d)+'</p><span class="lab">'+esc(tag)+' · '+String(i+1).padStart(2,'0')+'</span></article>'}
var cur='ugc';
function renderWorks(){
  var c=CATS.filter(function(x){return x.id===cur})[0];
  $('#cat').innerHTML='<div><span class="lab"><b>'+c.n+'</b>Category</span><h3>'+esc(c.name)+'</h3><div class="bar"></div><p>'+esc(c.desc)+'</p></div><span></span>';
  $('#grid').innerHTML=PROJECTS.filter(function(p){return p.c===cur}).map(function(p,i){return card(p,c.name,i)}).join('');
  $$('.tab').forEach(function(t){t.setAttribute('aria-selected',t.dataset.id===cur)});
  $('#grid').scrollLeft=0;hook($('#grid'));
}
$('#tabs').innerHTML=CATS.map(function(c){return '<button class="tab" role="tab" data-id="'+c.id+'">'+c.n+' '+esc(c.name)+'</button>'}).join('');
$('#tabs').addEventListener('click',function(e){var t=e.target.closest('.tab');if(!t)return;cur=t.dataset.id;history.replaceState(null,'','#works');renderWorks()});
$('#moregrid').innerHTML=MORE.map(function(p,i){return card(p,p.tag,i)}).join('');
/* media: lazy-load, hover preview, fallback */
var vio=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var v=e.target;vio.unobserve(v);v.src=v.dataset.src;v.addEventListener('loadeddata',function(){v.parentNode.classList.add('ok');if(v._vis)v.play().catch(function(){})});v.addEventListener('error',function(){v.parentNode.classList.remove('ok')});v.load()})},{rootMargin:'200px'});
var pio=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting){v._vis=1;if(v.src)v.play().catch(function(){})}else{v._vis=0;v.pause()}})},{threshold:.5});
function hook(r){$$('video[data-src]',r).forEach(function(v){vio.observe(v)});$$('.rv:not(.in)',r).forEach(function(el){if(el.classList.contains('card'))el.style.setProperty('--d',([].indexOf.call(el.parentNode.children,el)%4)*100+'ms');rio.observe(el)});
 $$('video[data-src]',r).forEach(function(v){pio.observe(v)})}
var rio=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}})},{threshold:0,rootMargin:'0px 0px -8% 0px'}):{observe:function(el){el.classList.add('in')},unobserve:function(){}};
/* lightbox */
var lb=$('#lb'),last;
document.addEventListener('click',function(e){var t=e.target.closest('.tile[data-src],.tile[data-open]');if(!t)return;last=t;
 var src=t.dataset.src||$('video',t).dataset.src,title=t.dataset.title||'Featured reel';
 $('#lbv').innerHTML='<video controls autoplay playsinline src="'+esc(src)+'"></video><div class="ph" style="z-index:-1">VIDEO COMING SOON<br>'+esc(src)+'</div>';
 $('#lbt').textContent=title;lb.classList.add('open');document.body.style.overflow='hidden';$('#lbx').focus()});
function closeLb(){lb.classList.remove('open');$('#lbv').innerHTML='';document.body.style.overflow='';if(last)last.focus()}
$('#lbx').onclick=closeLb;lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(lb.classList.contains('open'))closeLb();else closeMenu()}});
/* nav */
var links=$('#links'),mb=$('#menu');
function closeMenu(){links.classList.remove('open');mb.setAttribute('aria-expanded','false');mb.textContent='MENU'}
mb.onclick=function(){var o=links.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'CLOSE':'MENU'};
links.addEventListener('click',function(e){if(e.target.tagName==='A')closeMenu()});
var hd=$('#hd');addEventListener('scroll',function(){hd.classList.toggle('s',scrollY>40);
 var r=$('.reel');if(r&&scrollY<innerHeight&&!matchMedia('(prefers-reduced-motion:reduce)').matches)r.style.transform='translateY('+(scrollY*-.06)+'px)'},{passive:true});
var sio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)$$('.links a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(function(s){sio.observe(s)});
/* reveal list items one by one */
$$('.idx,.exp,.work,.facts,#tools .top+div').forEach(function(c){c.classList.remove('rv');[].forEach.call(c.children,function(k,i){k.classList.add('rv');k.style.setProperty('--d',(i*100)+'ms')})});
/* carousel controls */
$$('.ctl').forEach(function(c){var g=document.getElementById(c.dataset.for),b=c.querySelectorAll('button'),l=c.querySelector('.lab');
 function step(){var f=g.children[0];return f?f.offsetWidth+(parseFloat(getComputedStyle(g).columnGap)||0):300}
 function u(){var n=g.children.length;if(!n)return;var i=Math.min(n,Math.round(g.scrollLeft/step())+1);l.textContent=String(i).padStart(2,'0')+' / '+String(n).padStart(2,'0');b[0].disabled=g.scrollLeft<4;b[1].disabled=g.scrollLeft+g.clientWidth>=g.scrollWidth-4}
 b[0].onclick=function(){g.scrollBy({left:-step(),behavior:'smooth'})};b[1].onclick=function(){g.scrollBy({left:step(),behavior:'smooth'})};
 g.addEventListener('scroll',u,{passive:true});g.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();b[1].click()}if(e.key==='ArrowLeft'){e.preventDefault();b[0].click()}});
 addEventListener('resize',u);new MutationObserver(u).observe(g,{childList:true});u()});
renderWorks();hook(document);

/* cv panel */
var cv=$('#cv'),cvlast;
function openCv(){cvlast=document.activeElement;cv.classList.add('open');document.body.style.overflow='hidden';cv.scrollTop=0;$('#cvx').focus()}
function closeCv(){cv.classList.remove('open');document.body.style.overflow='';if(cvlast)cvlast.focus()}
$('#cvbtn').onclick=openCv;$('#cvx').onclick=closeCv;
cv.addEventListener('click',function(e){if(e.target===cv||e.target.classList.contains('cvwrap'))closeCv()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&cv.classList.contains('open'))closeCv()});

addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
