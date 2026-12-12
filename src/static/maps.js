(function(){
var b=document.getElementById('mapbtn'),m=document.getElementById('map');
if(!b||!m)return;
b.hidden=false;
b.addEventListener('click',function(){
var f=document.createElement('iframe');
f.src='https://www.google.com/maps?q='+m.getAttribute('data-q')+'&hl='+m.getAttribute('data-lang')+'&z=16&output=embed';
f.title=m.getAttribute('data-title');
f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.setAttribute('allowfullscreen','');
m.innerHTML='';m.className='map on';m.appendChild(f);
});
})();
