export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24">
      <h2 className="text-3xl leading-tight sm:text-4xl">{title}</h2>
      {intro && <p className="mt-4 max-w-[62ch] text-lg text-muted">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}
