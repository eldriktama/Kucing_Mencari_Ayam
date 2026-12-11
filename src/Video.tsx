import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill,Audio,Easing,interpolate,spring,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import * as THREE from 'three';
import {useFrame,useThree} from '@react-three/fiber';
const C={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const I=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],C);
const E=(f:number,a:number,b:number,x:number,y:number)=>interpolate(f,[a,b],[x,y],{...C,easing:Easing.inOut(Easing.cubic)});
const V=(x:number,y:number,z:number)=>new THREE.Vector3(x,y,z);
const curve=(p:THREE.Vector3[],r:number)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),20,r,7,false);
const Mat:React.FC<any>=p=><meshStandardMaterial roughness={.97} {...p}/>;

const Leg:React.FC<{x:number;z:number;phase:number;run:boolean}> = ({x,z,phase,run})=>{
 const f=useCurrentFrame(),s=run?Math.sin(f*.58+phase)*.72:Math.sin(f*.12+phase)*.025;
 return <group position={[x,.48,z]} rotation={[0,0,s]}>
  <mesh position={[0,-.22,0]} castShadow><capsuleGeometry args={[.15,.38,6,10]}/><Mat color="#d9782e"/></mesh>
  <mesh position={[.04,-.45,.12]} scale={[1.25,.58,1.3]} castShadow><sphereGeometry args={[.2,20,16]}/><Mat color="#f2a34f"/></mesh>
  <mesh position={[.12,-.49,.26]}><sphereGeometry args={[.035,10,8]}/><Mat color="#fff0d6"/></mesh>
 </group>;
};

const Cat:React.FC<{x:number;run:boolean;shock:boolean;sniff:boolean;roll:number}> = ({x,run,shock,sniff,roll})=>{
 const f=useCurrentFrame(),bob=run?Math.abs(Math.sin(f*.58))*.10:sniff?Math.sin(f*.32)*.035:Math.sin(f*.12)*.025;
 const tilt=run?Math.sin(f*.58)*.11:sniff ? .08 : 0,headTilt=shock?-.16:sniff?.22:run?Math.sin(f*.58+.8)*.08:0;
 const blink=f%113<5||(f+37)%167<4,tail=Math.sin(f*.18)*.42+(run?Math.sin(f*.58)*.28:0);
 return <group position={[x,-.96+bob,0]} rotation={[0,0,roll||tilt]}>
  <mesh position={[0,.92,0]} scale={[.72,.83,.48]} castShadow><sphereGeometry args={[1,32,24]}/><Mat color="#e98636"/></mesh>
  <mesh position={[0,.84,.39]} scale={[.48,.64,.12]}><sphereGeometry args={[1,28,20]}/><Mat color="#ffe0b4"/></mesh>
  <group position={[0,1.75,.08]} rotation={[0,0,headTilt]}>
   <mesh scale={[.72,.66,.58]} castShadow><sphereGeometry args={[1,40,32]}/><Mat color="#f0933e"/></mesh>
   {[-1,1].map(s=><group key={s}>
    <mesh position={[s*.48,.53,0]} rotation={[0,0,-s*.22]}><coneGeometry args={[.25,.66,5]}/><Mat color="#df742d"/></mesh>
    <mesh position={[s*.48,.53,.16]} rotation={[0,0,-s*.22]} scale={[.58,.72,.35]}><coneGeometry args={[.22,.56,5]}/><Mat color="#f5b0a0"/></mesh>
   </group>)}
   {[-1,1].map(s=><group key={s} position={[s*.29,.06,.48]}>
    <mesh scale={[.13,blink?.025:.19,.07]}><sphereGeometry args={[1,24,18]}/><Mat color="#fffdf2"/></mesh>
    {!blink&&<mesh position={[.025,.005,.063]} scale={[.068,.115,.035]}><sphereGeometry args={[1,20,16]}/><Mat color="#37241c"/></mesh>}
    <mesh position={[-.005,.09,.08]} scale={[.027,.04,.012]}><sphereGeometry args={[1,12,10]}/><meshBasicMaterial color="white"/></mesh>
    <mesh position={[0,.24,0]} rotation={[0,0,shock?s*.12:-s*.1]}><capsuleGeometry args={[.035,.16,4,8]}/><Mat color="#9e4e26"/></mesh>
   </group>)}
   <mesh position={[0,-.16,.54]} scale={[.13,.085,.08]}><sphereGeometry args={[1,20,16]}/><Mat color="#b95754"/></mesh>
   <mesh position={[0,-.28,.52]} rotation={[0,0,Math.PI]}><torusGeometry args={[.12,.022,8,20,Math.PI]}/><Mat color="#63352c"/></mesh>
   {[-1,1].map(s=><mesh key={s} position={[s*.16,-.25,.48]} scale={[.09,.09,.02]}><sphereGeometry args={[1,16,12]}/><meshBasicMaterial color="#f3a18a" transparent opacity={.48}/></mesh>)}
   {[-1,1].map(s=><group key={s} position={[s*.5,-.2,.48]}>{[0,1,2].map(i=><mesh key={i} geometry={curve([V(0,0,0),V(s*.18,-.015-i*.02,0),V(s*.32,-.02-i*.025,0)],.009)}><Mat color="#fff2db"/></mesh>)}</group>)}
   {shock&&<mesh position={[0,-.3,.55]} scale={[.095,.13,.05]}><sphereGeometry args={[1,18,14]}/><Mat color="#642e28"/></mesh>}
  </group>
  <Leg x={-.42} z={.24} phase={0} run={run}/><Leg x={.42} z={.24} phase={Math.PI} run={run}/>
  <Leg x={-.43} z={-.27} phase={Math.PI} run={run}/><Leg x={.43} z={-.27} phase={0} run={run}/>
  <group position={[-.63,1.2,-.05]} rotation={[0,0,tail]}>
   <mesh position={[-.38,.08,0]} rotation={[0,0,-.55]}><capsuleGeometry args={[.13,.78,6,12]}/><Mat color="#d9782e"/></mesh>
   <mesh position={[-.72,.38,0]} scale={[.16,.22,.16]}><sphereGeometry args={[1,18,12]}/><Mat color="#f3ad61"/></mesh>
   <mesh position={[-.82,.5,0]} scale={[.12,.16,.13]}><sphereGeometry args={[1,16,12]}/><Mat color="#fff0d6"/></mesh>
  </group>
 </group>;
};

