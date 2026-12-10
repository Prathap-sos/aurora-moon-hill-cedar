import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { adjustStock, advanceOrder, getAtelier, type AtelierOrder, type StockRow } from "@/lib/atelier.functions";
import { formatMoney, type MarketId } from "@/lib/market";
import { products } from "@/lib/catalog";

export const Route = createFileRoute("/admin")({
  validateSearch: (s: Record<string, unknown>) => ({
    tab: typeof s.tab === "string" ? s.tab : "overview",
  }),
  component: AdminPage,
});

const tabs = ["overview", "stock", "crm", "config", "queue", "ledger", "merch"] as const;

function AdminPage() {
  const { tab } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [orders, setOrders] = useState<AtelierOrder[]>([]);
  const [stock, setStock] = useState<StockRow[]>([]);

  async function reload() {
    const d = await getAtelier();
    setOrders(d.orders);
    setStock(d.stock);
  }

  useEffect(() => {
    void reload();
  }, []);

  const revenue = orders.reduce((n, o) => n + o.total, 0);

  return (
    <div className="rise mx-auto max-w-6xl px-4 py-10">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Control plane</p>
      <h1 className="font-display text-4xl font-light">Atelier admin</h1>
      <div className="mt-6 flex flex-wrap gap-2 text-xs tracking-wide uppercase">
        {tabs.map((t) => (
          <button key={t} type="button" onClick={() => void navigate({ search: { tab: t } })} className={tab === t ? "bg-ink px-3 py-2 text-chalk" : "border border-stone px-3 py-2"}>
            {t}
          </button>
        ))}
        <Link to="/cms" className="border border-stone px-3 py-2">pages</Link>
      </div>

      {tab === "overview" && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Orders", String(orders.length)],
            ["Low SKUs", String(stock.filter((s) => s.onHand <= s.reorder).length)],
            ["Queue", String(orders.filter((o) => o.status !== "Delivered").length)],
            ["Booked", formatMoney(revenue, "IN")],
          ].map(([k, v]) => (
            <article key={k} className="border border-stone bg-surface p-4">
              <p className="text-[11px] tracking-wide text-bronze-muted uppercase">{k}</p>
              <p className="font-display mt-2 text-3xl font-light">{v}</p>
            </article>
          ))}
        </div>
      )}

      {tab === "stock" && (
        <ul className="mt-8 divide-y divide-stone border border-stone bg-surface">
          {stock.map((s) => (
            <li key={s.sku} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm">
              <div>
                <p>{s.name} <span className="text-ink-soft">{s.sku}</span></p>
                <p className="text-xs text-ink-soft">{s.dims} · {s.location}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={s.onHand <= s.reorder ? "text-bronze" : ""}>{s.onHand} on hand</span>
                <button type="button" className="h-9 w-9 border border-stone" onClick={() => void adjustStock({ data: { sku: s.sku, delta: -1 } }).then(reload)}>−</button>
                <button type="button" className="h-9 w-9 border border-stone" onClick={() => void adjustStock({ data: { sku: s.sku, delta: 1 } }).then(reload)}>+</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {tab === "crm" && (
        <ul className="mt-8 space-y-3">
          {orders.map((o) => (
            <li key={o.id} className="border border-stone bg-surface p-4 text-sm">
              <p className="font-display text-xl">{o.email}</p>
              <p className="text-ink-soft">{o.market} · {o.id} · {o.status}</p>
            </li>
          ))}
        </ul>
      )}

      {tab === "config" && <ConfigPanel />}

      {tab === "queue" && (
        <ul className="mt-8 space-y-3">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center justify-between border border-stone bg-surface p-4 text-sm">
              <span>{o.id} · {o.status}</span>
              <button type="button" className="h-10 bg-bronze px-3 text-chalk" onClick={() => void advanceOrder({ data: { id: o.id } }).then(reload)}>Advance</button>
            </li>
          ))}
        </ul>
      )}

      {tab === "ledger" && (
        <div className="mt-8 overflow-x-auto border border-stone bg-surface text-sm">
          <table className="w-full text-left">
            <thead className="text-[11px] tracking-wide uppercase text-ink-soft"><tr><th className="p-3">Order</th><th className="p-3">Market</th><th className="p-3">Gateway</th><th className="p-3">Mode</th><th className="p-3">Total</th></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-stone">
                  <td className="p-3">{o.id}</td>
                  <td className="p-3">{o.market}</td>
                  <td className="p-3">{o.gateway}</td>
                  <td className="p-3">{o.mode}</td>
                  <td className="p-3 tabular">{formatMoney(o.total, (["IN", "US", "EU"].includes(o.market) ? o.market : "IN") as MarketId)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "merch" && <Merch />}
    </div>
  );
}

function ConfigPanel() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      <article className="border border-stone bg-surface p-4 text-sm">
        <p className="text-[11px] tracking-wide uppercase text-bronze-muted">India</p>
        <p className="mt-2">HSN 9404 GST stays unsigned until advisor sign-off.</p>
        <input disabled placeholder="Locked" className="mt-3 h-10 w-full border border-stone bg-chalk px-2" />
      </article>
      <article className="border border-stone bg-surface p-4 text-sm">
        <p className="text-[11px] tracking-wide uppercase text-bronze-muted">United States</p>
        <p className="mt-2">De minimis $800. Mattresses above it take a duty deposit or DDU.</p>
      </article>
      <article className="border border-stone bg-surface p-4 text-sm">
        <p className="text-[11px] tracking-wide uppercase text-bronze-muted">European Union</p>
        <p className="mt-2">TARIC duty plus VAT. White-glove is offered.</p>
      </article>
    </div>
  );
}

function Merch() {
  const [firm, setFirm] = useState(48);
  const hero = products[0];
  return (
    <div className="mt-8 border border-stone bg-surface p-5">
      <p className="font-display text-2xl">{hero.name}</p>
      <label className="mt-4 block text-sm">Softness {firm}
        <input type="range" min={0} max={100} value={firm} onChange={(e) => setFirm(Number(e.target.value))} className="mt-2 w-full" />
      </label>
      <p className="mt-2 text-sm text-ink-soft">Local sensory calibration for the house foundation.</p>
    </div>
  );
}
