/* Builds the overview map from the sections already on the page, so there is only one list to maintain. */
(function(){
var box=document.getElementById('map-box');if(!box)return;
var NS='http://www.w3.org/2000/svg';
function el(n,a,t){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(t)e.textContent=t;return e}
var groups=[].slice.call(document.querySelectorAll('.link-group'));
var owns=[].slice.call(document.querySelectorAll('.own-card'));
var W=760,C=W/2,R=285,r2=105;
var svg=el('svg',{viewBox:'0 0 '+W+' '+W,role:'img','aria-label':'Map of the sections and our own projects'});
var cx={},cy={};
groups.forEach(function(g,i){var a=-Math.PI/2+i*2*Math.PI/groups.length;cx[g.id]=C+R*Math.cos(a);cy[g.id]=C+R*Math.sin(a)});
var ownPos={};
owns.forEach(function(o,i){var a=-Math.PI/2+i*2*Math.PI/owns.length+0.5;ownPos[o.dataset.own]=[C+r2*Math.cos(a),C+r2*Math.sin(a)]});
groups.forEach(function(g){svg.appendChild(el('line',{x1:C,y1:C,x2:cx[g.id],y2:cy[g.id],class:'m-hub'}))});
groups.forEach(function(g){(g.dataset.ownLinks||'').split(' ').forEach(function(u){if(ownPos[u])svg.appendChild(el('line',{x1:ownPos[u][0],y1:ownPos[u][1],x2:cx[g.id],y2:cy[g.id],class:'m-own'}))})});
svg.appendChild(el('circle',{cx:C,cy:C,r:38,class:'m-center'}));
svg.appendChild(el('text',{x:C,y:C+8,class:'m-ctext'},'DDR'));
groups.forEach(function(g){
var n=g.querySelectorAll('.link-card').length,rad=24+Math.sqrt(n)*4.2;
var a=el('a',{href:'#'+g.id,class:'m-node'});
a.appendChild(el('circle',{cx:cx[g.id],cy:cy[g.id],r:rad}));
a.appendChild(el('text',{x:cx[g.id],y:cy[g.id]+5,class:'m-num'},n));
var out=cy[g.id]<C?-1:1,ty=cy[g.id]+out*(rad+22);
a.appendChild(el('text',{x:cx[g.id],y:ty,class:'m-lab'},g.dataset.short));
svg.appendChild(a)});
owns.forEach(function(o){var p=ownPos[o.dataset.own];
var a=el('a',{href:'#own',class:'m-own-node'});
a.appendChild(el('rect',{x:p[0]-15,y:p[1]-15,width:30,height:30,transform:'rotate(45 '+p[0]+' '+p[1]+')'}));
var t=o.dataset.title.replace('Dhamma-Dāna ','').replace(' of the Dhamma','').replace(' Resource','');
a.appendChild(el('text',{x:p[0],y:p[1]+36,class:'m-lab m-small'},t));
svg.appendChild(a)});
box.appendChild(svg);
})();
