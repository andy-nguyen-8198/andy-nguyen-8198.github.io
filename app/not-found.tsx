import Link from "next/link";

export default function NotFound() {
  return (
    <main className="night relative isolate flex min-h-svh bg-bg flex-col items-center justify-center px-5 text-center">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-[radial-gradient(55%_90%_at_50%_115%,#ff8636,#7a3010_38%,transparent_72%)] opacity-60" />
      <h1 className="text-[clamp(2.4rem,7vw,5rem)] font-bold leading-[1.05]">There&rsquo;s nothing here</h1>
      <p className="mt-5 text-lg text-muted">The page may have moved, or the link has a typo.</p>
      <Link href="/" className="mt-9 rounded-full bg-ink px-7 py-3 font-semibold text-bg transition-colors hover:bg-ember">Go to the home page</Link>
    </main>
  );
}
