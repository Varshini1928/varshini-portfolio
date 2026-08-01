import {ArrowDown,ArrowUpRight,BrainCircuit,BriefcaseBusiness,Code2,Download,Github,GraduationCap,Linkedin,Mail,MapPin,Sparkles} from "lucide-react";
import {Nav} from "@/components/nav";
import {Reveal} from "@/components/reveal";
import {GitHubDashboard} from "@/components/github-dashboard";
import {ContactForm} from "@/components/contact-form";
import {certifications,experience,featuredProjects,profile,skills} from "@/lib/data";

export default function Home(){
 return <><Nav/><main>
  <section id="home" className="hero section">
   <div className="hero-glow one"/><div className="hero-glow two"/>
   <div className="container hero-grid">
    <Reveal><div className="hero-copy">
     <span className="availability"><span/>Open to internships and developer opportunities</span>
     <p className="kicker">HELLO, I’M VARSHINI S</p>
     <h1>I build intelligent software that turns <em>complex problems</em> into useful products.</h1>
     <p className="hero-lead">AI/ML engineer and Python full-stack developer focused on Agentic AI, Django, applied machine learning and reliable real-world systems.</p>
     <div className="hero-actions">
      <a className="primary-button" href="#projects">Explore my work <ArrowDown size={18}/></a>
      <a className="secondary-button" href={profile.resume} target="_blank"><Download size={18}/>Resume</a>
     </div>
     <div className="hero-links">
      <a href={profile.github} target="_blank"><Github size={18}/>GitHub</a>
      <a href={profile.linkedin} target="_blank"><Linkedin size={18}/>LinkedIn</a>
      <a href={`mailto:${profile.email}`}><Mail size={18}/>Email</a>
     </div>
    </div></Reveal>
    <Reveal delay={.15}><div className="hero-console">
     <div className="console-top"><span/><span/><span/><small>portfolio.ts</small></div>
     <pre><code>{`const developer = {
  name: "Varshini S",
  focus: ["Agentic AI", "Machine Learning", "Full-Stack Systems"],
  tools: ["Python", "Django", "FastAPI", "React"],
  mindset: "Learn → Build → Improve",
  status: "Creating impact"
};`}</code></pre>
     <div className="console-footer"><Sparkles size={17}/>Automated with live GitHub data</div>
    </div></Reveal>
   </div>
  </section>

  <section id="about" className="section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">ABOUT</span><h2>Engineering curiosity into practical solutions.</h2></div></Reveal>
   <Reveal delay={.1}><div className="about-copy">
    <p>I am pursuing {profile.education} at {profile.college}. I enjoy combining AI, backend engineering and thoughtful product design to build systems that are useful, explainable and ready to grow.</p>
    <p>My work spans AI-powered cybersecurity, agentic workflows, risk analytics, computer vision, research automation and Django-based platforms.</p>
    <div className="fact-grid">
     <div><MapPin/><span><strong>Based in</strong>{profile.location}</span></div>
     <div><GraduationCap/><span><strong>Graduating</strong>{profile.graduation}</span></div>
     <div><BrainCircuit/><span><strong>Primary focus</strong>Applied AI systems</span></div>
     <div><BriefcaseBusiness/><span><strong>Seeking</strong>AI / Python / Full Stack</span></div>
    </div>
   </div></Reveal>
  </div></section>

  <section id="projects" className="section section-alt"><div className="container">
   <Reveal><div className="section-heading"><div><span className="eyebrow">SELECTED WORK</span><h2>Projects built around real problems.</h2></div><a href={profile.github} target="_blank" className="text-link">View all repositories <ArrowUpRight size={17}/></a></div></Reveal>
   <div className="project-grid">{featuredProjects.map((p,i)=><Reveal key={p.repo} delay={(i%3)*.06}><article className="project-card">
    <div className="project-top"><span>{p.category}</span><Code2/></div>
    <h3>{p.name}</h3><p>{p.description}</p>
    <div className="tag-list">{p.stack.map(x=><span key={x}>{x}</span>)}</div>
    <a href={`https://github.com/Varshini1928/${p.repo}`} target="_blank">Open repository <ArrowUpRight size={16}/></a>
   </article></Reveal>)}</div>
  </div></section>

  <section id="skills" className="section"><div className="container">
   <Reveal><span className="eyebrow">CAPABILITIES</span><h2>A practical, end-to-end technology stack.</h2></Reveal>
   <div className="skill-grid">{skills.map((g,i)=><Reveal key={g.title} delay={i*.05}><div className="skill-card"><span>0{i+1}</span><h3>{g.title}</h3><div className="tag-list">{g.items.map(x=><span key={x}>{x}</span>)}</div></div></Reveal>)}</div>
  </div></section>

  <section id="experience" className="section section-alt">
   <div className="container two-column">
    <Reveal><div><span className="eyebrow">EXPERIENCE</span><h2>Learning through building and delivery.</h2></div></Reveal>
    <div className="timeline">{experience.map((x,i)=><Reveal key={x.company} delay={i*.08}><article><div className="timeline-dot"/><span>{x.period}</span><h3>{x.role}</h3><strong>{x.company}</strong><p>{x.summary}</p></article></Reveal>)}</div>
   </div>
   <div className="container certification-wrap"><Reveal><h3>Certifications & continuous learning</h3><div className="cert-grid">{certifications.map(x=><div key={x}><Sparkles size={16}/>{x}</div>)}</div></Reveal></div>
  </section>

  <section id="github" className="section"><div className="container">
   <Reveal><div className="section-heading"><div><span className="eyebrow">LIVE ENGINEERING ACTIVITY</span><h2>GitHub data, updated automatically.</h2></div><a href={profile.github} target="_blank" className="text-link">Visit profile <ArrowUpRight size={17}/></a></div></Reveal>
   <Reveal delay={.08}><GitHubDashboard/></Reveal>
  </div></section>

  <section id="contact" className="section contact-section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">LET’S CONNECT</span><h2>Have a role, project or collaboration in mind?</h2><p className="contact-intro">I’m interested in AI/ML engineering, Python development, backend systems, full-stack roles and applied research collaborations.</p><a className="contact-email" href={`mailto:${profile.email}`}><Mail/>{profile.email}</a></div></Reveal>
   <Reveal delay={.1}><ContactForm/></Reveal>
  </div></section>
 </main>
 <footer><div className="container footer-inner"><span>© 2026 Varshini S</span><span>Designed with purpose. Automated with GitHub.</span><a href="#home">Back to top ↑</a></div></footer>
 </>;
}
