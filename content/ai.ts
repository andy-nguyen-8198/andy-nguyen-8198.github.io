// AI case studies. Public page: no client, product or project names, and no internal details.

import type { IconName } from "@/components/Icon";

export type Step = { label: string; icon: IconName; note?: string; kind?: "ai" | "person" };

export type CaseStudy = {
  id: string;
  name: string;
  status: string;
  problem: string;
  solution: string;
  flow: Step[];
  result?: string;
  decisions: string[];
  safety: string[];
  hardest?: string;
  stack: string[];
};

export const casesIntro =
  "Work from 2026 at FPT Software Philippines. I designed these systems myself and built the first three. Names and client details are left out.";

export const cases: CaseStudy[] = [
  {
    id: "knowledge-assistant",
    name: "Knowledge assistant",
    status: "In trial",
    problem: "Answers were spread over several document stores. Support staff lost time searching guides and old tickets.",
    solution: "A chatbot that answers in several languages from the knowledge base, shows its sources and turns down questions outside its scope. It can also draft a new article from a support ticket.",
    flow: [
      { label: "Question", icon: "chat", note: "Any supported language" },
      { label: "Normalise the query", icon: "language" },
      { label: "Hybrid search", icon: "search", note: "By meaning and by keyword", kind: "ai" },
      { label: "Rerank", icon: "sort", note: "Cross-encoder, run locally", kind: "ai" },
      { label: "Check the scope", icon: "shield", note: "No evidence: refuse" },
      { label: "Answer with sources", icon: "quote", note: "Repeated questions are cached", kind: "ai" },
    ],
    result: "About 99% retrieval accuracy (Recall@6) and 94% answer accuracy. I measured both on a limited internal test set.",
    decisions: [
      "Each task uses the model that suits it, instead of one large model for everything.",
      "Models are called through a company gateway, which keeps cost under control.",
      "Keyword search and reranking run locally to cut API costs.",
    ],
    safety: [
      "Tests track retrieval, answers, citations, made-up content and refusals separately.",
      "Business reviewers check content before it is released.",
    ],
    hardest: "Questions in different languages made search worse. I added a step that normalises the query before searching.",
    stack: ["RAG", "Hybrid search", "Cross-encoder reranker (ONNX)", "LLM gateway"],
  },
  {
    id: "test-case-writer",
    name: "Test case writer",
    status: "In trial, sample data",
    problem: "QA engineers read long specifications by hand, wrote the test cases and tracked which requirement each one covered.",
    solution: "AI pulls requirements and business rules out of a specification, then writes test steps and expected results. An engineer reviews every case, and each save keeps a version.",
    flow: [
      { label: "Specification", icon: "document", note: "DOCX or PDF" },
      { label: "Extract requirements", icon: "list", kind: "ai" },
      { label: "Coverage matrix", icon: "grid", note: "Requirement to test" },
      { label: "Write test cases", icon: "pencil", note: "Reuse first, then AI", kind: "ai" },
      { label: "QA review", icon: "person", note: "Always required", kind: "person" },
      { label: "Export", icon: "export", note: "CSV or XLSX, with an audit trail" },
    ],
    decisions: [
      "A pipeline, not an agent, with a review step that nobody can skip.",
      "Existing data is reused, and AI is called only when something is missing.",
      "Which models are allowed depends on each project's security rules.",
    ],
    safety: [
      "Row-level security in the database keeps projects apart.",
      "Role-based access, an audit log and encryption of sensitive fields, checked by automated tests.",
    ],
    hardest: "Long specifications with many modules. Models run locally were limited in performance during trials.",
    stack: ["Angular", "FastAPI", "PostgreSQL", "Podman", "LLM"],
  },
  {
    id: "risk-assistant",
    name: "Project risk assistant",
    status: "First version, collecting feedback",
    problem: "Project managers pieced together tickets and SLA status by hand to spot risks.",
    solution: "The assistant reads tickets and project data, then recommends what to do next from a project manager's point of view.",
    flow: [
      { label: "Tickets and project data", icon: "ticket" },
      { label: "Sync", icon: "sync" },
      { label: "Analyse and recommend", icon: "bulb", kind: "ai" },
      { label: "Dashboard", icon: "chart", note: "Shows the recommendations" },
    ],
    decisions: ["AI does the reasoning. Code calculates every number, so the figures stay exact."],
    safety: [],
    hardest: "Early recommendations were too general. The next step is to add project history and what managers did in similar cases.",
    stack: ["LLM gateway", "Ticket sync", "Dashboard"],
  },
  {
    id: "legacy-pipeline",
    name: "Legacy documents to code",
    status: "Architecture proposal",
    problem: "Turning old design documents in Excel, Word and PDF into new code depends heavily on the person reading them. It is slow and easy to get wrong.",
    solution: "Turn the documents into clean Markdown, add the team's conventions and framework rules, and have AI write a specification before it writes any code.",
    flow: [
      { label: "Old design documents", icon: "document" },
      { label: "Parse to Markdown", icon: "list", note: "Python" },
      { label: "Add context", icon: "layers", note: "Conventions, rules, templates" },
      { label: "Architect role", icon: "compass", note: "Writes the specification", kind: "ai" },
      { label: "Developer role", icon: "code", note: "Writes the code", kind: "ai" },
      { label: "Quality gate", icon: "shield", note: "Syntax, linter, SonarQube" },
    ],
    decisions: ["The specification comes first and the code second, as two separate AI roles."],
    safety: ["Generated code has to pass syntax, linter and SonarQube checks."],
    stack: ["Python", "pandas", "RAG", "Markdown", "SonarQube"],
  },
];

export const agents = {
  intro:
    "Four models from the projects above and from the agent framework I built. Pick one to watch an example run, step by step.",
  principles: [
    { title: "Not everything needs an agent", text: "The test case writer is a plain pipeline. A person has to review its work before export." },
    { title: "Look it up before generating it", text: "Agents start from what the team already knows. AI fills only the gaps." },
    { title: "One role, one job", text: "Each agent has its own prompt, context and checklist. The set of roles is agreed before building." },
    { title: "Hand over files, not chat", text: "Each agent passes a Markdown file to the next, so a person can read and check every step." },
    { title: "Refuse without evidence", text: "When the knowledge assistant finds nothing to support an answer, it says so." },
    { title: "Leave the numbers to code", text: "In the risk assistant, AI does the reasoning and code calculates every figure." },
  ],
};
