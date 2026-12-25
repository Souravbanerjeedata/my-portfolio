import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ThemeArtwork, useExperienceTheme } from "@/theme-experience";

export function Loader({onDone}:{onDone:()=>void}) {
  const {theme}=useExperienceTheme();
  const reduced=useReducedMotion();
  const [progress,setProgress]=useState(0);
  const [done,setDone]=useState(false);
  useEffect(()=>{
    const start=performance.now();
    const duration=reduced?150:1700;
    let frame=0;
    let timer=0;
    const tick=(now:number)=>{
      const t=Math.min(1,(now-start)/duration);
      setProgress(Math.round((1-Math.pow(1-t,2))*100));
      if(t<1) frame=requestAnimationFrame(tick);
      else {
        setDone(true);
        timer=window.setTimeout(onDone,reduced?20:420);
      }
    };
    frame=requestAnimationFrame(tick);
    return ()=>{cancelAnimationFrame(frame);window.clearTimeout(timer);};
  },[onDone,reduced]);
  return (
    <AnimatePresence>
      {!done && <motion.div className="theme-loader" key="loader" role="status" aria-label="Loading portfolio"
        initial={false} exit={{opacity:0,clipPath:"inset(0 0 100% 0)"}} transition={{duration:reduced?0:.4,ease:[.76,0,.24,1]}}>
        <div className="theme-loader-grid" aria-hidden="true"/>
        <header><strong>SB<span>.</span></strong><span>SOURAV BANERJEE</span><small>VISUAL SYSTEM / {String(theme.motif+1).padStart(2,"0")}</small></header>
        <div className="theme-loader-center" aria-hidden="true">
          <div className="theme-loader-halo"/>
          <div className="theme-loader-art"><ThemeArtwork motif={theme.motif}/></div>
          <div className="theme-loader-name"><small>INITIALIZING</small><h2>{theme.name}</h2></div>
        </div>
        <footer><div className="theme-loader-progress"><span style={{width:progress+"%"}}/></div><div><span>PORTFOLIO / START</span><b>{String(progress).padStart(2,"0")}%</b></div></footer>
      </motion.div>}
    </AnimatePresence>
  );
}
