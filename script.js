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