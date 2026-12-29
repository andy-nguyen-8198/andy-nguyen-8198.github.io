import Link from "next/link";
import { longDate, type Post } from "@/lib/posts";
import { SpotlightGroup } from "./SpotlightGroup";

export function Writing({ posts }: { posts: Post[] }) {
  if (posts.length === 0) return null;
  return (
    <section id="writing" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] leading-[1.1]">Writing</h2>
      <SpotlightGroup>
        <ul className={`mt-12 grid gap-4 ${posts.length > 1 ? "md:grid-cols-2" : ""}`}>
          {posts.map((post) => (
            <li key={post.slug} className="lit lit-edge">
              <Link href={`/writing/${post.slug}/`} className="flex h-full min-h-56 flex-col rounded-[inherit] p-6 sm:p-8">
                <span className="flex items-center gap-3 text-sm text-muted">{post.topic}{post.draft && <Draft />}<span className="ml-auto">{longDate(post.date)}</span></span>
                <h3 className="mt-auto max-w-[26ch] pt-8 text-2xl leading-snug sm:text-3xl">{post.title}</h3>
                <span className="mt-3 max-w-[60ch] text-muted">{post.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </SpotlightGroup>
    </section>
  );
}

export function Draft() {
  return <span className="inline-block rounded-full border border-dashed border-ember/60 px-2.5 text-xs font-medium leading-5 text-ember">Draft</span>;
}
