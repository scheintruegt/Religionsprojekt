import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { epochen } from "@/lib/epochen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kirchenbau durch die Epochen" },
      { name: "description", content: "Stichpunkte zu Romanik, Gotik, Renaissance, Barock, Klassizismus und Moderne im Kirchenbau." },
      { property: "og:title", content: "Kirchenbau durch die Epochen" },
      { property: "og:description", content: "Stichpunkte zu den Epochen des Kirchenbaus." },
    ],
  }),
  component: Index,
});

function Punkte({ titel, punkte }: { titel: string; punkte: string[] }) {
  return (
    <section>
      <h3 className="font-serif text-2xl font-semibold">{titel}</h3>
      <ul className="mt-3 space-y-2">
        {punkte.map((t) => (
          <li key={t} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" /><span>{t}</span></li>
        ))}
      </ul>
    </section>
  );
}

function Index() {
  const [aktiv, setAktiv] = useState(0);
  const e = epochen[aktiv] ?? epochen[0]!;
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto max-w-5xl px-5 py-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">Architekturgeschichte</p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">Kirchenbau durch die Epochen</h1>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-8">
        <nav aria-label="Zeitstrahl der Epochen" className="relative">
          <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-border sm:block" />
          <ol className="grid grid-cols-2 gap-3 sm:grid-cols-6">
            {epochen.map((ep, i) => (
              <li key={ep.id}>
                <button onClick={() => setAktiv(i)} aria-pressed={i === aktiv} className="group relative flex w-full flex-col items-center text-center">
                  <span className={`z-10 h-6 w-6 rounded-full border-2 transition ${i === aktiv ? "border-primary bg-accent" : "border-border bg-card group-hover:border-primary"}`} />
                  <span className={`mt-2 font-serif text-lg leading-tight ${i === aktiv ? "font-bold text-primary" : "text-foreground"}`}>{ep.name}</span>
                  <span className="text-xs text-muted-foreground">{ep.zeit}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <article className="mt-10 overflow-hidden rounded-t-[3rem] border border-border bg-card shadow-sm">
          <div className="border-b border-border px-6 pb-6 pt-10 text-center sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">Epoche {aktiv + 1} von {epochen.length} · {e.zeit}</p>
            <h2 className="mt-2 font-serif text-4xl font-bold text-primary">{e.name}</h2>
          </div>
          <div className={`grid gap-4 px-6 pt-8 sm:px-10 ${e.bilder.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {e.bilder.map((b) => (
              <figure key={b.src} className="overflow-hidden rounded-xl border border-border bg-muted">
                <img src={b.src} alt={b.titel} referrerPolicy="no-referrer" loading={aktiv === 0 ? "eager" : "lazy"} className="aspect-[4/3] w-full object-cover" />
                <figcaption className="px-4 py-2 text-sm text-muted-foreground">{b.titel}</figcaption>
              </figure>
            ))}
          </div>
          <div className="grid gap-8 px-6 py-8 sm:px-10 md:grid-cols-2">
            <Punkte titel="Geschichte" punkte={e.stichpunkte} />
            <Punkte titel="Merkmale" punkte={e.typisch} />
            <div className="md:col-span-2"><Punkte titel="Beispiele" punkte={e.beispiele} /></div>
          </div>
        </article>

        <div className="mt-6 flex justify-between gap-3">
          <button disabled={aktiv === 0} onClick={() => setAktiv(aktiv - 1)} className="rounded-lg border border-border bg-card px-5 py-2.5 font-medium disabled:opacity-40">← {epochen[aktiv - 1]?.name ?? "Zurück"}</button>
          <button disabled={aktiv === epochen.length - 1} onClick={() => setAktiv(aktiv + 1)} className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground disabled:opacity-40">{epochen[aktiv + 1]?.name ?? "Weiter"} →</button>
        </div>
        <p className="mt-8 text-center text-xs text-muted-foreground">Bilder: Wikimedia Commons</p>
      </main>
    </div>
  );
}
