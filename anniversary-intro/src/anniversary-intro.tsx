import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  useCurrentFrame,
} from "remotion";

const GOLD = "#efd19a";
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

const StarField: React.FC<{frame: number}> = ({frame}) => {
  const stars = Array.from({length: 190}, (_, i) => ({
    x: random("star-x-" + i) * 1920,
    y: random("star-y-" + i) * 1080,
    r: 0.5 + random("star-r-" + i) * 1.8,
    phase: random("star-phase-" + i) * Math.PI * 2,
    speed: 0.25 + random("star-speed-" + i) * 0.9,
  }));
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0}}>
      {stars.map((star, i) => (
        <circle
          key={i}
          cx={star.x}
          cy={star.y + Math.sin(frame / 70 + star.phase) * 3}
          r={star.r}
          fill="#f5edff"
          opacity={0.2 + 0.65 * (0.5 + 0.5 * Math.sin(frame / 22 * star.speed + star.phase))}
        />
      ))}
    </svg>
  );
};

const HeartConstellation: React.FC<{frame: number}> = ({frame}) => {
  const reveal = interpolate(frame, [78, 158], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const points = [
    [960, 292], [916, 252], [870, 256], [842, 291], [846, 332],
    [888, 370], [960, 422], [1032, 370], [1074, 332], [1078, 291],
    [1050, 256], [1004, 252], [960, 292],
  ];
  const path = points.map(([x,y], i) => (i ? "L" : "M") + x + " " + y).join(" ");
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0}}>
      <defs>
        <filter id="constellation-glow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <path d={path} fill="none" stroke={GOLD} strokeWidth="2.5" strokeLinecap="round"
        strokeDasharray="900" strokeDashoffset={900 * (1 - reveal)} opacity={reveal * 0.9} filter="url(#constellation-glow)"/>
      {points.slice(0, -1).map(([x,y], i) => (
        <circle key={i} cx={x} cy={y} r={3.5 + Math.sin(frame / 9 + i) * 0.8}
          fill="#fff2d7" opacity={reveal * (0.65 + 0.35 * Math.sin(frame / 13 + i))}/>
      ))}
    </svg>
  );
};

const FloatingWorld: React.FC<{frame: number}> = ({frame}) => {
  const reveal = interpolate(frame, [160, 270], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const drift = Math.sin(frame / 42) * 9;
  const pathDraw = interpolate(frame, [220, 330], [0, 1], clamp);
  return (
    <AbsoluteFill style={{opacity: reveal, transform: `translateY(${(1-reveal)*90 + drift}px) scale(${0.91 + reveal*0.09})`}}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0}}>
        <defs>
          <linearGradient id="island-top" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#b7a6c9"/><stop offset="55%" stopColor="#7e789e"/><stop offset="100%" stopColor="#3c456b"/>
          </linearGradient>
          <linearGradient id="island-side" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#75658f"/><stop offset="100%" stopColor="#171e3d"/>
          </linearGradient>
          <linearGradient id="golden-river" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a77d58"/><stop offset="48%" stopColor="#fff0bd"/><stop offset="100%" stopColor="#d6a96f"/>
          </linearGradient>
          <filter id="world-glow"><feGaussianBlur stdDeviation="15" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <ellipse cx="960" cy="754" rx="610" ry="105" fill="#d8b6da" opacity="0.13" filter="url(#world-glow)"/>
        <path d="M330 610 Q470 450 690 476 Q850 365 1050 440 Q1260 400 1470 595 Q1390 740 1190 765 Q920 850 640 765 Q430 730 330 610Z"
          fill="url(#island-side)" stroke="#d6b6d2" strokeOpacity="0.45" strokeWidth="3"/>
        <path d="M330 610 Q470 450 690 476 Q850 365 1050 440 Q1260 400 1470 595 Q1390 700 1190 714 Q920 790 640 714 Q430 685 330 610Z"
          fill="url(#island-top)" stroke="#e5c9d9" strokeOpacity="0.55" strokeWidth="3"/>
        <path d="M460 603 Q620 530 760 580 T1030 565 T1370 600" fill="none" stroke="#ffe6ad" strokeWidth="30" opacity="0.14" filter="url(#world-glow)"/>
        <path d="M460 603 Q620 530 760 580 T1030 565 T1370 600" fill="none" stroke="url(#golden-river)" strokeWidth="8" strokeLinecap="round"
          strokeDasharray="1300" strokeDashoffset={1300 * (1-pathDraw)} filter="url(#world-glow)"/>
        {[
          {x:610,y:522,s:1,kind:"cinema"},
          {x:860,y:475,s:0.86,kind:"cafe"},
          {x:1165,y:510,s:0.9,kind:"garden"},
          {x:1330,y:590,s:0.75,kind:"shore"},
        ].map((p,i)=>(
          <g key={p.kind} transform={`translate(${p.x} ${p.y}) scale(${p.s})`} opacity={reveal}>
            <ellipse cx="0" cy="30" rx="72" ry="13" fill="#1b2547" opacity="0.45"/>
            {p.kind === "cinema" ? <><path d="M-48 12 L-42 -34 L42 -34 L48 12Z" fill="#54496f" stroke="#f0d4a0" strokeWidth="3"/><path d="M-56 -35 Q0 -75 56 -35" fill="#b67f85" stroke="#f5d7b4" strokeWidth="4"/><path d="M-30 -8 H30" stroke="#ffe8b8" strokeWidth="4"/></> : null}
            {p.kind === "cafe" ? <><path d="M-42 14 V-24 L0 -48 L42 -24 V14Z" fill="#685b79" stroke="#f0d4a0" strokeWidth="3"/><rect x="-13" y="-14" width="26" height="28" fill="#ffdca0" opacity="0.9"/><path d="M-50 -24 H50" stroke="#e4b5a7" strokeWidth="7"/></> : null}
            {p.kind === "garden" ? <><path d="M-48 12 Q-35 -24 -20 8 Q-4 -42 10 8 Q28 -28 44 12" fill="none" stroke="#d7c0b8" strokeWidth="6"/><circle cx="-20" cy="-3" r="10" fill="#f0c3cb"/><circle cx="10" cy="-12" r="12" fill="#e8c7df"/><circle cx="38" cy="-1" r="9" fill="#f2d59f"/></> : null}
            {p.kind === "shore" ? <><path d="M-54 8 Q-20 -12 0 8 T54 8" fill="none" stroke="#c8d7e8" strokeWidth="7"/><path d="M-42 -4 Q0 -37 42 -4" fill="#e7c49e" stroke="#f4dfc4" strokeWidth="3"/><circle cx="0" cy="-26" r="8" fill="#fff0c8"/></> : null}
            <circle cx="0" cy="-58" r="5" fill="#fff0c8" filter="url(#world-glow)"/>
          </g>
        ))}
        <path d="M470 680 Q900 820 1400 680" fill="none" stroke="#b9a5db" strokeWidth="2" opacity="0.35"/>
      </svg>
    </AbsoluteFill>
  );
};

