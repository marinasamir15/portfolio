/** All site content lives here. Edit this file to update the portfolio. */

export const profile = {
  firstName: "Marina",
  fullName: "Marina Samir Atallah",
  role: "Software Engineer",
  badge: "Open to Relocation",
  typewriter: ["Software Engineer", "Frontend Developer", "React & Next.js Dev"],
  intro:
    "I build responsive web applications with Next.js and React, connect them to REST APIs, and automate the work around them with AI agents.",
  email: "marinasamir15102001@gmail.com",
  phone: "+20 120 124 2302",
  location: "Assiut, Egypt",
  github: "https://github.com/marinasamir15",
  linkedin: "https://www.linkedin.com/in/marina-samir-a0a474287/",
  cv: "/Marina-Samir-CV.pdf",
  /** Portrait in /public. Delete the file (or set this to null) to show the "MS" monogram instead. */
  photo: "/marina.jpg" as string | null,
  /** Hover effect layers made from `photo`. If you change the photo, remake these or set this to null. */
  photoHover: { person: "/marina-cutout.webp", backdrop: "/marina-backdrop.webp" } as { person: string; backdrop: string } | null,
};

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  { value: 2, decimals: 0, suffix: "", label: "Years of Experience" },
  { value: 5, decimals: 0, suffix: "", label: "Projects Delivered" },
  { value: 3.59, decimals: 2, suffix: "", label: "GPA out of 4.00" },
];

export type SkillCategory = {
  name: string;
  icon: "frontend" | "backend" | "ai" | "tools";
  skills: { name: string; note: string; icon: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    icon: "frontend",
    skills: [
      { name: "Next.js", note: "React framework", icon: "next" },
      { name: "React.js", note: "Component architecture", icon: "react" },
      { name: "Angular", note: "ERP interfaces", icon: "angular" },
      { name: "TypeScript", note: "Type-safe development", icon: "typescript" },
      { name: "JavaScript", note: "Modern ES6+", icon: "javascript" },
      { name: "HTML5", note: "Semantic markup", icon: "html" },
      { name: "CSS3", note: "Responsive layouts", icon: "css" },
      { name: "Tailwind CSS", note: "Utility-first styling", icon: "tailwind" },
      { name: "Bootstrap", note: "UI toolkit", icon: "bootstrap" },
      { name: "jQuery", note: "DOM scripting", icon: "jquery" },
    ],
  },
  {
    name: "Backend",
    icon: "backend",
    skills: [
      { name: "Python", note: "Backend language", icon: "python" },
      { name: "Django", note: "Web framework", icon: "django" },
      { name: "REST APIs", note: "Service endpoints", icon: "api" },
      { name: "API Integration", note: "Connecting services", icon: "plug" },
    ],
  },
  {
    name: "AI & Automation",
    icon: "ai",
    skills: [
      { name: "AI Agents", note: "Agent development", icon: "bot" },
      { name: "LangGraph", note: "AI workflows", icon: "langgraph" },
      { name: "MCP", note: "Model Context Protocol", icon: "mcp" },
      { name: "GitHub Actions", note: "Workflow automation", icon: "actions" },
      { name: "GitHub API", note: "Repository automation", icon: "github" },
    ],
  },
  {
    name: "Tools",
    icon: "tools",
    skills: [
      { name: "Git", note: "Version control", icon: "git" },
      { name: "GitHub", note: "Code collaboration", icon: "github" },
      { name: "PostgreSQL", note: "Relational database", icon: "postgres" },
      { name: "Docker", note: "Containers", icon: "docker" },
    ],
  },
];

export const experiences = [
  {
    period: "Nov 2024 – Present",
    title: "Software Engineer",
    company: "Business Expert",
    href: "https://www.business-expert.ai/",
    badge: "Current",
    icon: "company" as const,
    summary:
      "Building frontend features with Next.js and React across a SaaS platform, a fitness platform and a healthcare system, and contributing to the Django backend.",
    points: [
      "Developed responsive web interfaces using Next.js, React.js and TypeScript for a SaaS platform that generates web applications from user requirements.",
      "Built frontend workflows for project management, scenario tracking and application previews.",
      "Integrated frontend features with REST APIs and contributed to backend functionality using Django.",
      "Developed AI agents and integrated MCP servers, GitHub APIs and GitHub Actions to automate repository creation, project setup and development workflows.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Django", "REST APIs", "AI Agents", "MCP", "GitHub Actions"],
  },
  {
    period: "Oct 2023 – Sep 2024",
    title: "Frontend Developer",
    company: "ERP System",
    href: null,
    badge: "Freelance",
    icon: "freelance" as const,
    summary: "Worked as a freelance frontend developer on an ERP system.",
    points: [
      "Developed frontend components using Angular for an ERP system.",
      "Implemented user interfaces supporting business workflows.",
    ],
    stack: ["Angular"],
  },
];

export const projects = [
  {
    title: "Digitize it",
    href: "https://www.business-expert.ai/",
    images: ["/projects/digitize-it-1.jpg", "/projects/digitize-it-2.jpg", "/projects/digitize-it-3.jpg"],
    tags: ["Next.js", "React", "TypeScript", "Django", "AI Agents", "MCP"],
    description:
      "SaaS platform that generates web applications from user requirements, with project management, scenario tracking and application previews. AI agents and GitHub integrations automate repository creation and project setup.",
  },
  {
    title: "Horus Fitness",
    href: "https://www.horusfitness.com/",
    images: ["/projects/horus-fitness-1.jpg", "/projects/horus-fitness-2.jpg", "/projects/horus-fitness-3.jpg"],
    tags: ["Next.js", "React", "Django APIs"],
    description:
      "Fitness platform covering training programs, nutrition plans, subscriptions, competitions and events, with responsive interfaces connected to Django APIs.",
  },
  {
    title: "Healthcare Management System",
    href: "https://clinic.business-expert.ai/",
    images: ["/projects/healthcare-1.jpg"],
    tags: ["Healthcare", "Dashboard", "Appointments"],
    description:
      "Integrated healthcare platform for managing hospitals, clinics, doctors, patients and appointments in one place.",
  },
  {
    title: "AI Booking Agent",
    href: "https://hc-agent.business-expert.ai/",
    images: ["/projects/booking-agent-1.jpg"],
    tags: ["AI Agent", "Automation", "Real-time Sync"],
    description:
      "AI-powered booking assistant connected to the healthcare management system. It automates appointment scheduling and synchronizes bookings in real time.",
  },
];

export const education = [
  {
    period: "Sep 2019 – Jun 2023",
    title: "B.Sc. in Computer Science and Information Systems",
    place: "Assiut, Egypt",
    detail: "GPA: 3.59/4.00 (B+)",
    kind: "Degree",
  },
  {
    period: "May 2024 – Sep 2024",
    title: "Full Stack Web Development: PHP & Angular",
    place: "Assiut, Egypt",
    detail: "ITI",
    kind: "Training",
  },
  {
    period: "Oct 2023 – Mar 2024",
    title: "Frontend Web Development: React.js Diploma",
    place: "Online, Egypt",
    detail: "Route Academy",
    kind: "Training",
  },
];
