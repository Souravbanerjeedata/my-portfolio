import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import { themes, useExperienceTheme, type Theme } from "@/theme-experience";
import "./theme-menu.css";
import "./theme-menu-icons.css";

function PaletteSwatch({theme}:{theme:Theme}) {
  return <svg className="theme-swatch-icon" viewBox="0 0 40 40" aria-hidden="true">
    <path d="M12 3h8v34h-8a9 9 0 0 1-9-9V12a9 9 0 0 1 9-9Z" fill={theme.base}/>
    <path d="M20 3h8a9 9 0 0 1 9 9v8H20Z" fill={theme.accent}/>
    <path d="M20 20h17v8a9 9 0 0 1-9 9h-8Z" fill={theme.second}/>
    <path d="M3 24h17v13h-8a9 9 0 0 1-9-9Z" fill={theme.surface}/>
    <rect x="3" y="3" width="34" height="34" rx="9" fill="none" stroke={theme.muted} strokeWidth="1.5"/>
  </svg>;
}

function ThemeToggleIcon() {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.7"/>
    <path d="M12 3.5a8.5 8.5 0 0 1 0 17c2.8-2.2 4-5.4 4-8.5s-1.2-6.3-4-8.5Z" fill="currentColor"/>
  </svg>;
}
export function ThemeMenu({floating=false}:{floating?:boolean}) {
  const {theme,selectTheme}=useExperienceTheme();
  const [open,setOpen]=useState(false);
  const [pinned,setPinned]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const closeTimer=useRef<number>(0);
  const close=()=>{setOpen(false);setPinned(false);};
  useEffect(()=>{
    if(!open) return;
    const outside=(event:PointerEvent)=>{
      if(!root.current?.contains(event.target as Node)) {setOpen(false);setPinned(false);}
    };
    const escape=(event:KeyboardEvent)=>{
      if(event.key==="Escape") {setOpen(false);setPinned(false);trigger.current?.focus();}
    };
    document.addEventListener("pointerdown",outside);
    document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape);};
  },[open]);
  useEffect(()=>()=>window.clearTimeout(closeTimer.current),[]);
  return <div ref={root} className={`theme-picker ${floating?"theme-picker-floating":""}`}
    onPointerEnter={event=>{if(event.pointerType==="mouse"){window.clearTimeout(closeTimer.current);setOpen(true);}}}
    onPointerLeave={event=>{if(event.pointerType==="mouse"&&!pinned) closeTimer.current=window.setTimeout(()=>setOpen(false),180);}}
    onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node|null)&&pinned) close();}}>
    <button ref={trigger} type="button" className="theme-picker-trigger" aria-label="Choose a theme"
      title="Choose a theme" aria-expanded={open} onClick={()=>{if(pinned){close();} else {setPinned(true);setOpen(true);}}}>
      <ThemeToggleIcon/>
    </button>
    {open && <div className="theme-picker-panel theme-picker-icon-panel" role="group" aria-label="Available themes">
      <div className="theme-picker-options theme-picker-icon-grid">
        {themes.map(option=><button type="button" key={option.id} aria-label={option.name} title={option.name}
          aria-pressed={theme.id===option.id} className="theme-picker-option theme-picker-icon-option"
          onClick={()=>{selectTheme(option.id);close();trigger.current?.focus();}}>
          <PaletteSwatch theme={option}/>
          {theme.id===option.id&&<span className="theme-swatch-check"><Check size={11} aria-hidden="true"/></span>}
        </button>)}
      </div>
    </div>}
  </div>;
}
