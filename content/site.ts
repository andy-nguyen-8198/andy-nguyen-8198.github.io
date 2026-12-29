// All text on the home page lives here. Posts are in content/posts/.

export const siteUrl = "https://andy-nguyen-8198.github.io";
export const github = "https://github.com/andy-nguyen-8198";
export const linkedin = "https://www.linkedin.com/in/andy-nguyen8198/";

export const name = "Anh Nguyen Minh";
export const nickname = "Andy";
/** For page titles and link previews. */
export const fullName = `${name} (${nickname})`;

export const role = "Technical Leader / AI Engineer";

export const intro = "I lead engineering teams and build AI tools that take the slow, manual parts out of everyday work.";

export const about = [
  "I've been building software since 2018, most of that time at FPT Software. The work has taken me to teams in Vietnam, Japan and the Philippines, from small groups to projects of 200 people.",
  "Much of it is moving old systems to new ones: RPG to Java and Angular, plain JavaScript to TypeScript. I also build teams, and I'm often the person others come to when something is hard to solve.",
  "Now I work on AI: assistants that answer from a company's own knowledge, and agents that help teams write, test and review software.",
];

export const skills = [
  "LLM APIs", "RAG", "AI agents", "FastAPI", "pgvector",
  "Java", "Spring Boot", "TypeScript", "Angular", "Vue", "React", "PHP", "Laravel", "C#", "ASP.NET",
  "Python", "PostgreSQL", "MySQL", "Oracle", "SQL Server", "Docker", "AWS", "Azure", "Google Cloud", "Cypress",
];

export type Job = {
  role: string;
  company: string;
  place?: string;
  period: string;
  summary: string;
  details: string[];
  stack: string[];
};

// Client names are left out on purpose: this site is public.
export const jobs: Job[] = [
  {
    role: "Technical Leader / AI Engineer",
    company: "FPT Software Philippines",
    place: "Philippines",
    period: "December 2025 to now",
    summary: "Building AI tools for support, testing and project teams, from the first design to deployment.",
    details: [
      "A support assistant that answers from a company's own documents, cites its sources and drafts replies to tickets.",
      "A testing tool that reads a specification and writes test cases for QA engineers to review and export.",
      "An operations app that gathers updates from task boards and email, flags late or blocked work and drafts status reports.",
      "A pipeline of AI agents that takes a request through analysis, design, coding, testing and review, and reuses lessons from past projects.",
    ],
    stack: ["Python", "FastAPI", "LLM APIs", "RAG", "Qdrant", "pgvector", "Angular", "React", "PostgreSQL", "Docker"],
  },
  {
    role: "Senior Software Engineer / Team Leader",
    company: "FPT Software Philippines",
    place: "Cebu, Philippines",
    period: "June to November 2025",
    summary: "A membership app: batch processing, a content management system and the APIs behind the app.",
    details: ["Built new features and improved performance in a team of 7.", "Wrote automated tests in Cypress to keep releases stable."],
    stack: ["PHP", "Laravel", "TypeScript", "MySQL", "Cypress"],
  },
  {
    role: "Team Leader, then Senior Software Engineer",
    company: "FPT Software",
    place: "Da Nang, Vietnam and Cebu, Philippines",
    period: "January 2024 to May 2025",
    summary: "Moving a large RPG system to Java and Angular, on a project that grew from 100 to 200 people.",
    details: [
      "Led the team that updated business logic after the migration phase.",
      "Built a completely new team in the Philippines and ran its technical work.",
      "Joined the common team: unblocked members, managed the database and handled deployments across projects.",
    ],
    stack: ["Java", "Spring Boot", "Angular", "TypeScript", "PostgreSQL", "MyBatis"],
  },
  {
    role: "Senior Software Engineer",
    company: "FPT Software Japan",
    place: "Fukuoka, Japan",
    period: "October to December 2023",
    summary: "Three months on site, moving a work assignment system for car production from Internet Explorer to Edge.",
    details: ["Converted plain JavaScript to TypeScript, with unit tests."],
    stack: ["TypeScript", "EJB", "JSP", "Oracle"],
  },
  {
    role: "Team Leader",
    company: "FPT Software Da Nang",
    place: "Da Nang, Vietnam",
    period: "April to September 2023",
    summary: "Led a team on a supermarket's warehouse system, covering goods in and goods out. The project had 70 people.",
    details: [],
    stack: ["Spring Boot", "Vue", "TypeScript", "MySQL", "MyBatis"],
  },
  {
    role: "Senior Software Engineer / Team Leader",
    company: "FPT Software Da Nang",
    place: "Da Nang, Vietnam",
    period: "August 2021 to March 2023",
    summary: "A tour management system for a Japanese company, from the first day to the finish.",
    details: ["Grew from member to leader of the team behind the project's main shared functions.", "Worked in a project of 70 to 150 people."],
    stack: ["ASP.NET", "Entity Framework", "Dapper", "SQL Server", "PostgreSQL"],
  },
  {
    role: "Software Engineer",
    company: "FPT Information System",
    place: "Ho Chi Minh City, Vietnam",
    period: "May to August 2021",
    summary: "An internet banking system: backend APIs and their front end.",
    details: [],
    stack: ["Java", "Spring Boot", "Angular", "Oracle"],
  },
  {
    role: "Software Engineer",
    company: "AloApp.vn and PrintStudio.vn",
    period: "May 2018 to May 2021",
    summary: "Led projects for restaurant management, advertising and image processing.",
    details: [],
    stack: ["PHP", "Laravel", "Entity Framework", "Hibernate", "WPF"],
  },
];

