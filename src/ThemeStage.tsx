import type { ReactNode } from "react";
import { useExperienceTheme } from "@/theme-experience";
import "./theme-stage.css";
import "./engineering-stage.css";
import "./unified-terminal.css";
import "./original-theme.css";

export const headlines:Record<string,[string,string,string]> = {
  original:["I make the","web work","for people"],
  terminal:["Building","with code","for people"],
  editorial:["Sourav","Banerjee","Developer"],
  neon:["Software","in motion","by design"],
  blueprint:["Engineering","the web","from within"],
  botanical:["Growing","ideas","into apps"],
  solar:["Ideas","built","bright"],
  mono:["Code.","Craft.","Clarity"],
  ocean:["Building","reliable","systems"],
  bauhaus:["Form","meets","function"],
  lavender:["Thoughtful","digital","experiences"],
};

export function ThemeStage({children}:{children:ReactNode}) {
  const {theme}=useExperienceTheme();
  return <div key={theme.id} className="folio-hero-terminal engineering-terminal">{children}</div>;
}
