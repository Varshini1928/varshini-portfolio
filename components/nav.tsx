"use client";
import {Menu,X} from "lucide-react";
import {useState} from "react";
import {ThemeToggle} from "./theme-toggle";
const links=["about","education","projects","skills","soft-skills","experience","certifications","contact"];
export function Nav(){
 const [open,setOpen]=useState(false);
 const label=(x:string)=>x==="soft-skills"?"Soft Skills":x[0].toUpperCase()+x.slice(1);
 return <header className="nav-shell"><nav className="nav container">
  <a className="brand" href="#home">VS<span>.</span></a>
  <div className={`nav-links ${open?"open":""}`}>{links.map(x=><a key={x} href={`#${x}`} onClick={()=>setOpen(false)}>{label(x)}</a>)}</div>
  <div className="nav-actions"><ThemeToggle/><button className="icon-button mobile-menu" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X size={20}/>:<Menu size={20}/>}</button></div>
 </nav></header>;
}
