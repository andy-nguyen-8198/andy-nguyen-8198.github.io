import { overview } from "@/content/site";

/** The sky turns from night to day behind the heading, and the rest of the page stays light. */
export function Overview() {
  return (
    <section id="overview" className="pb-8 sm:pb-12">
      <div className="dawn h-72 sm:h-[26rem]">
        <h2 className="mx-auto max-w-6xl px-5 pt-12 text-4xl font-bold leading-tight text-white sm:px-8 sm:pt-20 sm:text-6xl">What I do</h2>
      </div>
      <ul className="mx-auto mt-8 grid max-w-6xl gap-x-12 gap-y-10 px-5 sm:px-8 md:grid-cols-3">
        {overview.map((o) => (
          <li key={o.title}>
            <h3 className="text-2xl">{o.title}</h3>
            <p className="mt-3 text-soft">{o.text}</p>
            <a href={o.href} className="mt-3 inline-block font-medium text-ember hover:underline">{o.link}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
