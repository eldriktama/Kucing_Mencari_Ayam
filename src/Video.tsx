import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};
const mix = (f:number, a:number, b:number, x:number, y:number) => interpolate(f,[a,b],[x,y],clamp);

const Cat: React.FC<{x:number;y:number;scale?:number;run?:boolean;scared?:boolean;roll?:boolean}> = ({x,y,scale=1,run=false,scared=false,roll=false}) => {
  const f=useCurrentFrame();
  const bob=run ? Math.sin(f*0.72)*17 : Math.sin(f*0.12)*3;
  const leg=Math.sin(f*0.95)*22;
  const tilt=roll ? mix(f,210,285,0,720) : (run ? Math.sin(f*.55)*-8 : 0);
  return <g transform={`translate(${x} ${y+bob}) rotate(${tilt}) scale(${scale})`}>
    <ellipse cx="0" cy="142" rx="105" ry="23" fill="#263b27" opacity=".18"/>
    <path d="M-65 88 Q-145 55 -130 -8 Q-121 -47 -89 -24 Q-55 8 -96 52" fill="none" stroke="#d87527" strokeWidth="27" strokeLinecap="round"/>
    <path d="M-63 86 Q-124 54 -113 7" fill="none" stroke="#f6a34e" strokeWidth="9" strokeLinecap="round"/>
    <ellipse cx="0" cy="62" rx="78" ry="91" fill="#ed8a35"/>
    <ellipse cx="0" cy="80" rx="46" ry="55" fill="#ffd7a0"/>
    <path d="M-65 3 L-82 -83 Q-84 -101 -66 -91 L-23 -55 Q0 -65 24 -55 L65 -91 Q83 -101 82 -82 L65 4" fill="#e77d2d" stroke="#a94c22" strokeWidth="7"/>
    <path d="M-64 -68 L-48 -25 L-29 -48 M64 -68 L48 -25 L29 -48" fill="#f7b2a0"/>
    <ellipse cx="0" cy="-5" rx="72" ry="58" fill="#f29a43"/>
    <ellipse cx="-29" cy="-11" rx="13" ry={scared?21:15} fill="#fff"/>
    <ellipse cx="29" cy="-11" rx="13" ry={scared?21:15} fill="#fff"/>
    <ellipse cx="-27" cy="-8" rx="6" ry="9" fill="#25232a"/>
    <ellipse cx="31" cy="-8" rx="6" ry="9" fill="#25232a"/>
    <path d="M-8 13 Q0 5 8 13 Q3 24 0 24 Q-4 22 -8 13" fill="#9f4542"/>
    <path d="M0 23 Q-9 35 -19 27 M0 23 Q9 35 19 27" fill="none" stroke="#6f392e" strokeWidth="4" strokeLinecap="round"/>
    <path d="M-48 42 Q-65 34 -80 40 M48 42 Q65 34 80 40" stroke="#fff0d8" strokeWidth="4" strokeLinecap="round"/>
    <path d="M-48 112 Q-80 134 -88 158 M42 112 Q73 135 83 157" stroke="#b95c29" strokeWidth="20" strokeLinecap="round"/>
    <path d="M-88 158 l-14 7 M83 157 l15 8" stroke="#f4bd69" strokeWidth="12" strokeLinecap="round"/>
    {run && <path d={`M-115 15 l-40 -12 M-119 40 l-44 10 M-106 64 l-34 22`} stroke="#fff8dc" strokeWidth="8" strokeLinecap="round"/>}
  </g>;
};

const Chicken: React.FC<{x:number;y:number;scale?:number;running?:boolean;mock?:boolean}> = ({x,y,scale=1,running=false,mock=false}) => {
 const f=useCurrentFrame(); const hop=running?Math.abs(Math.sin(f*.8))*20:Math.sin(f*.12)*3;
 return <g transform={`translate(${x} ${y-hop}) scale(${scale})`}>
  <ellipse cx="0" cy="105" rx="72" ry="15" fill="#263b27" opacity=".16"/>
  <ellipse cx="0" cy="35" rx="66" ry="72" fill="#fff8e8" stroke="#d7cbb3" strokeWidth="5"/>
  <ellipse cx="-23" cy="48" rx="32" ry="39" fill="#f0e4ce"/>
  <path d="M-45 -18 Q-65 -68 -38 -72 Q-18 -78 -13 -42 Q8 -90 26 -63 Q41 -40 17 -18" fill="#d94e39"/>
  <path d="M-12 -28 L-3 -8 L8 -28" fill="#ef9d35"/>
  <circle cx="35" cy="0" r="10" fill="#fff"/><circle cx="38" cy="1" r="5" fill="#25232a"/>
  <path d="M60 18 l32 9 -32 10" fill="#efa12e"/>
  <path d="M-42 92 l-9 35 M23 93 l8 34" stroke="#d98c2f" strokeWidth="9" strokeLinecap="round"/>
  <path d="M-64 127 l-18 8 M-64 127 l-4 15 M31 127 l18 8 M31 127 l4 15" stroke="#d98c2f" strokeWidth="7" strokeLinecap="round"/>
  {mock && <path d="M26 22 Q40 12 53 22" fill="none" stroke="#4d4036" strokeWidth="4"/>}
 </g>;
};

const Burst: React.FC<{x:number;y:number;size:number}> = ({x,y,size}) => <g transform={`translate(${x} ${y}) scale(${size})`} fill="#ffda55" stroke="#f58a2e" strokeWidth="5">
 {Array.from({length:12},(_,i)=><path key={i} d="M0 -12 L-10 -48 L0 -37 L10 -48 Z" transform={`rotate(${i*30})`}/>)}
