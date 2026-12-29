// Guides Andy has published. They are evidence of what he can explain, so each one says what a viewer learns.
export type Guide = {
  /** YouTube video id. The cover is public/guides/<id>.webp, 960x540. */
  id: string;
  title: string;
  original: string;
  summary: string;
  learn: string[];
  short: { id: string; title: string };
};

export const guides: Guide[] = [
  {
    id: "draEdaxW0qQ",
    title: "From a one-line request to tested code",
    original: "Claude Code: từ 1 dòng yêu cầu đến code có test (4 bước)",
    summary: "Four steps that turn a vague request into code with tests. Every prompt is included.",
    learn: [
      "Have AI ask about missing business rules before it writes code",
      "Write the tests first, from numbered acceptance criteria",
      "Write the code until the tests pass, without changing the tests",
      "Let a separate agent review the result against the specification",
    ],
    short: { id: "_iWk4TWwsgE", title: "One request, four missing rules" },
  },
  {
    id: "EbbE5i-1PTk",
    title: "How an AI engineer uses Claude Code every day",
    original: "AI engineer thật sự dùng Claude Code mỗi ngày",
    summary: "Seven habits from my daily work, each with a file or command to copy.",
    learn: [
      "Give the AI a check it has to pass before it can stop",
      "Block access to secrets with rules, not with requests",
      "Keep the reviewer separate from the author",
      "Turn repeated work into skills, and treat unknown skills as unknown software",
    ],
    short: { id: "hxF2sEAfQ8U", title: "Run the tests before AI says it's done" },
  },
];
