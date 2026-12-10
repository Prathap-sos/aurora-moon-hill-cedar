import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { getProduct, priceFor } from "@/lib/catalog";
import { formatMoney, markets } from "@/lib/market";
import { useStore } from "@/lib/store";
import { Textile } from "./textile";

export function CartDrawer() {
  const open = useStore((s) => s.cartOpen);
  const setOpen = useStore((s) => s.setCartOpen);
  const cart = useStore((s) => s.cart);
  const market = useStore((s) => s.market);
  const setQty = useStore((s) => s.setQty);
  const remove = useStore((s) => s.remove);

  const rows = cart.map((line) => {
    const product = getProduct(line.slug);
    const unit = line.bespoke
      ? line.bespoke.price
      : product
        ? priceFor(product, market, line.depthCm)
        : 0;
    return { line, product, unit, lineTotal: unit * line.qty };
  });
  const goods = rows.reduce((n, r) => n + r.lineTotal, 0);
  const tiers = new Set(rows.map((r) => r.product?.tier).filter(Boolean));
  const completeness = Math.round((tiers.size / 3) * 100);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-ink/30"
        onClick={() => setOpen(false)}
      />
      <aside className="relative flex h-full w-full max-w-md flex-col border-l border-stone bg-surface">
        <header className="flex items-center justify-between border-b border-stone px-5 py-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Cart</p>
            <p className="font-display text-2xl">The bed, so far</p>
          </div>
          <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="p-2">
            <X className="size-5" />
          </button>
        </header>
        <div className="border-b border-stone px-5 py-4">
          <div className="mb-2 flex justify-between text-xs tracking-wide text-ink-soft uppercase">
            <span>Completeness</span>
            <span className="tabular">{completeness}%</span>
          </div>
          <div className="h-1 bg-stone" role="meter" aria-valuenow={completeness} aria-valuemin={0} aria-valuemax={100} aria-label="Bed completeness">
            <div className="h-full bg-bronze" style={{ width: `${completeness}%` }} />
          </div>
          <p className="mt-2 text-sm text-ink-soft">
            {tiers.size < 3
              ? "A complete bed is foundation, pillow, and skin. The missing layers are still open."
              : "Foundation, loft, and cover are all in the drawer."}
          </p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {rows.length === 0 && <p className="text-sm text-ink-soft">The drawer is empty.</p>}
          <ul className="space-y-4">
            {rows.map(({ line, product, unit }) => (
              <li key={line.id} className="flex gap-3 border-b border-stone pb-4">
                <Textile swatch={product?.swatch ?? "oat"} className="h-20 w-16 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="truncate">{product?.name ?? "Bespoke cover"}</p>
                  <p className="text-xs text-ink-soft">
                    {line.bespoke
                      ? `${line.bespoke.l} × ${line.bespoke.w} × ${line.bespoke.d} cm`
                      : line.depthCm
                        ? `${line.depthCm} cm depth`
                        : line.loft
                          ? `${line.loft} loft`
                          : product?.tier}
                  </p>
                  <p className="tabular text-sm">{formatMoney(unit, market)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button type="button" className="h-9 w-9 border border-stone" onClick={() => setQty(line.id, line.qty - 1)} aria-label="Decrease quantity">
                      −
                    </button>
                    <span className="tabular w-6 text-center text-sm">{line.qty}</span>
                    <button type="button" className="h-9 w-9 border border-stone" onClick={() => setQty(line.id, line.qty + 1)} aria-label="Increase quantity">
                      +
                    </button>
                    <button type="button" className="ml-auto text-xs tracking-wide text-bronze-muted uppercase" onClick={() => remove(line.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <footer className="border-t border-stone px-5 py-4">
          <div className="mb-3 flex justify-between text-sm">
            <span>Goods · {markets[market].currency}</span>
            <span className="tabular">{formatMoney(goods, market)}</span>
          </div>
          <p className="mb-3 text-xs text-ink-soft">Duty and clearance are quoted at checkout from Market Config, not added here.</p>
          <Link
            to="/checkout"
            onClick={() => setOpen(false)}
            className="flex h-12 items-center justify-center bg-bronze text-sm tracking-[0.14em] text-chalk uppercase"
          >
            Review checkout
          </Link>
        </footer>
      </aside>
    </div>
  );
}
