import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

export type Post = { slug: string; title: string; topic: string; summary: string; date: string; draft: boolean; html: string };

const dir = path.join(process.cwd(), "content/posts");
const showDrafts = process.env.NODE_ENV !== "production";

/** Newest first. Drafts appear only in `npm run dev`, never in the published site. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      for (const field of ["title", "topic", "summary", "date"]) {
        if (!data[field]) throw new Error(`content/posts/${file}: "${field}" is missing at the top of the file`);
      }
      return {
        slug: file.replace(/\.md$/, ""),
        title: String(data.title),
        topic: String(data.topic),
        summary: String(data.summary),
        date: new Date(data.date).toISOString().slice(0, 10),
        draft: data.draft === true,
        html: marked.parse(content, { async: false }),
      };
    })
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
