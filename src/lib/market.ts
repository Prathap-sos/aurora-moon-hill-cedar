export type MarketId = "IN" | "US" | "EU";
export type Unit = "cm" | "in";

export const MARKET_CONFIG = {
  version: "2026.07.1",
  effectiveFrom: "2026-07-01T00:00:00Z",
  cacheTtlSeconds: 300,
} as const;

export type Market = {
  id: MarketId;
  label: string;
  currency: "INR" | "USD" | "EUR";
  locale: string;
  gateway: string;
  methods: string;
  origin: boolean;
  trialMattress: number;
  trialSoft: number;
  reversePickup: boolean;
  whiteGlove: boolean;
  dutyLabel: string;
  /** Configured illustrative duty. India GST has no numeric default. */
  dutyRate: number | null;
  clearance: number;
  deMinimis: number | null;
  priceNote: string;
};

export const markets: Record<MarketId, Market> = {
  IN: {
    id: "IN",
    label: "India",
    currency: "INR",
    locale: "en-IN",
    gateway: "Razorpay",
    methods: "UPI · Cards · NetBanking",
    origin: true,
    trialMattress: 120,
    trialSoft: 30,
    reversePickup: true,
    whiteGlove: true,
    dutyLabel: "Domestic · GST-inclusive price book",
    dutyRate: null,
    clearance: 0,
    deMinimis: null,
    priceNote:
      "HSN 9404 / 6302. Public sources conflict (12% vs 18%). No numeric GST is stored until written advisor sign-off.",
  },
  US: {
    id: "US",
    label: "United States",
    currency: "USD",
    locale: "en-US",
    gateway: "Stripe",
    methods: "Cards · Apple Pay",
    origin: false,
    trialMattress: 100,
    trialSoft: 30,
    reversePickup: false,
    whiteGlove: true,
    dutyLabel: "HTSUS 9404 · configured material duty",
    dutyRate: 0.08,
    clearance: 12,
    deMinimis: 800,
    priceNote:
      "Material duty band 4.4–12.8% plus $4–$25 formal-entry fee after the $800 de minimis. Additional tariff is a monthly config, not code.",
  },
  EU: {
    id: "EU",
    label: "European Union",
    currency: "EUR",
    locale: "de-DE",
    gateway: "Stripe",
    methods: "Cards · Apple Pay",
    origin: false,
    trialMattress: 100,
    trialSoft: 30,
    reversePickup: false,
    whiteGlove: false,
    dutyLabel: "TARIC 9404 · 3.7% third-country duty",
    dutyRate: 0.037,
    clearance: 0,
    deMinimis: null,
    priceNote: "3.7% conventional duty plus destination VAT, calculated as landed DDP in EUR.",
  },
};

export function formatMoney(amount: number, market: MarketId) {
  const m = markets[market];
  return new Intl.NumberFormat(m.locale, {
    style: "currency",
    currency: m.currency,
    maximumFractionDigits: m.currency === "INR" ? 0 : 0,
  }).format(amount);
}

export function formatDim(cm: number, unit: Unit) {
  if (unit === "cm") return `${cm} cm`;
  const inches = cm / 2.54;
  return `${inches.toFixed(1)} in`;
}

export type RiskMode = "ddp" | "deposit" | "ddu";

export function landedQuote(input: {
  market: MarketId;
  goods: number;
  hasMattress: boolean;
  modeOverride?: RiskMode;
}) {
  const m = markets[input.market];
  const duty = m.dutyRate == null ? 0 : Math.round(input.goods * m.dutyRate);
  const clearance = input.market === "IN" ? 0 : input.hasMattress || input.goods > 0 ? m.clearance : 0;
  const over =
    m.deMinimis != null && input.hasMattress && input.goods > m.deMinimis;
  let mode: RiskMode = "ddp";
  if (over) mode = input.modeOverride ?? "deposit";
  const deposit = mode === "deposit" ? duty + clearance : 0;
  const collectedNow =
    mode === "ddu" ? input.goods : input.goods + (mode === "ddp" ? duty + clearance : deposit);
  return {
    goods: input.goods,
    duty,
    clearance,
    mode,
    over,
    deposit,
    collectedNow,
    configVersion: MARKET_CONFIG.version,
  };
}
