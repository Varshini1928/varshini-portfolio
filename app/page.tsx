import {ArrowDown,ArrowUpRight,BrainCircuit,Code2,GraduationCap,Github,Linkedin,Sparkles} from "lucide-react";
import {Nav} from "@/components/nav";
import {Reveal} from "@/components/reveal";
import {certifications,experience,featuredProjects,profile,skills} from "@/lib/data";

export default function Home(){
 return <><Nav/><main>
  <section id="home" className="hero section">
   <div className="hero-glow one"/><div className="hero-glow two"/>
   <div className="container hero-grid">
    <Reveal><div className="hero-copy">
     <span className="availability"><span/>Computer Science & Engineering · 2023–2027</span>
     <p className="kicker">HELLO, I’M VARSHINI S</p>
     <h1>I build intelligent solutions through <em>AI & machine learning.</em></h1>
     <p className="hero-lead">Computer Science Engineering student specialising in Artificial Intelligence and Machine Learning, with hands-on experience in NLP, cybersecurity and multi-agent systems.</p>
     <div className="hero-actions">
      <a className="primary-button" href="#projects">Explore my projects <ArrowDown size={18}/></a>
      <a className="secondary-button" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>
     </div>
     <div className="hero-links">
      <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn</a>
     </div>
    </div></Reveal>
    <Reveal delay={.15}><div className="hero-console">
     <div className="console-top"><span/><span/><span/><small>varshini.ts</small></div>
     <pre><code>{`const varshini = {
  education: "B.E. Computer Science",
  specialization: "AI & Machine Learning",
  interests: ["NLP", "Cybersecurity", "Multi-Agent Systems"],
  languages: ["Python", "Java", "JavaScript"],
  graduation: "2027"
};`}</code></pre>
     <div className="console-footer"><Sparkles size={17}/>AI · NLP · Cybersecurity · Multi-Agent Systems</div>
    </div></Reveal>
   </div>
  </section>

  <section id="about" className="section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">ABOUT</span><h2>Engineering curiosity into practical solutions.</h2></div></Reveal>
   <Reveal delay={.1}><div className="about-copy">
    <p>I am pursuing a Bachelor of Engineering in Computer Science and Engineering, specialising in Artificial Intelligence and Machine Learning, at VSB Engineering College, Karur.</p>
    <p>My hands-on work includes fraudulent job-posting detection, Zero-Trust infrastructure access, AI-powered coding assistance and automated multi-agent research workflows.</p>
    <div className="fact-grid">
     <div><GraduationCap/><span><strong>Education</strong>{profile.education}</span></div>
     <div><BrainCircuit/><span><strong>Specialisation</strong>{profile.specialization}</span></div>
     <div><Code2/><span><strong>CGPA</strong>{profile.cgpa}</span></div>
     <div><GraduationCap/><span><strong>Graduation</strong>{profile.graduation}</span></div>
    </div>
   </div></Reveal>
  </div></section>

  <section id="education" className="section section-alt"><div className="container">
   <Reveal><span className="eyebrow">EDUCATION</span><h2>Academic foundation.</h2></Reveal>
   <Reveal delay={.08}><article className="project-card">
    <div className="project-top"><span>2023 – 2027</span><GraduationCap/></div>
    <h3>Bachelor of Engineering in Computer Science and Engineering</h3>
    <p>{profile.college}</p>
    <div className="tag-list"><span>Artificial Intelligence</span><span>Machine Learning</span><span>CGPA: 8.17/10</span></div>
   </article></Reveal>
  </div></section>

  <section id="projects" className="section"><div className="container">
   <Reveal><div className="section-heading"><div><span className="eyebrow">SELECTED WORK</span><h2>Projects built around real problems.</h2></div><a href={profile.github} target="_blank" rel="noreferrer" className="text-link">GitHub profile <ArrowUpRight size={17}/></a></div></Reveal>
   <div className="project-grid">{featuredProjects.map((p,i)=><Reveal key={p.name} delay={(i%3)*.06}><article className="project-card">
    <div className="project-top"><span>{p.category}</span><Code2/></div>
    <h3>{p.name}</h3><p>{p.description}</p>
    <div className="tag-list">{p.stack.map(x=><span key={x}>{x}</span>)}</div>
    {p.repo&&<a href={"https://github.com/Varshini1928/"+p.repo} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={16}/></a>}
   </article></Reveal>)}</div>
  </div></section>

  <section id="skills" className="section section-alt"><div className="container">
   <Reveal><span className="eyebrow">CAPABILITIES</span><h2>Technical skills & tools.</h2></Reveal>
   <div className="skill-grid">{skills.map((g,i)=><Reveal key={g.title} delay={i*.05}><div className="skill-card"><span>0{i+1}</span><h3>{g.title}</h3><div className="tag-list">{g.items.map(x=><span key={x}>{x}</span>)}</div></div></Reveal>)}</div>
  </div></section>

  <section id="experience" className="section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">INTERNSHIP EXPERIENCE</span><h2>Learning through practical projects.</h2></div></Reveal>
   <div className="timeline">{experience.map((x,i)=><Reveal key={x.company} delay={i*.08}><article><div className="timeline-dot"/><span>{x.period}</span><h3>{x.role}</h3><strong>{x.company}</strong><p>{x.summary}</p></article></Reveal>)}</div>
  </div></section>

  <section id="certifications" className="section section-alt"><div className="container">
   <Reveal><span className="eyebrow">CERTIFICATIONS</span><h2>Professional learning.</h2>
    <div className="cert-grid">{certifications.map(x=><div key={x}><Sparkles size={16}/>{x}</div>)}</div>
   </Reveal>
  </div></section>

  <section id="github" className="section"><div className="container">
   <Reveal><div className="section-heading"><div><span className="eyebrow">PROFESSIONAL PROFILES</span><h2>Find me online.</h2></div></div>
    <div className="metric-grid">
     <a className="metric" href={profile.github} target="_blank" rel="noreferrer"><div className="metric-icon"><Github/></div><strong>GitHub</strong><span>Projects and code repositories</span></a>
     <a className="metric" href={profile.linkedin} target="_blank" rel="noreferrer"><div className="metric-icon"><Linkedin/></div><strong>LinkedIn</strong><span>Professional profile</span></a>
    </div>
   </Reveal>
  </div></section>

  <section id="contact" className="section contact-section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">LET’S CONNECT</span><h2>Explore my work and professional background.</h2><p className="contact-intro">My resume highlights practical experience in AI, machine learning, NLP, cybersecurity and multi-agent systems.</p></div></Reveal>
   <Reveal delay={.1}><div className="contact-form">
    <p className="eyebrow">CONNECT WITH ME</p>
    <h3>Professional profiles</h3>
    <p>Visit my GitHub to explore my shared project repository, or connect with me on LinkedIn.</p>
    <a className="primary-button" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub profile <ArrowUpRight size={16}/></a>
    <a className="secondary-button" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn profile <ArrowUpRight size={16}/></a>
   </div></Reveal>
  </div></section>
 </main>
 <footer><div className="container footer-inner"><span>© 2026 Varshini S</span><span>AI & Machine Learning · NLP · Cybersecurity</span><a href="#home">Back to top ↑</a></div></footer>
 </>;
}
