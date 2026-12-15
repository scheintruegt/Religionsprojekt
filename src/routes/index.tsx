import { createFileRoute, Link } from "@tanstack/react-router";
import { folien } from "@/lib/epochen";
import { z } from "zod";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ folie: z.number().int().default(1).catch(1) }),
  head: () => ({ meta: [
    { title: "Kirchenbau im Wandel der Zeit" },
    { name: "description", content: "Schulpräsentation für den Religionsunterricht: von der Romanik bis zur Moderne." },
    { property: "og:title", content: "Kirchenbau im Wandel der Zeit" },
    { property: "og:description", content: "Sieben Abschnitte mit Stichpunkten zu den Epochen des Kirchenbaus." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

function Index() {
  const { folie } = Route.useSearch();
  const aktiv = Math.max(1, Math.min(folien.length, folie));
  const e = folien[aktiv - 1] ?? folien[0]!;
  const nummer = String(aktiv).padStart(2, "0");
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="bg-header-gradient text-header-foreground">
        <div className="mx-auto max-w-6xl px-5 pb-6 pt-7 sm:px-8">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-highlight" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-highlight">Religionsunterricht</p>
          </div>
          <p className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">Kirchenbau im Wandel der Zeit</p>
          <nav aria-label="Foliennavigation" className="mt-6">
            <ol className="flex flex-wrap gap-2">
              {folien.map((f, i) => (
                <li key={f.id}><Link to="/" search={{ folie: i + 1 }} aria-current={aktiv === i + 1 ? "page" : undefined} className={`school-control inline-flex rounded-full border px-4 py-2 text-xs font-medium ${aktiv === i + 1 ? "border-header-foreground bg-header-foreground text-header shadow-card" : "border-header-foreground/20 bg-header-foreground/5 text-header-foreground/85"}`}>{i + 1}. {f.name}</Link></li>
              ))}
            </ol>
          </nav>
        </div>
        <div aria-hidden="true" className="h-1 bg-header-foreground/10">
          <div className="h-full bg-highlight" style={{ width: `${(aktiv / folien.length) * 100}%` }} />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {aktiv === 1 ? (
          <article aria-label={`Folie ${aktiv}`} className="relative overflow-hidden rounded-2xl bg-header-gradient p-8 text-header-foreground shadow-card sm:p-14">
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-10 font-serif text-[14rem] font-bold leading-none text-header-foreground/5 sm:text-[20rem]">{nummer}</span>
            <p className="relative text-xs font-medium uppercase tracking-[0.25em] text-header-foreground/70">Folie {aktiv} / {folien.length}</p>
            <div className="relative flex min-h-96 flex-col justify-center py-12">
              <div className="mb-8 h-1 w-16 rounded-full bg-highlight" />
              <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-none sm:text-7xl">Kirchenbau im Wandel der Zeit</h1>
              <p className="mt-6 text-lg text-header-foreground/75">Von der Romanik bis zur Moderne (Religionsunterricht)</p>
              <ul aria-label="Epochen" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-header-foreground/15 pt-6 text-sm text-header-foreground/80">
                {folien.slice(1).map((f, i) => (
                  <li key={f.id} className="flex items-baseline gap-2"><span className="font-serif text-lg font-semibold text-highlight">{String(i + 1).padStart(2, "0")}</span>{f.name}</li>
                ))}
              </ul>
            </div>
          </article>
        ) : (
          <article aria-label={`Folie ${aktiv}`} className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card sm:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -right-1 -top-6 font-serif text-[5rem] font-bold leading-none text-primary/10 sm:text-[12rem]">{nummer}</span>
            <p className="relative text-xs font-medium uppercase tracking-[0.25em] text-primary">Folie {aktiv} / {folien.length}</p>
            <h1 className="relative mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">{e.titel}</h1>
            <div className="mt-5 h-1 w-16 rounded-full bg-highlight" />
            <div className="relative mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
              <ul className="divide-y divide-border">
                {e.punkte.map((punkt) => {
                  const separator = punkt.indexOf(":");
                  return <li key={punkt} className="py-4 text-lg leading-relaxed first:pt-0 last:pb-0">{separator >= 0 ? <><strong className="mb-1 block text-xs font-semibold uppercase tracking-widest text-primary">{punkt.slice(0, separator)}:</strong> {punkt.slice(separator + 1)}</> : punkt}</li>;
                })}
              </ul>
              <aside aria-label="Kirchenbilder" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {e.bilder.map((bild, i) => (
                  <figure key={bild.titel} className="overflow-hidden rounded-xl border border-border bg-muted shadow-card">
                    <img src={bild.src} alt={bild.titel} width={bild.breite} height={bild.hoehe} fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"} className="aspect-[4/3] h-auto w-full object-contain" />
                    <figcaption className="border-t border-border bg-card px-4 py-3">
                      <p className="font-serif text-lg font-semibold leading-snug">{bild.titel}</p>
                      <a href={bild.quelle} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs leading-relaxed text-muted-foreground underline underline-offset-2">{bild.urheber} · {bild.lizenz} · Wikimedia Commons</a>
                    </figcaption>
                  </figure>
                ))}
              </aside>
            </div>
          </article>
        )}
        <div className="mt-6 flex items-center justify-between gap-4">
          {aktiv > 1 ? <Link to="/" search={{ folie: aktiv - 1 }} className="school-control rounded-full border border-border bg-card px-6 py-3 text-sm font-medium shadow-card">← Vorher</Link> : <button disabled className="rounded-full border border-border bg-card px-6 py-3 text-sm text-muted-foreground opacity-50">← Vorher</button>}
          <span className="font-serif text-lg text-muted-foreground">{aktiv} von {folien.length}</span>
          {aktiv < folien.length ? <Link to="/" search={{ folie: aktiv + 1 }} className="school-control rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-card">Nachher →</Link> : <button disabled className="rounded-full bg-primary px-6 py-3 text-sm text-primary-foreground opacity-50">Nachher →</button>}
        </div>
        <footer className="mt-8 border-t border-border pt-4 text-xs text-muted-foreground">Religionsunterricht · Kirchenbau im Wandel der Zeit</footer>
      </main>
    </div>
  );
}
