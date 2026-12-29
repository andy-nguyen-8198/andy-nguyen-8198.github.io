import { Contact } from "@/components/Contact";
import { Dock } from "@/components/Dock";
import { Hero } from "@/components/Hero";
import { MotionSettings } from "@/components/MotionSettings";
import { Projects } from "@/components/Projects";
import { Work } from "@/components/Work";
import { Writing } from "@/components/Writing";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts();
  return (
    <MotionSettings>
      <main>
        <Hero />
        <Work />
        <Projects />
        <Writing posts={posts} />
        <Contact />
      </main>
      <Dock hasWriting={posts.length > 0} />
    </MotionSettings>
  );
}
