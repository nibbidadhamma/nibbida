/* Constellation overview. Every link on the page is a star, grouped by section. Built from the page itself: one list to maintain. */
(function(){
var det=document.getElementById('ddr-map'),box=document.getElementById('map-box');if(!det||!box)return;
var groups=[].slice.call(document.querySelectorAll('.link-group'));
var owns=[].slice.call(document.querySelectorAll('.own-card'));
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Constellation of all links, grouped by section. The sections are also listed below.');
var tip=document.createElement('div');tip.className='c-tip';tip.hidden=true;
var panel=document.createElement('div');panel.className='c-panel';panel.setAttribute('aria-live','polite');panel.innerHTML='<span class="c-hint">Tap a cluster to zoom in. Its links are then listed here.</span>';
box.appendChild(canvas);box.appendChild(tip);box.appendChild(panel);
var ctx=canvas.getContext('2d');
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var clusters=[],stars=[],ownStars=[],W=0,H=0,dpr=1,running=false,hover=null,sel=null,focus=null,t0=0,V={s:1,tx:0,ty:0},T={s:1,tx:0,ty:0};
groups.forEach(function(g,i){
 var c={id:g.id,label:g.dataset.short,stars:[],i:i,x:0,y:0,r:0};clusters.push(c);
 [].slice.call(g.querySelectorAll('.link-card')).forEach(function(card){
  var a=card.querySelector('h3 a');if(!a)return;
  var s={name:a.textContent.replace(/\s*[↗]\s*$/,'').trim(),href:a.getAttribute('href'),host:(card.querySelector('.host')||{}).textContent||'',text:(card.querySelector('p:last-child')||{}).textContent||'',pick:!!card.querySelector('.pick-tag'),isnew:!!card.querySelector('.new-tag'),c:c,ph:rnd()*6.28,sp:.04+rnd()*.06,am:1+rnd()*1.4,u:rnd(),v:rnd(),x:0,y:0,bx:0,by:0};
  c.stars.push(s);stars.push(s)})});
owns.forEach(function(o,i){var b=o.querySelector('a.btn');ownStars.push({name:o.dataset.title,href:b?b.getAttribute('href'):'#',host:'Our own project',text:(o.querySelector('p:not(.tag)')||{}).textContent||'',own:true,url:o.dataset.own,x:0,y:0,bx:0,by:0,ph:i*2,sp:.05,am:1.5})});
function layout(){
 var w=box.clientWidth;W=w;H=Math.round(w<600?w*1.25:Math.min(640,w*.62));dpr=Math.min(window.devicePixelRatio||1,2);
 canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
 var n=clusters.length,rx=W*(W<600?.4:.36),ry=H*.38,cx=W/2,cy=H/2;
 clusters.forEach(function(c,i){var a=-Math.PI/2+i*2*Math.PI/n;c.x=cx+rx*Math.cos(a);c.y=cy+ry*Math.sin(a);c.bx=c.x;c.by=c.y;
  var k=c.stars.length;c.r=Math.min(Math.min(W,H)*(W<600?.1:.15),7+Math.sqrt(k)*(W<600?3.6:8));
  c.stars.forEach(function(s,j){var ang=j*2.39996+c.i,rad=c.r*Math.sqrt((j+.5)/k)*(.85+.3*s.u);s.bx=c.x+rad*Math.cos(ang);s.by=c.y+rad*Math.sin(ang)})});
 ownStars.forEach(function(o,i){var a=-Math.PI/2+i*2*Math.PI/ownStars.length+.4,r=Math.min(W,H)*.09;o.bx=cx+r*Math.cos(a);o.by=cy+r*Math.sin(a)});
 stars.forEach(function(s){var d=s.c.stars.filter(function(o){return o!==s}).map(function(o){return[(o.bx-s.bx)*(o.bx-s.bx)+(o.by-s.by)*(o.by-s.by),o]}).sort(function(p,q){return p[0]-q[0]}).slice(0,2);s.nb=d.map(function(p){return p[1]})});
 setTarget();V.s=T.s;V.tx=T.tx;V.ty=T.ty;pos(0)}
function setTarget(){if(!focus){T={s:1,tx:0,ty:0};return}var s=Math.min(4.5,Math.min(W,H)*.4/focus.r);T={s:s,tx:W/2-focus.x*s,ty:H/2-focus.y*s}}
function P(o){return[o.bx*V.s+V.tx+(o.dx||0),o.by*V.s+V.ty+(o.dy||0)]}
function pos(t){stars.concat(ownStars).forEach(function(s){var m=reduce?0:1;s.dx=m*s.am*Math.cos(t*s.sp+s.ph);s.dy=m*s.am*Math.sin(t*s.sp*1.3+s.ph)})}
function draw(ts){
 if(!running)return;var t=(ts-t0)/1000;pos(t);
 var k=reduce?1:.1;V.s+=(T.s-V.s)*k;V.tx+=(T.tx-V.tx)*k;V.ty+=(T.ty-V.ty)*k;
 var g=ctx.createRadialGradient(W/2,H/2,10,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'#241b16');g.addColorStop(1,'#0e0b0a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 var hc=focus||(hover?hover.c:null);
 ctx.lineWidth=.6;ctx.strokeStyle='rgba(214,170,110,.13)';
 clusters.forEach(function(c,i){var d=clusters[(i+1)%clusters.length],a=P(c),b=P(d);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()});
 ownStars.forEach(function(o){clusters.forEach(function(c){var gg=document.getElementById(c.id);if(gg&&(gg.dataset.ownLinks||'').split(' ').indexOf(o.url)>-1){var a=P(o),b=P(c);ctx.strokeStyle='rgba(255,214,140,.5)';ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();ctx.setLineDash([])}})});
 stars.forEach(function(s){var dim=hc&&s.c!==hc,a=P(s);ctx.strokeStyle=dim?'rgba(214,170,110,.05)':'rgba(214,170,110,.28)';s.nb.forEach(function(o){var b=P(o);ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke()})});
 // dimmed clusters first, then the focused one on top, then the selected star on top of that
 var order=stars.slice().sort(function(a,b){return((a.c===hc)-(b.c===hc))||((a===sel)-(b===sel))});
 var zs=Math.min(V.s,2.6);
 order.forEach(function(s){var dim=hc&&s.c!==hc,tw=reduce?1:.88+.12*Math.sin(t*s.sp*4+s.ph),a=P(s),isSel=s===sel,r=(s.pick?3.2:s.isnew?2:2.6)*(.6+.4*zs)*(isSel?2.2:s===hover?1.6:1);
  ctx.globalAlpha=dim?.2:isSel?1:tw;ctx.fillStyle=isSel?'#ffffff':s.isnew?'#9fc3d6':s.pick?'#ffe3a8':'#f2d9a8';
  if(!dim&&(s.pick||s===hover||isSel)){ctx.shadowColor='#ffd68c';ctx.shadowBlur=isSel?22:12}
  ctx.beginPath();ctx.arc(a[0],a[1],r,0,6.283);ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1;
  if(isSel){ctx.strokeStyle='#ffd68c';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(a[0],a[1],r+6,0,6.283);ctx.stroke();ctx.lineWidth=.6}});
 ownStars.forEach(function(o){var a=P(o),r=6+(o===sel?3:0);ctx.globalAlpha=hc?.5:1;ctx.shadowColor='#ffd68c';ctx.shadowBlur=18;ctx.fillStyle='#fff1cf';ctx.beginPath();ctx.moveTo(a[0],a[1]-r*1.5);ctx.lineTo(a[0]+r,a[1]);ctx.lineTo(a[0],a[1]+r*1.5);ctx.lineTo(a[0]-r,a[1]);ctx.closePath();ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1});
 ctx.font=(W<600?'14px':'16px')+' EB,Georgia,serif';ctx.textAlign='center';
 clusters.forEach(function(c){if(focus)return;var dim=hc&&c!==hc,a=P(c),rr=c.r*V.s;ctx.fillStyle=dim?'rgba(240,225,200,.35)':'rgba(255,240,215,.92)';var up=c.y<H/2&&!focus;ctx.fillText(c.label+' · '+c.stars.length,a[0],focus?Math.max(18,a[1]-rr-14):a[1]+(up?-rr-10:rr+20))});
 if(V.s>1.9){var fs=W<600?12:14;ctx.font=fs+'px EB,Georgia,serif';ctx.textAlign='left';var placed=[],cand=stars.filter(function(q){return !hc||q.c===hc}).sort(function(a,b){return((b===sel)-(a===sel))||((b.pick?1:0)-(a.pick?1:0))});
  cand.forEach(function(q){var a=P(q),b0=[a[0],a[1]];if(b0[0]<-20||b0[0]>W+20||b0[1]<-10||b0[1]>H+10)return;var txt=q.name.length>26?q.name.slice(0,25)+'…':q.name,w=ctx.measureText(txt).width;var dx=(b0[0]+w+14>W)?-9-w:9,x=a[0]+dx,y=a[1]+4,xb=b0[0]+dx,yb=b0[1]+4;var R={l:xb-2,r:xb+w+2,t:yb-fs,b:yb+4};
   if(q!==sel&&placed.some(function(o){return !(R.r<o.l||R.l>o.r||R.b<o.t||R.t>o.b)}))return;placed.push(R);
   ctx.globalAlpha=q===sel?1:.92;ctx.fillStyle=q===sel?'#ffffff':'#f2e6d0';ctx.strokeStyle='rgba(14,11,10,.85)';ctx.lineWidth=3;ctx.strokeText(txt,x,y);ctx.fillText(txt,x,y);ctx.globalAlpha=1;ctx.lineWidth=.6});
  ctx.textAlign='center'}
 if(V.s<=1.9&&sel&&focus&&sel.c===focus){var a=P(sel),txt=sel.name,w=ctx.measureText(txt).width+16,x=Math.min(W-w/2-4,Math.max(w/2+4,a[0])),y=a[1]>H*.5?a[1]-22:a[1]+34;ctx.fillStyle='rgba(255,241,207,.96)';ctx.fillRect(x-w/2,y-16,w,24);ctx.fillStyle='#241b16';ctx.fillText(txt,x,y+1)}
 if(!reduce)requestAnimationFrame(draw)}
function start(){if(running)return;running=true;layout();showPanel();t0=performance.now();requestAnimationFrame(draw)}
function stop(){running=false}
function redraw(){if(reduce&&running)draw(performance.now())}
function find(x,y,only){var best=null,rad=W<600?24:15,bd=rad*rad;(only?only.stars:stars.concat(ownStars)).forEach(function(s){var a=P(s),d=(a[0]-x)*(a[0]-x)+(a[1]-y)*(a[1]-y);if(d<bd){bd=d;best=s}});return best}
function pt(e){var r=canvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function clusterAt(x,y){var hit=null,bd=1e9;clusters.forEach(function(c){var a=P(c),d=Math.sqrt((a[0]-x)*(a[0]-x)+(a[1]-y)*(a[1]-y)),lim=Math.max(c.r*V.s,28)+12;if(d<lim&&d<bd){bd=d;hit=c}});return hit}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function select(s){sel=s;if(focus&&!s.own){T.tx=W/2-s.bx*T.s;T.ty=H/2-s.by*T.s}showPanel();redraw()}
function setFocus(c){focus=c;canvas.style.touchAction=c?'none':'pan-y';if(!c)sel=null;setTarget();if(!c)showPanel();else showPanel();redraw()}
function showPanel(){
 panel.innerHTML='';
 if(sel&&sel.own){var h=el('p','c-name',sel.name);panel.appendChild(h);panel.appendChild(el('p','c-meta','Our own project'));if(sel.text)panel.appendChild(el('p','c-text',sel.text));var a=el('a','c-open','Open ↗');a.href=sel.href;panel.appendChild(a);return}
 if(!focus){panel.appendChild(el('p','c-hint','Tap a cluster to zoom in, or choose a section:'));
  var lg=el('p','c-legend');lg.innerHTML='<span class="lg-pick">●</span> Start here &nbsp; <span class="lg-new">●</span> New &nbsp; <span class="lg-own">◆</span> Our projects';panel.appendChild(lg);
  var ul0=el('ul','c-list c-sections');clusters.forEach(function(c){var li=el('li');var b=el('button','',c.label+' · '+c.stars.length);b.type='button';b.addEventListener('click',function(){sel=null;setFocus(c)});li.appendChild(b);ul0.appendChild(li)});panel.appendChild(ul0);return}
 var top=el('div','c-top');top.appendChild(el('p','c-sec',focus.label+' · '+focus.stars.length+' links'));
 var z=el('button','c-zoomout','Zoom out');z.type='button';z.addEventListener('click',function(){setFocus(null)});top.appendChild(z);panel.appendChild(top);
 if(sel){var box2=el('div','c-sel');box2.appendChild(el('p','c-name',sel.name));box2.appendChild(el('p','c-meta',sel.host));if(sel.text)box2.appendChild(el('p','c-text',sel.text));var a2=el('a','c-open','Open ↗');a2.href=sel.href;a2.target='_blank';a2.rel='noopener';box2.appendChild(a2);panel.appendChild(box2)}
 else panel.appendChild(el('p','c-hint','Tap a star, or choose from the list.'));
 var ul=el('ul','c-list');
 focus.stars.forEach(function(s){if(s===sel)return;var li=el('li');var b=el('button','',s.name);b.type='button';b.addEventListener('click',function(){select(s)});li.appendChild(b);ul.appendChild(li)});
 panel.appendChild(ul)}
canvas.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var p=pt(e),s=find(p[0],p[1],focus);hover=s;canvas.style.cursor=(s||clusterAt(p[0],p[1]))?'pointer':'default';
 if(s){tip.textContent=s.name;tip.style.left=Math.min(W-10,Math.max(10,p[0]))+'px';tip.style.top=(p[1]-14)+'px';tip.hidden=false}else tip.hidden=true;redraw()});
canvas.addEventListener('pointerleave',function(){hover=null;tip.hidden=true;redraw()});
canvas.addEventListener('click',function(e){if(suppress)return;var p=pt(e);tip.hidden=true;
 var own=find(p[0],p[1],{stars:ownStars});if(own){select(own);return}
 if(focus){var s=find(p[0],p[1],focus);if(s){select(s);return}var c=clusterAt(p[0],p[1]);if(c&&c!==focus){sel=null;setFocus(c);return}setFocus(null);return}
 var c2=clusterAt(p[0],p[1]);if(c2){sel=null;setFocus(c2)}});

var ptrs={},moved=false,pinch0=0,suppress=false;
function zoomAt(px,py,f){var ns=Math.max(1,Math.min(9,T.s*f));f=ns/T.s;T.tx=px-(px-T.tx)*f;T.ty=py-(py-T.ty)*f;T.s=ns;V.s=T.s;V.tx=T.tx;V.ty=T.ty;canvas.style.touchAction=(focus||T.s>1.05)?'none':'pan-y';redraw()}
canvas.style.touchAction='pan-y';
canvas.addEventListener('pointerdown',function(e){var p=pt(e);ptrs[e.pointerId]={x:p[0],y:p[1]};moved=false;if(Object.keys(ptrs).length===2){var k=Object.keys(ptrs);pinch0=Math.hypot(ptrs[k[0]].x-ptrs[k[1]].x,ptrs[k[0]].y-ptrs[k[1]].y)}try{canvas.setPointerCapture(e.pointerId)}catch(x){}});
canvas.addEventListener('pointermove',function(e){var o=ptrs[e.pointerId];if(!o)return;var p=pt(e),k=Object.keys(ptrs);
 if(k.length===2){var a=ptrs[k[0]],b=ptrs[k[1]];if(e.pointerId==k[0]){a.x=p[0];a.y=p[1]}else{b.x=p[0];b.y=p[1]}var d=Math.hypot(a.x-b.x,a.y-b.y);if(pinch0>0){zoomAt((a.x+b.x)/2,(a.y+b.y)/2,d/pinch0)}pinch0=d;moved=true;return}
 var dx=p[0]-o.x,dy=p[1]-o.y;if(!moved&&Math.hypot(dx,dy)<7)return;
 if(focus||T.s>1.05){moved=true;T.tx+=dx;T.ty+=dy;V.tx=T.tx;V.ty=T.ty;o.x=p[0];o.y=p[1];redraw()}});
function up(e){delete ptrs[e.pointerId];pinch0=0;if(moved){suppress=true;setTimeout(function(){suppress=false},60)}}
canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up);
canvas.addEventListener('wheel',function(e){if(!(focus||T.s>1.05||e.ctrlKey||e.shiftKey))return;e.preventDefault();var p=pt(e);zoomAt(p[0],p[1],e.deltaY<0?1.25:.8)},{passive:false});
var ctl=el('div','c-ctl');[['+','Zoom in',1.5],['−','Zoom out',1/1.5]].forEach(function(d){var b=el('button','',d[0]);b.type='button';b.setAttribute('aria-label',d[1]);b.addEventListener('click',function(){zoomAt(W/2,H/2,d[2])});ctl.appendChild(b)});
var rs=el('button','c-reset','Reset');rs.type='button';rs.addEventListener('click',function(){setFocus(null);canvas.style.touchAction='pan-y'});ctl.appendChild(rs);box.insertBefore(ctl,panel);
det.addEventListener('toggle',function(){if(det.open)start();else stop()});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&running&&focus)setFocus(null)});
window.addEventListener('resize',function(){if(running)layout()});
})();
