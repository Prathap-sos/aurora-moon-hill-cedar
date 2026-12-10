import { a as string, i as object, r as number, t as array } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/atelier.functions-CPoKsYjA.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var stock = [
	{
		sku: "HYB-Q",
		name: "Atelier Hybrid",
		dims: "198 × 152 × 28 cm",
		onHand: 14,
		reorder: 6,
		location: "Bengaluru"
	},
	{
		sku: "LAT-K",
		name: "Deep Sleep Latex",
		dims: "203 × 183 × 25 cm",
		onHand: 4,
		reorder: 5,
		location: "Bengaluru"
	},
	{
		sku: "PLU-Q",
		name: "Plush Cloud",
		dims: "198 × 152 × 30 cm",
		onHand: 9,
		reorder: 4,
		location: "Pune"
	},
	{
		sku: "PIL-ML",
		name: "Mulberry Loft",
		dims: "High loft",
		onHand: 42,
		reorder: 12,
		location: "Bengaluru"
	},
	{
		sku: "COV-ST",
		name: "Stone Linen Cover",
		dims: "Pocket 32 cm",
		onHand: 2,
		reorder: 8,
		location: "Pune"
	}
];
var orders = [{
	id: "NV-1042",
	at: "2026-12-08T09:12:00.000Z",
	email: "ananya@example.com",
	market: "IN",
	mode: "ddp",
	total: 98800,
	configVersion: "seed",
	gateway: "Razorpay",
	status: "Core Tailoring",
	lines: [{
		name: "Atelier Hybrid",
		qty: 1,
		spec: "Queen · 28 cm"
	}]
}];
var stages = [
	"Weaving",
	"Core Tailoring",
	"Quality Inspection",
	"White-Glove Scheduled",
	"Delivered"
];
var getAtelier_createServerFn_handler = createServerRpc({
	id: "7d5453fd2651376fc4702903fac02eab2f56676a974fa61d2596f79bda5dd70c",
	name: "getAtelier",
	filename: "src/lib/atelier.functions.ts"
}, (opts) => getAtelier.__executeServer(opts));
var getAtelier = createServerFn({ method: "GET" }).handler(getAtelier_createServerFn_handler, async () => ({
	stock: stock.map((s) => ({ ...s })),
	orders: orders.map((o) => ({
		...o,
		lines: o.lines.map((l) => ({ ...l }))
	}))
}));
var orderInput = object({
	email: string().email(),
	market: string(),
	mode: string(),
	total: number(),
	configVersion: string(),
	gateway: string(),
	lines: array(object({
		name: string(),
		qty: number(),
		spec: string()
	})).min(1)
});
var submitOrder_createServerFn_handler = createServerRpc({
	id: "89d463dcd675a0952d2a4bc74c29c4f24d60a08bc97486b4fb29e6f455f62b57",
	name: "submitOrder",
	filename: "src/lib/atelier.functions.ts"
}, (opts) => submitOrder.__executeServer(opts));
var submitOrder = createServerFn({ method: "POST" }).validator(orderInput).handler(submitOrder_createServerFn_handler, async ({ data }) => {
	const order = {
		id: `NV-${1e3 + orders.length + 1}`,
		at: (/* @__PURE__ */ new Date()).toISOString(),
		email: data.email,
		market: data.market,
		mode: data.mode,
		total: data.total,
		configVersion: data.configVersion,
		gateway: data.gateway,
		status: "Weaving",
		lines: data.lines
	};
	orders.unshift(order);
	for (const line of data.lines) {
		const row = stock.find((s) => s.name === line.name);
		if (row) row.onHand = Math.max(0, row.onHand - line.qty);
	}
	return order;
});
var adjustStock_createServerFn_handler = createServerRpc({
	id: "923973fda1123ae4f3459da0bef1ca789190087f9242585b04632e59406e30e2",
	name: "adjustStock",
	filename: "src/lib/atelier.functions.ts"
}, (opts) => adjustStock.__executeServer(opts));
var adjustStock = createServerFn({ method: "POST" }).validator(object({
	sku: string(),
	delta: number().int()
})).handler(adjustStock_createServerFn_handler, async ({ data }) => {
	const row = stock.find((s) => s.sku === data.sku);
	if (!row) throw new Error("Unknown SKU");
	row.onHand = Math.max(0, row.onHand + data.delta);
	return { ...row };
});
var advanceOrder_createServerFn_handler = createServerRpc({
	id: "684574004741b031e0fb0b77eafb3888545088f0f54f6176ad006af95a6f864f",
	name: "advanceOrder",
	filename: "src/lib/atelier.functions.ts"
}, (opts) => advanceOrder.__executeServer(opts));
var advanceOrder = createServerFn({ method: "POST" }).validator(object({ id: string() })).handler(advanceOrder_createServerFn_handler, async ({ data }) => {
	const order = orders.find((o) => o.id === data.id);
	if (!order) throw new Error("Unknown order");
	const i = stages.indexOf(order.status);
	if (i < stages.length - 1) order.status = stages[i + 1];
	return { ...order };
});
//#endregion
export { adjustStock_createServerFn_handler, advanceOrder_createServerFn_handler, getAtelier_createServerFn_handler, submitOrder_createServerFn_handler };
