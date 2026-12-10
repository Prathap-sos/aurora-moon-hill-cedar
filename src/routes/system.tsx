import { createFileRoute } from "@tanstack/react-router";
import { MARKET_CONFIG, markets, type MarketId } from "@/lib/market";

export const Route = createFileRoute("/system")({ component: SystemPage });

const phases = [
  ["1 · Foundation", "Weeks 1–4", "Half-white tokens, Next.js edge, versioned Market Config. Hard gate: written India GST sign-off."],
  ["2 · Commerce", "Weeks 5–8", "Collection, unified PDP, bespoke bounds, risk-gated checkout, audit snapshots."],
  ["3 · Editorial", "Weeks 9–12", "Journal, LCP media, Reserve Yours webhooks, trial and white-glove portals."],
  ["4 · Optimize", "Weeks 13–16", "Bronze versus ink CTA study, thumb-zone heatmaps, fabric-matching search."],
];

function SystemPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Architecture · proposal 2.4</p>
      <h1 className="font-display mt-2 max-w-3xl text-5xl font-light">Configuration drives the border. Code does not.</h1>
      <p className="mt-4 max-w-2xl text-sm text-ink-soft">
        This storefront rehearses the composable topology: a Next.js edge shell, regional price books, and a versioned market config. Shopify, Sanity, Algolia, Razorpay, and Stripe stay behind that shell in production. Nothing here hardcodes an India GST rate.
      </p>

      <div className="mt-10 grid gap-3 md:grid-cols-3">
        {[
          ["Sanity + Market Config", "Versioned, effective-dated. Journal, tax, trials."],
          ["Next.js + CDN", `Edge SSR. Cache TTL ${MARKET_CONFIG.cacheTtlSeconds}s. LCP ≤ 2.5s.`],
          ["Algolia", "Sensorial search across hand-feel, loft, ritual."],
          ["Checkout", "Razorpay in India. Stripe in USD and EUR. DDP or DDU by risk."],
          ["Shopify core", "Regional price books. Never a naive FX multiply."],
          ["ERP & customs", "Webhooks, 3PL, HTS. Reserve Yours when stock is out."],
        ].map(([title, body]) => (
          <article key={title} className="border border-stone bg-surface p-4">
            <h2 className="font-display text-2xl font-light">{title}</h2>
            <p className="mt-2 text-sm text-ink-soft">{body}</p>
          </article>
        ))}
      </div>

      <h2 className="font-display mt-14 text-3xl font-light">Market config {MARKET_CONFIG.version}</h2>
      <p className="mt-2 text-sm text-ink-soft">Effective {MARKET_CONFIG.effectiveFrom}. India remains a Phase 1 blocker until the advisor letter is stored beside this version.</p>
      <div className="mt-6 overflow-x-auto border border-stone">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-ink text-chalk">
            <tr>
              <th className="px-3 py-3 font-medium">Market</th>
              <th className="px-3 py-3 font-medium">Classification</th>
              <th className="px-3 py-3 font-medium">Rule</th>
              <th className="px-3 py-3 font-medium">Checkout</th>
            </tr>
          </thead>
          <tbody>
            {(Object.keys(markets) as MarketId[]).map((id) => {
              const m = markets[id];
              return (
                <tr key={id} className="border-t border-stone align-top">
                  <td className="px-3 py-3">{m.label}<span className="block text-ink-soft">{m.currency}</span></td>
                  <td className="px-3 py-3">{id === "IN" ? "HSN 9404 / 6302" : id === "US" ? "HTSUS 9404" : "TARIC 9404"}</td>
                  <td className="px-3 py-3 text-ink-soft">{m.priceNote}</td>
                  <td className="px-3 py-3">{m.gateway}<span className="block text-ink-soft">{m.dutyLabel}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 className="font-display mt-14 text-3xl font-light">Three tiers</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-3">
        <li className="border border-stone p-4"><p className="text-[11px] tracking-[0.16em] uppercase text-bronze-muted">01 Foundation</p><p className="mt-2">Mattresses. Firmness, core, depth 20–35 cm.</p></li>
        <li className="border border-stone p-4"><p className="text-[11px] tracking-[0.16em] uppercase text-bronze-muted">02 Ergonomics</p><p className="mt-2">Pillows. Position maps to loft, with override.</p></li>
        <li className="border border-stone p-4"><p className="text-[11px] tracking-[0.16em] uppercase text-bronze-muted">03 Skin</p><p className="mt-2">Covers. Pocket depth must clear the mattress.</p></li>
      </ol>

      <h2 className="font-display mt-14 text-3xl font-light">Sixteen weeks</h2>
      <ol className="mt-4 divide-y divide-stone border-y border-stone">
        {phases.map(([name, when, body]) => (
          <li key={name} className="grid gap-2 py-4 md:grid-cols-[200px_120px_1fr]">
            <span>{name}</span>
            <span className="text-ink-soft">{when}</span>
            <span className="text-sm text-ink-soft">{body}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