const Chicken:React.FC<{x:number;run:boolean;smug:boolean}> = ({x,run,smug})=>{
 const f=useCurrentFrame(),hop=run?Math.abs(Math.sin(f*.72))*.12:Math.sin(f*.13)*.025,flap=run?Math.sin(f*.72)*.7:0,leg=run?Math.sin(f*.72)*.65:0;
 return <group position={[x,hop-.89,-.15]} rotation={[0,0,run?Math.sin(f*.72)*.07:0]}>
  <mesh position={[0,.9,0]} scale={[.62,.73,.5]} castShadow><sphereGeometry args={[1,32,24]}/><Mat color="#fff4df"/></mesh>
  <mesh position={[-.2,.78,.38]} scale={[.36,.45,.13]} rotation={[0,0,-.25]}><sphereGeometry args={[1,24,18]}/><Mat color="#e9dcc4"/></mesh>
  <group position={[.1,1.55,.06]}>
   <mesh scale={[.43,.46,.4]} castShadow><sphereGeometry args={[1,32,24]}/><Mat color="#fff8e9"/></mesh>
   {[-.12,0,.13].map((x,i)=><mesh key={i} position={[x,.5+(i===1?.07:0),0]} scale={[.12,.18,.12]}><sphereGeometry args={[1,16,12]}/><Mat color="#d84e3f"/></mesh>)}
   <mesh position={[.3,-.03,.25]} rotation={[0,0,-Math.PI/2]}><coneGeometry args={[.14,.4,5]}/><Mat color="#efa22f"/></mesh>
   <mesh position={[.16,.05,.35]} scale={[.065,.09,.04]}><sphereGeometry args={[1,16,12]}/><Mat color="#fff"/></mesh>
   <mesh position={[.18,.05,.39]} scale={[.028,.052,.02]}><sphereGeometry args={[1,12,10]}/><Mat color="#28231f"/></mesh>
   {smug&&<mesh position={[.17,.22,.37]} rotation={[0,0,-.25]}><boxGeometry args={[.22,.045,.04]}/><Mat color="#5c473a"/></mesh>}
  </group>
  {[-1,1].map(s=><group key={s} position={[s*.52,1,0]} rotation={[0,0,s*flap]}><mesh scale={[.3,.43,.16]}><sphereGeometry args={[1,20,16]}/><Mat color="#f0dfc4"/></mesh></group>)}
  {[-.22,.22].map((a,i)=><group key={i} position={[a,.36,.03]} rotation={[0,0,i===0?leg:-leg]}>
   <mesh position={[0,-.18,0]}><cylinderGeometry args={[.045,.055,.38,10]}/><Mat color="#d88a2c"/></mesh>
   <mesh position={[.06,-.37,.12]}><capsuleGeometry args={[.055,.18,4,8]}/><Mat color="#e9a033"/></mesh>
  </group>)}
 </group>;
};
const Tree:React.FC<{x:number;s:number}> = ({x,s})=><group position={[x,-.5,-3]} scale={s}>
 <mesh position={[0,.7,0]}><cylinderGeometry args={[.13,.22,1.7,10]}/><Mat color="#805036"/></mesh>
 <mesh position={[0,1.8,0]} scale={[.9,1,.55]}><sphereGeometry args={[1,20,16]}/><Mat color="#39884d"/></mesh>
 <mesh position={[-.45,1.5,.05]} scale={[.58,.72,.5]}><sphereGeometry args={[1,18,14]}/><Mat color="#4b9b57"/></mesh>
 <mesh position={[.43,1.55,.08]} scale={[.6,.75,.5]}><sphereGeometry args={[1,18,14]}/><Mat color="#2e7844"/></mesh>
 </group>;
