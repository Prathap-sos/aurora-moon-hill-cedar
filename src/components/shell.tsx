import { Link, useNavigate } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useMemo, useState } from "react";
import { products, rituals } from "@/lib/catalog";
import { markets, type MarketId } from "@/lib/market";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { CartDrawer } from "./cart-drawer";

export function Shell({ children }: { children: React.ReactNode }) {
  const market = useStore((s) => s.market);
  const setMarket = useStore((s) => s.setMarket);
  const unit = useStore((s) => s.unit);
  const setUnit = useStore((s) => s.setUnit);
  const cart = useStore((s) => s.cart);
  const setCartOpen = useStore((s) => s.setCartOpen);
  const cta = useStore((s) => s.cta);
  const setCta = useStore((s) => s.setCta);
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");
  const [ritualOpen, setRitualOpen] = useState(false);
  const navigate = useNavigate();
  const count = cart.reduce((n, l) => n + l.qty, 0);
  const user = useStore((s) => s.user);

  const hits = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return products.slice(0, 5);
    return products.filter((p) =>
      [p.name, p.tier, p.ritual, p.handFeel, p.fill, p.blurb].join(" ").toLowerCase().includes(query),
    );
  }, [q]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-stone bg-chalk/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-1 px-3 sm:gap-3 sm:px-4">
          <button type="button" className="p-2 lg:hidden" aria-label="Open menu" onClick={() => setMenu(true)}>
            <Menu className="size-5" />
          </button>
          <Link to="/" className="font-display text-lg tracking-wide sm:text-xl">
            MATTERS
          </Link>
          <nav className="ml-6 hidden items-center gap-5 text-sm lg:flex">
            <div
              className="relative"
              onMouseEnter={() => setRitualOpen(true)}
              onMouseLeave={() => setRitualOpen(false)}
            >
              <button
                type="button"
                className="py-4 tracking-wide"
                aria-expanded={ritualOpen}
                onClick={() => setRitualOpen((v) => !v)}
              >
                Shop by Ritual
              </button>
              {ritualOpen && (
                <div className="absolute top-full left-0 w-64 border border-stone bg-surface p-3 shadow-none">
                  {rituals.map((r) => (
                    <Link
                      key={r}
                      to="/collection"
                      search={{ ritual: r }}
                      className="block px-2 py-2 hover:bg-chalk"
                      onClick={() => setRitualOpen(false)}
                    >
                      {r}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link to="/collection" search={{ tier: "mattress" }}>Mattresses</Link>
            <Link to="/collection" search={{ tier: "pillow" }}>Pillows</Link>
            <Link to="/collection" search={{ tier: "cover" }}>Covers</Link>
            <Link to="/bespoke">Bespoke</Link>
            <Link to="/finder">Finder</Link>
            <Link to="/journal">The Journal</Link>
          </nav>
          <div className="ml-auto flex items-center gap-1">
            <select
              id="market"
              value={market}
              onChange={(e) => setMarket(e.target.value as MarketId)}
              className="h-10 w-14 bg-transparent text-sm"
              aria-label={`Market ${markets[market].label}, ${markets[market].currency}`}
            >
              {(Object.keys(markets) as MarketId[]).map((id) => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setUnit(unit === "cm" ? "in" : "cm")}
              className="h-10 px-2 text-sm tabular"
              aria-label="Toggle centimetres and inches"
            >
              {unit}
            </button>
            <button type="button" className="p-2" aria-label="Search" onClick={() => setSearch(true)}>
              <Search className="size-5" />
            </button>
            <Link to={user ? "/account" : "/login"} className="p-2" aria-label="Account">
              <User className="size-5" />
            </Link>
            <button type="button" className="relative p-2" aria-label="Open cart" onClick={() => setCartOpen(true)}>
              <ShoppingBag className="size-5" />
              {count > 0 && (
                <span className="absolute top-0 right-0 grid h-4 min-w-4 place-items-center bg-bronze px-1 text-[10px] text-chalk tabular">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-0 z-50 bg-chalk lg:hidden">
          <div className="flex items-center justify-between px-4 py-4">
            <span className="font-display text-xl">MATTERS</span>
            <button type="button" aria-label="Close menu" onClick={() => setMenu(false)} className="p-2">
              <X />
            </button>
          </div>
          <nav className="flex flex-col px-6 text-2xl font-display">
            {rituals.map((r) => (
              <Link key={r} to="/collection" search={{ ritual: r }} className="border-b border-stone py-4" onClick={() => setMenu(false)}>
                {r}
              </Link>
            ))}
            <Link to="/collection" className="border-b border-stone py-4" onClick={() => setMenu(false)}>All objects</Link>
            <Link to="/bespoke" className="border-b border-stone py-4" onClick={() => setMenu(false)}>Bespoke</Link>
            <Link to="/finder" className="border-b border-stone py-4" onClick={() => setMenu(false)}>Finder</Link>
            <Link to="/journal" className="border-b border-stone py-4" onClick={() => setMenu(false)}>The Journal</Link>
            <Link to="/login" className="border-b border-stone py-4" onClick={() => setMenu(false)}>Account</Link>
            <Link to="/admin" search={{ tab: "overview" }} className="py-4" onClick={() => setMenu(false)}>Atelier</Link>
          </nav>
        </div>
      )}

      {search && (
        <div className="fixed inset-0 z-50 bg-chalk/95">
          <div className="mx-auto max-w-xl px-4 pt-10">
            <div className="flex items-center gap-3 border-b border-ink">
              <Search className="size-5" />
              <input
                autoFocus
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Hand-feel, fill, ritual…"
                className="h-12 w-full bg-transparent text-lg outline-none"
                aria-label="Search the collection"
              />
              <button type="button" aria-label="Close search" onClick={() => setSearch(false)}>
                <X />
              </button>
            </div>
            <ul className="mt-4">
              {hits.map((p) => (
                <li key={p.slug}>
                  <button
                    type="button"
                    className="flex w-full items-baseline justify-between border-b border-stone py-3 text-left"
                    onClick={() => {
                      setSearch(false);
                      void navigate({ to: "/product/$slug", params: { slug: p.slug } });
                    }}
                  >
                    <span>{p.name}</span>
                    <span className="text-xs tracking-wide text-ink-soft uppercase">{p.tier}</span>
                  </button>
                </li>
              ))}
              {hits.length === 0 && <li className="py-6 text-sm text-ink-soft">Nothing in the library matches.</li>}
            </ul>
          </div>
        </div>
      )}

      <CartDrawer />
      <main>{children}</main>
      <footer className="mt-20 border-t border-stone">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl">MATTERS</p>
            <p className="mt-2 max-w-xs text-sm text-ink-soft">
              A curator of sleep objects. Half-white canvas, regional price books, duty decided by configuration.
            </p>
          </div>
          <div className="text-sm">
            <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">House</p>
            <div className="mt-3 flex flex-col gap-2">
              <Link to="/collection">Collection</Link>
              <Link to="/finder">Sleep finder</Link>
              <Link to="/journal">Journal</Link>
              <Link to="/trade">Trade</Link>
              <Link to="/admin" search={{ tab: "overview" }}>Atelier admin</Link>
              <Link to="/cms">Content studio</Link>
              <Link to="/orders">Orders</Link>
            </div>
          </div>
          <div className="text-sm">
            <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">CTA study · Phase 4</p>
            <p className="mt-2 text-ink-soft">Bronze versus ink. Wired as a token, not a redesign.</p>
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setCta("bronze")}
                className={cn("h-10 border px-3", cta === "bronze" ? "border-bronze bg-bronze text-chalk" : "border-stone")}
              >
                Bronze
              </button>
              <button
                type="button"
                onClick={() => setCta("ink")}
                className={cn("h-10 border px-3", cta === "ink" ? "border-ink bg-ink text-chalk" : "border-stone")}
              >
                Ink
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function useCtaClass() {
  const cta = useStore((s) => s.cta);
  return cta === "bronze" ? "bg-bronze text-chalk" : "bg-ink text-chalk";
}
