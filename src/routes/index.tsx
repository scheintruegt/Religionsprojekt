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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Punkte({ titel, punkte }: { titel: string; punkte: string[] }) {
  return (
    <section className="points-section">
      <h3 className="font-serif text-3xl font-semibold">{titel}</h3>
      <ul className="mt-5 space-y-3">
        {punkte.map((t) => (
          <li key={t} className="flex gap-3 text-sm leading-relaxed sm:text-base"><span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" /><span>{t}</span></li>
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
      <header className="exhibition-header text-primary-foreground">
        <div className="relative mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
          <div className="flex items-center gap-4 text-xs font-medium uppercase tracking-[0.25em] text-accent"><span className="h-px w-10 bg-accent" />Architekturgeschichte<span className="ml-auto hidden text-primary-foreground/60 sm:block">1000 — heute</span></div>
          <h1 className="mt-6 max-w-2xl font-serif text-5xl font-medium leading-[0.95] sm:text-7xl">Kirchenbau durch<br /><span className="italic text-accent">die Epochen.</span></h1>
          <p className="mt-6 text-sm text-primary-foreground/70">Sechs Epochen. Unterschiedliche Formen. Eine Geschichte.</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-10 sm:py-10">
        <nav aria-label="Zeitstrahl der Epochen" className="relative">
          <div className="mb-5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground"><span>Die Epochen entdecken</span><span>01 — 06</span></div>
          <ol className="grid grid-cols-2 gap-2 md:grid-cols-6">
            {epochen.map((ep, i) => (
              <li key={ep.id}>
                <button onClick={() => setAktiv(i)} aria-pressed={i === aktiv} className={`epoch-button flex h-full min-h-32 w-full flex-col items-start rounded-lg border p-4 text-left ${i === aktiv ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground"}`}>
                  <span aria-hidden="true" className={`text-xs font-medium ${i === aktiv ? "text-accent" : "text-muted-foreground"}`}>0{i + 1}</span>
                  <span className="mb-2 mt-3 font-serif text-xl font-semibold leading-tight">{ep.name}</span>
                  <span className={`mt-auto text-[10px] leading-relaxed ${i === aktiv ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{ep.zeit}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <article key={e.id} className="epoch-article mt-8 overflow-hidden rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between gap-5 border-b border-border px-6 py-7 sm:px-9">
            <div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Epoche {aktiv + 1} von {epochen.length} · {e.zeit}</p>
            <h2 className="mt-2 font-serif text-4xl font-semibold text-primary sm:text-5xl">{e.name}</h2></div>
            <span aria-hidden="true" className="font-serif text-6xl text-border sm:text-7xl">0{aktiv + 1}</span>
          </div>
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-5 border-b border-border bg-muted/30 p-6 sm:p-9 lg:border-b-0 lg:border-r">
            {e.bilder.map((b, i) => (
              <figure key={b.src} className="photo-card overflow-hidden rounded-t-[5rem] rounded-b-lg border border-border bg-card">
                <img src={b.src} alt={b.titel} referrerPolicy="no-referrer" width={1280} height={960} fetchPriority={i === 0 ? "high" : "auto"} loading={i === 0 ? "eager" : "lazy"} className="aspect-[4/3] w-full object-cover" />
                <figcaption className="flex items-start gap-3 px-5 py-4"><span aria-hidden="true" className="pt-1 text-[10px] font-semibold text-muted-foreground">0{i + 1}</span><span className="font-serif text-lg font-semibold">{b.titel}</span></figcaption>
              </figure>
            ))}
          </div>
          <div className="space-y-7 px-6 py-8 sm:px-9">
            <Punkte titel="Geschichte" punkte={e.stichpunkte} />
            <Punkte titel="Merkmale" punkte={e.typisch} />
            <Punkte titel="Beispiele" punkte={e.beispiele} />
          </div>
          </div>
        </article>

        <div className="mt-6 flex justify-between gap-3">
          <button disabled={aktiv === 0} onClick={() => setAktiv(aktiv - 1)} className="epoch-button max-w-[48%] rounded-lg border border-border bg-card px-4 py-3 text-sm font-medium disabled:opacity-40">← {epochen[aktiv - 1]?.name ?? "Zurück"}</button>
          <button disabled={aktiv === epochen.length - 1} onClick={() => setAktiv(aktiv + 1)} className="epoch-button max-w-[48%] rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground disabled:opacity-40">{epochen[aktiv + 1]?.name ?? "Weiter"} →</button>
        </div>
        <footer className="mt-10 flex justify-between gap-4 border-t border-border pt-5 text-[10px] uppercase tracking-widest text-muted-foreground"><span>Kirchenbau · Epochen im Überblick</span><span>Bilder: Wikimedia Commons</span></footer>
      </main>
    </div>
  );
}
