// 3D mozgásbemutató: a data-m3 helyekre költözteti az egyetlen WebGL-nézetet
const M3=window.M3={};
{
const T=window.THREE,$n=(t,c,h='')=>{const e=document.createElement(t);e.className=c;e.innerHTML=h;return e};
let ok=!!T,rn;try{if(ok){rn=new T.WebGLRenderer({antialias:true,alpha:true});}}catch{ok=false}
M3.ok=ok;
if(ok){
const bid=id=>X3[id].b||id,V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),box=$n('div','m3');
rn.setPixelRatio(Math.min(2,devicePixelRatio||1));rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;rn.outputEncoding=T.sRGBEncoding;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=.78;
const sc=new T.Scene();{const e=new T.Scene(),b=(x,y,z,w,h,d,c,i=1)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}));o.position.set(x,y,z);e.add(o)};const rm=new T.Mesh(new T.BoxGeometry(30,16,30),new T.MeshBasicMaterial({color:0x3a3634,side:T.BackSide}));e.add(rm);b(0,-7.5,0,30,.5,30,0x2a2422);for(const x of[-8,0,8])b(x,7.6,0,1.6,.3,20,0xffffff,9);b(14,2,6,.4,7,8,0xfff1df,4);b(-14,2,-5,.4,7,8,0xcfe0ff,3);const g=new T.PMREMGenerator(rn);sc.environment=g.fromScene(e,.03).texture}
const cam=new T.PerspectiveCamera(28,1,10,2000);sc.add(new T.HemisphereLight(0xffffff,0x4a3c38,.28));
const key=new T.DirectionalLight(0xfff2e2,1.05);key.position.set(120,260,170);key.castShadow=true;key.shadow.mapSize.set(1024,1024);Object.assign(key.shadow.camera,{left:-150,right:150,top:180,bottom:-120,near:20,far:700});key.shadow.bias=-.002;key.shadow.radius=4;sc.add(key,key.target);
const rim=new T.DirectionalLight(0xbcd0ff,.5);rim.position.set(-160,140,-180);sc.add(rim);
const mat=(c,r=.6,m=0)=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:r,metalness:m});
const SK=mat(0xc9c6c4,.62),JO=mat(0xb4b0af,.6),SHOE=mat(0x26262a,.7),STEEL=mat(0x4a4c52,.45,.5),RED=mat(0xd3123f,.5,.1),PADM=mat(0x202024,.75),IRON=mat(0x17181a,.55,.3),CHR=mat(0xd5d8dc,.25,.8),WOOD=mat(0xc98a3c,.7),YEL=mat(0xe4ec1a,.6);
const mesh=(g,m,p)=>{const o=new T.Mesh(g,m);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o};
const cv=document.createElement('canvas');cv.width=cv.height=256;{const c=cv.getContext('2d'),g=c.createRadialGradient(128,128,40,128,128,128);g.addColorStop(0,'#fff');g.addColorStop(1,'#000');c.fillStyle=g;c.fillRect(0,0,256,256)}const FM=mat(0xffffff,.9),fx=document.createElement('canvas');fx.width=fx.height=512;{const c=fx.getContext('2d');c.fillStyle='#3b3a3d';c.fillRect(0,0,512,512);for(let i=0;i<5200;i++){c.fillStyle=['#565458','#2a292c','#6b6468','#8c2f3c'][i%23==0?3:i%3];c.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2.4,1+Math.random()*2)}c.strokeStyle='#1d1c1f';c.lineWidth=3;c.strokeRect(0,0,512,512)}FM.map=new T.CanvasTexture(fx);FM.map.wrapS=FM.map.wrapT=T.RepeatWrapping;FM.map.repeat.set(1,1);FM.map.encoding=T.sRGBEncoding;FM.map.anisotropy=8;FM.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position.xy;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vP;').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a*=1.-smoothstep(70.,185.,length(vP));')};FM.transparent=true;FM.depthWrite=false;const fl=mesh(new T.CircleGeometry(190,64),FM);fl.rotation.x=-Math.PI/2;{const u=fl.geometry.attributes.uv,p=fl.geometry.attributes.position,al=new T.BufferAttribute(new Float32Array(p.count),1);for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/62,p.getY(i)/62)}fl.castShadow=false;sc.add(fl);
/* Test: élethű, csontvázas modell (human.js). Minden csont "nyugalmi pont -> tér" mátrixot kap */
const Q=()=>new T.Quaternion(),H=HUMAN,HB=(()=>{const b=atob(H.bin),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);H.bin=0;return u.buffer})();
const BI={};H.bones.forEach((b,i)=>BI[b]=i);const HD=H.head.map(p=>V(...p)),HJ={};for(const k in H.J)HJ[k]=V(...H.J[k]);
const tex=(k,srgb=1)=>{const t=new T.Texture(),i=new Image();i.onload=()=>{t.image=i;t.needsUpdate=true;M3.dirty=1};i.src=H.tex[k];t.flipY=true;if(srgb)t.encoding=T.sRGBEncoding;t.anisotropy=4;return t};
const uP={value:0},uS={value:0},CP=new T.Color(0xf01030).convertSRGBToLinear(),CS=new T.Color(0xff8a1e).convertSRGBToLinear();
const glow=m=>{m.onBeforeCompile=s=>{s.uniforms.uP=uP;s.uniforms.uS=uS;s.uniforms.cP={value:CP};s.uniforms.cS={value:CS};
s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 glow;varying vec2 vG;uniform float uP;uniform float uS;').replace('#include <begin_vertex>','vec3 transformed=position+objectNormal*(glow.x*uP*.55+glow.y*uS*.3);vG=glow;');
s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;uniform float uP;uniform float uS;uniform vec3 cP;uniform vec3 cS;').replace('#include <map_fragment>','#include <map_fragment>\nfloat gP=smoothstep(.3,.62,vG.x),gS=smoothstep(.3,.62,vG.y)*(1.-gP);diffuseColor.rgb=mix(diffuseColor.rgb,cS*(.45+dot(diffuseColor.rgb,vec3(.6))),gS*(.28+.5*uS));diffuseColor.rgb=mix(diffuseColor.rgb,cP*(.45+dot(diffuseColor.rgb,vec3(.6))),gP*(.42+.5*uP));').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=cP*gP*uP*uP*.34+cS*gS*uS*uS*.2;')};return m};
const PM=(o)=>new T.MeshStandardMaterial({skinning:true,...o});
const skT=tex('skin'),MT={body:glow(PM({map:skT,roughness:.56,bumpMap:skT,bumpScale:.12})),shorts:glow(PM({color:0x15161a,roughness:.82})),shoes:PM({map:tex('shoes'),roughness:.6}),hair:PM({map:tex('hair'),roughness:.7,alphaTest:.35,side:T.DoubleSide}),brow:PM({map:tex('brow'),roughness:.8,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}),eye:PM({map:tex('eye'),roughness:.12,transparent:true}),lash:PM({map:tex('lash'),roughness:.8,transparent:true,depthWrite:false,side:T.DoubleSide})};
const bones=H.bones.map(()=>{const b=new T.Bone();b.matrixAutoUpdate=false;return b}),skel=new T.Skeleton(bones,bones.map(()=>new T.Matrix4())),GL=[];
for(const k in H.parts){const d=H.parts[k],A1=(n,C,l)=>new C(HB,d[n][0],d[n][1]),g=new T.BufferGeometry(),q=A1('p',Int16Array),f=new Float32Array(q.length);for(let i=0;i<f.length;i++)f[i]=q[i]/250;
g.setAttribute('position',new T.BufferAttribute(f,3));g.setAttribute('normal',new T.BufferAttribute(A1('n',Int8Array),3,true));g.setAttribute('uv',new T.BufferAttribute(A1('u',Uint16Array),2,true));g.setAttribute('skinIndex',new T.BufferAttribute(A1('j',Uint8Array),4));g.setAttribute('skinWeight',new T.BufferAttribute(A1('w',Uint8Array),4,true));g.setIndex(new T.BufferAttribute(A1('f',Uint16Array),1));
if(k=='body'||k=='shorts'){const a=new T.BufferAttribute(new Float32Array(f.length/3*2),2);g.setAttribute('glow',a);GL.push({a,mi:A1('mi',Uint8Array),mw:A1('mw',Uint8Array)})}
const m=new T.SkinnedMesh(g,MT[k]);m.bind(skel,new T.Matrix4());m.frustumCulled=false;m.castShadow=!['brow','lash','eye'].includes(k);m.receiveShadow=true;sc.add(m)}
function setGlow(E){const S=l=>{const r=new Set();l.forEach(m=>{r.add(H.muscles.indexOf(m))});return r},p=S(E.m[0]),q=S(E.m[1]);for(const G of GL){const n=G.a.count;for(let i=0;i<n;i++){let x=0,y=0;for(let j=0;j<3;j++){const m=G.mi[i*3+j],w=G.mw[i*3+j]/255;if(p.has(m))x+=w;else if(q.has(m))y+=w}G.a.array[i*2]=Math.min(1,x);G.a.array[i*2+1]=Math.min(1,y)}G.a.needsUpdate=true}}
/* Nyugalmi keretek */
const mt=new T.Matrix4(),un=v=>v.normalize(),D=(a,b)=>b.clone().sub(a);
const fq=(y,x)=>{y=y.clone().normalize();x=x.clone().addScaledVector(y,-x.dot(y));if(x.lengthSq()<1e-6)x.set(1,0,0).addScaledVector(y,-y.x);x.normalize();mt.makeBasis(x,y,V().crossVectors(x,y));return Q().setFromRotationMatrix(mt)};
const inv=q=>q.clone().invert(),mul=(a,b)=>a.clone().multiply(b),sl=(a,b,t)=>a.clone().slerp(b,t),ax=(v,d)=>Q().setFromAxisAngle(v,d*Math.PI/180),ssp=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const HC=HJ['upper-leg.L'].clone().add(HJ['upper-leg.R']).multiplyScalar(.5),SOLE=HJ['ankle.R'].y-H.sole;
const RS=[['L',-1],['R',1]].map(([k,s])=>{const j=n=>HJ[n+'.'+k],R={k,s,sh:j('shoulder'),el:j('elbow'),ha:j('hand'),hp:j('upper-leg'),kn:j('knee'),an:j('ankle'),cl:HD[BI['clavicle.'+k]]};
R.lu=D(R.sh,R.el).length();R.lf=D(R.el,R.ha).length();R.lt=D(R.hp,R.kn).length();R.ls=D(R.kn,R.an).length();
const pole=(a,b,c)=>{const u=un(D(a,c)),m=D(a,b);return un(m.addScaledVector(u,-m.dot(u)))};const pe=pole(R.sh,R.el,R.ha),pk=pole(R.hp,R.kn,R.an);R.dU=un(D(R.sh,R.el));R.dF=un(D(R.el,R.ha));
R.fU=inv(fq(R.dU,pe.clone().negate()));R.fF=inv(fq(R.dF,pe.clone().negate()));R.fT=inv(fq(D(R.hp,R.kn),pk));R.fS=inv(fq(D(R.kn,R.an),pk));R.dT=un(D(R.hp,R.kn));
const b3=j('finger-3-1'),y=un(D(R.ha,b3)),t=D(j('finger-5-1'),j('finger-2-1'));t.addScaledVector(y,-t.dot(y)).normalize();R.fH=inv(fq(y,t));R.hy=y;R.ht=t;const n=V().crossVectors(y,t),c=D(b3,j('finger-3-4'));if(n.dot(c)<0)n.negate();R.hn=n;R.fl=D(R.ha,b3).length();
R.grip=y.clone().multiplyScalar(R.fl*.93).addScaledVector(n,2.5);return R});
const TB=H.bones.map(()=>null);
const setB=(name,q,rest,pos)=>{const i=BI[name],m=bones[i].matrixWorld;const o=rest.clone().applyQuaternion(q);m.makeRotationFromQuaternion(q);m.setPosition(pos.x-o.x,pos.y-o.y,pos.z-o.z);TB[i]=m};
const at=(name,p)=>p.clone().applyMatrix4(bones[BI[name]].matrixWorld);
/* A póz illesztése a modell arányaihoz; J pontjait a valódi ízületekre állítja */
const lz=(a,u)=>a[0]+(a[1]-a[0])*u;
const l2z=(E,u)=>E.g[0]+(E.g[1]-E.g[0])*u;
function solve(id,J,u,apply){const E=X3[id],rd=D(J.mid,J.sh),rf=V(rd.y,-rd.x,0),qp=fq(D(J.hip,J.mid),J.fw),qr=(()=>{let q=fq(rd,rf);if(E.tw)q=mul(ax(rd.clone().normalize(),lz(E.tw,u)),q);if(E.lb)q=mul(ax(rf.clone().normalize(),lz(E.lb,u)),q);return q})();let hy=un(rd.clone());if(J.dir.y<.6&&!J.lie)hy.add(V(0,.35,0));const qh=E.lb?qr:E.tw?mul(ax(un(rd.clone()),lz(E.tw,u)*.5),fq(hy,rf)):fq(hy,rf);
const chain=[['spine05',sl(qp,qr,.15)],['spine04',sl(qp,qr,.4)],['spine03',sl(qp,qr,.7)],['spine02',qr],['spine01',qr],['neck01',sl(qr,qh,.35)],['neck02',sl(qr,qh,.7)],['head',qh]];let pn;const fk=()=>{setB('root',qp,HC,J.hip);pn='root';for(const[n,q]of chain){const h=HD[BI[n]];setB(n,q,h,at(pn,h));pn=n}};fk();if(E.anch){const d=D(at('spine01',RS[0].sh.clone().add(RS[1].sh).multiplyScalar(.5)),J.sh);d.z=0;J.hip.add(d);fk()}J.head=at('head',HJ['head-2']);const up=V(0,1,0).applyQuaternion(qr),fo=V(1,0,0).applyQuaternion(qr);J.up=up;
J.s.forEach((R,i)=>{const C=RS[i],s=C.s,k='.'+C.k;
// váll és kar
const free=E.hand=='o'||E.hand=='f',ch=D(R.so,R.w).length()/46*(C.lu+C.lf),d0=un(D(R.el,R.w)),gT=R.w.clone().addScaledVector(d0,4),lat=0;if(A[id].back){const m=C.sh.clone().setZ(0).add(A[id].back==2?V(9.5,1.5,0):V(-9.5,5,0));gT.copy(at('spine01',m)).setZ(s*l2z(E,u));J.bar=at('spine01',m)}if(bid(id)=='thrust'&&!E.nobar){gT.copy(J.hip).addScaledVector(J.fw,13).addScaledVector(J.dir,3).setZ(s*l2z(E,u));J.bar=gT.clone().setZ(0)}const ab=E.abs||J.bar;let w=R.w.clone(),q,S,el,qc,hq,hd,ep=R.ep;
for(let it=0;it<3;it++){const ad=un(D(it?S:at('spine01',C.sh),w)),e=Math.acos(Math.max(-1,Math.min(1,-ad.dot(up))))*180/Math.PI;const el0=ssp(45,175,e)*(E.hangs?34:26)+(E.shr||0)*u,pr=Math.max(-14,Math.min(16,(it?un(D(S,el)):ad).dot(fo)*15));
qc=mul(mul(ax(fo,-s*el0*-1*-1),ax(up,s*pr)),qr);setB('clavicle'+k,qc,C.cl,at('spine01',C.cl));S=at('clavicle'+k,C.sh);
const a=ik3(S,w,C.lu,C.lf,ep);el=a.m;const e2=a.e;ep=R.ep;R.epn=a.n;const f=un(D(el,e2));let t,y=f.clone();
if(E.hand=='o'){y=E.hy&&!(bid(id)=='birddog'&&R.w.y>12)?V(...E.hy):f.clone();t=E.ht?V(E.ht[0],E.ht[1],E.ht[2]*s):V(0,0,-s)}else{const h=E.hand||'n';t=E.hb?V(-Math.sin(Math.PI*u),0,Math.cos(Math.PI*u)*s):h=='h'?V(0,0,1).cross(y):h=='y'?V(-1,0,0):h=='z'?V(bid(id)=='fly'?-1:1,0,0):h=='p'?V(0,0,-s):h=='s'?V(0,0,s):h=='x'?V(1,0,0):a.n.clone().negate();if(h!='n')y.addScaledVector(t,-y.dot(t)).normalize()}
hq=mul(fq(y,t),C.fH);if(!free){w=gT.clone().sub(C.grip.clone().applyQuaternion(hq));if(!ab){const o=D(S,w);if(E.hand=='p'||E.hand=='s'){const h=Math.sqrt(Math.max(1,ch*ch-o.z*o.z)),l=Math.hypot(o.x,o.y)||1;w.set(S.x+o.x/l*h,S.y+o.y/l*h,w.z)}else w=S.clone().addScaledVector(o.normalize(),ch)}}else w=R.w.clone();R.so=S;R.el=el;R.w=e2}
const n=R.epn.clone().negate(),qu=mul(fq(D(S,R.el),n),C.fU),qf=mul(fq(D(R.el,R.w),n),C.fF);
const cu=C.dU.clone().applyQuaternion(qc),sw=mul(Q().setFromUnitVectors(cu,un(D(S,R.el))),qc);
setB('shoulder01'+k,sl(qc,sw,.35),C.sh,S);setB('upperarm01'+k,sl(sw,qu,.5),C.sh,S);const mu=C.sh.clone().lerp(C.el,.5);setB('upperarm02'+k,qu,C.el,R.el);
const rel=mul(inv(qf),hq),pj=V(rel.x,rel.y,rel.z).dot(C.dF),tw=new T.Quaternion(C.dF.x*pj,C.dF.y*pj,C.dF.z*pj,rel.w).normalize();if(tw.w<0)tw.set(-tw.x,-tw.y,-tw.z,-tw.w);const I=Q();
setB('lowerarm01'+k,mul(qf,sl(I,tw,.25)),C.el,R.el);setB('lowerarm02'+k,mul(qf,sl(I,tw,.75)),C.ha,R.w);setB('wrist'+k,hq,C.ha,R.w);R.g=R.w.clone().add(C.grip.clone().applyQuaternion(hq));R.hq=hq;
if(apply){const cl=E.hand=='o'?[4,6,4]:E.hand=='f'?[45,60,40]:[62,72,42];for(let fi=1;fi<=5;fi++){let qa=hq.clone(),pp='wrist'+k;for(let j=1;j<=3;j++){const b=`finger${fi}-${j}${k}`,h=HD[BI[b]];let r;if(fi==1){const td=un(D(HJ[`finger-1-${j}${k}`],HJ[`finger-1-${j+1}${k}`])),cx=V().crossVectors(td,C.hn).normalize();r=E.hand=='o'?I:j==1?mul(ax(C.hy,(V().crossVectors(C.hy,C.ht).dot(C.hn)>0?1:-1)*30),ax(cx,8)):ax(cx,j==2?28:38)}else r=ax(V().crossVectors(C.hy,C.hn).normalize(),cl[j-1]*(1+.04*(fi-3)));qa=mul(qa,r);setB(b,qa,h,at(pp,h));pp=b}}}
// láb
const hp=at('root',C.hp),v=un(D(R.a,R.o)),kd=D(R.a,R.kn),la=V().crossVectors(v,kd).normalize(),fw=v.applyQuaternion(ax(la,14.3)),qt=(()=>{const y=V().crossVectors(la,fw);mt.makeBasis(fw,y,la);return Q().setFromRotationMatrix(mt)})();
const an=R.a.clone().add(V(0,SOLE-4,0).applyQuaternion(qt)),g=ik3(hp,an,C.lt,C.ls,R.kp);R.hp=hp;R.kn=g.m;R.a=g.e;const qT=mul(fq(D(hp,R.kn),g.n),C.fT),qS=mul(fq(D(R.kn,R.a),g.n),C.fS);
const ct=C.dT.clone().applyQuaternion(qp),qw=mul(Q().setFromUnitVectors(ct,un(D(hp,R.kn))),qp);
setB('pelvis'+k,sl(qp,qw,.22),C.hp,hp);setB('upperleg01'+k,sl(qw,qT,.6),C.hp,hp);setB('upperleg02'+k,qT,C.kn,R.kn);setB('lowerleg01'+k,qS,C.kn,R.kn);setB('lowerleg02'+k,qS,C.an,R.a);setB('foot'+k,qt,C.an,R.a);
const pit=Math.asin(Math.max(-1,Math.min(1,-fw.y)))*180/Math.PI,b=HD[BI['toe'+k]],bp=at('foot'+k,b);R.toe=bp;const bend=pit>5&&!J.air?Math.min(pit,58)*(1-ssp(3,9,bp.y-(E.floor||0))):0;setB('toe'+k,mul(ax(la,bend),qt),b,bp);R.o=bp});
if(E.xf){const q=mul(ax(V(0,0,1),17),ax(V(1,0,0),-90)),dy=E.xd?lz(E.xd,u):0,c=J.s[0].el.clone(),M=new T.Matrix4().makeRotationFromQuaternion(q),e=c.clone().applyMatrix4(M);const f=J.s[0].a.clone().applyMatrix4(M),dq=ax(V(0,0,1),0);M.setPosition(c.x-e.x,3.5-e.y,-e.z);
const P=[J.hip,J.sh,J.mid,J.head];J.s.forEach(R=>P.push(R.so,R.el,R.w,R.g,R.hp,R.kn,R.a,R.o));new Set(P).forEach(p=>p.applyMatrix4(M));J.s.forEach(R=>R.hq=mul(q,R.hq));
const x0=Math.min(J.s[0].a.x,J.s[1].a.x),x1=J.s[0].so.x,wd=x1-x0,sg=x=>x<x0||x>x1?0:Math.sin((x-x0)/wd*Math.PI),N=new T.Matrix4(),pv=new T.Matrix4();
for(const b of bones){b.matrixWorld.premultiply(M);if(dy&&!/clav|should|arm|wrist|hand|finger|metac/.test(H.bones[bones.indexOf(b)])){const p=V().setFromMatrixPosition(b.matrixWorld),x=p.x,an=x<x0||x>x1?0:Math.atan(dy*Math.PI/wd*Math.cos((x-x0)/wd*Math.PI));
N.makeTranslation(x,p.y+dy*sg(x),p.z).multiply(pv.makeRotationZ(an*.8)).multiply(pv.clone().makeTranslation(-x,-p.y,-p.z));b.matrixWorld.premultiply(N)}}
if(dy)new Set(P).forEach(p=>p.y+=dy*sg(p.x))}
return J}
function ik3(P,Q,l1,l2,pole){const u=Q.clone().sub(P);let d=u.length()||.01;u.divideScalar(d);d=Math.max(Math.abs(l1-l2)+.5,Math.min(l1+l2-.15,d));const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),n=pole.clone().addScaledVector(u,-pole.dot(u));if(n.lengthSq()<1e-6)n.set(0,0,1);n.normalize();return{m:P.clone().addScaledVector(u,a).addScaledVector(n,h),e:P.clone().addScaledVector(u,d),n}}
/* Póz: a 2D kulcspózokat emeli térbe */
const P2=q=>V(q[0]-100,140-q[1],0),W3=(v,z)=>V(v.x,v.y,z);
function pose(id,u,ap){const J=solve(id,pose0(id,u),u,ap),E=X3[id];if(!E.fix)return J;const g=J.s[0].g.clone().add(J.s[1].g).multiplyScalar(.5),K=pose0(id,u),d=V(E.fix[0],E.fix[1],0).sub(g);d.z=0;[K.hip,K.mid,K.sh].forEach(p=>p.add(d));K.s.forEach(R=>[R.so,R.el,R.w,R.hp,R.kn,R.a,R.o].forEach(p=>p.add(d)));return solve(id,K,u,ap)}
function pose0(id,u){const S=A[id],E=X3[id],p={...S.x[0]};for(const k in S.x[1])if(p[k])p[k]=lerp(S.x[0][k],S.x[1][k],u);
const J={s:[]},UP=E.up??3.4,l2=(a,d)=>a?lerp(a[0],a[1],u):d;let hip,sh,dir;
if(S.front){hip=V(0,140-p.h[1],0);dir=V(E.hangs?-.12*u:0,1,0).normalize()}else{hip=P2(p.h);const r=p.t*Math.PI/180;dir=V(Math.sin(r),Math.cos(r),0)}
sh=hip.clone().addScaledVector(dir,44);const fw=V(dir.y,-dir.x,0),sp=l2(E.sp,0),mid=hip.clone().addScaledVector(dir,20).addScaledVector(fw,-sp);
Object.assign(J,{hip,sh,mid,fw,dir});
[-1,1].forEach((s,i)=>{const near=s>0,R={};const hp=hip.clone().add(V(0,0,s*7.5)),so=sh.clone().add(V(0,0,s*15.5)).addScaledVector(dir,-2);let w,a,o,ep,kp;
if(S.front){{const q=near?p.w:p.v||p.w;w=V(l2(E.f,0),140-q[1],s*q[0]+l2(E.zo,0))}a=V(E.ax||0,140-p.a[1],s*p.a[0]);ep=E.epf?V(E.epf[0],E.epf[1],E.epf[2]*s):E.hangs?V(.35,-.3,s):bid(id)=='cross'?V(-1,.1,s*.9):V(-1,-.2,0);kp=V(1,0,s*.15)}
else{const q=near?p.w:p.v||p.w,b=near?p.a:p.b||p.a;const g=l2(E.g,16);w=W3(P2(q),E.gw?l2(E.gw[near?0:1],0):s*g+l2(E.zo,0));const st=E.st||9;a=W3(P2(b),s*st);
const sg=S.ew||1,d2=P2(q).sub(sh);d2.normalize();const n=V(d2.y,-d2.x,0).multiplyScalar(sg);ep=n.multiplyScalar(1).add(V(0,0,s*(E.fl||.1)));if(bid(id)=='press'||bid(id)=='pulldown')ep.set(.25,-1,s*.9);if(E.ep)ep.set(E.ep[0],E.ep[1],E.ep[2]*s);
const k2=P2(b).sub(hip).normalize();kp=V(-k2.y,k2.x,0).add(V(0,0,s*(E.kz||(st>12?.42:.06))));
if(bid(id)=='fstr'&&near){a.z=-7;kp.set(.3,.35,1)}}
if(E.arc&&u>0&&u<1){const Z=pose0(id,0).s[i],Y=pose0(id,1).s[i],sl=(a,b)=>{const la=a.length(),lb=b.length(),q=new T.Quaternion().setFromUnitVectors(a.clone().normalize(),b.clone().normalize()),v=a.clone().normalize().applyQuaternion(new T.Quaternion().slerp(q,u));return v.multiplyScalar(la+(lb-la)*u)};
if(E.arc=='sh')w=so.clone().add(sl(Z.w.clone().sub(Z.so),Y.w.clone().sub(Y.so)));else{const el=so.clone().add(sl(Z.el.clone().sub(Z.so),Y.el.clone().sub(Y.so)));w=el.clone().add(sl(Z.w.clone().sub(Z.el),Y.w.clone().sub(Y.el)));ep=Z.ep.clone().lerp(Y.ep,u)}}
const am=ik3(so,w,24,22,ep);const lg=ik3(hp,(near?E.liftn:E.lift)?a.clone().setY(a.y+Math.sin(Math.PI*u)*(near?E.liftn:E.lift)):a,34,34,kp);
if(p.o&&(near||E.both))o=W3(P2(p.o),lg.e.z);else{const a2=lg.e,k=lg.m;FT=(near?E.ftn:E.ftf)||E.ft;o=FT=='neu'?a2.clone().addScaledVector(lg.n,11).add(D(k,a2).normalize()):FT?a2.clone().add(V(FT[0],FT[1],0)):E.rt==2?(near?a2.clone().add(V(11,-2.8,s)):a2.clone().add(V(11-4*u,-2.8-5.7*u,s))):E.rt&&!near?a2.clone().add(V(7,-8.5,0)):bid(id)=='pushup'||bid(id)=='plank'||bid(id)=='incpush'?a2.clone().add(V(5,-7,0)):bid(id)=='crunch'?a2.clone().add(V(-11,-2.5,0)):bid(id)=='deadbug'?a2.clone().add(V(4,11,0)):bid(id)=='hang'||(E.hangs&&S.front)?a2.clone().add(V(8,-8,s)):(E.cyc&&a2.y>16)?a2.clone().add(V(9,-9,0)):bid(id)=='row'?a2.clone().add(V(5,11,0)):a2.clone().add(V(11,-2.8,s*(E.st>12?3.5:1)))}
Object.assign(R,{so,hp,el:am.m,w:am.e,ep:am.n,kn:lg.m,a:lg.e,kp:lg.n,o});J.s[i]=R});J.lie=!!E.lie;J.air=!!E.air;if(UP){[J.hip,J.mid,J.sh].forEach(q=>q.y+=UP);J.s.forEach(R=>{for(const k of E.abs||E.hand=='o'||E.hand=='f'&&E.hold?['so','hp']:['so','hp','w','el'])R[k].y+=UP})}return J}
/* Eszközök */
const seg=()=>{const g=new T.Group();sc.add(g);return g};
let gear=seg(),dyn=[];const bx=(x,y,z,w,h,d,m,r=0)=>{const o=mesh(new T.BoxGeometry(w,h,d),m,gear);o.position.set(x-100+w/2,140-y-h/2,z);o.rotation.z=r;return o},cy=(a,b,r,m,par=gear)=>{const d=b.clone().sub(a),o=mesh(new T.CylinderGeometry(r,r,d.length(),16),m,par);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o};
const pad=(a,b,w,m=PADM,t=6)=>{const A1=P2(a),B1=P2(b),d=B1.clone().sub(A1),o=mesh(new T.BoxGeometry(d.length(),t,w),m,gear);o.position.copy(A1).addScaledVector(d,.5);o.rotation.z=Math.atan2(d.y,d.x);return o};
const G3={
bench:(x,y,w)=>{x=+x;y=+y;w=+w;bx(x,y,0,w,7,25,PADM);bx(x+8,y+7,0,5,133-y,5,STEEL);bx(x+w-13,y+7,0,5,133-y,5,STEEL);bx(x+7,137,0,7,3,24,STEEL);bx(x+w-14,137,0,7,3,24,STEEL)},
seat:(x,y,w)=>{bx(+x,+y,0,+w,7,28,PADM);bx(+x+w/2-3,+y+7,0,6,133-y,6,STEEL);bx(+x+4,137,0,w-8,3,22,STEEL)},
rackbar:()=>{for(const s of[-1,1]){bx(20,0,s*44,7,140,7,STEEL);bx(27,103,s*44,62,4,4,RED)}bx(20,0,0,7,6,88,RED)},
incline:()=>{pad([106,119],[60,86],25);pad([104,117],[134,117],25);bx(108,120,0,6,20,6,STEEL);bx(90,137,0,40,3,22,STEEL)},
chair:()=>{pad([71,112],[64,54],25);pad([70,117],[108,117],27);bx(86,120,0,6,20,6,STEEL);bx(68,137,0,40,3,22,STEEL)},
towers:()=>{for(const s of[-1,1]){bx(97,-24,s*84,7,164,7,STEEL);bx(88,137,s*84,26,3,20,STEEL)}},
pullbar:()=>{for(const s of[-1,1])bx(96,-15,s*56,7,155,7,STEEL);cy(V(0,154,-56),V(0,154,56),1.8,RED)},
step:()=>bx(88,135,0,30,5,44,PADM),
lowbar:()=>{for(const q of[-1,1])bx(46,-15,q*48,7,155,7,STEEL);cy(P2([58,38.5]).setZ(-60),P2([58,38.5]).setZ(60),1.4,CHR)},
chestpad:()=>{pad([84,112],[128,60],24);pad([60,122],[84,122],24);bx(98,104,0,6,34,6,STEEL);bx(74,137,0,50,3,22,STEEL)},
scott:()=>{pad([99,50],[126,92],25);bx(116,88,0,6,50,6,STEEL);pad([122,112],[148,112],25);bx(100,137,0,50,3,22,STEEL)},
roller:()=>cy(V(12,3.6,2),V(12,3.6,20),3.6,YEL),
lowpul:()=>{bx(178,-28,0,7,168,9,STEEL);bx(168,128,0,11,9,8,STEEL);cy(P2([134,50]).setZ(-22),P2([134,50]).setZ(22),1.6,CHR);cy(P2([134,50]).setZ(20),P2([180,50]).setZ(4),1.4,STEEL)},
wall:()=>{for(const q of[-1,1])bx(140,-24,q*34,6,164,5,WOOD);for(let y=-18;y<136;y+=15)cy(V(40,140-y,-34),V(40,140-y,34),1.8,WOOD)},
wallb:()=>{const o=bx(38,-24,0,8,164,90,mat(0x8f8a88,.9))},
wallbars:()=>{for(const s of[-1,1])bx(64,-24,s*34,6,164,5,WOOD);for(let y=-18;y<136;y+=15)cy(V(-33,140-y,-34),V(-33,140-y,34),1.8,WOOD);cy(V(-8,153,-26),V(-8,153,26),1.8,WOOD);for(const s of[-1,1])cy(V(-33,153,s*26),V(-8,153,s*26),1.6,WOOD)},
tread:()=>{(M3.flat&&cur=='walk')?pad([30,140],[158,140],44,PADM,7):pad([30,144],[158,128],44,PADM,7);for(const s of[-1,1]){cy(P2([146,130]).setZ(s*24),P2([156,46]).setZ(s*24),2.4,STEEL);cy(P2([156,56]).setZ(s*24),P2([122,58]).setZ(s*24),2,STEEL)}const c=pad([152,52],[160,38],50,STEEL,4)},
};
const wire=(m=CHR,q=.55)=>{const o=mesh(new T.CylinderGeometry(q,q,1,8),m,gear);o.castShadow=false;return(a,b)=>{const d=b.clone().sub(a),l=d.length();o.scale.y=l;o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}};
const plate=(r,w,m=IRON)=>{const o=mesh(new T.CylinderGeometry(r,r,w,36),m);o.rotation.x=Math.PI/2;return o};
function buildGear(id){gear.traverse(o=>o.geometry?.dispose());sc.remove(gear);gear=seg();dyn=[];const S=A[id],bnd=()=>wire(RED,.95),mid=(J)=>J.s[0].w.clone().add(J.s[1].w).multiplyScalar(.5);
(S.p||[]).forEach(q=>{const[k,...r]=q.split(' ');G3[k]?.(...r)});
if(S.band){const w=bnd();dyn.push(J=>w(grip(J,0),grip(J,1)))}
if(S.bandf)[0,1].forEach(i=>{const w=bnd();dyn.push(J=>w(J.s[i].a.clone().add(V(4,-5,0)),grip(J,i)))});
if(S.banda){const n=wire(S.steel?CHR:RED,S.steel?.55:.95),an=P2(S.banda);dyn.push(J=>{const R=J.s[1];n(an,S.bandt?R.a.clone().lerp(R.o,.8).add(V(0,3,0)):R.a.clone())});if(!S.steel&&!S.bandt){const f=bnd();dyn.push(J=>{const L=J.s[0];f(an.clone().setZ(-4),L.a)})}}
if(S.towel)bx(98,138.6,9,34,1.6,16,YEL);
if(S.bar=='disc'){const o=plate(10.5,3.5);gear.add(o);const h=plate(3,4.2,STEEL);gear.add(h);dyn.push(J=>{const m=mid(J),d=D(J.s[1].el,J.s[1].w).setZ(0).normalize();m.copy(grip(J,0)).add(grip(J,1)).multiplyScalar(.5);for(const q of[o,h]){q.position.copy(m);q.quaternion.setFromUnitVectors(V(0,1,0),d)}})}
const grip=(J,i)=>J.s[i].g.clone();
if(S.bar=='plate'){const g=new T.Group();gear.add(g);const L=S.small?52:78;cy(V(0,0,-L),V(0,0,L),1.3,CHR,g);for(const s of[-1,1])(S.small?[[9,3,35]]:bid(id)=='thrust'?[[10,5,51]]:[[16,4,51],[12,3,55]]).forEach(([r,w,z])=>{const o=plate(r,w);o.position.z=s*z;g.add(o);const h=plate(4,w+.6,STEEL);h.position.z=s*z;g.add(h)});dyn.push(J=>{const a=grip(J,0),b=grip(J,1);g.position.copy(a).add(b).multiplyScalar(.5);g.position.z=0;if(J.bar)g.position.copy(J.bar)})}
if(/^db/.test(S.bar||'')){const mk=()=>{const g=new T.Group();gear.add(g);cy(V(0,0,-8),V(0,0,8),1.3,CHR,g);for(const s of[-1,1]){const o=plate(5.6,6);o.position.z=s*8.5;g.add(o)}return g};
if(S.bar=='dbv'){const g=mk();g.rotation.x=Math.PI/2;g.scale.setScalar(1.25);dyn.push(J=>{g.position.copy(mid(J)).addScaledVector(J.fw,3)})}
else[0,1].forEach(i=>{if(X3[id].one&&!i)return;const g=mk();dyn.push(J=>{g.position.copy(grip(J,i));g.quaternion.setFromUnitVectors(V(0,0,1),RS[i].ht.clone().applyQuaternion(J.s[i].hq))})})}
const SC={side:[158,1],low:[8,1],mid:[112,1],cross:[8,-1],crossmid:[116,-1],mid1:[108,1,1],high1:[158,1,1]}[S.cable];
if(SC)[0,1].forEach(i=>{if(SC[2]&&!i)return;const w=wire(),s=i?1:-1;dyn.push(J=>w(V(0,SC[0],s*80*SC[1]),grip(J,i)))});
else if(S.cable){const an=P2(S.cable);bx(S.cable[0]-5,S.cable[1]-4,0,10,9,8,STEEL);bx(S.cable[0]<100?S.cable[0]-12:S.cable[0]+5,-28,0,7,168,9,STEEL);if(S.cable[1]<0&&S.cable[0]<160)bx(S.cable[0],-30,0,110,6,9,STEEL),bx(S.cable[0]+104,-30,0,7,170,9,STEEL);const w=S.rbc?bnd():wire();
if(X3[id].one)dyn.push(J=>w(an,grip(J,1)));else if(X3[id].bar3){const b=cy(V(0,0,-42),V(0,0,42),1.4,CHR);dyn.push(J=>{const m=grip(J,0).add(grip(J,1)).multiplyScalar(.5);b.position.copy(m);w(an,m)})}
else{const r=[wire(),wire()];dyn.push(J=>{const a=grip(J,0),b=grip(J,1),m=a.clone().add(b).multiplyScalar(.5),k=m.clone().add(an.clone().sub(m).normalize().multiplyScalar(bid(id)=='row'?6:11));w(an,k);r[0](k,a);r[1](k,b)})}}
if(id=='row'||id=='widerow')bx(147,104,0,4,34,46,STEEL);
if(bid(id)=='foot'){const t=cy(V(-5,7,-16),V(-5,7,16),2.6,YEL)}
}
/* Mozgáspálya és ízületi ív */
let path=null;const dot=mesh(new T.SphereGeometry(2.6,16,12),new T.MeshBasicMaterial({color:0xe4ec1a}));dot.castShadow=false;sc.add(dot);
const track=(id,J)=>{const E=X3[id],n=J.s[1],m=J.s[0];switch(E.tk){case'hip':return J.hip.clone().setZ(21);case'bar':return (J.bar||J.hip).clone().setZ(0);case'heel':return n.a.clone().add(V(-5,-3,6));case'toe':return n.o.clone();case'knee':return n.kn.clone();case'ank':return n.a.clone();case'fank':return m.a.clone();case'sh':return J.sh.clone().setZ(22);case'head':return J.head.clone();default:return n.g.clone().add(V(0,0,5))}};
function buildPath(id){if(path){path.traverse(o=>o.geometry?.dispose());sc.remove(path)}path=null;const E=X3[id];dot.visible=!E.hold&&!E.cyc;if(E.hold||E.cyc)return;const pts=Array.from({length:25},(_,i)=>track(id,pose(id,i/24)));path=new T.Group();const m=new T.MeshBasicMaterial({color:0xe4ec1a,transparent:true,opacity:.55,depthTest:false});const t=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),40,.8,8),m);t.renderOrder=3;path.add(t);for(const q of[pts[0],pts[24]]){const r=new T.Mesh(new T.SphereGeometry(2.1,14,10),new T.MeshBasicMaterial({color:0xffffff,depthTest:false,transparent:true}));r.renderOrder=4;r.position.copy(q);path.add(r)}dot.material.depthTest=false;dot.material.transparent=true;dot.renderOrder=5;sc.add(path)}
const ang=(a,b,c)=>a.clone().sub(b).angleTo(c.clone().sub(b))*180/Math.PI,JN={elbow:'Könyök',knee:'Térd',hip:'Csípő',shoulder:'Váll',ankle:'Boka'};
const joint=(id,J)=>{const R=J.s[1];switch(X3[id].j){case'elbow':return ang(R.so,R.el,R.w);case'knee':return ang(R.hp,R.kn,R.a);case'hip':return ang(J.sh,J.hip,R.kn.clone().setZ(0));case'shoulder':return ang(J.hip.clone().setZ(R.so.z),R.so,R.w);case'ankle':return ang(R.kn,R.a,R.o)}};
/* Kezelőfelület */
box.append(rn.domElement);const hud=$n('div','hud','<b></b><span></span>'),deg=$n('div','deg'),ctl=$n('div','ctl',`<button data-v="q">Térben</button><button data-v="side">Oldal</button><button data-v="front">Elöl</button><button data-v="back">Hátul</button><button data-p="1">Szünet</button><button data-l="1">Lassítva</button>`),rom=$n('div','romw','<input type="range" min="0" max="100" value="0" aria-label="Mozdulat léptetése"><div class="rl"><span></span><span></span></div>'),inf=$n('div','mw');
box.append(hud,deg);const under=$n('div','under');const more=$n('button','more','Nézetek és mozgástartomány');more.addEventListener('click',e=>{e.stopPropagation();M3.open=!M3.open;more.textContent=M3.open?'Kevesebb':'Nézetek és mozgástartomány'});under.append(inf,rom,ctl,more);box.append(under);
let cur=null,az=.6,el=.18,taz=.6,tel=.18,dist=360,tgt=V(0,70,0),time=0,lastT=0,paused=false,slow=false,ext=null,uNow=0,lastW=0,bars=[];
const VW={q:.62,side:0,front:Math.PI/2,back:-Math.PI/2+.5,sb:-.55};
const view=k=>{taz=VW[k];tel=k=='q'?.2:.12;ctl.querySelectorAll('[data-v]').forEach(b=>b.classList.toggle('on',b.dataset.v==k))};
ctl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();if(b.dataset.v)view(b.dataset.v);if(b.dataset.p){paused=!paused;if(!paused)ext=null}if(b.dataset.l)slow=!slow;sync()});
const sync=()=>{const p=ctl.querySelector('[data-p]');p.textContent=paused?'Lejátszás':'Szünet';ctl.querySelector('[data-l]').classList.toggle('on',slow)};
rom.firstChild.addEventListener('input',e=>{e.stopPropagation();paused=true;ext=+e.target.value/100;sync()});
let drag=null;rn.domElement.addEventListener('pointerdown',e=>{drag=[e.clientX,e.clientY,taz,tel];rn.domElement.setPointerCapture(e.pointerId)});rn.domElement.addEventListener('pointermove',e=>{if(!drag)return;taz=drag[2]-(e.clientX-drag[0])*.011;tel=Math.max(-.1,Math.min(1.2,drag[3]+(e.clientY-drag[1])*.006));az=taz;el=tel});for(const t of['pointerup','pointercancel'])rn.domElement.addEventListener(t,()=>drag=null);
function load(id){cur=id;time=0;ext=null;paused=matchMedia('(prefers-reduced-motion: reduce)').matches;if(paused)ext=.5;buildGear(id);buildPath(id);const E=X3[id];setGlow(E);const bb=new T.Box3();for(const u of[0,.5,1]){const J=pose(id,u);[J.hip,J.sh,J.head,...J.s.flatMap(R=>[R.g,R.a,R.el,R.kn,R.o])].forEach(q=>bb.expandByPoint(q))}bb.min.y=Math.min(bb.min.y,0);const sz=bb.getSize(V());bb.getCenter(tgt);dist=Math.max(sz.y+26,Math.hypot(sz.x,sz.z)*.86+22,112);
view(E.cam);az=taz;el=tel;const j=E.j?[joint(id,pose(id,0)),joint(id,pose(id,1))]:null;E.jr=j;
rom.querySelectorAll('.rl span').forEach((s,i)=>s.textContent=(i?'Vég: ':'Kezdő: ')+E.rom[i]+'.');rom.firstChild.hidden=!!E.cyc;
inf.innerHTML=[...E.m[0].map(k=>[k,1]),...E.m[1].map(k=>[k,0])].map(([k,p])=>`<div class="mb${p?' p':''}"><span>${MUS[k]}</span><span class="trk"><i></i></span></div>`).join('')+'<small>Az izommunka és a szög szemléltető érték, nem mérés.</small>';bars=[...inf.querySelectorAll('i')];sync()}
const ease=z=>(1-Math.cos(Math.PI*z))/2;
function state(id,t){const E=X3[id],S=A[id];if(E.cyc){const T1=S.fast?.42:.72,c=t/T1,ph=c%2;S.dir=ph<1?1:-1;const z=ph<1?ph:2-ph;return{u:ease(z),a:.55+.45*Math.sin(c*Math.PI)**2,l:E.ph[0],s:'Egyenletes ritmus',cy:c}}
if(E.hold)return{u:ease((t/2.4)%2<1?(t/2.4)%1:1-(t/2.4)%1),a:.85+.15*Math.sin(t*2.5),l:'Tartsd feszesen',s:'Lélegezz egyenletesen'};
const[tc,th,te]=E.tp||[1.4,.8,3],rest=.7,N=tc+th+te+rest;let q=t%N,x,a,l,s;
if(E.c){if(q<tc){x=ease(q/tc);a=.55+.45*x;l=E.ph[0];s=`Emelés, ${Math.min(Math.ceil(tc),Math.floor(q)+1)}. mp`}else if((q-=tc)<th){x=1;a=1;l='Feszíts rá, tartsd';s='Véghelyzet'}else if((q-=th)<te){x=1-ease(q/te);a=.35+.35*x;l=E.ph[1];s=`Fékezés, ${Math.min(Math.ceil(te),Math.floor(q)+1)}. mp`}else{x=0;a=.3;l='Maradj feszes';s='Kezdőhelyzet'}}
else{if(q<te){x=ease(q/te);a=.35+.35*x;l=E.ph[1];s=`Fékezés, ${Math.min(Math.ceil(te),Math.floor(q)+1)}. mp`}else if((q-=te)<th){x=1;a=.75;l='Állj meg, ne rugózz';s='Alsó helyzet'}else if((q-=th)<tc){x=1-ease(q/tc);a=1-.3*(1-x);l=E.ph[0];s=`Emelés, ${Math.min(Math.ceil(tc),Math.floor(q)+1)}. mp`}else{x=0;a=.35;l='Maradj feszes';s='Kezdőhelyzet'}}
if(bid(id)=='deadbug'){l=l.replace('Állj meg, ne rugózz','Tartsd, derék a földön')}return{u:x,a,l,s}}
function draw(id,st){const J=pose(id,st.u,1);dyn.forEach(f=>f(J));uP.value=st.a;uS.value=st.a*.75;act=[st.a,st.a*.6];if(dot.visible)dot.position.copy(track(id,J));return J}
let act=[0,0];
M3.pose=pose;
M3.reset=()=>cur=null;
const find=()=>{const h=[...document.querySelectorAll('[data-m3]')];return h.find(x=>x.closest('#sheet'))||h[0]};
const mount=M3.mount=()=>{const h=find();if(h&&box.parentNode!==h){h.append(box);lastW=0}};
function loop(ts){requestAnimationFrame(loop);const host=find();if(!host||document.hidden){lastT=ts;return}
mount();const id=host.dataset.m3;box.classList.toggle('mini','mini'in host.dataset);box.classList.toggle('fold','fold'in host.dataset&&!M3.open);more.hidden=!('fold'in host.dataset);if(id!==cur)load(id);
const cw=rn.domElement.parentNode.clientWidth,ch=Math.round(Math.min(cw*('mini'in host.dataset?.8:.82),innerHeight*('mini'in host.dataset?.36:.44)));if(cw!==lastW||box.h!==ch){lastW=cw;box.h=ch;rn.setSize(cw,ch,false);rn.domElement.style.height=ch+'px';cam.aspect=cw/ch;cam.updateProjectionMatrix()}
const dt=ts-lastT;if(!paused)time+=Math.min(.1,dt/1000)*(slow?.45:1);lastT=ts;
// gyengébb telefonon kisebb felbontás és ritkább kép; álló képnél nincs újrarajzolás
if(dt<400){avg+=(dt-avg)*.06;if(++nf>45&&avg>42&&lvl<2){lvl++;nf=0;avg=20;rn.setPixelRatio(lvl>1?.75:1);if(lvl>1)key.castShadow=false;lastW=0}}
const sg=[id,ext,paused,cw,ch,lvl].join();if(paused&&sg===sig&&!M3.dirty&&Math.abs(taz-az)+Math.abs(tel-el)<.002)return;sig=sg;M3.dirty=0;if(lvl>1&&!paused&&(odd=!odd))return;frameAt(id)}
let avg=20,nf=0,lvl=0,sig='',odd=false;
function frameAt(id){const E=X3[id],st=state(id,time);if(ext!=null){st.u=ext;st.a=E.c?.4+.6*ext:.45+.4*ext;st.l=ext<.04?E.rom[0]:ext>.96?E.rom[1]:'Mozdulat közben';st.s='Léptetés'}uNow=st.u;const J=draw(id,st);
const h=hud.children;if(h[0].textContent!==st.l)h[0].textContent=st.l;if(h[1].textContent!==st.s)h[1].textContent=st.s;
const d=E.jr&&`${JN[E.j]}: ${Math.round(joint(id,J))}°`+(E.cyc?'':`  (${Math.round(E.jr[0])}° → ${Math.round(E.jr[1])}°)`);deg.textContent=d||'';deg.hidden=!d;if(ext==null)rom.firstChild.value=st.u*100;
[...E.m[0],...E.m[1]].forEach((k,i)=>bars[i]&&(bars[i].style.width=Math.round(act[E.m[0].includes(k)?0:1]*100)+'%'));
az+=(taz-az)*.12;el+=(tel-el)*.12;const as=cam.aspect,D=dist/2/Math.tan(cam.fov*Math.PI/360)/Math.min(1,as*.95);cam.position.set(tgt.x+Math.sin(az)*Math.cos(el)*D,tgt.y+Math.sin(el)*D,tgt.z+Math.cos(az)*Math.cos(el)*D);cam.lookAt(tgt);key.target.position.copy(tgt);rn.render(sc,cam)}
M3.snap=(id,u,v,w=300,h=300,ty='image/jpeg')=>{if(cur!==id)load(id);if(v)view(v);az=taz;el=tel;rn.setPixelRatio(1);rn.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();paused=true;ext=u;frameAt(id);return rn.domElement.toDataURL(ty,.85)};
requestAnimationFrame(loop)}
}
