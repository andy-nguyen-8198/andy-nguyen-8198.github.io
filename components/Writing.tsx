import Link from "next/link";
import { longDate, type Post } from "@/lib/posts";

export function Writing({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section id="writing" className="mx-auto max-w-5xl px-5 py-16 sm:py-24 sm:px-8">
      <h2 className="text-3xl leading-tight sm:text-4xl">Writing</h2>
        <ul className={`mt-12 grid gap-4 ${posts.length > 1 ? "md:grid-cols-2" : ""}`}>
          {posts.map((post) => (
            <li key={post.slug} className="rounded-2xl border border-line bg-panel">
              <Link href={`/writing/${post.slug}/`} className="flex h-full min-h-56 flex-col rounded-[inherit] p-6 sm:p-8">
                <span className="flex items-center gap-3 text-sm text-muted">{post.topic}{post.draft && <Draft />}<span className="ml-auto">{longDate(post.date)}</span></span>
                <h3 className="mt-auto max-w-[26ch] pt-8 text-2xl leading-snug sm:text-3xl">{post.title}</h3>
                <span className="mt-3 max-w-[60ch] text-muted">{post.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
    </section>
  );
}

export function Draft() {
  return <span className="inline-block rounded-full border border-dashed border-ember/60 px-2.5 text-xs font-medium leading-5 text-ember">Draft</span>;
}
