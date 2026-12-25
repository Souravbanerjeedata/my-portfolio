import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { toneColors } from "./theme-tones";
import "./theme-experience.css";

export const themes = [
  { id:"terminal", name:"Terminal", base:"#07110b", surface:"#102419", ink:"#d4ffdc", muted:"#8cb69a", accent:"#53ff83", second:"#b0ff42", font:"mono", body:"mono", motif:0, portrait:"/contact-portrait.png", filter:"grayscale(1) sepia(1) hue-rotate(75deg) saturate(1.5)" },
  { id:"editorial", name:"Editorial", base:"#f3e9d6", surface:"#e7d9c1", ink:"#30241d", muted:"#685748", accent:"#a53c24", second:"#836321", font:"serif", body:"serif", motif:1, portrait:"/profile.jpg", filter:"sepia(.35) contrast(1.05)" },
  { id:"neon", name:"Neon City", base:"#140820", surface:"#29113c", ink:"#ffeafa", muted:"#c7a6d4", accent:"#ff45b8", second:"#34eaff", font:"display", body:"sans", motif:2, portrait:"/contact-portrait.png", filter:"contrast(1.15) saturate(.7) hue-rotate(105deg)" },
  { id:"blueprint", name:"Blueprint", base:"#09204a", surface:"#12366b", ink:"#e3f5ff", muted:"#96bddf", accent:"#55dcff", second:"#a5bcff", font:"mono", body:"sans", motif:3, portrait:"/profile2.jpg", filter:"grayscale(1) sepia(1) hue-rotate(165deg) saturate(1.8)" },
  { id:"botanical", name:"Botanical", base:"#e3eddb", surface:"#ceddc5", ink:"#263a27", muted:"#52694f", accent:"#386f45", second:"#9a6533", font:"serif", body:"sans", motif:4, portrait:"/profile.jpg", filter:"sepia(.24) saturate(.8)" },
  { id:"solar", name:"Solar Flare", base:"#201006", surface:"#392013", ink:"#fff0d4", muted:"#d3ab82", accent:"#ff9138", second:"#ffd45a", font:"display", body:"sans", motif:5, portrait:"/contact-portrait.png", filter:"sepia(.65) saturate(1.3) contrast(1.08)" },
  { id:"mono", name:"Monochrome", base:"#101010", surface:"#222222", ink:"#ffffff", muted:"#a9a9a9", accent:"#e8e8e8", second:"#888888", font:"sans", body:"sans", motif:6, portrait:"/profile2.jpg", filter:"grayscale(1) contrast(1.25)" },
  { id:"ocean", name:"Deep Ocean", base:"#031d29", surface:"#073545", ink:"#d6fcff", muted:"#8dbcc9", accent:"#2ee6cf", second:"#58a9ff", font:"sans", body:"sans", motif:7, portrait:"/contact-portrait.png", filter:"saturate(.75) hue-rotate(35deg) contrast(1.08)" },
  { id:"bauhaus", name:"Bauhaus", base:"#f3e5c8", surface:"#e5d2a9", ink:"#24231e", muted:"#61563f", accent:"#b52e22", second:"#2456a0", font:"display", body:"sans", motif:8, portrait:"/profile.jpg", filter:"grayscale(1) contrast(1.3)" },
  { id:"lavender", name:"Lavender Studio", base:"#eee7fa", surface:"#ded0ee", ink:"#302342", muted:"#675579", accent:"#7042a4", second:"#a54d87", font:"serif", body:"serif", motif:9, portrait:"/profile2.jpg", filter:"sepia(.2) hue-rotate(215deg) saturate(.85)" },
  { id:"original", name:"Original", base:"#100f0c", surface:"#211c15", ink:"#f3f0e8", muted:"#b5ad9e", accent:"#d8bd91", second:"#eee2c7", font:"sans", body:"sans", motif:10, portrait:"/contact-portrait.png", filter:"none" },
] as const;
export type Theme = typeof themes[number];
const fonts = {
  mono:'"Courier New", ui-monospace, monospace',
  serif:'Georgia, "Times New Roman", serif',
  display:'Impact, "Arial Black", sans-serif',
  sans:'"Trebuchet MS", Arial, sans-serif',
};
const themeFonts:Record<Theme["id"],[string,string]> = {
  original:['"Space Grotesk", "DM Sans", system-ui, sans-serif','"DM Sans", system-ui, sans-serif'],
  terminal:['"Consolas", "Courier New", monospace','"Consolas", monospace'],
  editorial:['"Baskerville", "Palatino Linotype", Georgia, serif','Georgia, serif'],
  neon:['"Impact", "Arial Black", sans-serif','"Trebuchet MS", sans-serif'],
  blueprint:['"Bahnschrift", "Arial Narrow", sans-serif','"Consolas", monospace'],
  botanical:['"Palatino Linotype", "Book Antiqua", Georgia, serif','Verdana, sans-serif'],
  solar:['"Arial Black", "Arial Bold", sans-serif','"Trebuchet MS", sans-serif'],
  mono:['Arial, Helvetica, sans-serif','Arial, Helvetica, sans-serif'],
  ocean:['"Trebuchet MS", sans-serif','Verdana, sans-serif'],
  bauhaus:['"Century Gothic", "Arial Black", sans-serif','"Century Gothic", Arial, sans-serif'],
  lavender:['"Cambria", Georgia, serif','"Cambria", Georgia, serif'],
};
function hex(value:string) { return [1,3,5].map(i=>parseInt(value.slice(i,i+2),16)); }
function mix(a:number[], b:number[], t:number) { return a.map((v,i)=>Math.round(v+(b[i]-v)*Math.max(0,Math.min(1,t)))); }
function originalColor(value:string):number[] {
  if (value.startsWith("#")) {
    let h=value.slice(1);
    if(h.length<=4) h=[...h].map(c=>c+c).join("");
    return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),h.length===8?parseInt(h.slice(6,8),16)/255:1];
  }
  const n=value.match(/[\d.]+/g)!.map(Number);
  return [n[0],n[1],n[2],n[3]??1];
}
function recolor(value:string, theme:Theme) {
  const [r,g,b,a]=originalColor(value);
  const max=Math.max(r,g,b), min=Math.min(r,g,b), l=(max+min)/510;
  const chroma=(max-min)/255;
  const base=hex(theme.base), surface=hex(theme.surface), ink=hex(theme.ink), muted=hex(theme.muted);
  let out:number[];
  if(max<18 && a<.85) out=[0,0,0];
  else if(chroma>.10 && max>65) {
    const isSecond=b>r*1.12 && b>g*1.10;
    const accent=hex(isSecond?theme.second:theme.accent);
    out=l<.42?mix(surface,accent,l/.55):mix(accent,ink,Math.max(0,(l-.55)/.65));
  } else if(l<.32) out=mix(base,surface,l/.32);
  else if(l<.72) out=mix(surface,muted,(l-.32)/.4);
  else out=mix(muted,ink,(l-.72)/.28);
  return `rgba(${out.join(",")},${a})`;
}
function applyTheme(theme:Theme) {
  const root=document.documentElement;
  root.dataset.theme=theme.id;
  for(const [key,val] of Object.entries({base:theme.base,surface:theme.surface,ink:theme.ink,muted:theme.muted,accent:theme.accent,second:theme.second}))
    root.style.setProperty(`--theme-${key}`,val);
  root.style.setProperty("--theme-heading",themeFonts[theme.id][0] || fonts[theme.font]);
  root.style.setProperty("--theme-body",themeFonts[theme.id][1] || fonts[theme.body]);
  toneColors.forEach((color,i)=>root.style.setProperty(`--folio-tone-${i}`,recolor(color,theme)));
}
const initialIndex=Math.floor(Math.random()*themes.length);
const ThemeContext=createContext<{theme:Theme; shuffle:()=>void; selectTheme:(id:Theme["id"])=>void}>({theme:themes[0],shuffle:()=>{},selectTheme:()=>{}});
export function ExperienceThemeProvider({children}:{children:ReactNode}) {
  const [index,setIndex]=useState(initialIndex);
  const theme=themes[index];
  useLayoutEffect(()=>{applyTheme(theme);},[theme]);
  const shuffle=()=>setIndex(current=>(current+1+Math.floor(Math.random()*(themes.length-1)))%themes.length);
  const selectTheme=(id:Theme["id"])=>{ const next=themes.findIndex(option=>option.id===id); if(next>=0) setIndex(next); };
  return <ThemeContext.Provider value={{theme,shuffle,selectTheme}}>{children}</ThemeContext.Provider>;
}
export const useExperienceTheme=()=>useContext(ThemeContext);

