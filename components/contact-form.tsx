"use client";
import {FormEvent,useState} from "react";
import {Send} from "lucide-react";
export function ContactForm(){
 const [status,setStatus]=useState(""); const [loading,setLoading]=useState(false);
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault(); setLoading(true); setStatus("");
  const form=e.currentTarget; const payload=Object.fromEntries(new FormData(form).entries());
  try{
   const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
   const result=await r.json(); if(!r.ok)throw new Error(result.error??"Unable to send message.");
   form.reset(); setStatus(result.message);
  }catch(error){setStatus(error instanceof Error?error.message:"Unable to send message.");}
  finally{setLoading(false);}
 }
 return <form className="contact-form" onSubmit={submit}>
  <div className="form-row"><label>Name<input name="name" required minLength={2} placeholder="Your name"/></label><label>Email<input name="email" required type="email" placeholder="you@example.com"/></label></div>
  <label>Subject<input name="subject" required placeholder="Project, role or collaboration"/></label>
  <label>Message<textarea name="message" required minLength={10} rows={6} placeholder="Tell me about the opportunity…"/></label>
  <button className="primary-button" disabled={loading}><Send size={18}/>{loading?"Sending…":"Send message"}</button>
  {status&&<p className="form-status">{status}</p>}
 </form>;
}
