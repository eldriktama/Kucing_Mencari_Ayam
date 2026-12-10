import fs from 'node:fs';
const SR=48000,D=10,N=SR*D,L=new Float32Array(N),R=new Float32Array(N);
const add=(t,d,fn,vol=.2,pan=0)=>{const st=Math.floor(t*SR),len=Math.min(Math.floor(d*SR),N-st);for(let i=0;i<len;i++){const x=i/SR,e=Math.min(1,i/180)*Math.pow(Math.max(0,1-i/len),.65),s=fn(x)*e*vol,k=st+i;L[k]+=s*(pan>0?1-pan:1);R[k]+=s*(pan<0?1+pan:1);}};
const noise=(x,n=1)=>Math.sin(x*1703+n)*.42+Math.sin(x*2931+n*7)*.24+Math.sin(x*733+n*3)*.2+Math.sin(x*111+n)*.14;
const notes=[523.25,659.25,783.99,659.25,587.33,698.46,880,698.46,523.25,659.25,783.99,1046.5,880,783.99,659.25,587.33];
notes.forEach((hz,i)=>add(i*.58,.42,x=>(Math.sin(2*Math.PI*hz*x)+.24*Math.sin(4*Math.PI*hz*x))*Math.exp(-x*3.5),.105,Math.sin(i*.8)*.55));
[130.81,164.81,196,164.81,146.83,174.61,220,174.61].forEach((hz,i)=>add(i*1.16,.8,x=>Math.sin(2*Math.PI*hz*x)*Math.exp(-x*2.2),.11));
for(let t=0;t<10;t+=.58){add(t,.13,x=>Math.sin(2*Math.PI*(95-55*x)*x)*Math.exp(-x*22),.25);if(t%1.16>.3)add(t+.28,.11,x=>noise(x,4)*Math.exp(-x*28),.075);}
const fx=(t,d,fn,vol=.2,pan=0)=>add(t,d,fn,vol,pan);
[.18,.52,.86,1.2,1.54,1.88].forEach((t,i)=>fx(t,.18,x=>Math.sin(2*Math.PI*(150-80*x)*x)*Math.exp(-x*12)+noise(x,i)*.16,.18,i%2?-.5:.5));
fx(2.18,.62,x=>noise(x,8)*(.4+.6*Math.sin(x*22)**2),.13);
fx(2.95,.22,x=>Math.sin(2*Math.PI*(420+500*x)*x)*Math.exp(-x*7),.18);
fx(3.5,.4,x=>Math.sin(2*Math.PI*(660+80*Math.sin(x*26))*x)*Math.exp(-x*4),.16);
fx(4.02,.32,x=>Math.sin(2*Math.PI*(850-540*x)*x)*Math.exp(-x*8),.22);
fx(4.42,.4,x=>noise(x,11)*Math.exp(-x*6)+Math.sin(2*Math.PI*260*x),.2);
fx(5,.28,x=>Math.sin(2*Math.PI*(100+45*Math.sin(x*40))*x)*Math.exp(-x*7),.22);
fx(6.15,.4,x=>Math.sin(2*Math.PI*(900-760*x)*x)*Math.exp(-x*6),.23);
fx(7.05,.5,x=>Math.sin(2*Math.PI*115*x)*Math.exp(-x*5)+noise(x,19)*.22,.34);
fx(8.55,.9,x=>Math.sin(2*Math.PI*(190+80*Math.sin(x*9))*x)*Math.exp(-x*2.2),.18);
// Character and action cues, synthesized locally (no paid API or external assets).
fx(1.28,.34,x=>Math.sin(2*Math.PI*(520-260*x)*x)*Math.exp(-x*5)+noise(x,31)*.12,.17,-.2);
fx(3.28,.22,x=>Math.sin(2*Math.PI*(780-420*x)*x)*Math.exp(-x*12)+noise(x,41)*.1,.18,.35);
fx(4.08,.16,x=>noise(x,52)*Math.exp(-x*18),.2,-.3);
[4.75,5.18,5.62,6.06,6.5,6.94,7.38].forEach((t,i)=>fx(t,.12,x=>Math.sin(2*Math.PI*(170-90*x)*x)*Math.exp(-x*18),.14,i%2?-.35:.35));
fx(7.82,.55,x=>noise(x,61)*Math.exp(-x*5)+Math.sin(2*Math.PI*(220-110*x)*x)*Math.exp(-x*4),.23,.2);
fx(9.15,.28,x=>Math.sin(2*Math.PI*(610-330*x)*x)*Math.exp(-x*8)+noise(x,73)*.12,.18,.25);
const pcm=x=>Math.round(Math.max(-1,Math.min(1,Math.tanh(x*1.1)))*32767),data=Buffer.alloc(N*4);
for(let i=0;i<N;i++){data.writeInt16LE(pcm(L[i]),i*4);data.writeInt16LE(pcm(R[i]),i*4+2);}
const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+data.length,4);h.write('WAVE',8);h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(SR,24);h.writeUInt32LE(SR*4,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);
fs.mkdirSync('public',{recursive:true});fs.writeFileSync('public/mix.wav',Buffer.concat([h,data]));console.log('10-second stereo cartoon score and synced procedural SFX generated.');
