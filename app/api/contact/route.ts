import {NextResponse} from "next/server";
const clean=(v:unknown,max=2000)=>String(v??"").trim().slice(0,max);
export async function POST(request:Request){
 try{
  const body=await request.json();const name=clean(body.name,100),email=clean(body.email,200),subject=clean(body.subject,200),message=clean(body.message,3000);
  if(!name||!email.includes("@")||!subject||message.length<10)return NextResponse.json({error:"Please complete every field with valid information."},{status:400});
  const apiKey=process.env.RESEND_API_KEY,to=process.env.CONTACT_TO_EMAIL??"varshini.asr@gmail.com";
  if(!apiKey)return NextResponse.json({message:"Message validated. Add RESEND_API_KEY in Vercel to enable email delivery."});
  const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({from:"Portfolio <onboarding@resend.dev>",to:[to],reply_to:email,subject:`[Portfolio] ${subject}`,text:`From: ${name} <${email}>\n\n${message}`})});
  if(!r.ok)throw new Error(`Email service failed: ${await r.text()}`);
  return NextResponse.json({message:"Thank you. Your message has been sent."});
 }catch(error){return NextResponse.json({error:error instanceof Error?error.message:"Unable to send message."},{status:500});}
}
