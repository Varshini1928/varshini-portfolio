import {ArrowDown,ArrowUpRight,BrainCircuit,Code2,GraduationCap,Github,Linkedin,Sparkles} from "lucide-react";
import {Nav} from "@/components/nav";
import {Reveal} from "@/components/reveal";
import {certifications,experience,featuredProjects,profile,skills,softSkills} from "@/lib/data";

export default function Home(){
 return <><Nav/><main>
  <section id="home" className="hero section">
   <div className="hero-glow one"/><div className="hero-glow two"/>
   <div className="container hero-grid">
    <Reveal><div className="hero-copy">
     <span className="availability"><span/>AI & Machine Learning</span>
     <p className="kicker">VARSHINI S</p>
     <h1>AI and Machine Learning <em>Enthusiast.</em></h1>
     <p className="hero-lead">{profile.objective}</p>
     <div className="hero-actions">
      <a className="primary-button" href="#projects">Explore my projects <ArrowDown size={18}/></a>
      <a className="secondary-button" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>
     </div>
     <div className="hero-links">
      <span>{profile.phone}</span>
      <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn</a>
      <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub</a>
     </div>
    </div></Reveal>
    <Reveal delay={.15}><div className="hero-console">
     <div className="console-top"><span/><span/><span/><small>resume.txt</small></div>
     <pre><code>{`VARSHINI S
AI and Machine Learning Enthusiast

Education:
B.E. Computer Science and Engineering

Specialisation:
Artificial Intelligence and Machine Learning

CGPA: 8.17/10
2023 – 2027`}</code></pre>
     <div className="console-footer"><Sparkles size={17}/>NLP · Cybersecurity · Multi-Agent Systems</div>
    </div></Reveal>
   </div>
  </section>

  <section id="about" className="section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">CAREER OBJECTIVE</span><h2>Applying technical expertise to impactful solutions.</h2></div></Reveal>
   <Reveal delay={.1}><div className="about-copy">
    <p>{profile.objective}</p>
    <div className="fact-grid">
     <div><GraduationCap/><span><strong>Education</strong>{profile.education}</span></div>
     <div><BrainCircuit/><span><strong>Specialisation</strong>{profile.specialization}</span></div>
     <div><Code2/><span><strong>CGPA</strong>{profile.cgpa}</span></div>
     <div><GraduationCap/><span><strong>Period</strong>{profile.studyPeriod}</span></div>
    </div>
   </div></Reveal>
  </div></section>

  <section id="education" className="section section-alt"><div className="container">
   <Reveal><span className="eyebrow">EDUCATION</span><h2>Academic background.</h2></Reveal>
   <Reveal delay={.08}><article className="project-card">
    <div className="project-top"><span>{profile.studyPeriod}</span><GraduationCap/></div>
    <h3>{profile.college}</h3>
    <p>{profile.education}</p>
    <div className="tag-list"><span>{profile.specialization}</span><span>CGPA: {profile.cgpa}</span></div>
   </article></Reveal>
  </div></section>

  <section id="projects" className="section"><div className="container">
   <Reveal><div className="section-heading"><div><span className="eyebrow">PROJECTS</span><h2>Projects.</h2></div><a href={profile.github} target="_blank" rel="noreferrer" className="text-link">GitHub profile <ArrowUpRight size={17}/></a></div></Reveal>
   <div className="project-grid">{featuredProjects.map((p,i)=><Reveal key={p.name} delay={i*.06}><article className="project-card">
    <div className="project-top"><span>{p.category}</span><Code2/></div>
    <h3>{p.name}</h3><p>{p.description}</p>
    <div className="tag-list">{p.stack.map(x=><span key={x}>{x}</span>)}</div>
    {p.repo&&<a href={"https://github.com/Varshini1928/"+p.repo} target="_blank" rel="noreferrer">Open repository <ArrowUpRight size={16}/></a>}
   </article></Reveal>)}</div>
  </div></section>

  <section id="skills" className="section section-alt"><div className="container">
   <Reveal><span className="eyebrow">TECHNICAL SKILLS</span><h2>Technical skills.</h2></Reveal>
   <div className="skill-grid">{skills.map((g,i)=><Reveal key={g.title} delay={i*.05}><div className="skill-card"><span>0{i+1}</span><h3>{g.title}</h3><div className="tag-list">{g.items.map(x=><span key={x}>{x}</span>)}</div></div></Reveal>)}</div>
  </div></section>

  <section id="soft-skills" className="section"><div className="container">
   <Reveal><span className="eyebrow">SOFT SKILLS</span><h2>Soft skills.</h2>
    <div className="cert-grid">{softSkills.map(x=><div key={x}><Sparkles size={16}/>{x}</div>)}</div>
   </Reveal>
  </div></section>

  <section id="experience" className="section section-alt"><div className="container two-column">
   <Reveal><div><span className="eyebrow">INTERNSHIP EXPERIENCE</span><h2>Internship experience.</h2></div></Reveal>
   <div className="timeline">{experience.map((x,i)=><Reveal key={x.role} delay={i*.08}><article><div className="timeline-dot"/><span>{x.period}</span><h3>{x.role}</h3><strong>{x.company}</strong><ul>{x.summary.map((item)=><li key={item}>{item}</li>)}</ul></article></Reveal>)}</div>
  </div></section>

  <section id="certifications" className="section"><div className="container">
   <Reveal><span className="eyebrow">CERTIFICATIONS</span><h2>Certifications.</h2>
    <div className="cert-grid">{certifications.map(x=><div key={x}><Sparkles size={16}/>{x}</div>)}</div>
   </Reveal>
  </div></section>

  <section id="contact" className="section contact-section"><div className="container two-column">
   <Reveal><div><span className="eyebrow">CONTACT</span><h2>Varshini S</h2><p className="contact-intro">{profile.phone}</p></div></Reveal>
   <Reveal delay={.1}><div className="contact-form">
    <p className="eyebrow">PROFESSIONAL PROFILES</p>
    <h3>Connect with me</h3>
    <a className="primary-button" href={profile.github} target="_blank" rel="noreferrer"><Github size={18}/>GitHub profile <ArrowUpRight size={16}/></a>
    <a className="secondary-button" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/>LinkedIn profile <ArrowUpRight size={16}/></a>
   </div></Reveal>
  </div></section>
 </main>
 <footer><div className="container footer-inner"><span>© Varshini S</span><span>AI and Machine Learning Enthusiast</span><a href="#home">Back to top ↑</a></div></footer>
 </>;
}
