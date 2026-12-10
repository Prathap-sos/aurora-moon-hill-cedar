import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Loft } from "./catalog";
import type { MarketId, RiskMode, Unit } from "./market";

export type CartLine = {
  id: string;
  slug: string;
  qty: number;
  depthCm?: number;
  loft?: Loft;
  bespoke?: { l: number; w: number; d: number; price: number };
};

export type PlacedOrder = {
  id: string;
  at: string;
  market: MarketId;
  configVersion: string;
  mode: RiskMode;
  total: number;
  lines: number;
};

type State = {
  market: MarketId;
  unit: Unit;
  cta: "bronze" | "ink";
  cart: CartLine[];
  cartOpen: boolean;
  order: PlacedOrder | null;
  user: { name: string; email: string; via: "email" | "google" } | null;
  setMarket: (m: MarketId) => void;
  setUnit: (u: Unit) => void;
  setCta: (c: "bronze" | "ink") => void;
  setCartOpen: (open: boolean) => void;
  addLine: (line: Omit<CartLine, "id" | "qty"> & { qty?: number }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clearCart: () => void;
  placeOrder: (order: PlacedOrder) => void;
  setUser: (user: State["user"]) => void;
  signOut: () => void;
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      market: "IN",
      unit: "cm",
      cta: "bronze",
      cart: [],
      cartOpen: false,
      order: null,
      user: null,
      setMarket: (market) => set({ market }),
      setUnit: (unit) => set({ unit }),
      setCta: (cta) => set({ cta }),
      setCartOpen: (cartOpen) => set({ cartOpen }),
      addLine: (line) =>
        set((s) => {
          const id = [
            line.slug,
            line.depthCm ?? "",
            line.loft ?? "",
            line.bespoke ? `${line.bespoke.l}x${line.bespoke.w}x${line.bespoke.d}` : "",
          ].join(":");
          const existing = s.cart.find((c) => c.id === id);
          const qty = line.qty ?? 1;
          const cart = existing
            ? s.cart.map((c) => (c.id === id ? { ...c, qty: c.qty + qty } : c))
            : [...s.cart, { ...line, id, qty }];
          return { cart, cartOpen: true };
        }),
      setQty: (id, qty) =>
        set((s) => ({
          cart: qty <= 0 ? s.cart.filter((c) => c.id !== id) : s.cart.map((c) => (c.id === id ? { ...c, qty } : c)),
        })),
      remove: (id) => set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),
      clearCart: () => set({ cart: [] }),
      placeOrder: (order) => set({ order, cart: [], cartOpen: false }),
      setUser: (user) => set({ user }),
      signOut: () => set({ user: null }),
    }),
    {
      name: "matters-store",
      partialize: (s) => ({
        market: s.market,
        unit: s.unit,
        cta: s.cta,
        cart: s.cart,
        order: s.order,
        user: s.user,
      }),
    },
  ),
);
