import { Shell } from "./shell";

/** Simple layout for text pages such as Methodology, About, Privacy and Terms. */
export function InfoPage({ eyebrow, title, intro, updated, children }: {
  eyebrow?: string; title: string; intro?: React.ReactNode; updated?: string; children: React.ReactNode;
}) {
  return (
    <Shell>
      <article className="mx-auto max-w-3xl">
        {eyebrow && <div className="text-xs font-semibold uppercase tracking-wider text-brand">{eyebrow}</div>}
        <h1 className="mt-2 text-3xl font-semibold leading-tight md:text-4xl" style={{ fontFamily: "var(--font-display)" }}>{title}</h1>
        {intro && <p className="mt-3 text-fg-2 md:text-lg md:leading-8">{intro}</p>}
        {updated && <div className="mt-2 text-xs text-muted">Last updated {updated}</div>}
        <div className="stagger-in mt-8 space-y-8">{children}</div>
      </article>
    </Shell>
  );
}

export function InfoSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-7 text-fg-2">{children}</div>
    </section>
  );
}
