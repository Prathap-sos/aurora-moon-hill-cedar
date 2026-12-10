import { createFileRoute, Link } from "@tanstack/react-router";
import { journal } from "@/lib/catalog";

export const Route = createFileRoute("/journal")({ component: JournalPage });

function JournalPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">The Journal</p>
      <h1 className="font-display mt-2 text-5xl font-light">Notes from the cloth.</h1>
      <ul className="mt-10 divide-y divide-stone border-y border-stone">
        {journal.map((entry) => (
          <li key={entry.slug} className="py-8">
            <p className="text-[11px] tracking-[0.16em] text-bronze-muted uppercase">{entry.kicker}</p>
            <h2 className="font-display mt-2 text-3xl font-light">{entry.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">{entry.body}</p>
          </li>
        ))}
      </ul>
      <Link to="/system" className="mt-8 inline-block text-sm tracking-wide text-bronze uppercase">
        Read the configuration
      </Link>
    </div>
  );
}
