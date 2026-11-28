(function(){
var b=document.getElementById('mapbtn'),m=document.getElementById('map');
if(!b||!m)return;
b.hidden=false;
b.addEventListener('click',function(){
var f=document.createElement('iframe');
f.src='https://www.google.com/maps?q=Ostenhellweg+62,+44135+Dortmund&hl=de&z=16&output=embed';
f.title='Karte: Ostenhellweg 62, 44135 Dortmund';
f.loading='lazy';f.referrerPolicy='no-referrer-when-downgrade';f.setAttribute('allowfullscreen','');
m.innerHTML='';m.className='map on';m.appendChild(f);
});
})();
