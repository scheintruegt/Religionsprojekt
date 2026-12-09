import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { epochen } from "@/lib/epochen";

export const Route = createFileRoute("/")({
  validateSearch: (s: Record<string, unknown>): { slide?: number } => {
    const n = Number(s["slide"]);
    return Number.isFinite(n) && n > 1 ? { slide: Math.floor(n) } : {};
  },
  head: () => ({
    meta: [
      { title: "Kirchenbau durch die Epochen – Präsentation" },
      { name: "description", content: "Präsentation: Romanik, Gotik, Renaissance, Barock, Klassizismus und Moderne im Kirchenbau." },
      { property: "og:title", content: "Kirchenbau durch die Epochen – Präsentation" },
      { property: "og:description", content: "Präsentation: Kirchenbau-Epochen von der Romanik bis zur Moderne." },
    ],
  }),
  component: Praesentation,
});

type Folie = { titel: string; inhalt: ReactNode };

function Rahmen({ kicker, titel, children }: { kicker?: string; titel: string; children?: ReactNode }) {
  return (
    <div className="flex h-full flex-col px-[140px] pb-[110px] pt-[110px]">
      {kicker && <p className="text-[24px] font-semibold uppercase tracking-[0.2em] text-accent">{kicker}</p>}
      <h2 className="mt-4 font-serif text-[96px] font-bold leading-none text-primary">{titel}</h2>
      <div className="mt-16 flex-1">{children}</div>
    </div>
  );
}

function Liste({ punkte }: { punkte: string[] }) {
  return (
    <ul className="space-y-7">
      {punkte.map((p) => (
        <li key={p} className="flex gap-6 text-[38px] leading-snug">
          <span className="mt-[18px] h-4 w-4 shrink-0 rotate-45 bg-accent" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

const folien: Folie[] = [
  {
    titel: "Kirchenbau durch die Epochen",
    inhalt: (
      <div className="flex h-full flex-col items-center justify-center bg-primary text-center text-primary-foreground">
        <p className="text-[26px] font-semibold uppercase tracking-[0.3em] text-accent">Architekturgeschichte</p>
        <h1 className="mt-8 font-serif text-[130px] font-bold leading-none">Kirchenbau durch die Epochen</h1>
        <p className="mt-10 text-[40px] opacity-85">Von der Romanik bis zur Moderne</p>
      </div>
    ),
  },
  {
    titel: "Überblick",
    inhalt: (
      <Rahmen kicker="Überblick" titel="Sechs Epochen">
        <div className="relative grid grid-cols-6 gap-6 pt-10">
          <div className="absolute left-0 right-0 top-[58px] h-[3px] bg-border" />
          {epochen.map((e) => (
            <div key={e.id} className="relative flex flex-col items-center text-center">
              <span className="h-9 w-9 rounded-full border-4 border-primary bg-accent" />
              <p className="mt-6 font-serif text-[40px] font-bold leading-tight">{e.name}</p>
              <p className="mt-2 text-[26px] text-muted-foreground">{e.zeit}</p>
            </div>
          ))}
        </div>
      </Rahmen>
    ),
  },
  ...epochen.flatMap((e, i): Folie[] => [
    {
      titel: e.name,
      inhalt: (
        <Rahmen kicker={`Epoche ${i + 1} · ${e.zeit}`} titel={e.name}>
          <p className="max-w-[1450px] text-[42px] leading-relaxed">{e.text}</p>
        </Rahmen>
      ),
    },
    {
      titel: `${e.name}: Merkmale`,
      inhalt: (
        <Rahmen kicker={e.name} titel="Merkmale & Beispiele">
          <div className="grid grid-cols-[1.3fr_1fr] gap-20">
            <Liste punkte={e.typisch.slice(0, 5)} />
            <div className="rounded-[32px] bg-muted p-12">
              <p className="text-[24px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Bekannte Kirchen</p>
              <ul className="mt-8 space-y-6">
                {e.beispiele.slice(0, 4).map((b) => (
                  <li key={b} className="border-l-4 border-accent pl-6 text-[32px] leading-snug">{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </Rahmen>
      ),
    },
  ]),
  {
    titel: "Danke",
    inhalt: (
      <div className="flex h-full flex-col items-center justify-center bg-primary text-center text-primary-foreground">
        <h2 className="font-serif text-[140px] font-bold">Danke fürs Zuhören!</h2>
        <p className="mt-8 text-[44px] opacity-85">Habt ihr Fragen?</p>
      </div>
    ),
  },
];

function Praesentation() {
  const { slide } = Route.useSearch();
  const navigate = useNavigate({ from: "/" });
  const index = Math.min(Math.max((slide ?? 1) - 1, 0), folien.length - 1);
  const buehne = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const touchX = useRef<number | null>(null);

  const gehe = (i: number) => {
    const z = Math.min(Math.max(i, 0), folien.length - 1);
    navigate({ search: z === 0 ? {} : { slide: z + 1 }, replace: true });
  };

  useEffect(() => {
    const el = buehne.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    document.title = `${index + 1}/${folien.length} – ${folien[index]!.titel}`;
    const onKey = (ev: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " ", "PageDown"].includes(ev.key)) { ev.preventDefault(); gehe(index + 1); }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(ev.key)) { ev.preventDefault(); gehe(index - 1); }
      if (ev.key === "f" || ev.key === "F5") { ev.preventDefault(); vollbild(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const vollbild = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen();
  };

  return (
    <div className="flex h-screen flex-col bg-foreground font-sans">
      <div
        ref={buehne}
        className="relative flex-1 overflow-hidden"
        onClick={() => gehe(index + 1)}
        onTouchStart={(ev) => (touchX.current = ev.touches[0]?.clientX ?? null)}
        onTouchEnd={(ev) => {
          const start = touchX.current;
          const end = ev.changedTouches[0]?.clientX;
          if (start == null || end == null) return;
          if (end - start < -50) gehe(index + 1);
          if (end - start > 50) gehe(index - 1);
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[1080px] w-[1920px] overflow-hidden bg-card text-foreground"
          style={{ marginLeft: -960, marginTop: -540, transform: `scale(${scale})` }}
        >
          {folien[index]!.inhalt}
          <p className="absolute bottom-10 right-14 text-[22px] text-muted-foreground">{index + 1} / {folien.length}</p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-3 bg-foreground py-3 text-sm text-background">
        <button onClick={() => gehe(index - 1)} disabled={index === 0} className="rounded-md px-4 py-2 hover:bg-background/10 disabled:opacity-30">← Zurück</button>
        <span className="w-16 text-center tabular-nums">{index + 1} / {folien.length}</span>
        <button onClick={() => gehe(index + 1)} disabled={index === folien.length - 1} className="rounded-md px-4 py-2 hover:bg-background/10 disabled:opacity-30">Weiter →</button>
        <button onClick={vollbild} className="ml-4 rounded-md bg-accent px-4 py-2 font-medium text-accent-foreground">Vollbild</button>
      </div>
    </div>
  );
}