export const education = [
  { school: "Hanoi Open University", subject: "Bachelor of Computer Science", period: "2024 to now" },
  { school: "University of Information Technology, VNU-HCM", subject: "Information Systems", period: "2016 to 2020" },
];

const anthropic = (id: string) => `https://verify.skilljar.com/c/${id}`;
const coursera = (id: string) => `https://www.coursera.org/account/accomplishments/verify/${id}`;

// Each link opens the issuer's public page that confirms the certificate.
export const certificates = [
  {
    issuer: "Anthropic",
    issued: "May 2026",
    items: [
      { name: "Building with the Claude API", url: anthropic("ehnkg22ekceq") },
      { name: "Claude Code in Action", url: anthropic("r55zs6djbdma") },
      { name: "Model Context Protocol: Advanced Topics", url: anthropic("4noicipg5v66") },
      { name: "Introduction to Model Context Protocol", url: anthropic("wtt9sgexbisw") },
      { name: "Introduction to agent skills", url: anthropic("tco5vd47q7vb") },
      { name: "Introduction to subagents", url: anthropic("axg785ga77qw") },
      { name: "Introduction to Claude Cowork", url: anthropic("y8kgbdkwni74") },
    ],
  },
  {
    issuer: "Google Cloud",
    issued: "July 2025",
    items: [
      { name: "Introduction to Generative AI", url: coursera("XCNSQOBP094X") },
      { name: "Introduction to Large Language Models", url: coursera("J550R6J4WDYM") },
      { name: "Introduction to Responsible AI", url: coursera("FQ97G1RE4ZD0") },
    ],
  },
  {
    issuer: "University of Colorado System",
    issued: "July 2025",
    items: [{ name: "Developing an Agile Team", url: coursera("S4DC9RXZQGZP") }],
  },
];

export type Project = {
  id: "airline" | "polls" | "casting" | "coffee";
  name: string;
  year: string;
  summary: string;
  details: string;
  stack: string[];
  repo: string;
};

export const projects: Project[] = [
  {
    id: "airline",
    name: "Airline Management System",
    year: "2026",
    summary: "Flights, airlines and airports in one place, fed by live aviation data.",
    details:
      "A Spring Boot application that pulls flight status, airline details and airport codes from the AirLabs API. It serves them through a Thymeleaf web interface and through REST endpoints.",
    stack: ["Java 21", "Spring Boot", "Thymeleaf", "Docker"],
    repo: `${github}/airline-management-system`,
  },
  {
    id: "polls",
    name: "Employee Polls",
    year: "2024",
    summary: "A React and Redux app where colleagues ask and answer polls.",
    details:
      "The final project of Udacity's React and Redux course. The front end, state handling and tests are built on top of the course's starter data.",
    stack: ["React", "Redux", "JavaScript"],
    repo: `${github}/reactjs-employees`,
  },
  {
    id: "casting",
    name: "Casting Agency API",
    year: "2023",
    summary: "The backend for a casting agency, written in Flask.",
    details:
      "The capstone of Udacity's Full Stack Developer Nanodegree: a Python API built with Flask and SQLAlchemy.",
    stack: ["Python", "Flask", "SQLAlchemy"],
    repo: `${github}/fullstack-develop-project5`,
  },
  {
    id: "coffee",
    name: "Coffee Shop",
    year: "2023",
    summary: "A drinks menu that shows each person only what their role allows.",
    details:
      "Customers see the drinks, baristas see the recipes and managers edit the menu. A Udacity project about identity and access: a Flask backend with Auth0 behind an Ionic front end.",
    stack: ["TypeScript", "Python", "Auth0", "Ionic"],
    repo: `${github}/full-stack-developer-project3`,
  },
];
