import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/store-DuSHYJ2C.js
var useStore = create()(persist((set) => ({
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
	addLine: (line) => set((s) => {
		const id = [
			line.slug,
			line.depthCm ?? "",
			line.loft ?? "",
			line.bespoke ? `${line.bespoke.l}x${line.bespoke.w}x${line.bespoke.d}` : ""
		].join(":");
		const existing = s.cart.find((c) => c.id === id);
		const qty = line.qty ?? 1;
		return {
			cart: existing ? s.cart.map((c) => c.id === id ? {
				...c,
				qty: c.qty + qty
			} : c) : [...s.cart, {
				...line,
				id,
				qty
			}],
			cartOpen: true
		};
	}),
	setQty: (id, qty) => set((s) => ({ cart: qty <= 0 ? s.cart.filter((c) => c.id !== id) : s.cart.map((c) => c.id === id ? {
		...c,
		qty
	} : c) })),
	remove: (id) => set((s) => ({ cart: s.cart.filter((c) => c.id !== id) })),
	clearCart: () => set({ cart: [] }),
	placeOrder: (order) => set({
		order,
		cart: [],
		cartOpen: false
	}),
	setUser: (user) => set({ user }),
	signOut: () => set({ user: null })
}), {
	name: "matters-store",
	partialize: (s) => ({
		market: s.market,
		unit: s.unit,
		cta: s.cta,
		cart: s.cart,
		order: s.order,
		user: s.user
	})
}));
//#endregion
export { useStore as t };
