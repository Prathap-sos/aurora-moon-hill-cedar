import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { getProduct, priceFor } from "@/lib/catalog";
import { MARKET_CONFIG, formatMoney, landedQuote, markets, type RiskMode } from "@/lib/market";
import { useStore } from "@/lib/store";
import { submitOrder } from "@/lib/atelier.functions";
import { useCtaClass } from "@/components/shell";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/checkout")({ component: CheckoutPage });

function CheckoutPage() {
  const cart = useStore((s) => s.cart);
  const market = useStore((s) => s.market);
  const clearCart = useStore((s) => s.clearCart);
  const place = useStore((s) => s.placeOrder);
  const order = useStore((s) => s.order);
  const cta = useCtaClass();
  const user = useStore((s) => s.user);
  const [busy, setBusy] = useState(false);
  const [modeChoice, setModeChoice] = useState<RiskMode>("deposit");
  const [placed, setPlaced] = useState<string | null>(order?.id ?? null);

  const rows = cart.map((line) => {
    const product = getProduct(line.slug);
    const unit = line.bespoke ? line.bespoke.price : product ? priceFor(product, market, line.depthCm) : 0;
    return { line, product, unit, total: unit * line.qty, mattress: product?.tier === "mattress" && !line.bespoke };
  });
  const goods = rows.reduce((n, r) => n + r.total, 0);
  const hasMattress = rows.some((r) => r.mattress);
  const quote = landedQuote({
    market,
    goods,
    hasMattress,
    modeOverride: modeChoice === "ddu" ? "ddu" : "deposit",
  });
  const m = markets[market];

  if (placed && order && cart.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Order {order.id}</p>
        <h1 className="font-display mt-2 text-5xl font-light">Reserved.</h1>
        <p className="mt-4 text-sm text-ink-soft">
          Audit snapshot locked to Market Config {order.configVersion}. Collected {formatMoney(order.total, order.market)} as {order.mode.toUpperCase()} via {markets[order.market].gateway}. No charge was sent — this is the storefront rehearsal.
        </p>
        <Link to="/" className="mt-8 inline-block text-sm tracking-wide text-bronze uppercase">Back to the house</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr]">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Checkout · {m.gateway}</p>
        <h1 className="font-display text-5xl font-light">One page. No spreadsheet.</h1>
        <ul className="mt-8 divide-y divide-stone border-y border-stone">
          {rows.map(({ line, product, total }) => (
            <li key={line.id} className="flex justify-between gap-4 py-4 text-sm">
              <span>
                {product?.name}
                <span className="block text-ink-soft">
                  {line.bespoke ? "Bespoke · final sale" : product?.tier} · qty {line.qty}
                </span>
              </span>
              <span className="tabular">{formatMoney(total, market)}</span>
            </li>
          ))}
          {rows.length === 0 && (
            <li className="py-8 text-sm text-ink-soft">
              Nothing to settle. <Link to="/collection" className="text-bronze">Browse the library.</Link>
            </li>
          )}
        </ul>
        <div className="mt-6 text-sm text-ink-soft">
          <p>{m.methods}. Trials: {m.trialMattress}-night mattress, {m.trialSoft}-night pillow and cover.{m.reversePickup ? " Reverse pickup is free in this market." : " Return shipping is borne by the sleeper or a local 3PL."}</p>
          <p className="mt-2">{m.whiteGlove ? "White-glove setup can be requested. Stained mattresses and bed frames are excluded." : "White-glove is not offered by the local 3PL in this market."}</p>
        </div>
      </div>
      <aside className="border border-stone bg-surface p-6">
        <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">Landed quote · {MARKET_CONFIG.version}</p>
        <dl className="mt-4 space-y-2 text-sm">
          <Row k="Goods" v={formatMoney(quote.goods, market)} />
          <Row k="Configured duty" v={m.dutyRate == null ? "GST inside the price book" : formatMoney(quote.duty, market)} />
          <Row k="Clearance" v={formatMoney(quote.clearance, market)} />
          <Row k="Risk mode" v={quote.mode.toUpperCase()} />
        </dl>
        {quote.over && (
          <fieldset className="mt-4 border border-stone p-3 text-sm">
            <legend className="px-1 text-xs tracking-wide uppercase">Mattress over {formatMoney(m.deMinimis ?? 0, market)}</legend>
            <p className="text-ink-soft">Default is a duty deposit. You can fall back to DDU and pay customs on arrival.</p>
            <div className="mt-3 flex gap-2">
              <button type="button" className={cn("h-10 border px-3", modeChoice !== "ddu" ? "bg-ink text-chalk" : "border-stone")} onClick={() => setModeChoice("deposit")}>Deposit</button>
              <button type="button" className={cn("h-10 border px-3", modeChoice === "ddu" ? "bg-ink text-chalk" : "border-stone")} onClick={() => setModeChoice("ddu")}>DDU</button>
            </div>
          </fieldset>
        )}
        {!quote.over && rows.length > 0 && (
          <p className="mt-4 text-sm text-ink-soft">
            {hasMattress ? "Mattress ships DDP under the threshold." : "Pillows and covers are mandatory DDP. Consolidation only dilutes the fixed fee."}
          </p>
        )}
        <div className="mt-6 flex items-baseline justify-between">
          <span>Due now</span>
          <span className="tabular text-2xl">{formatMoney(quote.collectedNow, market)}</span>
        </div>
        <button
          type="button"
          disabled={rows.length === 0 || busy}
          className={cn("mt-6 h-12 w-full text-sm tracking-[0.14em] uppercase disabled:opacity-40", cta)}
          onClick={() => {
            void (async () => {
              setBusy(true);
              const saved = await submitOrder({
                data: {
                  email: user?.email ?? "guest@matters.house",
                  market,
                  mode: quote.mode,
                  total: quote.collectedNow,
                  configVersion: MARKET_CONFIG.version,
                  gateway: m.gateway,
                  lines: rows.map(({ line, product }) => ({
                    name: product?.name ?? "Bespoke",
                    qty: line.qty,
                    spec: line.bespoke ? `${line.bespoke.l}×${line.bespoke.w}×${line.bespoke.d}` : product?.tier ?? "",
                  })),
                },
              });
              place({
                id: saved.id,
                at: saved.at,
                market,
                configVersion: saved.configVersion,
                mode: quote.mode,
                total: quote.collectedNow,
                lines: rows.length,
              });
              clearCart();
              setPlaced(saved.id);
              setBusy(false);
            })();
          }}
        >
          Place with {m.gateway}
        </button>
        <p className="mt-3 text-xs text-ink-soft">
          Immutable snapshot ties this order to config {MARKET_CONFIG.version}, effective {MARKET_CONFIG.effectiveFrom.slice(0, 10)}, cache {MARKET_CONFIG.cacheTtlSeconds}s. If a customs API timed out, the rehearsal would hold a high-value mattress in manual review instead of inventing a rate.
        </p>
      </aside>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-ink-soft">{k}</dt>
      <dd className="tabular">{v}</dd>
    </div>
  );
}
