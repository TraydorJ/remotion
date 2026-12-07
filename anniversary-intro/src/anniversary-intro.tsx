import React from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig} from "remotion";

const GOLD = "#f3d49a";
const STAR_COUNT = 170;

const StarField: React.FC<{frame:number}> = ({frame}) => {
  const stars = Array.from({length:STAR_COUNT},(_,i)=>({
    x:random("x"+i)*1920,
    y:random("y"+i)*1080,
    r:0.5+random("r"+i)*1.7,
    phase:random("p"+i)*Math.PI*2,
    speed:0.35+random("s"+i)*1.2,
  }));
  return <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position:"absolute",inset:0}}>
    {stars.map((s,i)=>{
      const opacity=0.22+0.55*(0.5+0.5*Math.sin(frame/22*s.speed+s.phase));
      return <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#e7eaff" opacity={opacity}/>;
    })}
  </svg>;
};

const Dust: React.FC<{frame:number}> = ({frame}) => {
  const bits=Array.from({length:90},(_,i)=>({
    angle:random("a"+i)*Math.PI*2,
    radius:130+random("rad"+i)*480,
    size:1+random("sz"+i)*3,
    phase:random("ph"+i)*Math.PI*2,
    drift:(random("dr"+i)-0.5)*0.18,
  }));
  const progress=interpolate(frame,[65,180],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position:"absolute",inset:0}}>
    <defs>
      <filter id="glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <radialGradient id="gold"><stop offset="0%" stopColor="#fff4d8"/><stop offset="55%" stopColor="#e8bd76"/><stop offset="100%" stopColor="#b77a40" stopOpacity="0"/></radialGradient>
    </defs>
    {bits.map((b,i)=>{
      const a=b.angle+frame*b.drift;
      const r=b.radius*(1-progress*0.34);
      const x=960+Math.cos(a)*r;
      const y=540+Math.sin(a)*r*0.53;
      const twinkle=0.3+0.7*(0.5+0.5*Math.sin(frame/13+b.phase));
      return <g key={i} opacity={progress*twinkle} filter="url(#glow)">
        <circle cx={x} cy={y} r={b.size*2.5} fill="url(#gold)"/>
        <circle cx={x} cy={y} r={b.size*0.7} fill="#fff2d0"/>
      </g>;
    })}
    <ellipse cx="960" cy="540" rx={430+progress*120} ry={150+progress*42} fill="none" stroke={GOLD} strokeWidth="1.3" opacity={progress*0.48} transform="rotate(-17 960 540)" />
    <ellipse cx="960" cy="540" rx={330+progress*85} ry={230+progress*30} fill="none" stroke="#b8a4ff" strokeWidth="1" opacity={progress*0.2} transform="rotate(31 960 540)" />
  </svg>;
};

export const AnniversaryIntro: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const opening=interpolate(frame,[0,45],[0,1],{extrapolateRight:"clamp"});
  const gathering=interpolate(frame,[55,145],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const titleIn=interpolate(frame,[190,238],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const subtitleIn=interpolate(frame,[228,270],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const fadeOut=interpolate(frame,[286,299],[1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const breathe=1+Math.sin(frame/36)*0.012;
  return <AbsoluteFill style={{background:"#080a1b",overflow:"hidden",fontFamily:"Georgia, 'Times New Roman', serif",color:"#fff7e9"}}>
    <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 48%, #252044 0%, #12152e 38%, #080a1b 78%)",opacity:opening}}/>
    <StarField frame={frame}/>
    <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 52%, rgba(225,184,119,0.13) 0%, rgba(111,88,167,0.07) 25%, transparent 58%)",opacity:0.2+gathering*0.8}}/>
    <Dust frame={frame}/>
    <AbsoluteFill style={{opacity:titleIn,transform:`scale(${breathe})`,justifyContent:"center",alignItems:"center",textAlign:"center"}}>
      <div style={{fontSize:82,fontWeight:400,letterSpacing:"0.075em",textShadow:"0 0 36px rgba(237,203,151,0.35)",opacity:titleIn,transform:`translateY(${(1-titleIn)*18}px)`}}>
        Our Little Universe
      </div>
      <div style={{height:1,width:interpolate(frame,[205,260],[0,360],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}),background:"linear-gradient(90deg, transparent, #e8c58e, transparent)",marginTop:30,marginBottom:25,boxShadow:"0 0 18px rgba(232,197,142,0.65)"}}/>
      <div style={{fontFamily:"Arial, sans-serif",fontSize:22,letterSpacing:"0.42em",textTransform:"uppercase",color:"#e9d6b5",opacity:subtitleIn,transform:`translateY(${(1-subtitleIn)*10}px)`}}>
        Three Years of Us
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{opacity:fadeOut,background:"linear-gradient(180deg,rgba(5,7,18,0.1),transparent 22%,transparent 78%,rgba(5,7,18,0.22))"}}/>
  </AbsoluteFill>;
};
