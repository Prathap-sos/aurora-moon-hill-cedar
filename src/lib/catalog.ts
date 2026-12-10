import type { MarketId } from "./market";

export type Tier = "mattress" | "pillow" | "cover";
export type Ritual = "Deep Sleep" | "Sensory Calm" | "Hotel Atelier";
export type Loft = "Low" | "Medium" | "High";
export type Position = "Side" | "Back" | "Stomach";
export type Firmness = "Plush" | "Med-Firm" | "Firm";

export type Product = {
  slug: string;
  name: string;
  tier: Tier;
  ritual: Ritual;
  blurb: string;
  handFeel: string;
  weight: string;
  firmness?: Firmness;
  core?: string;
  depthCm?: number;
  fill?: string;
  loft?: Loft;
  positions?: Position[];
  pocketDepthCm?: number;
  /** 0 warming → 100 cooling */
  cooling: number;
  /** 0 firm → 100 soft */
  softness: number;
  composition: string;
  care: string;
  hsn: string;
  originMarket: "IN";
  prices: Record<MarketId, number>;
  swatch: "oat" | "ivory" | "stone" | "clay" | "ink";
};

export const LOFT_FOR_POSITION: Record<Position, Loft> = {
  Side: "High",
  Back: "Medium",
  Stomach: "Low",
};

export const products: Product[] = [
  {
    slug: "atelier-hybrid",
    name: "Atelier Hybrid",
    tier: "mattress",
    ritual: "Hotel Atelier",
    blurb: "Pocket-spring core with a latex crown. The house foundation.",
    handFeel: "Buttery Sateen",
    weight: "Substantial",
    firmness: "Med-Firm",
    core: "Hybrid",
    depthCm: 28,
    cooling: 62,
    softness: 48,
    composition: "Natural latex · pocket springs · organic cotton ticking",
    care: "Rotate seasonally. No machine wash. Spot-clean the ticking.",
    hsn: "9404",
    originMarket: "IN",
    prices: { IN: 89900, US: 1890, EU: 1740 },
    swatch: "oat",
  },
  {
    slug: "deep-sleep-latex",
    name: "Deep Sleep Latex",
    tier: "mattress",
    ritual: "Deep Sleep",
    blurb: "A quiet, dense latex core for sleepers who want less motion.",
    handFeel: "Slubby Linen",
    weight: "Substantial",
    firmness: "Firm",
    core: "Latex",
    depthCm: 25,
    cooling: 54,
    softness: 32,
    composition: "100% natural latex · long-staple cotton cover",
    care: "Air monthly. Keep off direct sun. Professional clean only.",
    hsn: "9404",
    originMarket: "IN",
    prices: { IN: 112000, US: 2290, EU: 2140 },
    swatch: "clay",
  },
  {
    slug: "plush-cloud",
    name: "Plush Cloud",
    tier: "mattress",
    ritual: "Sensory Calm",
    blurb: "A softer crown over a supportive core. For pressure-sensitive nights.",
    handFeel: "Buttery Sateen",
    weight: "All-Season",
    firmness: "Plush",
    core: "Hybrid",
    depthCm: 30,
    cooling: 40,
    softness: 74,
    composition: "Latex comfort layer · pocket spring · sateen ticking",
    care: "Rotate head to foot each season.",
    hsn: "9404",
    originMarket: "IN",
    prices: { IN: 96400, US: 2040, EU: 1890 },
    swatch: "ivory",
  },
  {
    slug: "mulberry-loft",
    name: "Mulberry Loft",
    tier: "pillow",
    ritual: "Sensory Calm",
    blurb: "Long-strand mulberry silk that holds a high side-sleeper loft.",
    handFeel: "Buttery Sateen",
    weight: "Featherlight",
    fill: "Mulberry Silk",
    loft: "High",
    positions: ["Side"],
    cooling: 70,
    softness: 66,
    composition: "100% organic mulberry silk shell and fill",
    care: "Cool hand wash or specialist silk clean. Dry flat, out of sun.",
    hsn: "9404",
    originMarket: "IN",
    prices: { IN: 8900, US: 180, EU: 165 },
    swatch: "ivory",
  },
  {
    slug: "calm-buckwheat",
    name: "Calm Buckwheat",
    tier: "pillow",
    ritual: "Deep Sleep",
    blurb: "A moldable hull fill. Stays cool and low for stomach sleepers.",
    handFeel: "Crisp Percale",
    weight: "Substantial",
    fill: "Buckwheat",
    loft: "Low",
    positions: ["Stomach", "Back"],
    cooling: 82,
    softness: 28,
    composition: "Organic cotton percale · buckwheat hull",
    care: "Remove hulls. Wash the shell cold. Sun the hulls occasionally.",
    hsn: "9404",
    originMarket: "IN",
    prices: { IN: 4200, US: 95, EU: 89 },
    swatch: "stone",
  },
  {
    slug: "medium-down-alt",
    name: "Medium Down Alt",
    tier: "pillow",
    ritual: "Hotel Atelier",
    blurb: "Hotel loft without down. The back-sleeper default.",
    handFeel: "Crisp Percale",
    weight: "All-Season",
    fill: "Down Alt",
    loft: "Medium",
    positions: ["Back", "Side"],
    cooling: 58,
    softness: 60,
    composition: "Long-staple cotton · recycled down alternative",
    care: "Machine wash cold, low dry. Fluff while damp.",
    hsn: "9404",
    originMarket: "IN",
    prices: { IN: 5400, US: 120, EU: 110 },
    swatch: "oat",
  },
  {
    slug: "sunday-percale",
    name: "Sunday Percale",
    tier: "cover",
    ritual: "Hotel Atelier",
    blurb: "Crisp, cool, and quiet. The unbleached house percale.",
    handFeel: "Crisp Percale",
    weight: "Featherlight",
    pocketDepthCm: 40,
    cooling: 86,
    softness: 42,
    composition: "100% long-staple cotton percale",
    care: "Wash cold with similar fibres. Line dry when you can.",
    hsn: "6302",
    originMarket: "IN",
    prices: { IN: 6400, US: 140, EU: 129 },
    swatch: "ivory",
  },
  {
    slug: "stone-linen",
    name: "Stonewashed Linen",
    tier: "cover",
    ritual: "Sensory Calm",
    blurb: "Slubby, already-lived-in linen. Gains character, not stiffness.",
    handFeel: "Slubby Linen",
    weight: "All-Season",
    pocketDepthCm: 36,
    cooling: 74,
    softness: 55,
    composition: "100% European flax, stonewashed",
    care: "Wash cool. Expect softening. Iron only if you miss the crease.",
    hsn: "6302",
    originMarket: "IN",
    prices: { IN: 8200, US: 175, EU: 162 },
    swatch: "stone",
  },
  {
    slug: "winter-sateen",
    name: "Winter Sateen",
    tier: "cover",
    ritual: "Deep Sleep",
    blurb: "A denser sateen for colder rooms. Buttery, not shiny.",
    handFeel: "Buttery Sateen",
    weight: "Substantial",
    pocketDepthCm: 42,
    cooling: 28,
    softness: 78,
    composition: "Long-staple cotton sateen",
    care: "Wash inside out, cold. Skip fabric softener.",
    hsn: "6302",
    originMarket: "IN",
    prices: { IN: 7600, US: 160, EU: 148 },
    swatch: "clay",
  },
];

