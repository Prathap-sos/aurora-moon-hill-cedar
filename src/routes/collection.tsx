import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { products, type Product, type Ritual, type Tier } from "@/lib/catalog";
import { formatMoney } from "@/lib/market";
import { useStore } from "@/lib/store";
import { Textile } from "@/components/textile";
import { cn } from "@/lib/utils";

type Search = { ritual?: string; tier?: string; feel?: string };

export const Route = createFileRoute("/collection")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    ritual: typeof search.ritual === "string" ? search.ritual : undefined,
    tier: typeof search.tier === "string" ? search.tier : undefined,
    feel: typeof search.feel === "string" ? search.feel : undefined,
  }),
  component: CollectionPage,
});

const feels = ["Crisp Percale", "Buttery Sateen", "Slubby Linen"];
const tiers: Tier[] = ["mattress", "pillow", "cover"];

function CollectionPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const market = useStore((s) => s.market);
  const [refine, setRefine] = useState(false);

  const list = products.filter((p) => {
    if (search.ritual && p.ritual !== search.ritual) return false;
    if (search.tier && p.tier !== search.tier) return false;
    if (search.feel && p.handFeel !== search.feel) return false;
    return true;
  });

  function setFilter(patch: Search) {
    void navigate({ search: { ...search, ...patch } });
  }

  return (
    <div className="mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <aside className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]">
        <Textile
          swatch="clay"
          className="h-72 lg:h-full"
          label={search.ritual ?? "The fabric library"}
        />
      </aside>
      <section className="px-4 py-8 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Collection</p>
            <h1 className="font-display text-4xl font-light">Objects, not SKUs.</h1>
          </div>
          <button type="button" className="h-11 border border-stone px-4 text-sm" onClick={() => setRefine(true)}>
            Refine
          </button>
        </div>
        <p className="mt-2 text-sm text-ink-soft">{list.length} in view · sensorial filters live in the drawer</p>
        <ul className="mt-8 divide-y divide-stone border-y border-stone">
          {list.map((p) => (
            <li key={p.slug}>
              <ProductRow product={p} price={formatMoney(p.prices[market], market)} />
            </li>
          ))}
          {list.length === 0 && <li className="py-10 text-sm text-ink-soft">No cloth matches these filters.</li>}
        </ul>
      </section>

      {refine && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button type="button" className="absolute inset-0 bg-ink/30" aria-label="Close refine" onClick={() => setRefine(false)} />
          <div className="relative h-full w-full max-w-sm overflow-y-auto border-l border-stone bg-surface p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-3xl">Refine</h2>
              <button type="button" onClick={() => setRefine(false)} className="text-sm">Close</button>
            </div>
            <FilterGroup title="Ritual">
              {(["Deep Sleep", "Sensory Calm", "Hotel Atelier"] as Ritual[]).map((r) => (
                <FilterChip key={r} active={search.ritual === r} onClick={() => setFilter({ ritual: search.ritual === r ? undefined : r })}>
                  {r}
                </FilterChip>
              ))}
            </FilterGroup>
            <FilterGroup title="Tier">
              {tiers.map((t) => (
                <FilterChip key={t} active={search.tier === t} onClick={() => setFilter({ tier: search.tier === t ? undefined : t })}>
                  {t}
                </FilterChip>
              ))}
            </FilterGroup>
            <FilterGroup title="Hand-feel">
              {feels.map((f) => (
                <FilterChip key={f} active={search.feel === f} onClick={() => setFilter({ feel: search.feel === f ? undefined : f })}>
                  {f}
                </FilterChip>
              ))}
            </FilterGroup>
            <button
              type="button"
              className="mt-8 text-sm tracking-wide text-bronze uppercase"
              onClick={() => {
                void navigate({ search: {} });
                setRefine(false);
              }}
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ProductRow({ product, price }: { product: Product; price: string }) {
  return (
    <Link to="/product/$slug" params={{ slug: product.slug }} className="grid grid-cols-[88px_1fr_auto] items-center gap-4 py-4">
      <Textile swatch={product.swatch} className="h-20 w-20" />
      <div>
        <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">{product.handFeel}</p>
        <p className="font-display text-2xl">{product.name}</p>
        <p className="text-sm text-ink-soft">{product.blurb}</p>
      </div>
      <p className="tabular text-sm">{price}</p>
    </Link>
  );
}

function FilterGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <p className="text-[11px] tracking-[0.16em] text-ink-soft uppercase">{title}</p>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function FilterChip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("h-10 border px-3 text-sm", active ? "border-bronze bg-bronze text-chalk" : "border-stone")}
    >
      {children}
    </button>
  );
}