const Bush:React.FC<{x:number;z:number;s:number}> = ({x,z,s})=><group position={[x,-.85,z]} scale={s}>
 {[-.55,0,.52].map((a,i)=><mesh key={i} position={[a,.35+(i===1?.12:0),0]} scale={[.65,.56,.48]}><sphereGeometry args={[1,20,16]}/><Mat color={i===1?'#438f48':'#347d43'}/></mesh>)}
 {Array.from({length:4},(_,i)=><mesh key={i} position={[-.4+i*.28,.76,.22]}><sphereGeometry args={[.09,12,8]}/><Mat color={i%2?'#f7c85b':'#f5e5b6'}/></mesh>)}
 </group>;
const Coop=()=> <group position={[2.7,-.9,-2.4]}>
 <mesh position={[0,1.15,0]}><boxGeometry args={[2.25,2.3,1.35]}/><Mat color="#d99051"/></mesh>
 <mesh position={[0,2.5,0]} rotation={[0,0,Math.PI/4]}><coneGeometry args={[1.85,1.35,4]}/><Mat color="#b94f42"/></mesh>
 <mesh position={[0,.7,.7]}><boxGeometry args={[.8,1.3,.08]}/><Mat color="#67402d"/></mesh>
 <mesh position={[-.62,1.55,.72]}><boxGeometry args={[.48,.48,.08]}/><Mat color="#fff0c9"/></mesh>
 </group>;

const CameraAim:React.FC=()=>{
 const {camera}=useThree();
 useFrame(()=>{camera.lookAt(0,.52,0);});
 return null;
};

const Scene3D:React.FC=()=>{
 const f=useCurrentFrame(),{width,height}=useVideoConfig();
 const cx=f<44?E(f,0,44,-2.9,-.55):f<205?-.55:E(f,205,275,-.55,.9);
 const hx=f<98?1.05:f<205?E(f,98,205,1.05,.72):E(f,205,285,.72,1.0);
 const cam=f<44?E(f,0,44,-.45,0):f<210?0:E(f,210,290,0,.32),roll=f>=260?E(f,260,290,0,Math.PI*1.65):0;
 const cameraY=f<44?E(f,0,44,2.85,3.05):f<98?E(f,44,98,3.05,2.8):f<150?E(f,98,150,2.8,3.15):f<260?E(f,150,260,3.15,2.85):2.85;
 const cameraZ=f<98?E(f,0,98,8.2,8.4):f<260?E(f,98,260,8.4,7.9):E(f,260,299,7.9,8.2);
 const cameraFov=f<98?E(f,0,98,44,45):f<260?E(f,98,260,45,43):E(f,260,299,43,44);
 const run=f<44||(f>=150&&f<276),chase=f>=98,shock=f>=98&&f<124,sniff=f>=44&&f<98;
 return <ThreeCanvas width={width} height={height} camera={{position:[cam,cameraY,cameraZ],fov:cameraFov}} shadows gl={{antialias:true,alpha:false}} style={{position:'absolute',inset:0}}>
  <CameraAim/><color attach="background" args={['#a9dff0']}/><fog attach="fog" args={['#a9dff0',13,27]}/>
  <ambientLight intensity={1.1}/><hemisphereLight args={['#e9f8ff','#6d9850',1.05]}/>
  <directionalLight castShadow position={[-5,9,7]} intensity={2.2} shadow-mapSize-width={1024} shadow-mapSize-height={1024}/>
  <directionalLight position={[5,4,-4]} intensity={.65} color="#ffd6a0"/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-1.05,0]} receiveShadow><planeGeometry args={[100,100]}/><meshStandardMaterial color="#70b957" roughness={1}/></mesh>
  <mesh position={[0,-.95,-4]} scale={[12,2.6,1]}><sphereGeometry args={[1,24,16]}/><Mat color="#83c875"/></mesh>
  <mesh position={[-4,-.85,-5]} scale={[5,2.1,1]}><sphereGeometry args={[1,20,14]}/><Mat color="#a1d58b"/></mesh>
  <Tree x={-4.2} s={1.25}/><Tree x={4.3} s={1.45}/><Tree x={-.2} s={.8}/><Coop/>
  <Bush x={1.7} z={.25} s={1.1}/><Bush x={-3.3} z={.5} s={.95}/><Bush x={3.6} z={.4} s={1.2}/>
  <Cat x={cx} run={run} shock={shock} sniff={sniff} roll={roll}/>
  {f>=98&&<Chicken x={hx} run={chase} smug={f>=270}/>}
  {Array.from({length:8},(_,i)=><mesh key={i} position={[-3.8+i*1.1,-.99,.7]} rotation={[0,0,i%2?-.2:.2]}><capsuleGeometry args={[.025,.25,3,6]}/><Mat color="#d5e99a"/></mesh>)}
 </ThreeCanvas>;
};

