export const profile = {
  name: "Varshini S",
  role: "AI/ML Engineer & Python Full-Stack Developer",
  location: "Karur, Tamil Nadu, India",
  education: "B.E. Computer Science and Engineering — Artificial Intelligence & Machine Learning",
  college: "VSB Engineering College",
  graduation: "2027",
  email: "varshini.asr@gmail.com",
  github: "https://github.com/Varshini1928",
  linkedin: "https://www.linkedin.com/in/varshini-s-118682388",
  resume: process.env.RESUME_URL ?? "https://drive.google.com/file/d/1KeosS9BI1wHN2adGJoKYSu0YWQOekUeS/view?usp=sharing",
};

export const featuredProjects = [
  { name:"NicheHub", repo:"nichehub", category:"Full Stack", description:"A Reddit-style Django community platform with memberships, moderation, nested discussions, voting, search and REST APIs.", stack:["Django","HTMX","Alpine.js","PostgreSQL","Redis"] },
  { name:"JobGuard Pro", repo:"JobGuard_pro", category:"AI + Cybersecurity", description:"An AI-powered fake-job detection platform combining NLP, OCR and risk classification.", stack:["Python","NLP","OCR","Machine Learning","Streamlit"] },
  { name:"Multi-Agent Research Assistant", repo:"multi-agent-research-assistant", category:"Agentic AI", description:"A coordinated multi-agent workflow for planning, collecting, synthesizing and structuring research.", stack:["Python","LLMs","Agents","Automation"] },
  { name:"ThreatSense AI", repo:"ThreatSense-AI", category:"Cybersecurity", description:"An AI-assisted security platform for threat classification, suspicious-pattern detection and risk analysis.", stack:["Python","Machine Learning","Cybersecurity"] },
  { name:"Agentic AI Loan Risk System", repo:"Agentic-AI-Video-Call-Based-Digital-Loan-Onboarding-Risk-Assessment-System", category:"FinTech AI", description:"An agentic workflow for digital loan onboarding, identity checks and automated risk assessment.", stack:["Agentic AI","Python","Risk Analytics"] },
  { name:"Real-Time Risk Scoring", repo:"real-time-risk-scoring", category:"Data + ML", description:"A predictive dashboard that transforms incoming data into interpretable risk categories.", stack:["Python","Machine Learning","Streamlit"] }
];

export const skills = [
  { title:"AI & Machine Learning", items:["Python","TensorFlow","Keras","scikit-learn","NLP","OCR","Computer Vision","RAG","LLMs","Agentic AI"] },
  { title:"Backend & Full Stack", items:["Django","Django REST Framework","FastAPI","Flask","React","Node.js","REST APIs","HTMX"] },
  { title:"Data & Databases", items:["Pandas","NumPy","Matplotlib","PostgreSQL","MySQL","MongoDB","SQLite"] },
  { title:"Cloud & DevOps", items:["Git","GitHub","Docker","Kubernetes","Jenkins","CI/CD","AWS","Vercel","Render"] }
];

export const experience = [
  { role:"Python Full-Stack Virtual Intern", company:"Infosys", period:"2025–2026", summary:"Worked with Django, databases, frontend development and applied AI projects." },
  { role:"Machine Learning Intern", company:"Kiwistron", period:"Dec 2024–Jan 2025", summary:"Built a car-price prediction system involving preprocessing, model comparison and deployment." }
];

export const certifications = [
  "NPTEL Elite — Introduction to Machine Learning",
  "Python Full-Stack Development",
  "Natural Language Processing",
  "Docker & Kubernetes",
  "CI/CD Pipelines",
  "AWS ML fundamentals",
  "Pega Certified Developer"
];
