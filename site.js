document.documentElement.classList.add('js');
(function(){
var c=document.getElementById('mnav'),lb=document.querySelector('label.mbtn');
function sync(){if(lb)lb.setAttribute('aria-expanded',c&&c.checked?'true':'false')}
if(c&&lb){
 c.addEventListener('change',sync);
 lb.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.checked=!c.checked;sync();}});
 document.addEventListener('click',function(e){if(c.checked&&!e.target.closest('header')){c.checked=false;sync();}});
 document.querySelectorAll('header nav a').forEach(function(a){a.addEventListener('click',function(){c.checked=false;sync();});});
}
var tt=document.createElement('a');tt.href='#main';tt.className='totop';tt.setAttribute('aria-label','العودة إلى الأعلى');
tt.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
document.body.appendChild(tt);
var onsc=function(){tt.classList.toggle('show',window.scrollY>600)};
window.addEventListener('scroll',onsc,{passive:true});onsc();
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var secs=document.querySelectorAll('main>section, main>.stats, main>.box, main>article');
secs.forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window&&!rm){
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}})},{threshold:0,rootMargin:'0px 0px -6% 0px'});
 secs.forEach(function(e){io.observe(e)});
}else{secs.forEach(function(e){e.classList.add('in')});}
var cnt=document.querySelectorAll('.stat b[data-n]');
if('IntersectionObserver' in window&&cnt.length&&!rm){
 var io2=new IntersectionObserver(function(es){es.forEach(function(en){
  if(!en.isIntersecting)return;var el=en.target;io2.unobserve(el);
  var n=+el.getAttribute('data-n'),pre=el.getAttribute('data-pre')||'',t0=null;
  var step=function(ts){if(!t0)t0=ts;var p=Math.min((ts-t0)/900,1);el.textContent=pre+Math.round(n*(p*(2-p)));if(p<1)requestAnimationFrame(step);};
  requestAnimationFrame(step);});},{threshold:.4});
 cnt.forEach(function(e){io2.observe(e)});
}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a&&window.goatcounter&&window.goatcounter.count){window.goatcounter.count({event:true,path:'wa-click'});}});
})();