const Caption:React.FC<{text:string;from:number;to:number;size?:number;sub?:string}>=({text,from,to,size=88,sub})=>{
 const f=useCurrentFrame();if(f<from||f>=to)return null;
 const p=spring({frame:f-from,fps:30,config:{damping:11,stiffness:150}});
 const op=interpolate(f,[from,from+5,to-5,to],[0,1,1,0],C);
 return <div style={{position:'absolute',top:170,left:38,right:38,textAlign:'center',opacity:op,transform:`scale(${p}) rotate(${Math.sin(f*.22)*1.2}deg)`,fontFamily:'system-ui,Arial,sans-serif',fontWeight:1000,fontSize:size,lineHeight:.96,letterSpacing:-3,color:'#fff8df',WebkitTextStroke:'3px #733d27',paintOrder:'stroke',textShadow:'0 8px 0 #bd5d31,0 15px 28px #41291d77'}}>
 {text}{sub&&<div style={{marginTop:18,fontSize:31,letterSpacing:4,color:'#fff3c8',WebkitTextStroke:'1px #77432b',textShadow:'0 3px 0 #a64b2d'}}>{sub}</div>}</div>;
};
const FX:React.FC=()=>{
 const f=useCurrentFrame(),impact=f>=98&&f<104,tumble=f>=260&&f<285;
 return <AbsoluteFill style={{pointerEvents:'none',overflow:'hidden'}}>
  {impact&&<div style={{position:'absolute',inset:0,background:'#fff6c8',opacity:Math.max(0,1-(f-98)/6)*.28}}/>}
  {tumble&&Array.from({length:14},(_,i)=><div key={i} style={{position:'absolute',left:`${25+i*4.5}%`,top:`${40+(i%4)*9}%`,width:9,height:70,background:'#fff7df',borderRadius:20,transform:`rotate(${i*31}deg)`,opacity:.8}}/>)}
  {f>=62&&f<118&&<div style={{position:'absolute',left:'48%',top:'43%',fontSize:78,fontWeight:1000,color:'#fff6d8',textShadow:'0 5px 0 #ad6238'}}>?!</div>}
  <div style={{position:'absolute',bottom:42,left:40,right:40,height:9,borderRadius:20,background:'#ffffff70'}}><div style={{height:'100%',width:`${f/3}%`,borderRadius:20,background:'#fff2cf'}}/></div>
 </AbsoluteFill>;
};
export const KucingMencariAyam:React.FC=()=>{
 return <AbsoluteFill style={{background:'#a9dff0',overflow:'hidden'}}>
  <Scene3D/>
  <div style={{position:'absolute',top:48,left:38,right:38,display:'flex',justifyContent:'space-between',fontFamily:'system-ui,sans-serif',fontSize:22,fontWeight:900,letterSpacing:3,color:'#fff9e9',textShadow:'0 2px 8px #355c4b'}}><span>🐾 CERITA KONYOL</span><span>01 / 01</span></div>
  <Caption text="DI MANA AYAMNYA?!" from={2} to={43} size={84} sub="MISI DIMULAI!"/>
  <Caption text="SNIFF... SNIFF..." from={48} to={94} size={72} sub="BAUNYA DARI SANA!"/>
  <Caption text="KETEMU!!" from={101} to={145} size={112} sub="LAH, KOK KABUR?!"/>
  <Caption text="TANGKAP DIA!" from={154} to={222} size={88}/>
  <Caption text="KOK AYAMNYA NGEJAR?!" from={263} to={299} size={60} sub="MISI GAGAL TOTAL"/>
  <FX/><Audio src={staticFile('mix.wav')} volume={1}/>
 </AbsoluteFill>;
};
