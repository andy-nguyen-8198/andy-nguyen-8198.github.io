// All text on the home page lives here. Posts are in content/posts/.

export const siteUrl = "https://anhnm-andy.github.io";
export const github = "https://github.com/anhnm-andy";
export const linkedin = "https://www.linkedin.com/in/andy-nguyen8198/";
export const socials = [
  { name: "YouTube", url: "https://www.youtube.com/@andylamaivn" },
  { name: "TikTok", url: "https://www.tiktok.com/@andyn8198" },
  { name: "Facebook", url: "https://www.facebook.com/profile.php?id=61594184844309" },
];

export const name = "Anh Nguyen Minh";
export const nickname = "Andy";
/** For page titles and link previews. */
export const fullName = `${name} (${nickname})`;

export const role = "Technical Leader / AI Engineer";

export const intro = "I lead engineering teams and build AI tools that take the slow, manual parts out of everyday work.";

/** The short version, for a reader who is not technical. */
export const overview = [
  { title: "I build AI tools", text: "Four so far: one answers questions from company documents, one writes test cases, one spots project risks, and one is a team of AI agents that helps build software.", link: "See how they work", href: "#ai" },
  { title: "I teach AI", text: "I make step-by-step guides that show how to get reliable work out of AI, with prompts and files to copy.", link: "See the guides", href: "#guides" },
  { title: "I lead engineers", text: "I have led and built teams in Vietnam and the Philippines, on projects of up to 200 people.", link: "See my experience", href: "#work" },
];

export const about =
  "I've been building software since 2018, most of that time at FPT Software. The work has taken me to teams in Vietnam, Japan and the Philippines, from small groups to projects of 200 people. Much of it is moving old systems to new ones, and building the teams that do it.";

export const skills = [
  { name: "AI", items: ["RAG and hybrid search", "Multi-agent workflows", "Prompt design", "Evaluation", "pgvector, Qdrant"] },
  { name: "Backend", items: ["Java, Spring Boot", "Python, FastAPI", "C#, ASP.NET", "PHP, Laravel"] },
  { name: "Frontend and testing", items: ["TypeScript", "Angular", "React", "Vue", "Cypress"] },
  { name: "Cloud and data", items: ["AWS, Azure, Google Cloud", "Docker", "PostgreSQL, MySQL", "Oracle, SQL Server"] },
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
    details: [],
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
