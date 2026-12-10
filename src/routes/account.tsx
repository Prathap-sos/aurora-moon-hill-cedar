import { createFileRoute, Link } from "@tanstack/react-router";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/account")({ component: AccountPage });

function AccountPage() {
  const user = useStore((s) => s.user);
  const signOut = useStore((s) => s.signOut);
  const order = useStore((s) => s.order);
  const unit = useStore((s) => s.unit);

  if (!user) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16">
        <h1 className="font-display text-5xl font-light">Sanctuary</h1>
        <p className="mt-3 text-sm text-ink-soft">Sign in to see trials, commissions, and the bed you saved.</p>
        <Link to="/login" className="mt-6 inline-flex h-12 items-center bg-bronze px-6 text-sm tracking-[0.14em] text-chalk uppercase">Sign in</Link>
      </div>
    );
  }

  return (
    <div className="rise mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[220px_1fr]">
      <nav className="text-sm">
        <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Sanctuary</p>
        <ul className="mt-4 space-y-2">
          <li>Overview</li>
          <li><Link to="/orders">My orders</Link></li>
          <li><Link to="/trial">Active sleep trials</Link></li>
          <li><Link to="/bespoke">Bespoke commissions</Link></li>
        </ul>
        <button type="button" className="mt-8 text-xs tracking-wide text-ink-soft uppercase" onClick={() => signOut()}>Sign out</button>
      </nav>
      <div>
        <h1 className="font-display text-5xl font-light">Hello, {user.name}.</h1>
        <p className="mt-2 text-sm text-ink-soft">{user.email} · via {user.via}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <article className="border border-stone bg-surface p-5">
            <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">Saved bed</p>
            <p className="font-display mt-2 text-3xl font-light">Queen · 198 × 152</p>
            <p className="mt-1 text-sm text-ink-soft">Shown in {unit}. Change units from the header.</p>
          </article>
          <article className="border border-stone bg-surface p-5">
            <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">Latest reservation</p>
            {order ? (
              <>
                <p className="font-display mt-2 text-3xl font-light">{order.id}</p>
                <p className="mt-1 text-sm text-ink-soft">{order.mode.toUpperCase()} · config {order.configVersion}</p>
              </>
            ) : (
              <p className="mt-3 text-sm text-ink-soft">No reservation yet. <Link to="/collection" className="text-bronze">Browse the library.</Link></p>
            )}
          </article>
        </div>
        <ol className="mt-8 space-y-3 text-sm">
          {["Weaving", "Core tailoring", "Quality inspection", "White-glove"].map((step, i) => (
            <li key={step} className="flex items-center gap-3">
              <span className={i === 0 ? "size-2 rounded-full bg-bronze" : "size-2 rounded-full bg-stone-deep"} />
              {step}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
