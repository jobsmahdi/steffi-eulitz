(function(){
var b=document.querySelector('.mb'),n=document.getElementById('nav');
if(!b||!n)return;
var t=b.querySelector('.mt');
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');if(t)t.textContent=o?'Schließen':'Menü'}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
window.addEventListener('resize',function(){if(window.innerWidth>980)set(false)});
})();
