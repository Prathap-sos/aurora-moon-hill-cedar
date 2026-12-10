import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BESPOKE_BOUNDS, bespokeQuote } from "@/lib/catalog";
import { formatDim, formatMoney } from "@/lib/market";
import { useStore } from "@/lib/store";
import { useCtaClass } from "@/components/shell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/bespoke")({ component: BespokePage });

function BespokePage() {
  const market = useStore((s) => s.market);
  const unit = useStore((s) => s.unit);
  const addLine = useStore((s) => s.addLine);
  const cta = useCtaClass();
  const [l, setL] = useState(200);
  const [w, setW] = useState(150);
  const [d, setD] = useState(30);
  const quote = useMemo(() => bespokeQuote(l, w, d, market), [l, w, d, market]);

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Bespoke</p>
        <h1 className="font-display text-5xl font-light">Cut to the bed you have.</h1>
        <p className="mt-3 max-w-md text-sm text-ink-soft">
          Length, width, and depth are checked against the loom. Yield pricing inherits the Sunday Percale customs profile — HSN {quote.parent.hsn}, origin {quote.parent.originMarket}. Final sale, with a fit-alteration guarantee.
        </p>
        <div className="mt-8 space-y-5">
          <Dim label="Length" value={l} min={BESPOKE_BOUNDS.l[0]} max={BESPOKE_BOUNDS.l[1]} unit={unit} onChange={setL} />
          <Dim label="Width" value={w} min={BESPOKE_BOUNDS.w[0]} max={BESPOKE_BOUNDS.w[1]} unit={unit} onChange={setW} />
          <Dim label="Depth" value={d} min={BESPOKE_BOUNDS.d[0]} max={BESPOKE_BOUNDS.d[1]} unit={unit} onChange={setD} />
        </div>
        {quote.errors.length > 0 && (
          <ul className="mt-4 text-sm text-bronze" role="alert">
            {quote.errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        )}
        <p className="tabular mt-6 text-2xl">{formatMoney(quote.price, market)}</p>
        <button
          type="button"
          disabled={quote.errors.length > 0}
          className={cn("mt-4 h-12 px-6 text-sm tracking-[0.14em] uppercase disabled:opacity-40", cta)}
          onClick={() =>
            addLine({
              slug: quote.parent.slug,
              bespoke: { l, w, d, price: quote.price },
            })
          }
        >
          Add bespoke cover
        </button>
      </div>
      <div className="flex items-center justify-center border border-stone bg-surface p-8">
        <div
          className="border border-bronze bg-chalk"
          style={{
            width: `${Math.min(100, (w / BESPOKE_BOUNDS.w[1]) * 100)}%`,
            aspectRatio: `${Math.max(w, 1)} / ${Math.max(l, 1)}`,
            maxHeight: 420,
          }}
          role="img"
          aria-label={`Proportion ${l} by ${w} centimetres, depth ${d}`}
        >
          <div className="h-full w-full" style={{ boxShadow: `inset 0 0 0 ${Math.max(4, d / 4)}px #E2DDD3` }} />
        </div>
      </div>
    </div>
  );
}

function Dim({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: "cm" | "in";
  onChange: (n: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="tabular">{formatDim(value, unit)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full accent-[#6E5A40]"
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={formatDim(value, unit)}
      />
    </label>
  );
}
