import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  LOFT_FOR_POSITION,
  getProduct,
  priceFor,
  products,
  type Loft,
  type Position,
} from "@/lib/catalog";
import { formatDim, formatMoney, markets } from "@/lib/market";
import { useStore } from "@/lib/store";
import { Textile } from "@/components/textile";
import { useCtaClass } from "@/components/shell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/product/$slug")({
  component: ProductPage,
});

const depths = [20, 25, 30, 35];
const positions: Position[] = ["Side", "Back", "Stomach"];

function ProductPage() {
  const { slug } = Route.useParams();
  const product = getProduct(slug);
  const bundle = useMemo(() => {
    if (!product) return undefined;
    if (product.tier === "mattress") return products.find((p) => p.tier === "pillow");
    if (product.tier === "pillow") return products.find((p) => p.tier === "cover");
    return products.find((p) => p.tier === "mattress");
  }, [product]);
  const market = useStore((s) => s.market);
  const unit = useStore((s) => s.unit);
  const addLine = useStore((s) => s.addLine);
  const cta = useCtaClass();
  const [depth, setDepth] = useState(product?.depthCm ?? 25);
  const [position, setPosition] = useState<Position>(product?.positions?.[0] ?? "Side");
  const [loft, setLoft] = useState<Loft>(product?.loft ?? LOFT_FOR_POSITION[product?.positions?.[0] ?? "Side"]);
  const [override, setOverride] = useState(false);
  const [tab, setTab] = useState<"composition" | "weave" | "care">("composition");

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <h1 className="font-display text-4xl">This object is not in the library.</h1>
        <Link to="/collection" className="mt-6 inline-block text-bronze">Return to the collection</Link>
      </div>
    );
  }

  const suggested = LOFT_FOR_POSITION[position];
  const activeLoft = product.tier === "pillow" ? (override ? loft : suggested) : product.loft;
  const price = priceFor(product, market, product.tier === "mattress" ? depth : undefined);
  const m = markets[market];
  const pocketOk =
    product.tier !== "cover" || !product.pocketDepthCm || product.pocketDepthCm >= depth;

  function choosePosition(next: Position) {
    setPosition(next);
    if (!override) setLoft(LOFT_FOR_POSITION[next]);
  }

  return (
    <div className="mx-auto grid max-w-6xl lg:grid-cols-[1.1fr_0.9fr]">
      <div className="lg:sticky lg:top-16 lg:self-start">
        <Textile swatch={product.swatch} className="min-h-[420px] lg:min-h-[calc(100vh-4rem)]" label="3/4 styled bed" />
      </div>
      <div className="px-4 py-8 pb-28 lg:px-10 lg:pb-16">
        <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">{product.ritual} · {product.tier}</p>
        <h1 className="font-display mt-2 text-5xl font-light">{product.name}</h1>
        <p className="mt-3 max-w-md text-sm text-ink-soft">{product.blurb}</p>
        <p className="tabular mt-4 text-2xl">{formatMoney(price, market)}</p>
        <p className="mt-1 text-xs text-ink-soft">{m.priceNote}</p>

        <Spectrum label="Cooling" low="Warming" high="Cooling" value={product.cooling} text={product.cooling > 60 ? "Reads cool" : product.cooling < 40 ? "Reads warm" : "Balanced"} />
        <Spectrum label="Hand" low="Firm" high="Soft" value={product.softness} text={product.softness > 60 ? "Soft hand" : "Firmer hand"} />

        {product.tier === "mattress" && (
          <fieldset className="mt-8">
            <legend className="text-[11px] tracking-[0.16em] text-ink-soft uppercase">Depth</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {depths.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDepth(d)}
                  className={cn("h-11 border px-3 text-sm tabular", depth === d ? "border-bronze bg-bronze text-chalk" : "border-stone")}
                >
                  {formatDim(d, unit)}
                </button>
              ))}
            </div>
            <div className="mt-4 border border-stone bg-chalk p-4">
              <div
                className="mx-auto border border-bronze-muted bg-surface"
                style={{ width: "70%", height: `${48 + (depth - 20) * 3}px` }}
                aria-hidden
              />
              <p className="mt-2 text-center text-xs text-ink-soft">Pocket illustration scales with depth.</p>
            </div>
          </fieldset>
        )}

        {product.tier === "pillow" && (
          <fieldset className="mt-8">
            <legend className="text-[11px] tracking-[0.16em] text-ink-soft uppercase">Sleep position</legend>
            <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-label="Sleep position">
              {positions.map((p) => (
                <button
                  key={p}
                  type="button"
                  role="radio"
                  aria-checked={position === p}
                  onClick={() => choosePosition(p)}
                  className={cn("h-11 border px-3 text-sm", position === p ? "border-bronze bg-bronze text-chalk" : "border-stone")}
                >
                  {p}
                </button>
              ))}
            </div>
            <p className="mt-3 text-sm" aria-live="polite">
              {position} maps to {suggested} loft{override ? " · manual override on" : ""}.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(["Low", "Medium", "High"] as Loft[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => {
                    setOverride(true);
                    setLoft(l);
                  }}
                  className={cn("h-11 border px-3 text-sm", activeLoft === l ? "border-ink" : "border-stone")}
                >
                  {l} loft
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {product.tier === "cover" && (
          <div className="mt-8 border border-stone p-4 text-sm">
            <p>Pocket depth {formatDim(product.pocketDepthCm ?? 0, unit)}.</p>
            <label className="mt-3 block text-xs tracking-wide text-ink-soft uppercase" htmlFor="mattress-depth">
              Compare with mattress depth
            </label>
            <input
              id="mattress-depth"
              type="range"
              min={20}
              max={40}
              value={depth}
              onChange={(e) => setDepth(Number(e.target.value))}
              className="mt-2 w-full accent-[#6E5A40]"
              aria-valuetext={formatDim(depth, unit)}
            />
            <p className={cn("mt-2", pocketOk ? "text-ink-soft" : "text-bronze")} role="status">
              {pocketOk
                ? `Pocket clears a ${formatDim(depth, unit)} mattress.`
                : `This cover is too shallow for a ${formatDim(depth, unit)} mattress.`}
            </p>
          </div>
        )}

        <div className="mt-8">
          <div role="tablist" aria-label="Anatomy" className="flex border-b border-stone">
            {(["composition", "weave", "care"] as const).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                className={cn("h-11 px-3 text-sm capitalize", tab === key ? "border-b-2 border-bronze" : "text-ink-soft")}
                onClick={() => setTab(key)}
              >
                {key === "weave" ? "Macro weave" : key}
              </button>
            ))}
          </div>
          <div role="tabpanel" className="py-4 text-sm text-ink-soft">
            {tab === "composition" && <p>{product.composition}. Customs origin {product.originMarket}, classification {product.hsn}.</p>}
            {tab === "weave" && <Textile swatch={product.swatch} className="h-40" label={product.handFeel} />}
            {tab === "care" && <p>{product.care}</p>}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2 text-xs tracking-wide text-ink-soft uppercase">
          <span className="border border-stone px-2 py-2">{m.trialMattress}-night trial on mattresses</span>
          {m.whiteGlove ? <span className="border border-stone px-2 py-2">White-glove where 3PL allows</span> : <span className="border border-stone px-2 py-2">White-glove not in this market</span>}
          <span className="border border-stone px-2 py-2">{m.gateway}</span>
        </div>

        {bundle && (
          <div className="mt-8 border border-stone p-4">
            <p className="text-[11px] tracking-[0.16em] uppercase text-bronze-muted">Complete the bed · 8%</p>
            <p className="mt-1">{bundle.name}</p>
            <p className="text-sm text-ink-soft tabular">{formatMoney(Math.round(bundle.prices[market] * 0.92), market)} with this object</p>
            <button
              type="button"
              className="mt-3 text-sm tracking-wide uppercase text-bronze"
              onClick={() => addLine({ slug: bundle.slug, bespoke: undefined })}
            >
              Add the layer
            </button>
          </div>
        )}

        <div className="mt-8 hidden lg:block">
          <button
            type="button"
            className={cn("h-12 w-full text-sm tracking-[0.16em] uppercase", cta)}
            onClick={() =>
              addLine({
                slug: product.slug,
                depthCm: product.tier === "mattress" ? depth : undefined,
                loft: product.tier === "pillow" ? activeLoft : undefined,
              })
            }
          >
            Configure & add
          </button>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-stone bg-chalk px-4 py-3 lg:hidden">
        <div className="min-w-0">
          <p className="truncate text-sm">{product.name}</p>
          <p className="tabular text-sm">{formatMoney(price, market)}</p>
        </div>
        <button
          type="button"
          className={cn("ml-auto h-12 shrink-0 px-4 text-sm tracking-wide uppercase", cta)}
          onClick={() =>
            addLine({
              slug: product.slug,
              depthCm: product.tier === "mattress" ? depth : undefined,
              loft: product.tier === "pillow" ? activeLoft : undefined,
            })
          }
        >
          Configure & add
        </button>
      </div>
    </div>
  );
}

function Spectrum({
  label,
  low,
  high,
  value,
  text,
}: {
  label: string;
  low: string;
  high: string;
  value: number;
  text: string;
}) {
  return (
    <div className="mt-6">
      <div className="flex justify-between text-[11px] tracking-[0.14em] text-ink-soft uppercase">
        <span>{low}</span>
        <span>{high}</span>
      </div>
      <div
        className="relative mt-2 h-2 bg-stone"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={text}
        tabIndex={0}
      >
        <div className="absolute top-1/2 size-4 -translate-y-1/2 border border-bronze bg-chalk" style={{ left: `calc(${value}% - 8px)` }} />
      </div>
    </div>
  );
}
