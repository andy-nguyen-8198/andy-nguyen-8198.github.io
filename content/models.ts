// Animated diagrams in the agents section. The runs are made-up examples that explain each model.
import type { Step } from "./ai";

export type Model = {
  id: string;
  tab: string;
  summary: string;
  /** Where Andy has used it. Leave a model out if there is no real project behind it. */
  usedIn: string;
  example: string;
  nodes: Step[];
  run: { node: number; does: string; passes: string }[];
};

export const models: Model[] = [
  {
    id: "team",
    tab: "Agent team",
    summary: "Each agent has one role and hands a file to the next. All of them draw on one shared knowledge base.",
    usedIn: "My software delivery framework, in internal trial use.",
    example: "Let users reset their password by email",
    nodes: [
      { label: "Knowledge base", icon: "book" },
      { label: "Business analyst", icon: "list", kind: "ai" },
      { label: "Architect", icon: "compass", kind: "ai" },
      { label: "Developer", icon: "code", kind: "ai" },
      { label: "Tester", icon: "flask", kind: "ai" },
      { label: "Quality gate", icon: "shield" },
      { label: "Person approves", icon: "person", kind: "person" },
    ],
    run: [
      { node: 0, does: "Finds what the team already knows about sign-in, and checks it against the real source code.", passes: "Project context" },
      { node: 1, does: "Turns the request into requirements and acceptance criteria.", passes: "requirements.md" },
      { node: 2, does: "Reviews the design, its security and its room to grow.", passes: "design-review.md" },
      { node: 3, does: "Reads the code, looks for faults and proposes the change.", passes: "proposed-change.md" },
      { node: 4, does: "Plans the tests from the acceptance criteria.", passes: "test-plan.md" },
      { node: 5, does: "Checks each agent's work against that agent's own checklist.", passes: "Checklist results" },
      { node: 6, does: "Reads the files and decides. Nothing is released without this step.", passes: "Approval" },
    ],
  },
  {
    id: "rag",
    tab: "RAG",
    summary: "Retrieval-augmented generation: find the right text first, then let the model answer from it.",
    usedIn: "The knowledge assistant, in trial.",
    example: "How do I request a new laptop?",
    nodes: [
      { label: "Question", icon: "chat", kind: "person" },
      { label: "Hybrid search", icon: "search", note: "Meaning and keyword", kind: "ai" },
      { label: "Rerank", icon: "sort", kind: "ai" },
      { label: "Check evidence", icon: "shield" },
      { label: "Write the answer", icon: "pencil", kind: "ai" },
      { label: "Show sources", icon: "quote" },
    ],
    run: [
      { node: 0, does: "Someone asks in their own words, in their own language.", passes: "The question" },
      { node: 1, does: "Looks for passages with a similar meaning, and for passages with the same words.", passes: "Matching passages" },
      { node: 2, does: "A second model reads each passage next to the question and puts the best first.", passes: "Best passages" },
      { node: 3, does: "Is there enough to answer from? If not, the assistant says so and stops here.", passes: "Evidence found" },
      { node: 4, does: "Writes the answer from those passages.", passes: "Draft answer" },
      { node: 5, does: "Shows where the answer came from, so the reader can check it.", passes: "Answer with sources" },
    ],
  },
  {
    id: "pipeline",
    tab: "Reviewed pipeline",
    summary: "Fixed steps with AI in some of them, and a person who has to approve the result.",
    usedIn: "The test case writer, in trial with sample data.",
    example: "Write test cases for the payment specification",
    nodes: [
      { label: "Document", icon: "document" },
      { label: "Extract rules", icon: "list", kind: "ai" },
      { label: "Reuse what exists", icon: "reuse" },
      { label: "Fill the gaps", icon: "pencil", kind: "ai" },
      { label: "Person reviews", icon: "person", kind: "person" },
      { label: "Export", icon: "export" },
    ],
    run: [
      { node: 0, does: "The specification is uploaded.", passes: "Text of the document" },
      { node: 1, does: "Pulls out each requirement and business rule.", passes: "List of rules" },
      { node: 2, does: "Uses the data that is already there before calling AI.", passes: "Rules still uncovered" },
      { node: 3, does: "Writes steps and expected results only for the uncovered rules.", passes: "Draft test cases" },
      { node: 4, does: "A QA engineer approves or corrects the cases.", passes: "Approved test cases" },
      { node: 5, does: "Exports the file and keeps an audit trail.", passes: "Spreadsheet" },
    ],
  },
  {
    id: "spec-first",
    tab: "Specification first",
    summary: "Two AI roles in a row. The first writes a specification, and the second writes code from it.",
    usedIn: "Legacy documents to code, an architecture proposal.",
    example: "Rebuild an order screen from its old Excel design",
    nodes: [
      { label: "Old document", icon: "document" },
      { label: "Clean Markdown", icon: "list" },
      { label: "Add context", icon: "layers" },
      { label: "Architect role", icon: "compass", kind: "ai" },
      { label: "Developer role", icon: "code", kind: "ai" },
      { label: "Quality gate", icon: "shield" },
    ],
    run: [
      { node: 0, does: "The old design is an Excel file.", passes: "Excel file" },
      { node: 1, does: "A Python parser turns it into Markdown with a standard structure.", passes: "design.md" },
      { node: 2, does: "Adds the coding conventions, framework rules and templates that apply.", passes: "Design with context" },
      { node: 3, does: "Writes the technical specification. No code yet.", passes: "specification.md" },
      { node: 4, does: "Writes the code from the specification.", passes: "Source code" },
      { node: 5, does: "Checks the syntax, then runs the linter and SonarQube.", passes: "Checked code" },
    ],
  },
];
