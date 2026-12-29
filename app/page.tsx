import { Agents } from "@/components/Agents";
import { Cases } from "@/components/Cases";
import { Contact } from "@/components/Contact";
import { Guides } from "@/components/Guides";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Learning } from "@/components/Learning";
import { MotionSettings } from "@/components/MotionSettings";
import { Overview } from "@/components/Overview";
import { Skills } from "@/components/Skills";
import { Work } from "@/components/Work";
import { Writing } from "@/components/Writing";
import { getPosts } from "@/lib/posts";

export default function Home() {
  const posts = getPosts();
  return (
    <MotionSettings>
      <Header hasWriting={posts.length > 0} />
      <main>
        <Hero />
        <Overview />
        <Cases />
        <Agents />
        <Guides />
        <Work />
        <Skills />
        <Learning />
        <Writing posts={posts} />
        <Contact />
      </main>
    </MotionSettings>
  );
}
