import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { products, type Firmness, type Position } from "@/lib/catalog";
import { formatMoney } from "@/lib/market";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/finder")({ component: FinderPage });

const positions: Position[] = ["Side", "Back", "Stomach"];
const firms: Firmness[] = ["Plush", "Med-Firm", "Firm"];
const climates = ["Hot climate", "Shared bed", "Standard"] as const;

function FinderPage() {
  const market = useStore((s) => s.market);
  const addLine = useStore((s) => s.addLine);
  const [step, setStep] = useState(0);
  const [position, setPosition] = useState<Position | null>(null);
  const [firm, setFirm] = useState<Firmness | null>(null);
  const [climate, setClimate] = useState<(typeof climates)[number] | null>(null);

  const matches = useMemo(() => {
    return products
      .filter((p) => p.tier === "mattress")
      .filter((p) => !firm || p.firmness === firm)
      .slice(0, 2);
  }, [firm]);

  const options = step === 0 ? positions : step === 1 ? firms : climates;

  return (
    <div className="rise mx-auto max-w-5xl px-4 py-12">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Ergonomics</p>
      <h1 className="font-display text-5xl font-light">Find your foundation</h1>
      <p className="mt-2 max-w-lg text-sm text-ink-soft">Posture, firmness, climate. No ratings, no countdown.</p>
      <div className="mt-6 flex gap-2 text-xs tracking-wide uppercase">
        {["Position", "Firmness", "Climate"].map((label, i) => (
          <span key={label} className={i === step ? "border border-ink px-3 py-2" : "border border-stone px-3 py-2 text-ink-soft"}>{label}</span>
        ))}
      </div>
      {step < 3 && (
        <div className="mt-8 grid gap-3 md:grid-cols-3">
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              className="border border-stone bg-surface px-4 py-8 text-left font-display text-2xl transition hover:-translate-y-0.5"
              onClick={() => {
                if (step === 0) setPosition(opt as Position);
                if (step === 1) setFirm(opt as Firmness);
                if (step === 2) setClimate(opt as (typeof climates)[number]);
                setStep((s) => s + 1);
              }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
      {step === 3 && (
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {matches.map((p) => (
            <article key={p.slug} className="border border-stone bg-surface p-5">
              <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">{position} · {climate}</p>
              <h2 className="font-display mt-2 text-3xl font-light">{p.name}</h2>
              <p className="mt-2 text-sm text-ink-soft">{p.blurb}</p>
              <div className="mt-4 h-1 bg-stone">
                <div className="h-1 bg-bronze" style={{ width: `${p.softness}%` }} />
              </div>
              <p className="mt-3 tabular">{formatMoney(p.prices[market], market)}</p>
              <div className="mt-4 flex gap-3 text-sm">
                <Link to="/product/$slug" params={{ slug: p.slug }} className="text-bronze">View</Link>
                <button type="button" onClick={() => addLine({ slug: p.slug })}>Add to bag</button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
