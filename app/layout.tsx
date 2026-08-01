import type {Metadata} from "next";
import "./globals.css";
import {ThemeProvider} from "@/components/theme-provider";
export const metadata:Metadata={title:"Varshini S | AI/ML Engineer & Full-Stack Developer",description:"Portfolio of Varshini S — AI/ML Engineer, Python Full-Stack Developer and Agentic AI enthusiast.",openGraph:{title:"Varshini S | Portfolio",description:"AI/ML, Agentic AI, Python full-stack development and research-oriented software projects.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><ThemeProvider>{children}</ThemeProvider></body></html>}
