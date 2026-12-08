document.getElementById('f').addEventListener('submit',function(ev){ev.preventDefault();var d=new FormData(ev.target);
var body='Nom : '+d.get('n')+'\nE-mail : '+d.get('e')+'\n\n'+d.get('m');
location.href='mailto:frizinde@gmail.com?subject='+encodeURIComponent('Message depuis votre portfolio')+'&body='+encodeURIComponent(body);});
(function(){
var links=[].slice.call(document.querySelectorAll('.nav nav a'));
var heads=[].slice.call(document.querySelectorAll('section h2'));
if(!('IntersectionObserver' in window)){heads.forEach(function(h){h.classList.add('in')});return;}
var ho=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');ho.unobserve(e.target);}});},{threshold:.6});
heads.forEach(function(h){ho.observe(h);});
var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id);});}});},{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(function(s){so.observe(s);});
})();
(function(){
var root=document.documentElement,btn=document.getElementById('theme');
function saved(){try{return localStorage.getItem('theme');}catch(e){return null;}}
function apply(t){root.setAttribute('data-theme',t);btn.setAttribute('aria-pressed',String(t==='dark'));btn.setAttribute('aria-label',t==='dark'?'Passer au mode clair':'Passer au mode sombre');}
apply(saved()||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
btn.addEventListener('click',function(){var t=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(t);try{localStorage.setItem('theme',t);}catch(e){}});
var r=document.querySelector('.role');
if(r&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
var full=r.textContent,i=0;r.setAttribute('aria-label',full);r.textContent='';r.classList.add('typing');
setTimeout(function t(){i++;r.textContent=full.slice(0,i);if(i<full.length){setTimeout(t,45);}else{r.classList.remove('typing');}},350);
}
})();