import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/trade")({ component: TradePage });

type Room = { name: string; size: string; textile: string; qty: number };

function TradePage() {
  const [rooms, setRooms] = useState<Room[]>([{ name: "Suite 12", size: "200 × 180 cm", textile: "Atelier Hybrid", qty: 8 }]);
  const [sent, setSent] = useState(false);
  return (
    <div className="rise mx-auto max-w-4xl px-4 py-12">
      <p className="text-[11px] tracking-[0.18em] text-bronze-muted uppercase">Hospitality</p>
      <h1 className="font-display text-5xl font-light">Trade atelier</h1>
      <div className="mt-8 overflow-x-auto border border-stone">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface text-[11px] tracking-wide uppercase text-ink-soft">
            <tr><th className="p-3">Room</th><th className="p-3">Size</th><th className="p-3">Foundation</th><th className="p-3">Qty</th></tr>
          </thead>
          <tbody>
            {rooms.map((r, i) => (
              <tr key={i} className="border-t border-stone">
                <td className="p-3"><input className="w-full bg-transparent" value={r.name} onChange={(e) => setRooms(rooms.map((x, j) => j === i ? { ...x, name: e.target.value } : x))} /></td>
                <td className="p-3"><input className="w-full bg-transparent" value={r.size} onChange={(e) => setRooms(rooms.map((x, j) => j === i ? { ...x, size: e.target.value } : x))} /></td>
                <td className="p-3"><input className="w-full bg-transparent" value={r.textile} onChange={(e) => setRooms(rooms.map((x, j) => j === i ? { ...x, textile: e.target.value } : x))} /></td>
                <td className="p-3"><input className="w-16 bg-transparent tabular" type="number" value={r.qty} onChange={(e) => setRooms(rooms.map((x, j) => j === i ? { ...x, qty: Number(e.target.value) } : x))} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-4 flex gap-3">
        <button type="button" className="h-11 border border-stone px-4" onClick={() => setRooms([...rooms, { name: "New room", size: "198 × 152 cm", textile: "Stone Linen", qty: 1 }])}>Add room</button>
        <button type="button" className="h-11 bg-bronze px-4 text-chalk" onClick={() => setSent(true)}>Send inquiry</button>
      </div>
      {sent && <p className="mt-4 text-sm text-ink-soft">Inquiry queued for the CRM desk. {rooms.reduce((n, r) => n + r.qty, 0)} pieces specified.</p>}
    </div>
  );
}
