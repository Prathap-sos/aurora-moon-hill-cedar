import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/trial")({ component: TrialPage });

const steps = ["Select item", "Slot", "Confirm"] as const;

function TrialPage() {
  const [step, setStep] = useState(0);
  const [item, setItem] = useState("Atelier Hybrid");
  const [slot, setSlot] = useState("Saturday morning");
  const [done, setDone] = useState(false);

  return (
    <div className="rise mx-auto max-w-xl px-4 py-12">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Care</p>
      <h1 className="font-display text-5xl font-light">Trial & white-glove</h1>
      <div className="mt-6 flex gap-2 text-xs uppercase tracking-wide">
        {steps.map((s, i) => (
          <span key={s} className={i === step ? "bg-ink px-3 py-2 text-chalk" : "border border-stone px-3 py-2"}>{i + 1} {s}</span>
        ))}
      </div>
      {!done && step === 0 && (
        <fieldset className="mt-8 space-y-2 text-sm">
          {["Atelier Hybrid", "Mulberry Loft", "Stone Linen"].map((n) => (
            <label key={n} className="flex items-center gap-2 border border-stone bg-surface px-3 py-3">
              <input type="radio" name="item" checked={item === n} onChange={() => setItem(n)} />
              {n}
            </label>
          ))}
          <button type="button" className="mt-4 h-12 w-full bg-bronze text-chalk" onClick={() => setStep(1)}>Continue</button>
        </fieldset>
      )}
      {!done && step === 1 && (
        <div className="mt-8 grid gap-2">
          {["Thursday evening", "Saturday morning", "Monday white-glove"].map((s) => (
            <button key={s} type="button" className={slot === s ? "border border-ink bg-surface px-4 py-4 text-left" : "border border-stone px-4 py-4 text-left"} onClick={() => setSlot(s)}>{s}</button>
          ))}
          <button type="button" className="mt-4 h-12 bg-bronze text-chalk" onClick={() => setStep(2)}>Continue</button>
        </div>
      )}
      {!done && step === 2 && (
        <div className="mt-8 border border-stone bg-surface p-5 text-sm">
          <p>{item}</p>
          <p className="mt-1 text-ink-soft">{slot}. Mattress trials stay 100 nights in India; stained pieces are excluded.</p>
          <button type="button" className="mt-4 h-12 w-full bg-bronze text-chalk" onClick={() => setDone(true)}>Confirm</button>
        </div>
      )}
      {done && (
        <p className="mt-8 text-sm">Request held. <Link to="/orders" className="text-bronze">Return to orders</Link></p>
      )}
    </div>
  );
}