export const rituals: Ritual[] = ["Deep Sleep", "Sensory Calm", "Hotel Atelier"];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function priceFor(
  product: Product,
  market: MarketId,
  depthCm?: number,
) {
  let price = product.prices[market];
  if (product.tier === "mattress" && product.depthCm && depthCm && depthCm > product.depthCm) {
    const steps = (depthCm - product.depthCm) / 5;
    price = Math.round(price * (1 + steps * 0.06));
  }
  return price;
}

export const BESPOKE_PARENT = "sunday-percale";

export const BESPOKE_BOUNDS = {
  l: [160, 220] as const,
  w: [80, 200] as const,
  d: [15, 45] as const,
};

export function bespokeQuote(l: number, w: number, d: number, market: MarketId) {
  const parent = getProduct(BESPOKE_PARENT)!;
  const area = (l * w) / 10000;
  const rate = { IN: 2800, US: 62, EU: 58 }[market];
  const yieldPrice = Math.round(parent.prices[market] * 0.35 + area * rate + d * (market === "IN" ? 40 : 1.1));
  const errors: string[] = [];
  if (l < BESPOKE_BOUNDS.l[0] || l > BESPOKE_BOUNDS.l[1]) errors.push("Length is outside the loom.");
  if (w < BESPOKE_BOUNDS.w[0] || w > BESPOKE_BOUNDS.w[1]) errors.push("Width is outside the loom.");
  if (d < BESPOKE_BOUNDS.d[0] || d > BESPOKE_BOUNDS.d[1]) errors.push("Depth is outside manufacturing bounds.");
  return {
    price: yieldPrice,
    errors,
    parent,
    area,
  };
}

export const journal = [
  {
    slug: "unbleached",
    title: "Why the canvas is half-white",
    kicker: "Material",
    body: "Stark white reads as bleach. Matters keeps the page at warm chalk so cotton, silk, and linen can carry the contrast. The photograph is the product; the interface stays out of its light.",
  },
  {
    slug: "position-before-loft",
    title: "People know how they sleep",
    kicker: "Fit",
    body: "Almost no one shops for centimetres of loft. They know if they sleep on a side, a back, or a stomach. The configurator starts there and only then names a loft — with a manual override when the body disagrees with the rule.",
  },
  {
    slug: "landed-cost",
    title: "Duty is a configuration, not a surprise",
    kicker: "Trade",
    body: "Each SKU carries its origin and a tax profile. India prices stay GST-inclusive with no numeric rate until a tax advisor signs it. US and EU checkouts quote configured duty, and mattresses over the de minimis can take a deposit or fall back to DDU.",
  },
];
