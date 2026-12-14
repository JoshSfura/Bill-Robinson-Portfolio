(function(){
var tg=document.getElementById('tg'),m=document.getElementById('menu');
if(tg)tg.addEventListener('click',function(){var o=m.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
document.querySelectorAll('.card,.prose,.sh').forEach(function(e){e.classList.add('rv')});
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)})}else{document.querySelectorAll('.rv').forEach(function(e){e.classList.add('in')})}
})();
