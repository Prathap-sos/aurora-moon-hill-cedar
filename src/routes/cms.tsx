import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { listPages, savePage, type CmsPage } from "@/lib/atelier.functions";

export const Route = createFileRoute("/cms")({ component: CmsPageView });

function CmsPageView() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [id, setId] = useState("PG-01");
  const [note, setNote] = useState("");
  const current = pages.find((p) => p.id === id) ?? pages[0];

  useEffect(() => {
    void listPages().then((rows) => {
      setPages(rows);
      if (rows[0]) setId(rows[0].id);
    });
  }, []);

  function patch(partial: Partial<CmsPage>) {
    if (!current) return;
    setPages(pages.map((p) => (p.id === current.id ? { ...p, ...partial } : p)));
  }

  return (
    <div className="rise mx-auto max-w-6xl px-4 py-10">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">PG-14 · Content studio</p>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-light">Pages</h1>
        <Link to="/admin" search={{ tab: "overview" }} className="text-sm text-bronze">Back to atelier</Link>
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-[220px_1fr_280px]">
        <ul className="border border-stone bg-surface text-sm">
          {pages.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => { setId(p.id); setNote(""); }}
                className={p.id === current?.id ? "flex w-full items-center justify-between bg-chalk px-3 py-3 text-left" : "flex w-full items-center justify-between px-3 py-3 text-left"}
              >
                <span>{p.id} {p.label}</span>
                <span className={p.status === "published" ? "size-2 rounded-full bg-bronze" : "size-2 rounded-full bg-stone-deep"} />
              </button>
            </li>
          ))}
        </ul>
        {current && (
          <form
            className="space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              void savePage({
                data: { id: current.id, headline: current.headline, body: current.body, cta: current.cta, status: current.status },
              }).then(() => setNote("Saved on the atelier."));
            }}
          >
            <label className="block text-xs tracking-wide text-ink-soft uppercase">Headline
              <input value={current.headline} onChange={(e) => patch({ headline: e.target.value })} className="mt-1 h-12 w-full border border-stone bg-surface px-3 text-base normal-case" />
            </label>
            <label className="block text-xs tracking-wide text-ink-soft uppercase">Body
              <textarea value={current.body} onChange={(e) => patch({ body: e.target.value })} rows={5} className="mt-1 w-full border border-stone bg-surface px-3 py-2 text-sm normal-case" />
            </label>
            <label className="block text-xs tracking-wide text-ink-soft uppercase">Call to action
              <input value={current.cta} onChange={(e) => patch({ cta: e.target.value })} className="mt-1 h-12 w-full border border-stone bg-surface px-3 text-sm normal-case" />
            </label>
            <div className="flex gap-2">
              <button type="button" className={current.status === "draft" ? "h-11 border border-ink px-4 text-sm" : "h-11 border border-stone px-4 text-sm"} onClick={() => patch({ status: "draft" })}>Draft</button>
              <button type="button" className={current.status === "published" ? "h-11 border border-ink px-4 text-sm" : "h-11 border border-stone px-4 text-sm"} onClick={() => patch({ status: "published" })}>Published</button>
              <button type="submit" className="h-11 bg-bronze px-4 text-sm text-chalk">Save</button>
            </div>
            {note && <p className="text-sm text-bronze">{note}</p>}
          </form>
        )}
        {current && (
          <aside className="border border-stone bg-chalk p-5">
            <p className="text-[11px] tracking-wide text-bronze-muted uppercase">Preview · {current.path}</p>
            <p className="font-display mt-4 text-3xl font-light leading-tight">{current.headline}</p>
            <p className="mt-3 text-sm text-ink-soft">{current.body}</p>
            <span className="mt-6 inline-flex h-11 items-center bg-bronze px-4 text-sm text-chalk">{current.cta}</span>
            <p className="mt-4 text-xs tracking-wide text-ink-soft uppercase">{current.status}</p>
          </aside>
        )}
      </div>
    </div>
  );
}
