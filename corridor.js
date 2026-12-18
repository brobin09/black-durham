'use strict';
const $=s=>document.querySelector(s), canvas=$('canvas'),ctx=canvas.getContext('2d');
const scenes=[
 ['Hayti',300,930,3490,'Follow Fayetteville Street south from the railway toward the college. The freeway cuts across the northern business district. Farther south, compare the spacing of the older houses with the later development.'],
 ['Fayetteville Street',260,425,1130,'The commercial district ran south through the crossing. <a href="renewal.html">Inspect nine individual sites and original directory scans.</a>'],
 ['East Hayti',1620,1500,2280,'Follow the freeway southeast toward Alston Avenue. Move the divider across the intersecting streets to compare entire blocks on both sides of the road.'],
 ['West End',-1940,-650,2020,'The freeway bends north along the edge of the West End. Look for streets that once continued across the curve.'],
 ['Brookstown',-3630,-3060,1910,'Brookstown straddled Swift Avenue. Much of the community lies beneath the freeway. Rome Avenue survives at its eastern edge. <a href="https://www.opendurham.org/category/neighborhood/brookstown">Read the history of Brookstown.</a>'],
 ['Hickstown / Crest',-7210,-5580,1250,'The map ends near the former Hickstown School. Residents organized to secure replacement housing together nearby. The 1950 plan predates that campaign by decades. <a href="https://www.opendurham.org/buildings/hickstown-crest-street">See the 1979 houses and relocation history.</a>']
];
const {old,modern,plans,roads,route}=districtData;
const historical=old.map(([x,y,w,h,angle])=>{
 const t=angle*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
 return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i,j])=>[x+(i*w*c-j*h*s)/2,y+(i*w*s+j*h*c)/2])
});
const layers=[0,1].map(()=>document.createElement('canvas'));
let W,H,d,x,y,z,angle,flat=false,trace=true,scene=0,frame;
const maps=plans.map(([src])=>{let im=new Image();im.onload=queue;im.src=src;return im});
function queue(){if(!frame)frame=requestAnimationFrame(render)}
function reset(){
 [,x,y]=scenes[scene];angle=0;flat=false;z=1;$('#flat').textContent='Overhead';queue()
}
function choose(i){
 move=null;$('#moves').value='';
 scene=i;$('#story').innerHTML='<b>'+scenes[i][0]+'</b> · '+scenes[i][4];
 Array.from($('#tabs').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('#split').value=51;reset()
}
scenes.forEach(([name],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>choose(i);$('#tabs').append(b)});
function scale(){return Math.min(W,H*1.95)*z/scenes[scene][3]}
function render(){
 frame=null;W=canvas.clientWidth;H=canvas.clientHeight;d=Math.min(devicePixelRatio||1,2);
 const k=scale(),c=Math.cos(angle),s=Math.sin(angle),t=flat?1:.63;
 const point=([a,b])=>[W/2+k*((a-x)*c-(b-y)*s),H/2+k*t*((b-y)*c+(a-x)*s)];
 for(const el of [canvas,...layers]){
  if(el.width!==Math.round(W*d)||el.height!==Math.round(H*d)){el.width=Math.round(W*d);el.height=Math.round(H*d)}
 }
 layers.forEach((el,m)=>{
 const g=el.getContext('2d');g.setTransform(d,0,0,d,0,0);
 g.fillStyle=m?'#e4ded2':'#c8c1b5';g.fillRect(0,0,W,H);
 function line(pts,color,width){
  g.beginPath();for(const p of pts)g.lineTo(...point(p));g.strokeStyle=color;g.lineWidth=width;g.stroke()
 }
 if(!m){
  g.strokeStyle='#b5ac9e';g.beginPath();for(let n=-H;n<W;n+=10){g.moveTo(n,0);g.lineTo(n+H,H)}g.stroke();
  g.save();g.translate(W/2,H/2);g.scale(k,k*t);g.rotate(angle);g.translate(-x,-y);
  plans.forEach(([,a,b,w,h],i)=>{if(maps[i].naturalWidth)g.drawImage(maps[i],a,b,w,h)});g.restore();
 }else{
  for(const [kind,p] of roads)line(p,'#fffdf6',Math.max(1.2,k*(kind==='S1400'?15:24)))
 }
 const visible=[];
 for(const poly of m?modern:historical){
  const [u,v]=point(poly[0]);if(u< -220*k||v< -220*k||u>W+220*k||v>H+220*k)continue;
  visible.push([v,poly])
 }
 visible.sort((a,b)=>a[0]-b[0]);
 function face(p,col,border=false){
  g.beginPath();for(const a of p)g.lineTo(...a);g.closePath();g.fillStyle=col;g.fill();
  if(border){g.strokeStyle='#342f29aa';g.lineWidth=.55;g.stroke()}
 }
 if(!flat||m)for(const [,poly] of visible){
  const base=poly.map(point),h=flat?0:Math.max(1,13*k);
  const roof=base.map(([a,b])=>[a,b-h]);
  if(h){
   face(base.map(([a,b])=>[a+h*.65,b+h*.35]),'#221d1744');
   for(let i=0;i<base.length;i++){
    const j=(i+1)%base.length;
    face([base[i],base[j],roof[j],roof[i]],(base[j][1]-base[i][1])*(base[j][0]-base[i][0])>0?'#55463d':'#957960')
   }
  }
  face(roof,m?'#797b79':'#fff1d2',true)
 }
 g.lineJoin='round';
 if(m||trace){
  for(const p of route)line(p,'#fff5dfbb',Math.max(5,30*k));
  for(const p of route)line(p,m?'#77253b':'#8b1838bb',Math.max(3,24*k))
 }
 });
 combine()
}
const landmarks=[
 [245,488,'Fayetteville'],[-835,1061,'S Roxboro'],[1359,1864,'S Alston'],[182,2925,'Lawson'],
 [-1970,-552,'Morehead'],[-2984,-1783,'W Chapel Hill'],[-4132,-3451,'Swift'],
 [-3181,-2565,'Rome'],[-3481,-3412,'W Pettigrew'],[-7485,-5510,'Crest'],[-7147,-5461,'Fulton'],[2017,467,'E Main']
];
function combine(){
 if(!W)return;
 const cut=W*$('#split').value/100;
 ctx.setTransform(d,0,0,d,0,0);ctx.drawImage(layers[1],0,0,W,H);
 ctx.save();ctx.beginPath();ctx.rect(0,0,cut,H);ctx.clip();ctx.drawImage(layers[0],0,0,W,H);ctx.restore();
 ctx.fillStyle='#fff';ctx.fillRect(cut-1.5,0,3,H);
 if(cut>0&&cut<W){ctx.beginPath();ctx.arc(cut,H/2,18,0,Math.PI*2);ctx.fill();ctx.fillStyle='#75283a';ctx.font='bold 19px system-ui';ctx.textAlign='center';ctx.fillText('↔',cut,H/2+6)}
 const len=[10,20,50,100,200,500,1000].find(n=>n*scale()/.483>=54)||1000;
 ctx.fillStyle='#241f1ded';ctx.fillRect(12,H-48,len*scale()/.483+16,37);ctx.fillStyle='white';ctx.fillRect(20,H-22,len*scale()/.483,2);ctx.font='12px system-ui';ctx.textAlign='left';ctx.fillText(len+' m',20,H-28);
 ctx.font='600 12px system-ui';ctx.textAlign='center';
 const placed=[];
 for(const [a,b,label] of landmarks){
  const u=W/2+scale()*((a-x)*Math.cos(angle)-(b-y)*Math.sin(angle));
  const v=H/2+scale()*(flat?1:.63)*((b-y)*Math.cos(angle)+(a-x)*Math.sin(angle));
  const w=ctx.measureText(label).width+14;
  if(u<w/2||u>W-w/2||v<65||v>H-67||placed.some(([p,q])=>Math.abs(u-p)<110&&Math.abs(v-q)<34))continue;
  placed.push([u,v]);ctx.fillStyle='#221e1be8';ctx.fillRect(u-w/2,v-12,w,23);ctx.fillStyle='white';ctx.fillText(label,u,v+4)
 }
 showMove();
 $('.keys span').style.visibility=cut<100?'hidden':'visible';$('.keys span:last-child').style.visibility=W-cut<160?'hidden':'visible'
}
$('#split').oninput=combine;
$('#plus').onclick=()=>{z=Math.min(6,z*1.42);queue()};
$('#out').onclick=()=>{z=Math.max(.42,z/1.42);queue()};
$('#rotate').onclick=()=>{angle+=Math.PI/6;queue()};
$('#flat').onclick=e=>{flat=!flat;e.target.textContent=flat?'3D view':'Overhead';queue()};
$('#reset').onclick=()=>move?follow(move):choose(scene);
$('#overlay').onclick=e=>{trace=!trace;e.target.setAttribute('aria-pressed',trace);queue()};
function pan(a,b){
 const c=Math.cos(angle),s=Math.sin(angle);b/=flat?1:.63;
 x-=(a*c+b*s)/scale();y-=(b*c-a*s)/scale();queue()
}
let drag;
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,Math.abs(e.offsetX-W*$('#split').value/100)<24]};
canvas.onpointermove=e=>{
 if(!drag)return;
 if(drag[2]){$('#split').value=100*e.offsetX/W;combine()}
 else pan(e.clientX-drag[0],e.clientY-drag[1]);
 drag[0]=e.clientX;drag[1]=e.clientY
};
canvas.onlostpointercapture=()=>drag=null;
canvas.onkeydown=e=>{let v={ArrowUp:[0,50],ArrowDown:[0,-50],ArrowRight:[-50,0],ArrowLeft:[50,0]}[e.key];if(v){e.preventDefault();pan(...v)}};
window.addEventListener('resize',queue);
const moves=[
 ['hart','Deborah Hart’s family',300,930,2463,186,3420,'Urban renewal · year unknown','Hayti','Few Gardens',
 'Durham County’s profile of Deborah Hart, one of seven siblings, records her family’s move to Few Gardens. It does not give a year, so the move could have occurred before 1966. The circles identify Hayti and the former housing development. Neither is a home address.',
 'https://issuu.com/dcopio/docs/final_dco_life_fall_2025','DCo Life, vol. 2, no. 1 · Deborah Hart','https://www.opendurham.org/buildings/few-gardens','Few Gardens site'],
 ['scarborough','Scarborough & Hargett',228,-8,-415,-590,1650,'Around 1970','522 E. Pettigrew','Dillard & S. Roxboro',
 'The funeral home left East Pettigrew as the block came down. The second marker shows its next building, which was later lost to the courthouse project. The demolition photographs date the clearance more closely than the move.',
 'https://www.opendurham.org/buildings/522-524-east-pettigrew','Pettigrew demolition photographs','https://www.opendurham.org/buildings/scarborough-and-hargett-dillard-street','Dillard Street site','scarborough-hargett-funeral'],
 ['times','The Carolina Times',144,-210,56,1118,2250,'1979','E. Pettigrew mill building','900 block of Old Fayetteville',
 'After a fire, publisher Vivian Edmonds and her son Kenneth kept the newspaper going at Alex Rivera’s Mangum Street studio. By late 1979 they were publishing from Tin City. The markers follow the family business. The temporary studio is omitted because its street number is uncertain.',
 'https://indyweek.com/news/carolina-times-publisher-kenneth-edmonds-died/','INDY Week account','https://www.opendurham.org/buildings/durham-hosiery-mill-no-2-service-printing-company-elviras-carolina-times','Mill and Tin City history','carolina-times'],
 ['deshazor','DeShazor’s Beauty College',132,835,-386,-1287,3400,'1980s · reported location','809 Fayetteville','108 E. Main',
 'Open Durham places the school downtown in the 1980s. The precise move date and any intermediate addresses remain uncertain. A later Parrish Street location is mentioned without a number.',
 'https://www.opendurham.org/buildings/deshazors-beauty-college-809-fayetteville-st','College history','https://www.opendurham.org/buildings/108-110-east-main-street','Main Street site','deshazor-s-emy-beauty-acad'],
 ['families','Crest Street households',-7110,-5700,-7690,-5300,1500,'1980s · neighborhood scale','Old Crest Street community','West Fulton area',
 'Residents negotiated to stay together. The plan rebuilt the neighborhood around West Fulton, and a transportation study reports that 65 houses were moved. That count describes buildings. The shaded circles indicate broad areas, with no individual household assignments.',
 'https://yonahfreemark.com/durham/wp-content/uploads/2017/07/1990s_crestst.pdf#page=11','Relocation plan and maps','https://www.morgan.edu/Documents/ACADEMIA/CENTERS/NTC/Environmental_Sen_0405.pdf#page=18','Transportation study']
];
let move=null;
function follow(m){
 choose(m[0]==='families'?5:0);
 move=m;
 const [id,name,a,b,u,v,span,date,start,end,body,src,title,src2,title2,file]=m;
 x=(a+u)/2;y=(b+v)/2;z=scenes[scene][3]/span;
 $('#split').value=43;
 $('#story').innerHTML=`<small>${date}</small><h3>${name}</h3><div class="path">1 · ${start} → 2 · ${end}</div><p>${body}</p><a href="${src}">${title}</a> · <a href="${src2}">${title2}</a>${file?' · <a href="institutions.html#'+file+'">Institution file</a>':''}`;
 $('#moves').value=id;queue()
}
function showMove(){
 if(!move)return;
 const project=(a,b)=>[W/2+scale()*((a-x)*Math.cos(angle)-(b-y)*Math.sin(angle)),H/2+scale()*(flat?1:.63)*((b-y)*Math.cos(angle)+(a-x)*Math.sin(angle))];
 const p=project(move[2],move[3]),q=project(move[4],move[5]);
 ctx.save();
 if(!['families','hart'].includes(move[0])){
  ctx.beginPath();ctx.moveTo(...p);ctx.lineTo(...q);ctx.strokeStyle='#fff';ctx.lineWidth=5;ctx.stroke();ctx.strokeStyle='#772539';ctx.lineWidth=3;ctx.setLineDash([6,4]);ctx.stroke();ctx.setLineDash([])
 }
 for(const [i,[u,v]] of [p,q].entries()){
  if(['families','hart'].includes(move[0])){
   ctx.beginPath();ctx.ellipse(u,v,scale()*245,scale()*245*(flat?1:.63),0,0,2*Math.PI);
   ctx.fillStyle=i?'#81233655':'#211d1955';ctx.fill()
  }
  ctx.beginPath();ctx.arc(u,v,15,0,Math.PI*2);ctx.fillStyle=i?'#772539':'#211d19';ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='white';ctx.textAlign='center';ctx.font='bold 16px system-ui';ctx.fillText(i+1,u,v+5)
 }
 ctx.restore()
}
for(const m of moves)$('#moves').add(new Option(m[1],m[0]));
$('#moves').onchange=e=>{const m=moves.find(a=>a[0]===e.target.value);if(m)follow(m);else choose(scene)};
const linked=moves.find(m=>m[0]===location.hash.slice(1));
if(linked)follow(linked);else choose(({crest:5,brookstown:4,west:3,east:2})[location.hash.slice(1)]||0);