</g>;

const TextPop: React.FC<{children:string;top:number;from:number;to:number;size?:86}> = ({children,top,from,to,size=86}) => {
 const f=useCurrentFrame(); const p=spring({frame:f-from,fps:30,config:{damping:10,stiffness:180}});
 const opacity=interpolate(f,[from,to-3,to],[0,1,0],clamp);
 if(f<from||f>to)return null;
 return <div style={{position:'absolute',top,left:35,right:35,textAlign:'center',fontFamily:'Arial Black, sans-serif',fontWeight:1000,fontSize:size,lineHeight:1.02,color:'#fff9dc',letterSpacing:-3,WebkitTextStroke:'3px #693b2b',paintOrder:'stroke',textShadow:'0 10px 0 #b94e2b, 0 17px 25px #36231c88',transform:`scale(${p}) rotate(${Math.sin(f*.25)*1.5}deg)`,opacity}}>{children}</div>;
};

export const KucingMencariAyam: React.FC = () => {
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const scene3=f>=120&&f<210; const chase=f>=210;
 const catX=f<60?mix(f,0,60,-220,390):f<120?390:f<210?mix(f,120,210,390,250):mix(f,210,300,250,740);
 const catY=f<210?1190:mix(f,210,300,1190,1430);
 const catScale=f<120?1.08:1;
 const shake=f<60?Math.sin(f*1.5)*5:f>=120&&f<210?Math.sin(f*2.3)*8:0;
 const chickenX=f<120?800:f<210?mix(f,120,210,800,680):mix(f,210,300,680,940);
 const bgShift= Math.sin(f/45)*10;
 return <AbsoluteFill style={{background:'#9bd9ee',overflow:'hidden'}}>
  <AbsoluteFill style={{background:'linear-gradient(180deg,#8ed8ef 0%,#d7f3df 48%,#8dcf68 49%,#4f9b4d 100%)'}}/>
  <div style={{position:'absolute',top:170,left:-100,width:1300,height:490,background:'#fff3d5',borderRadius:'50%',opacity:.28}}/>
  {Array.from({length:5},(_,i)=><div key={i} style={{position:'absolute',top:310+i%2*80,left:i*255-80+bgShift,width:260,height:150,background:'#fff',borderRadius:100,opacity:.72}}/>)}
  <svg viewBox="0 0 1080 1920" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
   <path d="M0 1010 Q250 890 500 1015 T1080 970 L1080 1920 L0 1920Z" fill="#70b95d"/>
   <path d="M0 1220 Q280 1100 550 1230 T1080 1160 L1080 1920 L0 1920Z" fill="#45984c"/>
   <g opacity=".95">
    <rect x="770" y="750" width="330" height="430" rx="22" fill="#d98b4e" stroke="#824c35" strokeWidth="16"/>
    <path d="M730 770 L935 590 L1130 770Z" fill="#b64f3f" stroke="#824c35" strokeWidth="15"/>
    <rect x="855" y="895" width="145" height="285" rx="8" fill="#71452e"/>
    <rect x="815" y="820" width="75" height="80" fill="#fff0c6" stroke="#824c35" strokeWidth="10"/>
   </g>
   {Array.from({length:10},(_,i)=><g key={i} transform={`translate(${i*125-25} ${1090+(i%3)*80})`}><path d="M0 0 Q-28 -100 -6 -180 Q10 -110 12 0" fill="#247a42"/><path d="M0 0 Q45 -90 48 -150 Q66 -90 0 0" fill="#398e48"/></g>)}
   {f>=40&&f<130&&Array.from({length:7},(_,i)=><g key={i} transform={`translate(${220+i*80} ${1320+(i%2)*35}) rotate(-22)`} fill="#fff3d0" opacity=".9"><ellipse rx="11" ry="19"/><circle cx="0" cy="-20" r="9"/></g>)}
   {scene3&&<Burst x={705} y={1030} size={1.2}/>}
   {chase&&Array.from({length:9},(_,i)=><path key={i} d={`M${820+i*25} ${900+i*80} l-90 -20`} stroke="#fff8d8" strokeWidth="9" strokeLinecap="round" opacity=".8"/>)}
   <Chicken x={chickenX} y={1150} scale={f>=210?1.02:1.0} running={f>=120} mock={f>=255}/>
   <Cat x={catX} y={catY} scale={catScale} run={f<65||f>=210} scared={scene3} roll={f>=255}/>
  </svg>
  <TextPop top={250} from={4} to={58} size={94}>AYAMNYA MANA?!</TextPop>
  <TextPop top={315} from={122} to={205} size={105}>KETEMU!</TextPop>
  <TextPop top={250} from={222} to={299} size={78}>MALAH DIKEJAR AYAM!</TextPop>
  {f>=62&&f<120&&<div style={{position:'absolute',top:480,left:0,right:0,textAlign:'center',fontSize:76,fontWeight:900,color:'#fff',textShadow:'0 5px 0 #427344'}}>?? ... SNIFF!</div>}
  <div style={{position:'absolute',bottom:75,left:40,right:40,height:12,borderRadius:20,background:'#ffffff66'}}><div style={{height:'100%',width:`${f/3}%`,background:'#fff5c9',borderRadius:20}}/></div>
  <Audio src={staticFile('mix.wav')} volume={1}/>
 </AbsoluteFill>;
};
