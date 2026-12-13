(function(){
if(!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var root=document.documentElement,N=13,INT="a,button,summary,.btn,[role=button]";
var css=document.createElement("style");
css.textContent="html.hc a,html.hc button,html.hc summary,html.hc .btn{cursor:none!important}"+
"#bub{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998}"+
"#hand{position:fixed;left:0;top:0;width:24px;height:39px;pointer-events:none;z-index:9999;opacity:0;transition:opacity .15s}"+
"#hand.on{opacity:1}#hand svg{width:24px;height:39px;overflow:visible;transform-origin:60% 100%;transition:transform .3s cubic-bezier(.3,1.9,.5,1)}"+
"#hand.dn svg{transform:translateY(4px) rotate(-3deg) scale(.96);transition:transform .06s ease-in}"+
"#hand .h{fill:#fff;stroke:#111;stroke-width:10.5;stroke-linejoin:round;stroke-linecap:round}"+
"#hand .d{fill:none;stroke:#111;stroke-width:8;stroke-linecap:round}"+
"#hand .r{fill:none;stroke:#111;stroke-width:9.5;stroke-linecap:round;opacity:0;transform-box:fill-box;transform-origin:center}"+
"#hand.rip .r{animation:hring .7s ease-out both}#hand.rip .r2{animation-delay:.07s}#hand.rip .r3{animation-delay:.14s}"+
"@keyframes hring{0%{opacity:0;transform:scale(.45)}25%{opacity:1}100%{opacity:0;transform:scale(1.12)}}";
root.appendChild(css);
var cv=document.createElement("canvas");cv.id="bub";root.appendChild(cv);
var cx=cv.getContext("2d"),dpr=Math.min(devicePixelRatio||1,2),W,H;
function size(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cx.setTransform(dpr,0,0,dpr,0,0)}
size();addEventListener("resize",size);
var hand=document.createElement("div");hand.id="hand";
hand.innerHTML='<svg viewBox="55 6 150 242"><path class="h" d="M104,76 A12,12 0 0 1 128,76 L128,130 Q128,116 141,116 Q153,116 153,129 Q153,122 163,122 Q173,122 173,134 Q173,128 183,128 Q193,128 193,142 L193,196 Q193,212 177,214 L122,214 Q112,214 106,204 L84,172 Q72,152 77,141 Q85,128 96,139 L104,158 Z"/><path class="d" d="M153,130 Q155,148 151,162 M173,135 Q175,150 171,166 M128,150 Q140,148 148,160"/><rect class="h" x="108" y="222" width="88" height="24" rx="5"/><circle class="r r1" cx="116" cy="64" r="11" stroke-dasharray="42.9 26.3" stroke-dashoffset="-30.4"/><circle class="r r1" cx="116" cy="64" r="27" stroke-dasharray="105.2 64.5" stroke-dashoffset="-74.6"/><circle class="r r2" cx="116" cy="64" r="43" stroke-dasharray="167.5 102.7" stroke-dashoffset="-118.9"/><circle class="r r3" cx="116" cy="64" r="59" stroke-dasharray="229.8 140.9" stroke-dashoffset="-163.1"/></svg>';
root.appendChild(hand);
var mx=-99,my=-99,seen=false,over=false,pts=[],i,sp=0,idle=0,vis=1,col=[85,85,85],tcol=col,tick=0;
for(i=0;i<N;i++)pts.push({x:-99,y:-99});
addEventListener("mousemove",function(e){
 if(!seen){seen=true;for(i=0;i<N;i++){pts[i].x=e.clientX;pts[i].y=e.clientY}}
 mx=e.clientX;my=e.clientY;
 over=!!(e.target.closest&&e.target.closest(INT));
 root.classList.toggle("hc",true);
 hand.classList.toggle("on",over);
 hand.style.transform="translate("+(mx-9.8)+"px,"+(my-9)+"px)";
});
document.addEventListener("mouseleave",function(){seen=false;hand.classList.remove("on");mx=my=-99});
addEventListener("mousedown",function(){if(!over)return;hand.classList.add("dn");hand.classList.remove("rip");void hand.offsetWidth;hand.classList.add("rip")});
addEventListener("mouseup",function(){hand.classList.remove("dn")});
function bgAt(x,y){
 var el=document.elementFromPoint(x,y);
 while(el){var c=getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
  if(c&&(c.length<4||+c[3]>.05))return c.map(Number);el=el.parentElement}
 return[244,245,241];
}
function pick(b){
 var L=(.2126*b[0]+.7152*b[1]+.0722*b[2])/255;
 return L<.4?[255,255,255]:[85,85,85];
}
var px=-99,py=-99;
function frame(){
 requestAnimationFrame(frame);
 var d=Math.hypot(mx-px,my-py);px=mx;py=my;
 sp+=(d-sp)*.1;
 idle+=((d>.5?1:0)-idle)*.06;
 vis+=((over?0:1)-vis)*.18;
 if(tick++%6===0&&mx>0)tcol=pick(bgAt(mx,my));
 for(i=0;i<3;i++)col[i]+=(tcol[i]-col[i])*.06;
 cx.clearRect(0,0,W,H);
 if(!seen)return;
 var s=Math.min(sp/18,1),rMax=1+s*7.5,a=vis*Math.min(1,idle*1.4);
 if(a<.01)return;
 var c=col.map(Math.round).join(",");
 for(i=0;i<N;i++){
  var lead=i?pts[i-1]:{x:mx,y:my},k=Math.max(.035,.13-i*.008);
  pts[i].x+=(lead.x-pts[i].x)*k;pts[i].y+=(lead.y-pts[i].y)*k;
 }
 for(i=N-1;i>=0;i--){
  var f=1-i/N,r=Math.max(.6,rMax*Math.pow(f,1.3)),al=a*(.25+.75*f);
  cx.beginPath();cx.arc(pts[i].x+7,pts[i].y+9,r,0,6.2832);
  
  cx.lineWidth=1.2;cx.strokeStyle="rgba("+c+","+(al*.6)+")";cx.stroke();
 }
}
frame();
})();
