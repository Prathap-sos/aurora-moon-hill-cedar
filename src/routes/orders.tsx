import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getAtelier, type AtelierOrder } from "@/lib/atelier.functions";
import { formatMoney, type MarketId } from "@/lib/market";

export const Route = createFileRoute("/orders")({ component: OrdersPage });

function OrdersPage() {
  const [orders, setOrders] = useState<AtelierOrder[] | null>(null);
  useEffect(() => {
    void getAtelier().then((d) => setOrders(d.orders));
  }, []);
  return (
    <div className="rise mx-auto max-w-4xl px-4 py-12">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Ledger</p>
      <h1 className="font-display text-5xl font-light">Orders</h1>
      <div className="mt-8 space-y-4">
        {!orders && <p className="text-sm text-ink-soft">Reading the atelier…</p>}
        {orders?.map((o) => (
          <article key={o.id} className="border border-stone bg-surface p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl">{o.id}</h2>
              <span className="text-xs tracking-wide text-bronze uppercase">{o.status}</span>
            </div>
            <p className="mt-1 text-sm text-ink-soft">{o.email} · {o.gateway} · {o.mode.toUpperCase()} · config {o.configVersion}</p>
            <ul className="mt-3 text-sm">
              {o.lines.map((l) => (
                <li key={l.name + l.spec}>{l.name} · {l.spec} · qty {l.qty}</li>
              ))}
            </ul>
            <p className="mt-3 tabular text-sm">{formatMoney(o.total, (["IN", "US", "EU"].includes(o.market) ? o.market : "IN") as MarketId)}</p>
          </article>
        ))}
      </div>
      <Link to="/trial" className="mt-8 inline-block text-sm text-bronze">Schedule a trial return</Link>
    </div>
  );
}