export function ThemeArtwork({motif}:{motif:number}) {
  const shapes=[
    <g key="0"><path d="M25 65l30 25-30 25 M65 120h70"/><rect x="12" y="12" width="176" height="176" rx="3"/></g>,
    <g key="1"><ellipse cx="100" cy="100" rx="55" ry="82"/><path d="M100 18v164M18 100h164"/></g>,
    <g key="2"><path d="M100 12l76 44v88l-76 44-76-44V56z M100 12v176M24 56l152 88M176 56L24 144"/></g>,
    <g key="3"><circle cx="100" cy="100" r="73"/><path d="M12 100h176M100 12v176 M40 40l120 120"/></g>,
    <g key="4"><path d="M100 180C10 120 35 38 100 22c65 16 90 98 0 158z M100 180V45 M100 120l-40-35 M100 92l38-35"/></g>,
    <g key="5"><circle cx="100" cy="100" r="48"/>{Array.from({length:12},(_,i)=><path key={i} d="M100 12v26" transform={`rotate(${i*30} 100 100)`}/>)}</g>,
    <g key="6"><rect x="22" y="22" width="156" height="156"/><rect x="48" y="48" width="104" height="104"/><rect x="74" y="74" width="52" height="52"/></g>,
    <g key="7">{[0,1,2,3,4].map(i=><path key={i} d={`M15 ${55+i*23} Q55 ${25+i*23} 100 ${55+i*23} T185 ${55+i*23}`}/>)}</g>,
    <g key="8"><circle cx="62" cy="62" r="39"/><path d="M105 22h74v74h-74z M100 108l46 72H54z"/></g>,
    <g key="9"><ellipse cx="100" cy="100" rx="80" ry="36" transform="rotate(45 100 100)"/><ellipse cx="100" cy="100" rx="80" ry="36" transform="rotate(-45 100 100)"/><circle cx="100" cy="100" r="20"/></g>,
    <g key="10"><circle cx="100" cy="100" r="70"/><circle cx="100" cy="100" r="48"/><circle cx="100" cy="100" r="25"/><circle cx="47" cy="54" r="4"/></g>,
  ];
  return <svg className="theme-artwork" viewBox="0 0 200 200" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{shapes[motif]}</svg>;
}
