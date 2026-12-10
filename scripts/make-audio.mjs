import fs from 'node:fs';
import path from 'node:path';
const rate=48000, duration=10, n=rate*duration;
const left=new Float32Array(n), right=new Float32Array(n);
const add=(t,len,fn,vol=.3,pan=0)=>{
 const start=Math.floor(t*rate), count=Math.min(Math.floor(len*rate),n-start);
 for(let i=0;i<count;i++){
  const x=i/rate, env=Math.min(1,i/500)*Math.max(0,1-i/count);
  const v=fn(x)*env*vol;
  const k=start+i; left[k]+=v*(pan>0?1-pan:1); right[k]+=v*(pan<0?1+pan:1);
 }
};
const noise=(x)=>Math.sin(x*997)*.45+Math.sin(x*2171)*.2+Math.sin(x*71)*.25;
[.25,.65,1.05,1.45,1.85,2.2,2.6,3.0,3.4,3.8,4.2,4.6,5.0,5.4,5.8,6.2,6.6,7.0,7.4,7.8,8.2,8.6,9.0].forEach((t,i)=>add(t,.12,x=>Math.sin(2*Math.PI*(95+i%2*22)*x)+noise(x)*.2,.22,(i%2?-.5:.5)));
add(2.3,.8,x=>noise(x)*.7,.18);
add(4.1,.55,x=>Math.sin(2*Math.PI*(620-420*x)*x)+noise(x)*.25,.22);
add(4.55,.45,x=>Math.sin(2*Math.PI*(780+180*Math.sin(x*20))*x),.2);
add(7.2,.65,x=>Math.sin(2*Math.PI*110*x)*Math.exp(-x*4)+noise(x)*.2,.4);
add(8.0,.7,x=>Math.sin(2*Math.PI*(180+90*Math.sin(x*8))*x)*Math.exp(-x*2),.35);
const notes=[261.63,329.63,392,523.25,392,329.63,293.66,349.23,440,587.33,440,349.23];
notes.forEach((hz,i)=>add(i*.78,.7,x=>Math.sin(2*Math.PI*hz*x)+.22*Math.sin(2*Math.PI*hz*2*x),.09,Math.sin(i)*.35));
function pcm16(v){return Math.max(-32768,Math.min(32767,Math.round(v*32767)));}
const data=Buffer.alloc(n*4);
for(let i=0;i<n;i++){data.writeInt16LE(pcm16(Math.tanh(left[i])),i*4);data.writeInt16LE(pcm16(Math.tanh(right[i])),i*4+2);}
const h=Buffer.alloc(44);h.write('RIFF',0);h.writeUInt32LE(36+data.length,4);h.write('WAVE',8);h.write('fmt ',12);h.writeUInt32LE(16,16);h.writeUInt16LE(1,20);h.writeUInt16LE(2,22);h.writeUInt32LE(rate,24);h.writeUInt32LE(rate*4,28);h.writeUInt16LE(4,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(data.length,40);
fs.mkdirSync('public',{recursive:true});fs.writeFileSync(path.join('public','mix.wav'),Buffer.concat([h,data]));
console.log('Generated 10-second stereo soundtrack: public/mix.wav');
