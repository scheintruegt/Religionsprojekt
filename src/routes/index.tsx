import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { epochen } from "@/lib/epochen";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kirchenbau-Epochen – einfach erklärt" },
      { name: "description", content: "Romanik, Gotik, Barock und mehr: Kirchenbau-Epochen einfach erklärt." },
      { property: "og:title", content: "Kirchenbau-Epochen – einfach erklärt" },
      { property: "og:description", content: "Romanik, Gotik, Barock und mehr: Kirchenbau-Epochen einfach erklärt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const [aktiv, setAktiv] = useState(0);
  const e = epochen[aktiv] ?? epochen[0]!;
  return (
    <main className="mx-auto min-h-screen max-w-3xl px-4 py-8 text-foreground">
      <h1 className="text-3xl font-bold">Kirchenbau durch die Epochen</h1>
      <p className="mt-2 text-muted-foreground">Tippe auf eine Epoche, um mehr zu erfahren.</p>

      <nav className="mt-6 flex flex-wrap gap-2" aria-label="Epochen">
        {epochen.map((ep, i) => (
          <button key={ep.id} onClick={() => setAktiv(i)} aria-pressed={i === aktiv}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${i === aktiv ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted"}`}>
            {ep.name}
          </button>
        ))}
      </nav>

      <article className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm">
        <p className="text-sm font-semibold text-muted-foreground">{e.zeit}</p>
        <h2 className="mt-1 text-2xl font-bold">{e.name}</h2>
        <p className="mt-4 leading-relaxed">{e.text}</p>
        <h3 className="mt-6 text-lg font-semibold">Woran erkennt man sie?</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">{e.typisch.map((t) => <li key={t}>{t}</li>)}</ul>
        <h3 className="mt-6 text-lg font-semibold">Beispiele</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5">{e.beispiele.map((b) => <li key={b}>{b}</li>)}</ul>
      </article>

      <div className="mt-6 flex justify-between">
        <button disabled={aktiv === 0} onClick={() => setAktiv(aktiv - 1)} className="rounded-lg border border-border px-4 py-2 disabled:opacity-40">← Zurück</button>
        <button disabled={aktiv === epochen.length - 1} onClick={() => setAktiv(aktiv + 1)} className="rounded-lg bg-primary px-4 py-2 text-primary-foreground disabled:opacity-40">Weiter →</button>
      </div>
    </main>
  );
}
