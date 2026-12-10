import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/lib/catalog";
import { formatMoney } from "@/lib/market";
import { useStore } from "@/lib/store";
import { useCtaClass } from "@/components/shell";
import { Textile } from "@/components/textile";
import { useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const market = useStore((s) => s.market);
  const cta = useCtaClass();
  const [reveal, setReveal] = useState(false);
  const sunday = products.find((p) => p.slug === "sunday-percale")!;
  const sets = [
    products.find((p) => p.slug === "atelier-hybrid")!,
    products.find((p) => p.slug === "mulberry-loft")!,
    products.find((p) => p.slug === "stone-linen")!,
  ];

  return (
    <div>
      <section className="mx-auto grid max-w-6xl lg:grid-cols-2">
        <Textile swatch="oat" label="Macro weave · preloaded" className="min-h-[420px] lg:min-h-[640px]" />
        <div className="relative min-h-[420px] border-t border-stone lg:border-t-0 lg:border-l">
          <Textile swatch="stone" sheen label="Hand on cloth · deferred on slow links" className="absolute inset-0" />
          <div className="relative flex h-full flex-col justify-end p-8 lg:p-12">
            <p className="text-[11px] tracking-[0.22em] text-ink/80 uppercase">The unboxing</p>
            <h1 className="font-display mt-3 max-w-md text-5xl leading-[1.05] font-light md:text-6xl">
              Sleep, curated. Not supplied.
            </h1>
            <p className="mt-4 max-w-sm text-sm text-ink-soft">
              Mattresses, pillows, and covers cut for three markets. The price book changes. The cloth does not.
            </p>
            <Link
              to="/collection"
              className="mt-8 inline-flex h-12 w-fit items-center border border-ink/30 bg-chalk/70 px-6 text-sm tracking-[0.16em] uppercase backdrop-blur-sm"
            >
              Explore the collection
            </Link>
            <Link to="/finder" className="mt-3 text-sm tracking-wide text-bronze uppercase">
              Take the sleep finder
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-stone">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-10 gap-y-3 px-4 py-4 text-[11px] tracking-[0.16em] text-ink-soft uppercase">
          <span>OEKO-TEX ready</span>
          <span>Origin India</span>
          <span>IN · US · EU price books</span>
          <span>WCAG AA bronze on chalk</span>
          <span>LCP target 2.5s</span>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-light">Curated sets</h2>
          <p className="max-w-xs text-sm text-ink-soft">Three objects, one bed. Bundle pricing is applied in the drawer as a completeness cue, not a countdown.</p>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {sets.map((p) => (
            <Link key={p.slug} to="/product/$slug" params={{ slug: p.slug }} className="group block">
              <Textile swatch={p.swatch} className="aspect-[4/5]" label={p.tier} />
              <div className="mt-3 flex items-baseline justify-between gap-3">
                <div>
                  <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">{p.ritual}</p>
                  <p className="font-display text-2xl">{p.name}</p>
                </div>
                <p className="tabular text-sm">{formatMoney(p.prices[market], market)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section
        className="border-t border-stone"
        onMouseEnter={() => setReveal(true)}
        onMouseLeave={() => setReveal(false)}
        onFocus={() => setReveal(true)}
        onBlur={() => setReveal(false)}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">The Sunday Reset</p>
            <h2 className="font-display mt-2 text-4xl font-light">Crisp percale, regional price on hover.</h2>
            <p className="mt-3 max-w-md text-sm text-ink-soft">{sunday.blurb}</p>
            <p className="tabular mt-4 text-lg" aria-live="polite">
              {reveal ? formatMoney(sunday.prices[market], market) : "Hover to reveal the price book"}
            </p>
            <Link to="/product/$slug" params={{ slug: sunday.slug }} className={`mt-6 inline-flex h-12 items-center px-6 text-sm tracking-[0.14em] uppercase ${cta}`}>
              Configure
            </Link>
          </div>
          <Textile swatch="ivory" className="min-h-72" label="Sunday Percale" />
        </div>
      </section>
    </div>
  );
}
