import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { o as Textile, r as Route$8, s as cn, u as formatMoney, y as products } from "./router-pebYsDxn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/collection-BCTriDA-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var feels = [
	"Crisp Percale",
	"Buttery Sateen",
	"Slubby Linen"
];
var tiers = [
	"mattress",
	"pillow",
	"cover"
];
function CollectionPage() {
	const search = Route$8.useSearch();
	const navigate = Route$8.useNavigate();
	const market = useStore((s) => s.market);
	const [refine, setRefine] = (0, import_react.useState)(false);
	const list = products.filter((p) => {
		if (search.ritual && p.ritual !== search.ritual) return false;
		if (search.tier && p.tier !== search.tier) return false;
		if (search.feel && p.handFeel !== search.feel) return false;
		return true;
	});
	function setFilter(patch) {
		navigate({ search: {
			...search,
			...patch
		} });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)]",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
					swatch: "clay",
					className: "h-72 lg:h-full",
					label: search.ritual ?? "The fabric library"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "px-4 py-8 lg:px-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
							children: "Collection"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-4xl font-light",
							children: "Objects, not SKUs."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "h-11 border border-stone px-4 text-sm",
							onClick: () => setRefine(true),
							children: "Refine"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-ink-soft",
						children: [list.length, " in view · sensorial filters live in the drawer"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-8 divide-y divide-stone border-y border-stone",
						children: [list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductRow, {
							product: p,
							price: formatMoney(p.prices[market], market)
						}) }, p.slug)), list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							className: "py-10 text-sm text-ink-soft",
							children: "No cloth matches these filters."
						})]
					})
				]
			}),
			refine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-50 flex justify-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "absolute inset-0 bg-ink/30",
					"aria-label": "Close refine",
					onClick: () => setRefine(false)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative h-full w-full max-w-sm overflow-y-auto border-l border-stone bg-surface p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-3xl",
								children: "Refine"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setRefine(false),
								className: "text-sm",
								children: "Close"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterGroup, {
							title: "Ritual",
							children: [
								"Deep Sleep",
								"Sensory Calm",
								"Hotel Atelier"
							].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
								active: search.ritual === r,
								onClick: () => setFilter({ ritual: search.ritual === r ? void 0 : r }),
								children: r
							}, r))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterGroup, {
							title: "Tier",
							children: tiers.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
								active: search.tier === t,
								onClick: () => setFilter({ tier: search.tier === t ? void 0 : t }),
								children: t
							}, t))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterGroup, {
							title: "Hand-feel",
							children: feels.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterChip, {
								active: search.feel === f,
								onClick: () => setFilter({ feel: search.feel === f ? void 0 : f }),
								children: f
							}, f))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "mt-8 text-sm tracking-wide text-bronze uppercase",
							onClick: () => {
								navigate({ search: {} });
								setRefine(false);
							},
							children: "Clear"
						})
					]
				})]
			})
		]
	});
}
function ProductRow({ product, price }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
		to: "/product/$slug",
		params: { slug: product.slug },
		className: "grid grid-cols-[88px_1fr_auto] items-center gap-4 py-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
				swatch: product.swatch,
				className: "h-20 w-20"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-[0.16em] text-bronze-muted uppercase",
					children: product.handFeel
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-2xl",
					children: product.name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ink-soft",
					children: product.blurb
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "tabular text-sm",
				children: price
			})
		]
	});
}
function FilterGroup({ title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[11px] tracking-[0.16em] text-ink-soft uppercase",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 flex flex-wrap gap-2",
			children
		})]
	});
}
function FilterChip({ active, children, onClick }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		onClick,
		className: cn("h-10 border px-3 text-sm", active ? "border-bronze bg-bronze text-chalk" : "border-stone"),
		children
	});
}
//#endregion
export { CollectionPage as component };
