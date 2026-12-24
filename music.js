// Beépített, valós időben generált zene hat stílusban, plusz jelzőhangok
const STYLES={
rock:{n:'Rock',bpm:132,d:'Torzított gitár, kemény dob',root:40,prog:[0,0,5,3],k:'x...x...x.x.x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'x.xxx.xxx.xxx.xx'},
hiphop:{n:'Hiphop',bpm:92,d:'Mély basszus, lassú ütem',root:36,prog:[0,0,3,-2],k:'x..x..x...x.....',s:'....x.......x..x',h:'x.xxx.x.x.xxx.x.',b:'x..x......x..x..'},
techno:{n:'Techno',bpm:134,d:'Négynegyedes lüktetés',root:33,prog:[0,0,0,3],k:'x...x...x...x...',s:'....x.......x...',h:'..x...x...x...x.',b:'.xxx.xxx.xxx.xxx'},
dnb:{n:'Drum and bass',bpm:172,d:'A leggyorsabb ütem',root:33,prog:[0,0,-4,-2],k:'x.........x.....',s:'....x.......x...',h:'x.x.x.x.x.x.x.xx',b:'x.....x...x.....'},
synth:{n:'Synthwave',bpm:112,d:'Nyolcvanas évek szintije',root:33,prog:[0,-4,3,-2],k:'x...x...x...x...',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'x.x.x.x.x.x.x.x.',arp:1},
lofi:{n:'Lo-fi',bpm:78,d:'Nyugodt, nyújtáshoz is jó',root:41,prog:[0,5,-2,3],k:'x.....x.x.......',s:'....x.......x...',h:'x.x.x.x.x.x.x.x.',b:'x.......x...x...',pad:1}};
const Music={ctx:null,on:false,style:'rock',vol:.5,step:0,next:0,
init(){if(this.ctx){if(this.ctx.state!='running')this.ctx.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=this.ctx=new C();this.master=c.createGain();this.master.gain.value=this.vol*.6;const cmp=c.createDynamicsCompressor();this.master.connect(cmp).connect(c.destination);this.sfx=c.createGain();this.sfx.gain.value=.5;this.sfx.connect(c.destination);
const n=c.createBuffer(1,c.sampleRate,c.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;this.noise=n;this.dist=c.createWaveShaper();const cv=new Float32Array(256);for(let i=0;i<256;i++)cv[i]=Math.tanh((i/128-1)*7);this.dist.curve=cv;const lp=c.createBiquadFilter();lp.frequency.value=2600;const dg=c.createGain();dg.gain.value=.13;this.dist.connect(lp).connect(dg).connect(this.master)},
env(t,a,d,to=this.master){const g=this.ctx.createGain();g.gain.setValueAtTime(a,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);g.connect(to);return g},
osc(type,f,t,d,a,to){const o=this.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(this.env(t,a,d,to));o.start(t);o.stop(t+d);return o},
hit(t,d,a,f,type){const s=this.ctx.createBufferSource();s.buffer=this.noise;const q=this.ctx.createBiquadFilter();q.type=type;q.frequency.value=f;s.connect(q).connect(this.env(t,a,d));s.start(t,Math.random()*.5,d)},
play16(t){const S=STYLES[this.style],i=this.step%16,bar=Math.floor(this.step/16),x=S.prog[Math.floor(bar/2)%4],hz=m=>440*2**((m-69)/12),L=60/S.bpm/4,r=S.root+x,big=bar%8;
if(S.k[i]=='x'){const o=this.osc('sine',150,t,.3,.95);o.frequency.exponentialRampToValueAtTime(42,t+.11)}
if(S.s[i]=='x'){this.hit(t,S.pad?.12:.2,S.pad?.22:.5,1700,'highpass');this.osc('triangle',190,t,.1,.3)}
if(S.h[i]=='x'&&big>0)this.hit(t,.04,i%4?.1:.17,8000,'highpass');
if(S.b[i]=='x'){if(this.style=='rock'){for(const q of[0,7,12])this.osc('sawtooth',hz(r+q),t,L*1.6,.3,this.dist);this.osc('triangle',hz(r),t,L*1.5,.4)}else{const o=this.osc(this.style=='hiphop'||S.pad?'sine':'sawtooth',hz(r),t,L*(this.style=='hiphop'||this.style=='dnb'?4:1.4),this.style=='hiphop'||S.pad?.6:.2);if(this.style=='hiphop')this.osc('triangle',hz(r+12),t,L*2,.12)}}
if(S.arp){const a=[0,3,7,12,15,12,7,3];this.osc('square',hz(r+36+a[i%8]),t,L*1.8,.05)}
if((S.pad||S.arp||this.style=='dnb')&&i==0)for(const q of[0,3,7,10])this.osc('triangle',hz(r+24+q),t,L*15,.07);
if(this.style=='techno'&&big>=4&&[0,3,6,10,14].includes(i))this.osc('square',hz(r+36+(i%3?3:0)),t,.12,.06);
if(this.style=='hiphop'&&big>=2&&[0,6,11].includes(i))this.osc('triangle',hz(r+36+[0,3,7][i%3]),t,.35,.12);
if(this.style=='rock'&&big>=4&&i%4==0)this.osc('sawtooth',hz(r+24+[0,3,5,7][i/4]),t,L*3,.16,this.dist);
if(big==0&&i==0&&!S.pad)this.hit(t,1,.22,5000,'highpass')},
loop(){if(!this.on)return;if(this.next<this.ctx.currentTime)this.next=this.ctx.currentTime+.05;while(this.next<this.ctx.currentTime+1.2){this.play16(this.next);this.next+=60/STYLES[this.style].bpm/4;this.step++}},
start(st){if(st)this.style=st;this.init();if(!this.ctx)return;this.on=true;this.step=0;this.next=this.ctx.currentTime+.08;this.master.gain.setTargetAtTime(this.vol*.6,this.ctx.currentTime,.05);clearInterval(this.iv);this.iv=setInterval(()=>this.loop(),200);this.loop()},
stop(){this.on=false;clearInterval(this.iv);if(this.ctx)this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.05)},
setVol(v){this.vol=v;if(this.on)this.master.gain.setTargetAtTime(v*.6,this.ctx.currentTime,.05)},
beep(f=880,d=.16,at=0){if(!this.ctx)return;const t=this.ctx.currentTime+at;if(this.on){const g=this.master.gain;g.setTargetAtTime(this.vol*.15,t,.03);g.setTargetAtTime(this.vol*.6,t+.5,.15)}this.osc('square',f,t,d,.5,this.sfx)}};
