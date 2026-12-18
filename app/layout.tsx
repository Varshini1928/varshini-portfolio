import type {Metadata} from "next";
import "./globals.css";
import {ThemeProvider} from "@/components/theme-provider";
export const metadata:Metadata={
 title:"Varshini S | AI & Machine Learning",
 description:"Varshini S is an AI and machine learning enthusiast skilled in NLP, cybersecurity, Python, and multi-agent systems. Explore her projects and technical skills.",
 verification:{
  google:"uvtUhod6JE3OEvkH93sYn-reVVzC2znvbQxWDUh2-j8",
  other:{"msvalidate.01":"9825052690666D8CAA2872AC6DAB3ABF"}
 },
 openGraph:{
  title:"Varshini S | AI & Machine Learning Portfolio",
  description:"Explore Varshini S's AI projects, technical skills, education, internships, and certifications.",
  type:"website"
 }
};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>;
}
