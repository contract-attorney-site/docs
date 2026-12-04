document.documentElement.classList.add('js');
(function(){
var c=document.getElementById('mnav'),lb=document.querySelector('label.mbtn');
var sc=document.createElement('div');sc.className='scrim';document.body.appendChild(sc);
var sy=0;function sync(){var o=!!(c&&c.checked),h=document.documentElement,was=h.classList.contains('lock');if(o&&!was&&!sy)sy=window.pageYOffset||h.scrollTop||0;if(lb)lb.setAttribute('aria-expanded',o?'true':'false');sc.classList.toggle('show',o);h.classList.toggle('lock',o);if(!o&&was&&sy){var s0=h.style.scrollBehavior;h.style.scrollBehavior='auto';window.scrollTo(0,sy);h.style.scrollBehavior=s0}if(!o)sy=0}
sc.addEventListener('click',function(){if(c){c.checked=false;sync()}});
window.addEventListener('resize',function(){if(c&&c.checked&&window.innerWidth>=900){c.checked=false;sync()}});
if(c&&lb){
 lb.addEventListener('click',function(){if(!document.documentElement.classList.contains('lock'))sy=window.pageYOffset||document.documentElement.scrollTop||0},true);
 c.addEventListener('change',sync);
 lb.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.checked=!c.checked;sync();}});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&c.checked){c.checked=false;sync();lb.focus({preventScroll:true});}});
 document.addEventListener('click',function(e){if(c.checked&&!e.target.closest('header')){c.checked=false;sync();}});
 document.querySelectorAll('header nav a').forEach(function(a){a.addEventListener('click',function(){c.checked=false;sync();});});
}
var nmb=document.querySelector('.nm-b'),nm=document.querySelector('.nm');
if(nmb&&window.matchMedia){var mq=window.matchMedia('(max-width:899px)');var fx=function(){if(mq.matches){nmb.tabIndex=-1;nmb.removeAttribute('aria-expanded');nmb.setAttribute('aria-disabled','true')}else{nmb.tabIndex=0;nmb.setAttribute('aria-expanded','false');nmb.removeAttribute('aria-disabled')}};fx();(mq.addEventListener?mq.addEventListener('change',fx):mq.addListener(fx))}
if(nmb&&nm){var cl=function(){nm.classList.remove('open');nmb.setAttribute('aria-expanded','false')};
 nmb.addEventListener('click',function(){var o=!nm.classList.contains('open');nm.classList.toggle('open',o);nmb.setAttribute('aria-expanded',o?'true':'false')});
 document.addEventListener('click',function(e){if(!e.target.closest('.nm'))cl()});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nm.classList.contains('open')){cl();nmb.focus({preventScroll:true})}});
 nm.addEventListener('focusout',function(e){if(!nm.contains(e.relatedTarget))cl()});}
var tt=document.createElement('a');tt.href='#main';tt.className='totop';tt.setAttribute('aria-label','العودة إلى الأعلى');
tt.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
document.body.appendChild(tt);
var foot=document.querySelector('footer');
var onsc=function(){var fv=foot?foot.getBoundingClientRect().top<window.innerHeight-40:false;
tt.classList.toggle('show',window.scrollY>3*window.innerHeight&&!fv)};
var rq1=0;window.addEventListener('scroll',function(){if(rq1)return;rq1=requestAnimationFrame(function(){rq1=0;onsc()})},{passive:true});onsc();
})();

(function(){
var bar=document.querySelector('.bar');
if(!bar)return;
var hero=document.querySelector('.hero-cta'),others=document.querySelectorAll('.closing,.pk'),foot=document.querySelector('footer');
function inView(t){var r=t.getBoundingClientRect();return r.top<window.innerHeight&&r.bottom>0}
function upd(){
 var h=false,vh=window.innerHeight;
 if(hero){h=hero.getBoundingClientRect().bottom>0}
 else if(window.scrollY<vh){h=true}
 for(var i=0;i<others.length;i++)if(inView(others[i]))h=true;
 if(foot&&foot.getBoundingClientRect().top<vh-40)h=true;
 bar.classList.toggle('hide',h);
 bar.setAttribute('aria-hidden',h?'true':'false');
 try{bar.inert=h}catch(e){}
 var tt=document.querySelector('.totop');
 if(tt)tt.classList.toggle('low',h);
}
var rq2=0;function rupd(){if(rq2)return;rq2=requestAnimationFrame(function(){rq2=0;upd()})}
window.addEventListener('scroll',rupd,{passive:true});window.addEventListener('resize',rupd);upd();
})();

(function(){
var cs=document.querySelectorAll('.chips a[href^="#"]');if(!cs.length)return;
function mark(h){for(var i=0;i<cs.length;i++){var on=cs[i].getAttribute('href')===h;cs[i].classList.toggle('on',on);if(on)cs[i].setAttribute('aria-current','true');else cs[i].removeAttribute('aria-current');}}
for(var i=0;i<cs.length;i++)cs[i].addEventListener('click',function(){mark(this.getAttribute('href'))});
if(location.hash)mark(location.hash);
})();
