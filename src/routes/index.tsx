import { createFileRoute, Link } from "@tanstack/react-router";
import { folien } from "@/lib/epochen";
import { z } from "zod";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ folie: z.number().int().default(1).catch(1) }),
  head: () => ({ meta: [
    { title: "Kirchenbau im Wandel der Zeit" },
    { name: "description", content: "Schulpräsentation für den Religionsunterricht: von der Romanik bis zur Moderne." },
    { property: "og:title", content: "Kirchenbau im Wandel der Zeit" },
    { property: "og:description", content: "Stichpunkte und Bilder zu den Epochen des Kirchenbaus." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const quellen = folien.flatMap((f) => f.bilder.map((bild) => ({ ...bild, epoche: f.name })));
const abschnitte = [...folien.map((f) => f.name), "Bildquellen"];

function Index() {
  const { folie } = Route.useSearch();
  const gesamt = abschnitte.length;
  const aktiv = Math.max(1, Math.min(gesamt, folie));
  const e = folien[aktiv - 1];
  const nummer = String(aktiv).padStart(2, "0");
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="bg-header-gradient text-header-foreground">
        <div className="mx-auto max-w-6xl px-5 pb-3 pt-3 sm:px-8">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <p className="font-serif text-2xl font-semibold leading-tight">Kirchenbau im Wandel der Zeit</p>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-highlight">Religionsunterricht</p>
          </div>
          <nav aria-label="Foliennavigation" className="mt-2">
            <ol className="flex flex-wrap gap-1">
              {abschnitte.map((name, i) => (
                <li key={name}><Link to="/" search={{ folie: i + 1 }} aria-current={aktiv === i + 1 ? "page" : undefined} className={`school-control inline-flex rounded-full border px-2.5 py-1.5 text-xs font-medium ${aktiv === i + 1 ? "border-header-foreground bg-header-foreground text-header shadow-card" : "border-header-foreground/20 bg-header-foreground/5 text-header-foreground/85"}`}>{i + 1}. {name}</Link></li>
              ))}
            </ol>
          </nav>
        </div>
        <div aria-hidden="true" className="h-1 bg-header-foreground/10">
          <div className="h-full bg-highlight" style={{ width: `${(aktiv / gesamt) * 100}%` }} />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
        {aktiv === 1 ? (
          <article aria-label={`Folie ${aktiv}`} className="relative overflow-hidden rounded-2xl bg-header-gradient p-6 text-header-foreground shadow-card sm:p-10">
            <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-6 font-serif text-[8rem] font-bold leading-none text-header-foreground/5 sm:text-[14rem]">{nummer}</span>
            <p className="relative text-xs font-medium uppercase tracking-[0.25em] text-header-foreground/70">Folie {aktiv} / {gesamt}</p>
            <div className="relative flex flex-col justify-center py-8 sm:py-10">
              <div className="mb-6 h-1 w-16 rounded-full bg-highlight" />
              <h1 className="max-w-3xl font-serif text-5xl font-semibold leading-none sm:text-6xl">Kirchenbau im Wandel der Zeit</h1>
              <p className="mt-5 text-lg text-header-foreground/75">Von der Romanik bis zur Moderne (Religionsunterricht)</p>
              <ul aria-label="Epochen" className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-header-foreground/15 pt-5 text-sm text-header-foreground/80">
                {folien.slice(1).map((f, i) => (
                  <li key={f.id} className="flex items-baseline gap-2"><span className="font-serif text-lg font-semibold text-highlight">{String(i + 1).padStart(2, "0")}</span>{f.name}</li>
                ))}
              </ul>
            </div>
          </article>
        ) : (
          <article aria-label={`Folie ${aktiv}`} className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-card sm:px-8 sm:py-5">
            <span aria-hidden="true" className="pointer-events-none absolute -right-1 -top-4 font-serif text-[5rem] font-bold leading-none text-primary/10 sm:text-[8rem]">{nummer}</span>
            <p className="relative text-xs font-medium uppercase tracking-[0.25em] text-primary">Folie {aktiv} / {gesamt}</p>
            <h1 className="relative mt-1 max-w-3xl font-serif text-3xl font-semibold leading-tight sm:text-4xl">{e ? e.titel : "Bildquellen"}</h1>
            <div className="mt-3 h-1 w-16 rounded-full bg-highlight" />
            {e ? (
              <div className="relative mt-5 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_210px]">
                <ul className="divide-y divide-border">
                  {e.punkte.map((punkt) => {
                    const separator = punkt.indexOf(":");
                    return <li key={punkt} className="py-2 text-base leading-snug first:pt-0 last:pb-0">{separator >= 0 ? <><strong className="font-semibold text-primary">{punkt.slice(0, separator)}:</strong> {punkt.slice(separator + 1)}</> : punkt}</li>;
                  })}
                </ul>
                <aside aria-label="Kirchenbilder" className="grid grid-cols-2 gap-3 md:grid-cols-1">
                  {e.bilder.map((bild, i) => (
                    <figure key={bild.titel} className="overflow-hidden rounded-xl border border-border bg-muted shadow-card">
                      <img src={bild.src} alt={bild.titel} width={bild.breite} height={bild.hoehe} fetchPriority={i === 0 ? "high" : "auto"} loading="eager" className="aspect-[16/10] h-auto w-full object-contain" />
                      <figcaption className="border-t border-border bg-card px-3 py-1.5 text-sm font-medium leading-snug">{bild.titel}</figcaption>
                    </figure>
                  ))}
                </aside>
              </div>
            ) : (
              <ul aria-label="Bildquellen" className="relative mt-5 grid gap-x-8 sm:grid-cols-2">
                {quellen.map((bild) => (
                  <li key={bild.titel} className="border-b border-border py-2 text-sm leading-snug">
                    <span className="font-semibold">{bild.titel}</span> <span className="text-muted-foreground">({bild.epoche})</span>
                    <a href={bild.quelle} target="_blank" rel="noopener noreferrer" className="school-control block text-xs text-muted-foreground underline underline-offset-2">{bild.urheber} · {bild.lizenz} · Wikimedia Commons</a>
                  </li>
                ))}
              </ul>
            )}
          </article>
        )}
        <div className="mt-3 flex items-center justify-between gap-4">
          {aktiv > 1 ? <Link to="/" search={{ folie: aktiv - 1 }} className="school-control rounded-full border border-border bg-card px-5 py-2 text-sm font-medium shadow-card">← Vorher</Link> : <button disabled className="rounded-full border border-border bg-card px-5 py-2 text-sm text-muted-foreground opacity-50">← Vorher</button>}
          <span className="font-serif text-lg text-muted-foreground">{aktiv} von {gesamt}</span>
          {aktiv < gesamt ? <Link to="/" search={{ folie: aktiv + 1 }} className="school-control rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-card">Nachher →</Link> : <button disabled className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground opacity-50">Nachher →</button>}
        </div>
      </main>
    </div>
  );
}
