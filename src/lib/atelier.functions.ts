import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export type AtelierOrder = {
  id: string;
  at: string;
  email: string;
  market: string;
  mode: string;
  total: number;
  configVersion: string;
  gateway: string;
  status: "Weaving" | "Core Tailoring" | "Quality Inspection" | "White-Glove Scheduled" | "Delivered";
  lines: { name: string; qty: number; spec: string }[];
};

export type StockRow = {
  sku: string;
  name: string;
  dims: string;
  onHand: number;
  reorder: number;
  location: string;
};

const stock: StockRow[] = [
  { sku: "HYB-Q", name: "Atelier Hybrid", dims: "198 × 152 × 28 cm", onHand: 14, reorder: 6, location: "Bengaluru" },
  { sku: "LAT-K", name: "Deep Sleep Latex", dims: "203 × 183 × 25 cm", onHand: 4, reorder: 5, location: "Bengaluru" },
  { sku: "PLU-Q", name: "Plush Cloud", dims: "198 × 152 × 30 cm", onHand: 9, reorder: 4, location: "Pune" },
  { sku: "PIL-ML", name: "Mulberry Loft", dims: "High loft", onHand: 42, reorder: 12, location: "Bengaluru" },
  { sku: "COV-ST", name: "Stone Linen Cover", dims: "Pocket 32 cm", onHand: 2, reorder: 8, location: "Pune" },
];

const orders: AtelierOrder[] = [
  {
    id: "NV-1042",
    at: "2026-12-08T09:12:00.000Z",
    email: "ananya@example.com",
    market: "IN",
    mode: "ddp",
    total: 98800,
    configVersion: "seed",
    gateway: "Razorpay",
    status: "Core Tailoring",
    lines: [{ name: "Atelier Hybrid", qty: 1, spec: "Queen · 28 cm" }],
  },
];

const stages = ["Weaving", "Core Tailoring", "Quality Inspection", "White-Glove Scheduled", "Delivered"] as const;

export const getAtelier = createServerFn({ method: "GET" }).handler(async () => ({
  stock: stock.map((s) => ({ ...s })),
  orders: orders.map((o) => ({ ...o, lines: o.lines.map((l) => ({ ...l })) })),
}));

const orderInput = z.object({
  email: z.string().email(),
  market: z.string(),
  mode: z.string(),
  total: z.number(),
  configVersion: z.string(),
  gateway: z.string(),
  lines: z.array(z.object({ name: z.string(), qty: z.number(), spec: z.string() })).min(1),
});

export const submitOrder = createServerFn({ method: "POST" })
  .validator(orderInput)
  .handler(async ({ data }) => {
    const id = `NV-${1000 + orders.length + 1}`;
    const order: AtelierOrder = {
      id,
      at: new Date().toISOString(),
      email: data.email,
      market: data.market,
      mode: data.mode,
      total: data.total,
      configVersion: data.configVersion,
      gateway: data.gateway,
      status: "Weaving",
      lines: data.lines,
    };
    orders.unshift(order);
    for (const line of data.lines) {
      const row = stock.find((s) => s.name === line.name);
      if (row) row.onHand = Math.max(0, row.onHand - line.qty);
    }
    return order;
  });

export const adjustStock = createServerFn({ method: "POST" })
  .validator(z.object({ sku: z.string(), delta: z.number().int() }))
  .handler(async ({ data }) => {
    const row = stock.find((s) => s.sku === data.sku);
    if (!row) throw new Error("Unknown SKU");
    row.onHand = Math.max(0, row.onHand + data.delta);
    return { ...row };
  });

export const advanceOrder = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    const order = orders.find((o) => o.id === data.id);
    if (!order) throw new Error("Unknown order");
    const i = stages.indexOf(order.status);
    if (i < stages.length - 1) order.status = stages[i + 1];
    return { ...order };
  });

export type CmsPage = {
  id: string;
  label: string;
  path: string;
  headline: string;
  body: string;
  cta: string;
  status: "draft" | "published";
};

const pages: CmsPage[] = [
  { id: "PG-01", label: "Home", path: "/", headline: "Sleep, curated. Not supplied.", body: "Mattresses, pillows, and covers cut for three markets.", cta: "Explore the collection", status: "published" },
  { id: "PG-03", label: "Collection", path: "/collection", headline: "The library", body: "Hand-feel, firmness, and size, filtered without a countdown.", cta: "Refine", status: "published" },
  { id: "PG-05", label: "Finder", path: "/finder", headline: "Find your foundation", body: "Posture, firmness, climate. No ratings.", cta: "Add to bag", status: "published" },
  { id: "PG-17", label: "Journal", path: "/journal", headline: "The Journal", body: "Sleep science and cloth, set in a quiet column.", cta: "Read", status: "draft" },
];

export const listPages = createServerFn({ method: "GET" }).handler(async () => pages.map((p) => ({ ...p })));

export const savePage = createServerFn({ method: "POST" })
  .validator(
    z.object({
      id: z.string(),
      headline: z.string().min(1),
      body: z.string(),
      cta: z.string().min(1),
      status: z.enum(["draft", "published"]),
    }),
  )
  .handler(async ({ data }) => {
    const page = pages.find((p) => p.id === data.id);
    if (!page) throw new Error("Unknown page");
    page.headline = data.headline;
    page.body = data.body;
    page.cta = data.cta;
    page.status = data.status;
    return { ...page };
  });