const GoldenDust: React.FC<{frame: number}> = ({frame}) => {
  const particles = Array.from({length: 95}, (_, i) => ({
    x: random("dust-x-" + i) * 1920,
    y: random("dust-y-" + i) * 1080,
    size: 1 + random("dust-size-" + i) * 3.5,
    speed: 0.25 + random("dust-speed-" + i) * 0.9,
    phase: random("dust-phase-" + i) * Math.PI * 2,
  }));
  const opacity = interpolate(frame, [45, 115], [0, 0.72], clamp);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position: "absolute", inset: 0, opacity}}>
      {particles.map((p,i) => (
        <circle key={i} cx={p.x + Math.sin(frame/60*p.speed+p.phase)*22}
          cy={(p.y - frame*p.speed*0.35 + 1200) % 1200 - 60} r={p.size}
          fill={i%4===0 ? "#fff0c8" : "#e7c18e"} opacity={0.2+0.6*(0.5+0.5*Math.sin(frame/10+p.phase))}/>
      ))}
    </svg>
  );
};

export const AnniversaryIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const sky = interpolate(frame, [0, 65], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
  const title = interpolate(frame, [360, 405], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const subtitle = interpolate(frame, [392, 430], [0, 1], clamp);
  const exit = interpolate(frame, [438, 449], [1, 0], clamp);
  const breathe = 1 + Math.sin(frame / 40) * 0.008;

  return (
    <AbsoluteFill style={{background: "#080b20", overflow: "hidden", color: "#fff6e8", fontFamily: "Georgia, 'Times New Roman', serif"}}>
      <AbsoluteFill style={{opacity: sky, background: "radial-gradient(ellipse at 50% 53%, #3a3158 0%, #1a1d3c 42%, #080b20 82%)"}}/>
      <AbsoluteFill style={{opacity: sky*0.7, background: "radial-gradient(ellipse at 50% 100%, rgba(220,166,181,0.24), transparent 55%)"}}/>
      <StarField frame={frame}/>
      <HeartConstellation frame={frame}/>
      <FloatingWorld frame={frame}/>
      <GoldenDust frame={frame}/>
      <AbsoluteFill style={{justifyContent: "center", alignItems: "center", textAlign: "center", opacity: title, transform: `scale(${breathe})`}}>
        <div style={{fontSize: 78, letterSpacing: "0.075em", fontWeight: 400, textShadow: "0 0 35px rgba(239,209,154,0.42)", transform: `translateY(${(1-title)*18}px)`}}>
          OUR LITTLE UNIVERSE
        </div>
        <div style={{height: 1, width: interpolate(frame, [372, 425], [0, 420], clamp), background: "linear-gradient(90deg, transparent, #efd19a, transparent)", marginTop: 28, marginBottom: 22, boxShadow: "0 0 20px rgba(239,209,154,0.7)"}}/>
        <div style={{fontFamily: "Arial, sans-serif", fontSize: 20, letterSpacing: "0.34em", textTransform: "uppercase", color: "#ead8c0", opacity: subtitle}}>
          A universe made of us
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: exit, pointerEvents: "none", background: "linear-gradient(180deg, rgba(7,9,25,0.08), transparent 25%, transparent 78%, rgba(7,9,25,0.16))"}}/>
    </AbsoluteFill>
  );
};
