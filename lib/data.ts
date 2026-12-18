export const profile = {
  name: "Varshini S",
  role: "AI and Machine Learning Enthusiast",
  college: "VSB Engineering College, Karur",
  education: "B.E. Computer Science and Engineering",
  specialization: "Artificial Intelligence and Machine Learning",
  cgpa: "8.17/10",
  graduation: "2027",
  github: "https://github.com/Varshini1928",
  linkedin: "https://linkedin.com/in/varshini-s-118682388/",
};

export const featuredProjects = [
  {
    name: "Multi-Agent Research Assistant",
    repo: "multi-agent-research-assistant",
    category: "Multi-Agent AI",
    description: "Automated research workflows using multiple collaborating AI agents, with literature-review, summarisation and knowledge-extraction modules, intelligent query routing and context-aware communication.",
    stack: ["LangGraph", "Vector Database", "Groq", "Streamlit"],
  },
  {
    name: "AI Dev Mentor",
    repo: null,
    category: "AI-Powered Development",
    description: "Built an AI-powered coding mentor supporting code generation, review and debugging, with automated code review, real-time debugging assistance and a gamified learning system.",
    stack: ["Python", "Streamlit", "Large Language Models"],
  },
  {
    name: "SecureAccess",
    repo: null,
    category: "Cybersecurity",
    description: "Developed a Zero-Trust infrastructure-access solution using identity-aware, role-based access to a private SSH server, short-lived authenticated workflows and least-privilege principles.",
    stack: ["HashiCorp Boundary", "Terraform", "Docker Compose", "PostgreSQL"],
  },
  {
    name: "JobGuard Pro",
    repo: null,
    category: "NLP & Machine Learning",
    description: "Designed an NLP pipeline for fraudulent job-posting detection using DistilBERT, CNN and RNN. Achieved 92% prediction accuracy using TF-IDF and ensemble machine-learning models, with a Flask application for real-time predictions.",
    stack: ["DistilBERT", "CNN", "RNN", "TF-IDF", "Flask"],
  },
];

export const skills = [
  { title: "Programming Languages", items: ["Python", "Java", "JavaScript"] },
  { title: "Machine Learning", items: ["TensorFlow", "Scikit-learn", "CNN", "RNN", "DistilBERT"] },
  { title: "Natural Language Processing", items: ["TF-IDF", "Text Classification", "NLP Pipelines", "Retrieval-Augmented Generation (RAG)"] },
  { title: "Cybersecurity", items: ["Threat Detection", "Risk Scoring", "SOC Dashboards"] },
  { title: "Tools & Platforms", items: ["Flask", "Streamlit", "GitHub", "VS Code", "Replit"] },
];

export const experience = [
  {
    role: "Cybersecurity Virtual Intern",
    company: "Zscaler Virtual Internship",
    period: "June 2026 – July 2026",
    summary: "Developed SecureAccess, a Zero-Trust infrastructure-access solution using HashiCorp Boundary, Terraform, Docker Compose and PostgreSQL. Configured identity-aware, role-based access to a private SSH server without exposing it through a public management port. Provisioned 14 Boundary resources using Terraform and designed short-lived authenticated access workflows based on least-privilege principles.",
  },
  {
    role: "Infosys Virtual Intern",
    company: "Infosys Virtual Internship — JobGuard Pro",
    period: "November 2025 – March 2026",
    summary: "Designed an NLP pipeline for fraudulent job-posting detection using DistilBERT, CNN and RNN. Achieved 92% prediction accuracy using TF-IDF and ensemble machine-learning models. Developed a Flask-based web application to deliver real-time fraud predictions.",
  },
];

export const certifications = [
  "SAP Certified: SAP Fiori Application Developer",
  "NPTEL: Introduction to Machine Learning – Elite Certification",
  "NASSCOM: Generative AI Fluency Certification",
  "Cisco: Introduction to IoT and Digital Transformation",
  "Infosys: Virtual Internship Program",
];
