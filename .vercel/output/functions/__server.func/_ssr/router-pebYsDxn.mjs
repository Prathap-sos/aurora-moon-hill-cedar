import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, _ as createFileRoute, b as useNavigate, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRoute, x as useRouter, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { a as string, i as object, n as literal, o as union, r as number } from "../_libs/zod.mjs";
import { a as Search, i as ShoppingBag, n as User, o as Menu, r as TriangleAlert, t as X } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/catalog-DlHbOHom.js
var LOFT_FOR_POSITION = {
	Side: "High",
	Back: "Medium",
	Stomach: "Low"
};
var products = [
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
		prices: {
			IN: 89900,
			US: 1890,
			EU: 1740
		},
		swatch: "oat"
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
		prices: {
			IN: 112e3,
			US: 2290,
			EU: 2140
		},
		swatch: "clay"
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
		prices: {
			IN: 96400,
			US: 2040,
			EU: 1890
		},
		swatch: "ivory"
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
		prices: {
			IN: 8900,
			US: 180,
			EU: 165
		},
		swatch: "ivory"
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
		prices: {
			IN: 4200,
			US: 95,
			EU: 89
		},
		swatch: "stone"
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
		prices: {
			IN: 5400,
			US: 120,
			EU: 110
		},
		swatch: "oat"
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
		prices: {
			IN: 6400,
			US: 140,
			EU: 129
		},
		swatch: "ivory"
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
		prices: {
			IN: 8200,
			US: 175,
			EU: 162
		},
		swatch: "stone"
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
		prices: {
			IN: 7600,
			US: 160,
			EU: 148
		},
		swatch: "clay"
	}
];
var rituals = [
	"Deep Sleep",
	"Sensory Calm",
	"Hotel Atelier"
];
function getProduct(slug) {
	return products.find((p) => p.slug === slug);
}
function priceFor(product, market, depthCm) {
	let price = product.prices[market];
	if (product.tier === "mattress" && product.depthCm && depthCm && depthCm > product.depthCm) {
		const steps = (depthCm - product.depthCm) / 5;
		price = Math.round(price * (1 + steps * .06));
	}
	return price;
}
var BESPOKE_PARENT = "sunday-percale";
var BESPOKE_BOUNDS = {
	l: [160, 220],
	w: [80, 200],
	d: [15, 45]
};
function bespokeQuote(l, w, d, market) {
	const parent = getProduct(BESPOKE_PARENT);
	const area = l * w / 1e4;
	const rate = {
		IN: 2800,
		US: 62,
		EU: 58
	}[market];
	const yieldPrice = Math.round(parent.prices[market] * .35 + area * rate + d * (market === "IN" ? 40 : 1.1));
	const errors = [];
	if (l < BESPOKE_BOUNDS.l[0] || l > BESPOKE_BOUNDS.l[1]) errors.push("Length is outside the loom.");
	if (w < BESPOKE_BOUNDS.w[0] || w > BESPOKE_BOUNDS.w[1]) errors.push("Width is outside the loom.");
	if (d < BESPOKE_BOUNDS.d[0] || d > BESPOKE_BOUNDS.d[1]) errors.push("Depth is outside manufacturing bounds.");
	return {
		price: yieldPrice,
		errors,
		parent,
		area
	};
}
var journal = [
	{
		slug: "unbleached",
		title: "Why the canvas is half-white",
		kicker: "Material",
		body: "Stark white reads as bleach. Matters keeps the page at warm chalk so cotton, silk, and linen can carry the contrast. The photograph is the product; the interface stays out of its light."
	},
	{
		slug: "position-before-loft",
		title: "People know how they sleep",
		kicker: "Fit",
		body: "Almost no one shops for centimetres of loft. They know if they sleep on a side, a back, or a stomach. The configurator starts there and only then names a loft — with a manual override when the body disagrees with the rule."
	},
	{
		slug: "landed-cost",
		title: "Duty is a configuration, not a surprise",
		kicker: "Trade",
		body: "Each SKU carries its origin and a tax profile. India prices stay GST-inclusive with no numeric rate until a tax advisor signs it. US and EU checkouts quote configured duty, and mattresses over the de minimis can take a deposit or fall back to DDU."
	}
];
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/market-DdVplOHH.js
var MARKET_CONFIG = {
	version: "2026.07.1",
	effectiveFrom: "2026-07-01T00:00:00Z",
	cacheTtlSeconds: 300
};
var markets = {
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
		priceNote: "HSN 9404 / 6302. Public sources conflict (12% vs 18%). No numeric GST is stored until written advisor sign-off."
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
		dutyRate: .08,
		clearance: 12,
		deMinimis: 800,
		priceNote: "Material duty band 4.4–12.8% plus $4–$25 formal-entry fee after the $800 de minimis. Additional tariff is a monthly config, not code."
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
		dutyRate: .037,
		clearance: 0,
		deMinimis: null,
		priceNote: "3.7% conventional duty plus destination VAT, calculated as landed DDP in EUR."
	}
};
function formatMoney(amount, market) {
	const m = markets[market];
	return new Intl.NumberFormat(m.locale, {
		style: "currency",
		currency: m.currency,
		maximumFractionDigits: m.currency === "INR" ? 0 : 0
	}).format(amount);
}
function formatDim(cm, unit) {
	if (unit === "cm") return `${cm} cm`;
	return `${(cm / 2.54).toFixed(1)} in`;
}
function landedQuote(input) {
	const m = markets[input.market];
	const duty = m.dutyRate == null ? 0 : Math.round(input.goods * m.dutyRate);
	const clearance = input.market === "IN" ? 0 : input.hasMattress || input.goods > 0 ? m.clearance : 0;
	const over = m.deMinimis != null && input.hasMattress && input.goods > m.deMinimis;
	let mode = "ddp";
	if (over) mode = input.modeOverride ?? "deposit";
	const deposit = mode === "deposit" ? duty + clearance : 0;
	const collectedNow = mode === "ddu" ? input.goods : input.goods + (mode === "ddp" ? duty + clearance : deposit);
	return {
		goods: input.goods,
		duty,
		clearance,
		mode,
		over,
		deposit,
		collectedNow,
		configVersion: MARKET_CONFIG.version
	};
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/textile-rcYG7SbY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var tones = {
	oat: "from-[#efe6d6] to-[#d9cbb6]",
	ivory: "from-[#f4f1ea] to-[#e4ddd0]",
	stone: "from-[#e7e0d4] to-[#c9bfb0]",
	clay: "from-[#e6d5c4] to-[#c9ad93]",
	ink: "from-[#3a342c] to-[#1c1c1c]"
};
function Textile({ swatch = "oat", label, className, sheen = false }) {
	const id = (0, import_react.useId)().replace(/:/g, "");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("relative overflow-hidden bg-gradient-to-br", tones[swatch] ?? tones.oat, className),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "absolute inset-0 h-full w-full opacity-50",
				xmlns: "http://www.w3.org/2000/svg",
				"aria-hidden": true,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
					id,
					width: "8",
					height: "8",
					patternUnits: "userSpaceOnUse",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 4 H8 M4 0 V8",
						stroke: "#6E5A40",
						strokeOpacity: "0.28",
						strokeWidth: "0.6"
					})
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					width: "100%",
					height: "100%",
					fill: `url(#${id})`
				})]
			}),
			sheen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "loom-sheen pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent" }),
			label && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute bottom-4 left-4 text-[11px] tracking-[0.18em] text-ink/70 uppercase",
				children: label
			})
		]
	});
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-pebYsDxn.js
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
function CartDrawer() {
	const open = useStore((s) => s.cartOpen);
	const setOpen = useStore((s) => s.setCartOpen);
	const cart = useStore((s) => s.cart);
	const market = useStore((s) => s.market);
	const setQty = useStore((s) => s.setQty);
	const remove = useStore((s) => s.remove);
	const rows = cart.map((line) => {
		const product = getProduct(line.slug);
		const unit = line.bespoke ? line.bespoke.price : product ? priceFor(product, market, line.depthCm) : 0;
		return {
			line,
			product,
			unit,
			lineTotal: unit * line.qty
		};
	});
	const goods = rows.reduce((n, r) => n + r.lineTotal, 0);
	const tiers = new Set(rows.map((r) => r.product?.tier).filter(Boolean));
	const completeness = Math.round(tiers.size / 3 * 100);
	if (!open) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex justify-end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			"aria-label": "Close cart",
			className: "absolute inset-0 bg-ink/30",
			onClick: () => setOpen(false)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "relative flex h-full w-full max-w-md flex-col border-l border-stone bg-surface",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between border-b border-stone px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
						children: "Cart"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl",
						children: "The bed, so far"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close",
						onClick: () => setOpen(false),
						className: "p-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-b border-stone px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-2 flex justify-between text-xs tracking-wide text-ink-soft uppercase",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Completeness" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "tabular",
								children: [completeness, "%"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-1 bg-stone",
							role: "meter",
							"aria-valuenow": completeness,
							"aria-valuemin": 0,
							"aria-valuemax": 100,
							"aria-label": "Bed completeness",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full bg-bronze",
								style: { width: `${completeness}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-ink-soft",
							children: tiers.size < 3 ? "A complete bed is foundation, pillow, and skin. The missing layers are still open." : "Foundation, loft, and cover are all in the drawer."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 overflow-y-auto px-5 py-4",
					children: [rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-ink-soft",
						children: "The drawer is empty."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-4",
						children: rows.map(({ line, product, unit }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3 border-b border-stone pb-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
								swatch: product?.swatch ?? "oat",
								className: "h-20 w-16 shrink-0"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate",
										children: product?.name ?? "Bespoke cover"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-ink-soft",
										children: line.bespoke ? `${line.bespoke.l} × ${line.bespoke.w} × ${line.bespoke.d} cm` : line.depthCm ? `${line.depthCm} cm depth` : line.loft ? `${line.loft} loft` : product?.tier
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "tabular text-sm",
										children: formatMoney(unit, market)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-2 flex items-center gap-2",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-9 w-9 border border-stone",
												onClick: () => setQty(line.id, line.qty - 1),
												"aria-label": "Decrease quantity",
												children: "−"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "tabular w-6 text-center text-sm",
												children: line.qty
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "h-9 w-9 border border-stone",
												onClick: () => setQty(line.id, line.qty + 1),
												"aria-label": "Increase quantity",
												children: "+"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												className: "ml-auto text-xs tracking-wide text-bronze-muted uppercase",
												onClick: () => remove(line.id),
												children: "Remove"
											})
										]
									})
								]
							})]
						}, line.id))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
					className: "border-t border-stone px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mb-3 flex justify-between text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Goods · ", markets[market].currency] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "tabular",
								children: formatMoney(goods, market)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mb-3 text-xs text-ink-soft",
							children: "Duty and clearance are quoted at checkout from Market Config, not added here."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/checkout",
							onClick: () => setOpen(false),
							className: "flex h-12 items-center justify-center bg-bronze text-sm tracking-[0.14em] text-chalk uppercase",
							children: "Review checkout"
						})
					]
				})
			]
		})]
	});
}
function Shell({ children }) {
	const market = useStore((s) => s.market);
	const setMarket = useStore((s) => s.setMarket);
	const unit = useStore((s) => s.unit);
	const setUnit = useStore((s) => s.setUnit);
	const cart = useStore((s) => s.cart);
	const setCartOpen = useStore((s) => s.setCartOpen);
	const cta = useStore((s) => s.cta);
	const setCta = useStore((s) => s.setCta);
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)(false);
	const [q, setQ] = (0, import_react.useState)("");
	const [ritualOpen, setRitualOpen] = (0, import_react.useState)(false);
	const navigate = useNavigate();
	const count = cart.reduce((n, l) => n + l.qty, 0);
	const user = useStore((s) => s.user);
	const hits = (0, import_react.useMemo)(() => {
		const query = q.trim().toLowerCase();
		if (!query) return products.slice(0, 5);
		return products.filter((p) => [
			p.name,
			p.tier,
			p.ritual,
			p.handFeel,
			p.fill,
			p.blurb
		].join(" ").toLowerCase().includes(query));
	}, [q]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "sticky top-0 z-40 border-b border-stone bg-chalk/95 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center gap-1 px-3 sm:gap-3 sm:px-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "p-2 lg:hidden",
							"aria-label": "Open menu",
							onClick: () => setMenu(true),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "font-display text-lg tracking-wide sm:text-xl",
							children: "MATTERS"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
							className: "ml-6 hidden items-center gap-5 text-sm lg:flex",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									onMouseEnter: () => setRitualOpen(true),
									onMouseLeave: () => setRitualOpen(false),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "py-4 tracking-wide",
										"aria-expanded": ritualOpen,
										onClick: () => setRitualOpen((v) => !v),
										children: "Shop by Ritual"
									}), ritualOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-full left-0 w-64 border border-stone bg-surface p-3 shadow-none",
										children: rituals.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/collection",
											search: { ritual: r },
											className: "block px-2 py-2 hover:bg-chalk",
											onClick: () => setRitualOpen(false),
											children: r
										}, r))
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/collection",
									search: { tier: "mattress" },
									children: "Mattresses"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/collection",
									search: { tier: "pillow" },
									children: "Pillows"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/collection",
									search: { tier: "cover" },
									children: "Covers"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/bespoke",
									children: "Bespoke"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/finder",
									children: "Finder"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/journal",
									children: "The Journal"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "market",
									value: market,
									onChange: (e) => setMarket(e.target.value),
									className: "h-10 w-14 bg-transparent text-sm",
									"aria-label": `Market ${markets[market].label}, ${markets[market].currency}`,
									children: Object.keys(markets).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: id,
										children: id
									}, id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setUnit(unit === "cm" ? "in" : "cm"),
									className: "h-10 px-2 text-sm tabular",
									"aria-label": "Toggle centimetres and inches",
									children: unit
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "p-2",
									"aria-label": "Search",
									onClick: () => setSearch(true),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: user ? "/account" : "/login",
									className: "p-2",
									"aria-label": "Account",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(User, { className: "size-5" })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "relative p-2",
									"aria-label": "Open cart",
									onClick: () => setCartOpen(true),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { className: "size-5" }), count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute top-0 right-0 grid h-4 min-w-4 place-items-center bg-bronze px-1 text-[10px] text-chalk tabular",
										children: count
									})]
								})
							]
						})
					]
				})
			}),
			menu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 bg-chalk lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between px-4 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-xl",
						children: "MATTERS"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Close menu",
						onClick: () => setMenu(false),
						className: "p-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-col px-6 text-2xl font-display",
					children: [
						rituals.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collection",
							search: { ritual: r },
							className: "border-b border-stone py-4",
							onClick: () => setMenu(false),
							children: r
						}, r)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collection",
							className: "border-b border-stone py-4",
							onClick: () => setMenu(false),
							children: "All objects"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/bespoke",
							className: "border-b border-stone py-4",
							onClick: () => setMenu(false),
							children: "Bespoke"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/finder",
							className: "border-b border-stone py-4",
							onClick: () => setMenu(false),
							children: "Finder"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/journal",
							className: "border-b border-stone py-4",
							onClick: () => setMenu(false),
							children: "The Journal"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/login",
							className: "border-b border-stone py-4",
							onClick: () => setMenu(false),
							children: "Account"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin",
							search: { tab: "overview" },
							className: "py-4",
							onClick: () => setMenu(false),
							children: "Atelier"
						})
					]
				})]
			}),
			search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fixed inset-0 z-50 bg-chalk/95",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-xl px-4 pt-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 border-b border-ink",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-5" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								autoFocus: true,
								value: q,
								onChange: (e) => setQ(e.target.value),
								placeholder: "Hand-feel, fill, ritual…",
								className: "h-12 w-full bg-transparent text-lg outline-none",
								"aria-label": "Search the collection"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Close search",
								onClick: () => setSearch(false),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-4",
						children: [hits.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "flex w-full items-baseline justify-between border-b border-stone py-3 text-left",
							onClick: () => {
								setSearch(false);
								navigate({
									to: "/product/$slug",
									params: { slug: p.slug }
								});
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tracking-wide text-ink-soft uppercase",
								children: p.tier
							})]
						}) }, p.slug)), hits.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-6 text-sm text-ink-soft",
							children: "Nothing in the library matches."
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartDrawer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", { children }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "mt-20 border-t border-stone",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: "MATTERS"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-xs text-sm text-ink-soft",
							children: "A curator of sleep objects. Half-white canvas, regional price books, duty decided by configuration."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
								children: "House"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex flex-col gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/collection",
										children: "Collection"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/finder",
										children: "Sleep finder"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/journal",
										children: "Journal"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/trade",
										children: "Trade"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/admin",
										search: { tab: "overview" },
										children: "Atelier admin"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/orders",
										children: "Orders"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
									children: "CTA study · Phase 4"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-ink-soft",
									children: "Bronze versus ink. Wired as a token, not a redesign."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCta("bronze"),
										className: cn("h-10 border px-3", cta === "bronze" ? "border-bronze bg-bronze text-chalk" : "border-stone"),
										children: "Bronze"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setCta("ink"),
										className: cn("h-10 border px-3", cta === "ink" ? "border-ink bg-ink text-chalk" : "border-stone"),
										children: "Ink"
									})]
								})
							]
						})
					]
				})
			})
		]
	});
}
function useCtaClass() {
	return useStore((s) => s.cta) === "bronze" ? "bg-bronze text-chalk" : "bg-ink text-chalk";
}
var styles_default = "/assets/styles-CaVItoi0.css";
var Route$14 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "MATTERS — Sleep objects" },
			{
				name: "description",
				content: "Curated mattresses, pillows, and covers for India, the United States, and the European Union."
			},
			{
				name: "theme-color",
				content: "#F7F5F0"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$13 = () => import("./routes-BAla8lnv.mjs");
var Route$13 = createFileRoute("/")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./account-BIOeELEK.mjs");
var Route$12 = createFileRoute("/account")({ component: lazyRouteComponent($$splitComponentImporter$12, "component") });
var $$splitComponentImporter$11 = () => import("./admin-CIwRJPJK.mjs");
var Route$11 = createFileRoute("/admin")({
	validateSearch: (s) => ({ tab: typeof s.tab === "string" ? s.tab : "overview" }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./bespoke-CdhCdEBo.mjs");
var Route$10 = createFileRoute("/bespoke")({ component: lazyRouteComponent($$splitComponentImporter$10, "component") });
var $$splitComponentImporter$9 = () => import("./checkout-CeIsXQbq.mjs");
var Route$9 = createFileRoute("/checkout")({ component: lazyRouteComponent($$splitComponentImporter$9, "component") });
var $$splitComponentImporter$8 = () => import("./collection-BCTriDA-.mjs");
var Route$8 = createFileRoute("/collection")({
	validateSearch: (search) => ({
		ritual: typeof search.ritual === "string" ? search.ritual : void 0,
		tier: typeof search.tier === "string" ? search.tier : void 0,
		feel: typeof search.feel === "string" ? search.feel : void 0
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./finder-BLlPsb9r.mjs");
var Route$7 = createFileRoute("/finder")({ component: lazyRouteComponent($$splitComponentImporter$7, "component") });
var $$splitComponentImporter$6 = () => import("./journal-BCmw7N2y.mjs");
var Route$6 = createFileRoute("/journal")({ component: lazyRouteComponent($$splitComponentImporter$6, "component") });
var $$splitComponentImporter$5 = () => import("./login-C77L5kBC.mjs");
var Route$5 = createFileRoute("/login")({ component: lazyRouteComponent($$splitComponentImporter$5, "component") });
var $$splitComponentImporter$4 = () => import("./orders-DCiYWvaD.mjs");
var Route$4 = createFileRoute("/orders")({ component: lazyRouteComponent($$splitComponentImporter$4, "component") });
var $$splitComponentImporter$3 = () => import("./system-CoISAdD8.mjs");
var Route$3 = createFileRoute("/system")({ component: lazyRouteComponent($$splitComponentImporter$3, "component") });
var $$splitComponentImporter$2 = () => import("./trade-CbDxv_6r.mjs");
var Route$2 = createFileRoute("/trade")({ component: lazyRouteComponent($$splitComponentImporter$2, "component") });
var $$splitComponentImporter$1 = () => import("./trial-BZpiRkwx.mjs");
var Route$1 = createFileRoute("/trial")({ component: lazyRouteComponent($$splitComponentImporter$1, "component") });
var $$splitComponentImporter = () => import("./product._slug-D2RJw2Ff.mjs");
var Route = createFileRoute("/product/$slug")({ component: lazyRouteComponent($$splitComponentImporter, "component") });
var rootRouteChildren = {
	IndexRoute: Route$13.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$14
	}),
	AccountRoute: Route$12.update({
		id: "/account",
		path: "/account",
		getParentRoute: () => Route$14
	}),
	AdminRoute: Route$11.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$14
	}),
	BespokeRoute: Route$10.update({
		id: "/bespoke",
		path: "/bespoke",
		getParentRoute: () => Route$14
	}),
	CheckoutRoute: Route$9.update({
		id: "/checkout",
		path: "/checkout",
		getParentRoute: () => Route$14
	}),
	CollectionRoute: Route$8.update({
		id: "/collection",
		path: "/collection",
		getParentRoute: () => Route$14
	}),
	FinderRoute: Route$7.update({
		id: "/finder",
		path: "/finder",
		getParentRoute: () => Route$14
	}),
	JournalRoute: Route$6.update({
		id: "/journal",
		path: "/journal",
		getParentRoute: () => Route$14
	}),
	LoginRoute: Route$5.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$14
	}),
	OrdersRoute: Route$4.update({
		id: "/orders",
		path: "/orders",
		getParentRoute: () => Route$14
	}),
	SystemRoute: Route$3.update({
		id: "/system",
		path: "/system",
		getParentRoute: () => Route$14
	}),
	TradeRoute: Route$2.update({
		id: "/trade",
		path: "/trade",
		getParentRoute: () => Route$14
	}),
	TrialRoute: Route$1.update({
		id: "/trial",
		path: "/trial",
		getParentRoute: () => Route$14
	}),
	ProductSlugRoute: Route.update({
		id: "/product/$slug",
		path: "/product/$slug",
		getParentRoute: () => Route$14
	})
};
var routeTree = Route$14._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
//#endregion
export { journal as _, useCtaClass as a, MARKET_CONFIG as c, landedQuote as d, markets as f, getProduct as g, bespokeQuote as h, Route$11 as i, formatDim as l, LOFT_FOR_POSITION as m, Route as n, Textile as o, BESPOKE_BOUNDS as p, Route$8 as r, cn as s, router_exports as t, formatMoney as u, priceFor as v, products as y };
