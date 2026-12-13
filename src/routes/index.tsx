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
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-5 py-5 sm:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Religionsunterricht</p>
          <p className="mt-1 text-lg font-semibold">Kirchenbau im Wandel der Zeit</p>
          <nav aria-label="Foliennavigation" className="mt-5">
            <ol className="flex flex-wrap gap-2">
              {folien.map((f, i) => (
                <li key={f.id}><Link to="/" search={{ folie: i + 1 }} aria-current={aktiv === i + 1 ? "page" : undefined} className={`school-control inline-flex rounded-md border px-3 py-2 text-xs font-medium ${aktiv === i + 1 ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground"}`}>{i + 1}. {f.name}</Link></li>
              ))}
            </ol>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-7 sm:px-8">
        <article aria-label={`Folie ${aktiv}`} className="rounded-lg border border-border bg-card p-6 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Folie {aktiv} / {folien.length}</p>
          {aktiv === 1 ? (
            <div className="flex min-h-96 flex-col justify-center py-12">
              <div className="mb-7 h-1 w-12 bg-primary" />
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">Kirchenbau im Wandel der Zeit</h1>
              <p className="mt-6 text-lg text-muted-foreground">Von der Romanik bis zur Moderne (Religionsunterricht)</p>
            </div>
          ) : (
            <>
              <h1 className="mt-4 border-b border-border pb-6 text-2xl font-semibold leading-tight sm:text-3xl">{e.titel}</h1>
              <div className="mt-7 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
                <ul className="space-y-5">
                  {e.punkte.map((punkt) => {
                    const separator = punkt.indexOf(":");
                    return <li key={punkt} className="flex gap-3 text-base leading-relaxed"><span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" /><div className="min-w-0">{separator >= 0 ? <><strong className="font-semibold">{punkt.slice(0, separator)}:</strong> {punkt.slice(separator + 1)}</> : punkt}</div></li>;
                  })}
                </ul>
                <aside aria-label="Kirchenbilder" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  {e.bilder.map((bild, i) => (
                    <figure key={bild.titel} className="overflow-hidden rounded border border-border bg-muted">
                      <img src={bild.src} alt={bild.titel} width={bild.breite} height={bild.hoehe} fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"} className="aspect-[4/3] h-auto w-full object-contain" />
                      <figcaption className="border-t border-border bg-card px-3 py-3">
                        <p className="text-sm font-medium">{bild.titel}</p>
                        <a href={bild.quelle} target="_blank" rel="noopener noreferrer" className="mt-1 block text-xs leading-relaxed text-muted-foreground underline underline-offset-2">{bild.urheber} · {bild.lizenz} · Wikimedia Commons</a>
                      </figcaption>
                    </figure>
                  ))}
                </aside>
              </div>
            </>
          )}
        </article>
        <div className="mt-5 flex items-center justify-between gap-4">
          {aktiv > 1 ? <Link to="/" search={{ folie: aktiv - 1 }} className="school-control rounded-md border border-border bg-card px-5 py-3 text-sm font-medium">← Vorher</Link> : <button disabled className="rounded-md border border-border bg-card px-5 py-3 text-sm text-muted-foreground opacity-50">← Vorher</button>}
          <span className="text-xs text-muted-foreground">{aktiv} von {folien.length}</span>
          {aktiv < folien.length ? <Link to="/" search={{ folie: aktiv + 1 }} className="school-control rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">Nachher →</Link> : <button disabled className="rounded-md bg-primary px-5 py-3 text-sm text-primary-foreground opacity-50">Nachher →</button>}
        </div>
        <footer className="mt-7 border-t border-border pt-4 text-xs text-muted-foreground">Religionsunterricht · Kirchenbau im Wandel der Zeit</footer>
      </main>
    </div>
  );
}
