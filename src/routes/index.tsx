import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode, type TouchEvent } from "react";
import { folien } from "@/lib/epochen";
import { z } from "zod";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ folie: z.number().int().default(1).catch(1), ansicht: z.string().optional() }),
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

/** Vorab erzeugte PDF-Datei aller Folien; nach Inhalts- oder Designänderungen mit scripts/export-pdf.py neu erzeugen. */
const PDF_DATEI = "/downloads/kirchenbau-folien.pdf";

const quellen = folien.flatMap((f) => f.bilder.map((bild) => ({ ...bild, epoche: f.name })));
const abschnitte = [...folien.map((f) => f.name), "Bildquellen"];

/** Feste 1920×1080-Bühne (Keynote-Breitbild 16:9), die auf die verfügbare Breite skaliert wird. */
function Buehne({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const anpassen = () => el.style.setProperty("--slide-scale", String(el.clientWidth / 1920));
    anpassen();
    const beobachter = new ResizeObserver(anpassen);
    beobachter.observe(el);
    return () => beobachter.disconnect();
  }, []);
  return (
    <div ref={ref} className="slide-stage">
      <div className="slide-content">{children}</div>
    </div>
  );
}

function Folie({ aktiv, gesamt }: { aktiv: number; gesamt: number }) {
  const e = folien[aktiv - 1];
  const nummer = String(aktiv).padStart(2, "0");
  if (aktiv === 1) {
    return (
      <article aria-label={`Folie ${aktiv}`} className="relative flex h-full flex-col justify-center overflow-hidden bg-header-gradient px-[120px] text-header-foreground">
        <span aria-hidden="true" className="pointer-events-none absolute -right-[20px] -top-[90px] font-serif text-[560px] font-bold leading-none text-header-foreground/5">{nummer}</span>
        <p className="slide-kicker relative font-semibold text-highlight">Religionsunterricht</p>
        <div className="relative mt-[36px] h-[8px] w-[120px] rounded-full bg-highlight" />
        <h1 className="slide-title-lg relative mt-[40px] max-w-[1400px] font-serif font-semibold">Kirchenbau im Wandel der Zeit</h1>
        <p className="slide-body-lg relative mt-[36px] text-header-foreground/75">Von der Romanik bis zur Moderne</p>
        <ul aria-label="Epochen" className="slide-body relative mt-[72px] flex flex-wrap gap-x-[56px] gap-y-[16px] border-t border-header-foreground/15 pt-[36px] text-header-foreground/85">
          {folien.slice(1).map((f, i) => (
            <li key={f.id} className="flex items-baseline gap-[14px]"><span className="font-serif font-semibold text-highlight">{String(i + 1).padStart(2, "0")}</span>{f.name}</li>
          ))}
        </ul>
      </article>
    );
  }
  return (
    <article aria-label={`Folie ${aktiv}`} className="relative flex h-full flex-col overflow-hidden bg-card px-[96px] pb-[56px] pt-[64px] text-card-foreground">
      <span aria-hidden="true" className="pointer-events-none absolute -top-[50px] right-[40px] font-serif text-[340px] font-bold leading-none text-primary/10">{nummer}</span>
      <p className="slide-kicker relative font-semibold text-primary">Kirchenbau im Wandel der Zeit · {aktiv} / {gesamt}</p>
      <h1 className="slide-title relative mt-[14px] max-w-[1500px] font-serif font-semibold">{e ? e.titel : "Bildquellen"}</h1>
      <div className="mt-[22px] h-[7px] w-[120px] shrink-0 rounded-full bg-highlight" />
      {e ? (
        <div className="relative mt-[40px] grid min-h-0 flex-1 grid-cols-[minmax(0,1fr)_520px] items-start gap-[64px]">
          <ul className="divide-y divide-border">
            {e.punkte.map((punkt) => {
              const separator = punkt.indexOf(":");
              return <li key={punkt} className="slide-body py-[15px] first:pt-0 last:pb-0">{separator >= 0 ? <><strong className="font-semibold text-primary">{punkt.slice(0, separator)}:</strong> {punkt.slice(separator + 1)}</> : punkt}</li>;
            })}
          </ul>
          <aside aria-label="Kirchenbilder" className="grid gap-[24px]">
            {e.bilder.map((bild, i) => (
              <figure key={bild.titel} className="overflow-hidden rounded-[18px] border border-border bg-muted shadow-card">
                <img src={bild.src} alt={bild.titel} width={bild.breite} height={bild.hoehe} fetchPriority={i === 0 ? "high" : "auto"} loading="eager" className="h-[270px] w-full object-contain" />
                <figcaption className="slide-caption border-t border-border bg-card px-[20px] py-[12px] font-medium">{bild.titel}</figcaption>
              </figure>
            ))}
          </aside>
        </div>
      ) : (
        <ul aria-label="Bildquellen" className="relative mt-[36px] grid grid-cols-2 gap-x-[72px]">
          {quellen.map((bild) => (
            <li key={bild.titel} className="border-b border-border py-[13px]">
              <p className="slide-source"><span className="font-semibold">{bild.titel}</span> <span className="text-muted-foreground">({bild.epoche})</span></p>
              <a href={bild.quelle} target="_blank" rel="noopener noreferrer" className="school-control slide-chrome mt-[4px] block truncate text-muted-foreground underline underline-offset-4">{bild.urheber} · {bild.lizenz} · Wikimedia Commons</a>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

function Index() {
  const { folie, ansicht } = Route.useSearch();
  const navigate = Route.useNavigate();
  const gesamt = abschnitte.length;
  const aktiv = Math.max(1, Math.min(gesamt, folie));
  const rein = ansicht === "rein";
  const ziel = (n: number) => (rein ? { folie: n, ansicht: "rein" } : { folie: n });
  const wischStart = useRef<number | null>(null);

  useEffect(() => {
    const taste = (ev: KeyboardEvent) => {
      if (ev.key === "ArrowRight" && aktiv < gesamt) void navigate({ to: ".", search: ziel(aktiv + 1) });
      if (ev.key === "ArrowLeft" && aktiv > 1) void navigate({ to: ".", search: ziel(aktiv - 1) });
      if (ev.key === "Escape" && rein) void navigate({ to: ".", search: { folie: aktiv } });
    };
    window.addEventListener("keydown", taste);
    return () => window.removeEventListener("keydown", taste);
  });

  const wisch = {
    onTouchStart: (ev: TouchEvent) => { wischStart.current = ev.touches[0]?.clientX ?? null; },
    onTouchEnd: (ev: TouchEvent) => {
      const start = wischStart.current;
      const ende = ev.changedTouches[0]?.clientX;
      wischStart.current = null;
      if (start === null || ende === undefined || Math.abs(ende - start) < 60) return;
      const n = ende < start ? aktiv + 1 : aktiv - 1;
      if (n >= 1 && n <= gesamt) void navigate({ to: ".", search: ziel(n) });
    },
  };

  if (ansicht === "druck") {
    return (
      <main aria-label="Druckansicht aller Folien" className="bg-card font-sans">
        {abschnitte.map((name, i) => (
          <div key={name} className="slide-content slide-print"><Folie aktiv={i + 1} gesamt={gesamt} /></div>
        ))}
      </main>
    );
  }

  if (rein) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-header font-sans" {...wisch}>
        <main className="relative w-[min(100vw,calc(100dvh*16/9))]">
          <Buehne><Folie aktiv={aktiv} gesamt={gesamt} /></Buehne>
          {aktiv > 1 && <Link to="/" search={ziel(aktiv - 1)} aria-label="Vorherige Folie" className="absolute inset-y-0 left-0 w-1/3" />}
          {aktiv < gesamt && <Link to="/" search={ziel(aktiv + 1)} aria-label="Nächste Folie" className="absolute inset-y-0 right-0 w-1/3" />}
        </main>
        <Link to="/" search={{ folie: aktiv }} aria-label="Screenshot-Ansicht schließen" className="school-control fixed right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-header-foreground/15 text-sm text-header-foreground/70">✕</Link>
      </div>
    );
  }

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
      <main className="mx-auto w-full max-w-[calc((100dvh-12.5rem)*16/9)] px-3 py-3" {...wisch}>
        <div className="border border-border shadow-card"><Buehne><Folie aktiv={aktiv} gesamt={gesamt} /></Buehne></div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          {aktiv > 1 ? <Link to="/" search={{ folie: aktiv - 1 }} className="school-control rounded-full border border-border bg-card px-5 py-2 text-sm font-medium shadow-card">← Vorher</Link> : <button disabled className="rounded-full border border-border bg-card px-5 py-2 text-sm text-muted-foreground opacity-50">← Vorher</button>}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <Link to="/" search={{ folie: aktiv, ansicht: "rein" }} className="school-control rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-card">Nur Folie (für Screenshot)</Link>
            <a href={PDF_DATEI} download="kirchenbau-folien.pdf" className="school-control rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-card">Alle Folien als PDF</a>
          </div>
          {aktiv < gesamt ? <Link to="/" search={{ folie: aktiv + 1 }} className="school-control rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-card">Nachher →</Link> : <button disabled className="rounded-full bg-primary px-5 py-2 text-sm text-primary-foreground opacity-50">Nachher →</button>}
        </div>
      </main>
    </div>
  );
}
