/* Constellation overview. Every link on the page is a star, grouped by section. Built from the page itself: one list to maintain. */
(function(){
var det=document.getElementById('ddr-map'),box=document.getElementById('map-box');if(!det||!box)return;
var groups=[].slice.call(document.querySelectorAll('.link-group'));
var owns=[].slice.call(document.querySelectorAll('.own-card'));
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var canvas=document.createElement('canvas');canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Constellation of all links, grouped by section. The sections are also listed below.');
var tip=document.createElement('div');tip.className='c-tip';tip.hidden=true;
var panel=document.createElement('div');panel.className='c-panel';panel.setAttribute('aria-live','polite');panel.innerHTML='<span class="c-hint">Hover or tap a star to see what it is.</span>';
box.appendChild(canvas);box.appendChild(tip);box.appendChild(panel);
var ctx=canvas.getContext('2d');
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
var clusters=[],stars=[],ownStars=[],W=0,H=0,dpr=1,running=false,hover=null,sel=null,t0=0;
groups.forEach(function(g,i){
 var c={id:g.id,label:g.dataset.short,stars:[],i:i,x:0,y:0,r:0};clusters.push(c);
 [].slice.call(g.querySelectorAll('.link-card')).forEach(function(card){
  var a=card.querySelector('h3 a');if(!a)return;
  var s={name:a.textContent.replace(/\s*[↗]\s*$/,'').trim(),href:a.getAttribute('href'),host:(card.querySelector('.host')||{}).textContent||'',text:(card.querySelector('p:last-child')||{}).textContent||'',pick:!!card.querySelector('.pick-tag'),isnew:!!card.querySelector('.new-tag'),c:c,ph:rnd()*6.28,sp:.2+rnd()*.5,am:2+rnd()*4,u:rnd(),v:rnd(),x:0,y:0,bx:0,by:0};
  c.stars.push(s);stars.push(s)})});
owns.forEach(function(o,i){var b=o.querySelector('a.btn');ownStars.push({name:o.dataset.title,href:b?b.getAttribute('href'):'#',host:'Our own project',text:(o.querySelector('p:not(.tag)')||{}).textContent||'',own:true,url:o.dataset.own,x:0,y:0,bx:0,by:0,ph:i*2,sp:.3,am:3})});
function layout(){
 var w=box.clientWidth;W=w;H=Math.round(w<600?w*1.25:Math.min(640,w*.62));dpr=Math.min(window.devicePixelRatio||1,2);
 canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
 var n=clusters.length,rx=W*(W<600?.4:.36),ry=H*.38,cx=W/2,cy=H/2;
 clusters.forEach(function(c,i){var a=-Math.PI/2+i*2*Math.PI/n;c.x=cx+rx*Math.cos(a);c.y=cy+ry*Math.sin(a);
  var k=c.stars.length;c.r=Math.min(Math.min(W,H)*(W<600?.1:.15),7+Math.sqrt(k)*(W<600?3.6:8));
  c.stars.forEach(function(s,j){var ang=j*2.39996+c.i,rad=c.r*Math.sqrt((j+.5)/k)*(.85+.3*s.u);s.bx=c.x+rad*Math.cos(ang);s.by=c.y+rad*Math.sin(ang)});
  c.near=null});
 ownStars.forEach(function(o,i){var a=-Math.PI/2+i*2*Math.PI/ownStars.length+.4,r=Math.min(W,H)*.09;o.bx=cx+r*Math.cos(a);o.by=cy+r*Math.sin(a)});
 // each star joins its two nearest neighbours in its own cluster
 stars.forEach(function(s){s.nb=[];var d=s.c.stars.filter(function(o){return o!==s}).map(function(o){return[(o.bx-s.bx)*(o.bx-s.bx)+(o.by-s.by)*(o.by-s.by),o]}).sort(function(p,q){return p[0]-q[0]}).slice(0,2);s.nb=d.map(function(p){return p[1]})});
 pos(0)}
function pos(t){stars.concat(ownStars).forEach(function(s){var m=reduce?0:1;s.x=s.bx+m*s.am*Math.cos(t*s.sp+s.ph);s.y=s.by+m*s.am*Math.sin(t*s.sp*1.3+s.ph)})}
function draw(ts){
 if(!running)return;var t=(ts-t0)/1000;pos(t);
 var g=ctx.createRadialGradient(W/2,H/2,10,W/2,H/2,Math.max(W,H)*.7);g.addColorStop(0,'#241b16');g.addColorStop(1,'#0e0b0a');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
 var hc=hover?hover.c:null;
 // lines between neighbouring clusters (the ring)
 ctx.lineWidth=.6;
 clusters.forEach(function(c,i){var d=clusters[(i+1)%clusters.length];ctx.strokeStyle='rgba(214,170,110,.13)';ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(d.x,d.y);ctx.stroke()});
 ownStars.forEach(function(o){clusters.forEach(function(c){var g=document.getElementById(c.id);if(g&&(g.dataset.ownLinks||'').split(' ').indexOf(o.url)>-1){ctx.strokeStyle='rgba(255,214,140,.5)';ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(o.x,o.y);ctx.lineTo(c.x,c.y);ctx.stroke();ctx.setLineDash([])}})});
 stars.forEach(function(s){var dim=hc&&s.c!==hc;ctx.strokeStyle=dim?'rgba(214,170,110,.05)':'rgba(214,170,110,.28)';s.nb.forEach(function(o){ctx.beginPath();ctx.moveTo(s.x,s.y);ctx.lineTo(o.x,o.y);ctx.stroke()})});
 stars.forEach(function(s){var dim=hc&&s.c!==hc,tw=reduce?1:.75+.25*Math.sin(t*s.sp*3+s.ph),r=(s.pick?3.2:s.isnew?2:2.6)*(s===hover||s===sel?1.8:1);
  ctx.globalAlpha=dim?.25:tw;ctx.fillStyle=s.isnew?'#9fc3d6':s.pick?'#ffe3a8':'#f2d9a8';
  if(s.pick||s===hover||s===sel){ctx.shadowColor='#ffd68c';ctx.shadowBlur=12}
  ctx.beginPath();ctx.arc(s.x,s.y,r,0,6.283);ctx.fill();ctx.shadowBlur=0;ctx.globalAlpha=1});
 ownStars.forEach(function(o){var r=6+(o===hover||o===sel?3:0);ctx.shadowColor='#ffd68c';ctx.shadowBlur=18;ctx.fillStyle='#fff1cf';ctx.beginPath();ctx.moveTo(o.x,o.y-r*1.5);ctx.lineTo(o.x+r,o.y);ctx.lineTo(o.x,o.y+r*1.5);ctx.lineTo(o.x-r,o.y);ctx.closePath();ctx.fill();ctx.shadowBlur=0});
 ctx.font=(W<600?'13px':'16px')+' EB,Georgia,serif';ctx.textAlign='center';
 clusters.forEach(function(c){var dim=hc&&c!==hc;ctx.fillStyle=dim?'rgba(240,225,200,.35)':'rgba(255,240,215,.92)';var up=c.y<H/2;ctx.fillText(c.label+' · '+c.stars.length,c.x,c.y+(up?-c.r-10:c.r+20))});
 if(!reduce)requestAnimationFrame(draw)}
function start(){if(running)return;running=true;layout();t0=performance.now();requestAnimationFrame(function f(ts){draw(ts)});if(reduce)requestAnimationFrame(draw)}
function stop(){running=false}
function find(x,y){var best=null,bd=(W<600?22:15)*(W<600?22:15);stars.concat(ownStars).forEach(function(s){var d=(s.x-x)*(s.x-x)+(s.y-y)*(s.y-y);if(d<bd){bd=d;best=s}});return best}
function pt(e){var r=canvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
canvas.addEventListener('pointermove',function(e){var p=pt(e),s=find(p[0],p[1]);hover=s;canvas.style.cursor=s?'pointer':'default';
 if(s){tip.textContent=s.name;tip.style.left=Math.min(W-10,Math.max(10,p[0]))+'px';tip.style.top=(p[1]-14)+'px';tip.hidden=false}else tip.hidden=true;if(reduce)draw(performance.now())});
canvas.addEventListener('pointerleave',function(){hover=null;tip.hidden=true});
canvas.addEventListener('click',function(e){var p=pt(e),s=find(p[0],p[1]);
 if(!s){var hit=null;clusters.forEach(function(c){if((p[0]-c.x)*(p[0]-c.x)+(p[1]-c.y)*(p[1]-c.y)<c.r*c.r)hit=c});if(hit){var g=document.getElementById(hit.id);if(g)g.scrollIntoView()}return}
 sel=s;hover=s;panel.innerHTML='';var h=document.createElement('p');h.className='c-name';h.textContent=s.name;panel.appendChild(h);
 var m=document.createElement('p');m.className='c-meta';m.textContent=(s.own?'Our own project':s.c.label)+(s.host?' · '+s.host:'');panel.appendChild(m);
 if(s.text){var d=document.createElement('p');d.className='c-text';d.textContent=s.text;panel.appendChild(d)}
 var a=document.createElement('a');a.className='c-open';a.href=s.href;if(!s.own){a.target='_blank';a.rel='noopener'}a.textContent='Open ↗';panel.appendChild(a);
 if(reduce)draw(performance.now())});
det.addEventListener('toggle',function(){if(det.open)start();else stop()});
window.addEventListener('resize',function(){if(running)layout()});
})();
