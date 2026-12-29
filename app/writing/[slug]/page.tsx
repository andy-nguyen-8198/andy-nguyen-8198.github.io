import { fullName } from "@/content/site";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Draft } from "@/components/Writing";
import { getPosts, longDate } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Static export needs at least one path, so an empty blog builds one "not found" page.
export function generateStaticParams() {
  const posts = getPosts();
  return posts.length ? posts.map(({ slug }) => ({ slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) return { title: "Page not found", robots: { index: false } };
  return {
    title: `${post.title}, by ${fullName}`,
    description: post.summary,
    alternates: { canonical: `/writing/${slug}/` },
    openGraph: { type: "article", title: post.title, description: post.summary, publishedTime: post.date, images: "/og.jpg" },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPosts().find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <main className="relative isolate mx-auto max-w-[44rem] px-5 pb-32 pt-10 sm:px-8 sm:pt-14">
      <div aria-hidden="true" className="fixed inset-x-0 top-0 -z-10 h-[60vh] bg-[radial-gradient(50%_70%_at_50%_-20%,#ffb877,transparent)] opacity-50" />
      <Link href="/" className="font-semibold hover:text-ember">{fullName}</Link>
      <article>
        <header className="pb-12 pt-20 sm:pt-28">
          <p className="flex items-center gap-3 text-muted">{post.topic}{post.draft && <Draft />}</p>
          <h1 className="mt-4 text-[clamp(2.2rem,6vw,3.6rem)] font-bold leading-[1.1]">{post.title}</h1>
          <p className="mt-5 text-muted"><time dateTime={post.date}>{longDate(post.date)}</time></p>
        </header>
        {/* Safe to inject: the Markdown comes from this repository, not from visitors. */}
        <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
      <Link href="/#writing" className="mt-16 inline-block rounded-full bg-ink px-7 py-3 font-semibold text-bg transition-colors hover:bg-ember">Back to all writing</Link>
    </main>
  );
}
