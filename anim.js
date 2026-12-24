// Mozgásanimáció: két kulcspóz között mozgó figura, inverz kinematikával.
// h: csípő, t: törzs dőlése (fok), w/v: két kéz, a/b: két boka, e/k: könyök és térd hajlásiránya
const A={
bench:{ar:'chest',p:['bench 40 98 86','rackbar'],bar:'plate',x:[{h:[110,91],t:-90,w:[66,46],a:[138,135]},{w:[74,79]}]},
incdb:{ar:'chest',p:['incline'],bar:'db',x:[{h:[112,104],t:-55,w:[78,34],a:[146,135]},{w:[90,70]}]},
cross:{front:1,ar:'chest',p:['towers'],cable:'side',bar:'grip',x:[{h:[100,69],w:[52,26],a:[9,136]},{w:[5,62]}]},
pushup:{ar:'chest',x:[{h:[85,105],t:70,w:[128,136],a:[17,130]},{h:[88,126],t:85,w:[126,136]}]},
incpush:{ar:'chest',p:['bench 112 104 50'],x:[{h:[77,88],t:52,w:[126,101],a:[19,130]},{h:[83.5,101],t:62.7,w:[126,101]}]},
pulldown:{ar:'back',p:['seat 66 112 46'],cable:[110,-26],bar:'grip',x:[{h:[88,104],t:2,w:[104,18],a:[118,136]},{t:-12,w:[98,56]}]},
pullup:{front:1,ar:'back',p:['pullbar'],x:[{h:[100,76],w:[27,-12],a:[7,113]},{h:[100,46],a:[7,86],w:[27,-12]}]},
row:{ar:'back',p:['seat 48 120 46'],cable:[190,104],bar:'grip',x:[{h:[70,112],t:14,w:[124,84],a:[134,124]},{t:-4,w:[86,94]}]},
dbrow:{ar:'back',p:['bench 116 104 62'],bar:'db',vfix:1,x:[{h:[84,74],t:76,w:[124,108],v:[142,101],a:[80,136]},{w:[104,78]}]},
bbrow:{ar:'back',bar:'plate',x:[{h:[74,78],t:58,w:[112,98],a:[88,136]},{w:[92,82]}]},
face:{ar:'back',cable:[190,14],bar:'grip',ew:-1,x:[{h:[80,70],t:-2,w:[123,22],a:[82,136]},{t:-5,w:[92,14]}]},
squat:{ar:'leg',ew:-1,bar:'plate',back:1,x:[{h:[84,70],t:6,w:[80,27],a:[86,136]},{h:[58,106],t:40,w:[78,72]}]},
rdl:{ar:'ham',bar:'plate',x:[{h:[82,70],t:4,w:[92,72],a:[86,136]},{h:[64,75],t:72,w:[101,104]}]},
dead:{ar:'ham',bar:'plate',x:[{h:[60,94],t:52,w:[97,112],a:[86,136]},{h:[82,70],t:0,w:[92,71]}]},
bulg:{ar:'leg',p:['bench 6 110 48'],bar:'db',x:[{h:[76,75],t:8,w:[83,78],a:[94,136],b:[38,104]},{h:[66,100],t:14,w:[77,104]}]},
thrust:{ar:'ham',p:['bench 14 98 44'],bar:'plate',x:[{h:[87.6,117.9],t:-54,w:[92,107],a:[130,136]},{h:[96,92],t:-90,w:[97,82]}]},
goblet:{ar:'leg',bar:'dbv',x:[{h:[84,70],t:4,w:[102,42],a:[86,136]},{h:[58,106],t:32,w:[98,84]}]},
calf:{ar:'calf',p:['step'],bar:'db',x:[{h:[84,69],t:2,w:[88,73],a:[84,136],o:[97,134]},{h:[85,58],w:[89,62],a:[86,124]}]},
foot:{ar:'calf',p:['step'],x:[{h:[84,69],t:2,w:[112,52],a:[84,136],o:[97,132]},{h:[85,58],w:[112,46],a:[86,122]}]},
fstr:{ar:'calf',slow:1,p:['seat 48 110 44'],x:[{h:[70,102],t:16,w:[112,88],a:[104,98],b:[100,136],o:[113,92]},{t:12,w:[108,86],o:[108,87]}]},
press:{ar:'sho',p:['chair'],bar:'db',x:[{h:[86,104],t:-6,w:[94,50],a:[120,136]},{w:[84,15]}]},
lat:{front:1,ar:'sho',bar:'db',x:[{h:[100,69],w:[19,72],a:[9,136]},{w:[58,30]}]},
curl:{ar:'bi',bar:'plate',small:1,x:[{h:[84,70],t:0,w:[92,71],a:[86,136]},{w:[100,36]}]},
hammer:{ar:'bi',bar:'dbh',x:[{h:[84,70],t:0,w:[90,71],a:[86,136]},{w:[100,36]}]},
pushd:{ar:'tri',cable:[104,-26],bar:'grip',x:[{h:[78,70],t:8,w:[102,46],a:[82,136]},{w:[95,71]}]},
ohext:{ar:'tri',cable:[4,18],bar:'grip',ew:1,x:[{h:[84,71],t:18,w:[76,12],a:[100,136],b:[58,136]},{w:[128,0]}]},
crunch:{ar:'core',cable:[166,-26],bar:'grip',x:[{h:[82,102],t:14,w:[108,44],a:[52,136]},{t:66,w:[138,76]}]},
hang:{ar:'core',p:['wallbars'],x:[{h:[92,76],t:0,w:[92,-13],a:[84,115]},{h:[92,75],a:[122,104]}]},
deadbug:{ar:'core',x:[{h:[104,131],t:-90,w:[60,86],v:[60,86],a:[138,98],b:[138,98]},{v:[15,118],b:[168,127]}]},
plank:{ar:'core',slow:1,x:[{h:[86,120],t:80,w:[150,133],a:[20,132]},{h:[86,118.5]}]},
walk:{ar:'leg',p:['tread'],walk:1,x:[{h:[84,62],t:10,w:[112,62],v:[74,68],a:[108,122],b:[60,129]},{w:[74,68],v:[112,62],a:[60,129],b:[108,122]}]},
ohp:{ar:'sho',bar:'plate',x:[{h:[84,70],t:0,w:[101,23],a:[86,136]},{w:[86,-18]}]},
close:{ar:'tri',p:['bench 40 98 86','rackbar'],bar:'plate',x:[{h:[110,91],t:-90,w:[67,46],a:[138,135]},{w:[80,78]}]},
dbbench:{ar:'chest',p:['bench 40 98 86'],bar:'db',x:[{h:[110,91],t:-90,w:[66,46],a:[138,135]},{w:[74,80]}]},
fly:{ar:'chest',p:['bench 40 98 86'],bar:'db',x:[{h:[110,91],t:-90,w:[67,49],a:[138,135]},{w:[68,88]}]},
revfly:{ar:'sho',bar:'db',x:[{h:[68,76],t:70,w:[111,103],a:[86,136]},{w:[108,58]}]},
front:{ar:'sho',bar:'db',x:[{h:[84,70],t:0,w:[92,70],a:[86,136]},{w:[127,28]}]},
shrug:{ar:'back',bar:'db',x:[{h:[84,70],t:0,w:[86,72],a:[86,136]},{w:[86,66]}]},
cgpull:{ar:'back',p:['seat 66 112 46'],cable:[110,-26],bar:'grip',x:[{h:[88,104],t:2,w:[104,18],a:[118,136]},{t:-10,w:[100,54]}]},
chinup:{front:1,ar:'back',p:['pullbar'],x:[{h:[100,76],w:[15,-12],a:[7,112]},{h:[100,42],a:[7,88],w:[15,-12]}]},
straight:{ar:'back',cable:[150,-26],bar:'grip',x:[{h:[78,72],t:20,w:[128,4],a:[84,136]},{t:12,w:[96,72]}]},
cabcurl:{ar:'bi',cable:[132,130],bar:'grip',x:[{h:[78,70],t:0,w:[86,71],a:[80,136]},{w:[94,36]}]},
inccurl:{ar:'bi',p:['incline'],bar:'dbh',x:[{h:[112,104],t:-55,w:[79,123],a:[146,135]},{w:[92,87]}]},
skull:{ar:'tri',p:['bench 40 98 86'],bar:'plate',small:1,ew:-1,x:[{h:[110,91],t:-90,w:[60,47],a:[138,135]},{w:[46,74]}]},
split:{ar:'leg',bar:'db',x:[{h:[76,76],t:6,w:[82,78],a:[100,136],b:[44,127]},{h:[72,102],t:6,w:[78,104]}]},
stepup:{ar:'leg',p:['bench 96 110 50'],bar:'db',x:[{h:[86,72],t:14,w:[98,75],a:[112,106],b:[80,136]},{h:[110,41],t:2,w:[113,43],b:[112,106]}]},
dbrdl:{ar:'ham',bar:'db',x:[{h:[82,70],t:4,w:[92,72],a:[86,136]},{h:[64,75],t:72,w:[101,104]}]},
bridge:{ar:'ham',x:[{h:[100,130],t:-90,w:[98,136],a:[136,136]},{h:[103,107],t:-119,w:[102,136]}]},
boxsq:{ar:'leg',ew:1,p:['bench 22 110 48'],x:[{h:[84,70],t:4,w:[122,48],a:[86,136]},{h:[54,101],t:36,w:[120,74]}]},
seatcalf:{ar:'calf',p:['seat 48 112 44'],bar:'db',x:[{h:[72,103],t:4,w:[98,88],a:[108,136],o:[119,138.8]},{w:[98,82],a:[110,126],o:[118,137]}]},
birddog:{ar:'core',x:[{h:[70,104],t:84,w:[114,136],v:[114,136],a:[37,135],b:[37,135]},{v:[156,92],a:[5,101]}]},
pullthr:{ar:'ham',cable:[14,132],bar:'grip',x:[{h:[62,77],t:66,w:[76,92],a:[86,136]},{h:[84,70],t:0,w:[94,68]}]},
situp:{ar:'core',x:[{h:[104,130],t:-90,w:[100,116],a:[140,136]},{t:-66,w:[108,94]}]},
legraise:{ar:'core',x:[{h:[96,130],t:-90,w:[94,136],a:[163,124]},{a:[112,64]}]},
cstr:{ar:'calf',slow:1,p:['wall'],x:[{h:[78,75],t:14,w:[128,36],a:[52,136],b:[104,136]},{h:[88,78],t:12,w:[130,40]}]},
wallsit:{ar:'leg',slow:1,p:['wallb'],x:[{h:[60,102],t:0,w:[88,92],a:[94,136]},{h:[60,101.5]}]},
run:{ar:'leg',p:['tread'],walk:1,fast:1,x:[{h:[84,64],t:14,w:[116,46],v:[72,62],a:[114,118],b:[46,108]},{w:[72,62],v:[116,46],a:[46,108],b:[114,118]}]}
};
const lerp=(a,b,u)=>Array.isArray(a)?a.map((q,i)=>q+(b[i]-q)*u):a+(b-a)*u;
function ik(P,Q,l1,l2,s){let dx=Q[0]-P[0],dy=Q[1]-P[1],d=Math.hypot(dx,dy)||.01;const ux=dx/d,uy=dy/d;d=Math.max(Math.abs(l1-l2)+.5,Math.min(l1+l2-.1,d));const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));return[[P[0]+a*ux-s*h*uy,P[1]+a*uy+s*h*ux],[P[0]+d*ux,P[1]+d*uy]]}
const f1=n=>n.toFixed(1),ln=(ps,w,c)=>`<path d="M${ps.map(p=>f1(p[0])+' '+f1(p[1])).join('L')}" stroke="${c}" stroke-width="${w}"/>`,ci=(p,r,c)=>`<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}"/>`,re=(x,y,w,h,c,r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const PROP={
bench:(x,y,w)=>re(+x,+y,+w,8,'var(--steel)',3)+re(+x+8,+y+8,5,132-y,'var(--steel)')+re(+x+ +w-13,+y+8,5,132-y,'var(--steel)'),
seat:(x,y,w)=>re(+x,+y,+w,7,'var(--steel)',3)+re(+x+w/2-3,+y+7,6,133-y,'var(--steel)'),
rackbar:()=>re(28,8,6,132,'var(--red)')+re(28,86,24,4,'var(--red)'),
incline:()=>ln([[106,117],[61,86]],8,'var(--steel)')+ln([[104,114],[134,114]],8,'var(--steel)')+re(112,116,6,24,'var(--steel)'),
chair:()=>ln([[72,108],[68,56]],8,'var(--steel)')+ln([[70,114],[108,114]],8,'var(--steel)')+re(86,116,6,24,'var(--steel)'),
towers:()=>re(14,-24,6,164,'var(--steel)')+re(180,-24,6,164,'var(--steel)'),
pullbar:()=>re(40,-15,120,5,'var(--red)')+re(40,-15,6,155,'var(--steel)')+re(154,-15,6,155,'var(--steel)'),
step:()=>re(88,136,26,4,'var(--steel)'),
wall:()=>re(140,-24,6,164,'var(--wood)')+[-18,0,18,36,54,72,90,108,126].map(y=>re(136,y,14,4,'var(--wood)')).join(''),
wallb:()=>re(38,-24,8,164,'var(--steel)'),
wallbars:()=>re(66,-24,5,164,'var(--wood)')+[-18,0,18,36,54,72,90,108,126].map(y=>re(60,y,17,4,'var(--wood)')).join('')+re(70,-15,30,4,'var(--wood)'),
tread:()=>ln(window.M3?.flat?[[30,140],[158,140]]:[[30,142],[158,126]],8,'var(--steel)')+ln([[146,126],[156,44]],5,'var(--steel)')+ln([[132,50],[160,42]],6,'var(--red)')
};
function figure(id,u){
const S=A[id],p={...S.x[0]};for(const k in S.x[1])p[k]=lerp(S.x[0][k],S.x[1][k],u);
if(!p.o&&!S.front&&S.walk){const l=Math.sin(u*Math.PI)*9;if(S.dir>0)p.b=[p.b[0],p.b[1]-l];else p.a=[p.a[0],p.a[1]-l]}
const hot='var(--hot)',body='var(--body)',back='var(--bodyb)';let o='',g=(S.p||[]).map(q=>{const[k,...r]=q.split(' ');return PROP[k]?.(...r)||''}).join('');
if(!S.p||!S.p.includes('tread'))g+=re(0,140,200,3,'var(--floor)');
const weight=(w)=>S.bar=='plate'?ci(w,S.small?9:15,'var(--iron)')+ci(w,S.small?4:6,'var(--steel)')+ci(w,2.2,'var(--tag)'):S.bar=='db'?re(f1(w[0]-9),f1(w[1]-4.5),18,9,'var(--iron)',3)+ci(w,2.4,'var(--tag)'):S.bar=='dbh'||S.bar=='dbv'?re(f1(w[0]-5),f1(w[1]-9),10,18,'var(--iron)',3)+ci(w,2.4,'var(--tag)'):S.bar=='grip'?ci(w,4,'var(--iron)'):'';
if(S.front){const c=p.h[0],hy=p.h[1],sy=hy-42;let L='';
for(const s of[-1,1]){const sh=[c+s*14,sy],W=[c+s*p.w[0],p.w[1]],hp=[c+s*7,hy],an=[c+s*p.a[0],p.a[1]];const[e,w]=ik(sh,W,24,22,id=='pullup'?-s:(id=='cross'?-s:-s));const[k,a]=ik(hp,an,34,34,-s);
if(S.cable=='side')g+=ln([[c+s*82,-18],w],1.4,'var(--cable)');
L+=ln([hp,k,a],10,body)+ln([a,[a[0]+s*5,a[1]+3]],7,'var(--shoe)');o+=ln([sh,e,w],8,S.ar=='chest'||S.ar=='back'?body:body)+weight(w)}
const T=`<path d="M${c-14} ${f1(sy)}L${c+14} ${f1(sy)}L${c+7} ${f1(hy)}L${c-7} ${f1(hy)}Z" fill="${body}" stroke="${body}" stroke-width="8"/>`;
let H='';if(S.ar=='chest')H=ln([[c-10,sy+9],[c-3,sy+11]],10,hot)+ln([[c+3,sy+11],[c+10,sy+9]],10,hot);if(S.ar=='back')H=ln([[c-12,sy+8],[c-6,sy+26]],8,hot)+ln([[c+12,sy+8],[c+6,sy+26]],8,hot);if(S.ar=='sho')H=ci([c-15,sy],7,hot)+ci([c+15,sy],7,hot);
return g+L+T+(S.ar=='sho'?o+H:H+o)+ci([c,sy-16],8.5,body)}
const r=p.t*Math.PI/180,d=[Math.sin(r),-Math.cos(r)],sh=[p.h[0]+44*d[0],p.h[1]+44*d[1]],hd=[sh[0]+15*d[0]+3*(1-Math.abs(d[0])),sh[1]+15*d[1]];
const[e,w]=ik(sh,p.w,24,22,S.ew||1),[k,a]=ik(p.h,p.a,34,34,-1);
const foot=(q,c)=>{const lying=id=='pushup'||id=='incpush'||id=='plank'||id=='crunch';return ln([q,p.o||(lying?[q[0]+(id=='crunch'?-9:3),q[1]+(id=='crunch'?2:6)]:(id=='deadbug'?[q[0]+3,q[1]-9]:[q[0]+11,q[1]+3]))],6.5,c)};
if(S.cable)g+=ln([S.cable,w],1.4,'var(--cable)')+re(S.cable[0]-5,S.cable[1]-3,10,8,'var(--steel)');
let bk='';if(p.b){const[k2,a2]=ik(p.h,p.b,34,34,-1);bk+=ln([p.h,k2,a2],10,back)+foot(a2,back)}
if(p.v){const[e2,w2]=ik(sh,p.v,24,22,1);bk+=ln([sh,e2,w2],7.5,back)}
const m=(P,Q,z)=>[P[0]+(Q[0]-P[0])*z,P[1]+(Q[1]-P[1])*z],n=[-d[1],d[0]],off=(z,s)=>[p.h[0]+44*z*d[0]+n[0]*s,p.h[1]+44*z*d[1]+n[1]*s];
let H='',AH='';const R=S.ar;
if(R=='chest')H=ln([off(.72,4),off(.9,4)],8,hot);if(R=='back')H=ln([off(.45,-4),off(.88,-4)],8,hot);if(R=='core')H=ln([off(.2,4),off(.58,4)],7,hot);
let LH='';if(R=='leg')LH=ln([m(p.h,k,.2),m(p.h,k,.88)],7,hot);if(R=='ham')LH=ci(p.h,7,hot)+ln([m(p.h,k,.1),m(p.h,k,.75)],6,hot);if(R=='calf')LH=ln([m(k,a,.15),m(k,a,.6)],7,hot);
if(R=='bi'||R=='tri')AH=ln([m(sh,e,.15),m(sh,e,.9)],6,hot);if(R=='sho')AH=ci(sh,6.5,hot);
const arm=ln([sh,e,w],8,'var(--arm)')+AH,leg=ln([p.h,k],12,body)+ln([k,a],9.5,body)+foot(a,'var(--shoe)')+LH,tor=ln([p.h,sh],17,body)+H+ci(hd,8.5,body);
return g+bk+(S.back?weight(w):'')+leg+tor+(S.back?arm:(id=='thrust'?arm+weight(w):weight(w)+arm))}
const still=(id,u=.35)=>`<svg viewBox="0 -30 200 178" class="fig" aria-hidden="true">${figure(id,u)}</svg>`;
let animOn=null;const calm=matchMedia('(prefers-reduced-motion: reduce)');
// Az összes [data-anim] elemet mozgatja; lent és fent rövid kitartással
function tick(ts){document.querySelectorAll('svg[data-anim]').forEach(s=>{const id=s.dataset.anim,S=A[id];if(s.dataset.off||calm.matches&&!s.dataset.play){if(!s.firstChild)s.innerHTML=figure(id,1);return}
const T=S.fast?420:S.walk?760:S.slow?2400:1700,c=ts/T,ph=c%2;S.dir=ph<1?1:-1;let z=ph<1?ph:2-ph;if(!S.walk)z=Math.min(1,Math.max(0,(z-.08)/.84));s.innerHTML=figure(id,(1-Math.cos(z*Math.PI))/2)});requestAnimationFrame(tick)}
requestAnimationFrame(tick);
