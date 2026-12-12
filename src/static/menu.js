(function(){
var b=document.querySelector('.mb'),n=document.getElementById('nav');
if(!b||!n)return;
var t=b.querySelector('.mt'),o=b.getAttribute('data-open'),c=b.getAttribute('data-close');
function set(x){n.classList.toggle('open',x);b.setAttribute('aria-expanded',x?'true':'false');if(t)t.textContent=x?c:o}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
window.addEventListener('resize',function(){if(window.innerWidth>980)set(false)});
})();
