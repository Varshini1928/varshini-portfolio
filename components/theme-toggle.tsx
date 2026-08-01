"use client";
import {Moon,Sun} from "lucide-react";
import {useTheme} from "next-themes";
import {useEffect,useState} from "react";
export function ThemeToggle(){
 const {resolvedTheme,setTheme}=useTheme(); const [mounted,setMounted]=useState(false);
 useEffect(()=>setMounted(true),[]);
 if(!mounted) return <button className="icon-button" aria-label="Theme toggle"/>;
 const dark=resolvedTheme==="dark";
 return <button className="icon-button" onClick={()=>setTheme(dark?"light":"dark")} aria-label="Toggle theme">{dark?<Sun size={18}/>:<Moon size={18}/>}</button>;
}
