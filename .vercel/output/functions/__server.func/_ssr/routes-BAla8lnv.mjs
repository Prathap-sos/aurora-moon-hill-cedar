import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { a as useCtaClass, o as Textile, u as formatMoney, y as products } from "./router-pebYsDxn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BAla8lnv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Home() {
	const market = useStore((s) => s.market);
	const cta = useCtaClass();
	const [reveal, setReveal] = (0, import_react.useState)(false);
	const sunday = products.find((p) => p.slug === "sunday-percale");
	const sets = [
		products.find((p) => p.slug === "atelier-hybrid"),
		products.find((p) => p.slug === "mulberry-loft"),
		products.find((p) => p.slug === "stone-linen")
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto grid max-w-6xl lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
				swatch: "oat",
				label: "Macro weave · preloaded",
				className: "min-h-[420px] lg:min-h-[640px]"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative min-h-[420px] border-t border-stone lg:border-t-0 lg:border-l",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
					swatch: "stone",
					sheen: true,
					label: "Hand on cloth · deferred on slow links",
					className: "absolute inset-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex h-full flex-col justify-end p-8 lg:p-12",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.22em] text-ink/80 uppercase",
							children: "The unboxing"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display mt-3 max-w-md text-5xl leading-[1.05] font-light md:text-6xl",
							children: "Sleep, curated. Not supplied."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-sm text-sm text-ink-soft",
							children: "Mattresses, pillows, and covers cut for three markets. The price book changes. The cloth does not."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/collection",
							className: "mt-8 inline-flex h-12 w-fit items-center border border-ink/30 bg-chalk/70 px-6 text-sm tracking-[0.16em] uppercase backdrop-blur-sm",
							children: "Explore the collection"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/finder",
							className: "mt-3 text-sm tracking-wide text-bronze uppercase",
							children: "Take the sleep finder"
						})
					]
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-y border-stone",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-6xl flex-wrap gap-x-10 gap-y-3 px-4 py-4 text-[11px] tracking-[0.16em] text-ink-soft uppercase",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OEKO-TEX ready" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Origin India" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "IN · US · EU price books" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WCAG AA bronze on chalk" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LCP target 2.5s" })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mx-auto max-w-6xl px-4 py-16",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-4xl font-light",
					children: "Curated sets"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xs text-sm text-ink-soft",
					children: "Three objects, one bed. Bundle pricing is applied in the drawer as a completeness cue, not a countdown."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-6 md:grid-cols-3",
				children: sets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/product/$slug",
					params: { slug: p.slug },
					className: "group block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
						swatch: p.swatch,
						className: "aspect-[4/5]",
						label: p.tier
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-3 flex items-baseline justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.16em] text-bronze-muted uppercase",
							children: p.ritual
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-2xl",
							children: p.name
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "tabular text-sm",
							children: formatMoney(p.prices[market], market)
						})]
					})]
				}, p.slug))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-t border-stone",
			onMouseEnter: () => setReveal(true),
			onMouseLeave: () => setReveal(false),
			onFocus: () => setReveal(true),
			onBlur: () => setReveal(false),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
						children: "The Sunday Reset"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display mt-2 text-4xl font-light",
						children: "Crisp percale, regional price on hover."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-md text-sm text-ink-soft",
						children: sunday.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "tabular mt-4 text-lg",
						"aria-live": "polite",
						children: reveal ? formatMoney(sunday.prices[market], market) : "Hover to reveal the price book"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/product/$slug",
						params: { slug: sunday.slug },
						className: `mt-6 inline-flex h-12 items-center px-6 text-sm tracking-[0.14em] uppercase ${cta}`,
						children: "Configure"
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
					swatch: "ivory",
					className: "min-h-72",
					label: "Sunday Percale"
				})]
			})
		})
	] });
}
//#endregion
export { Home as component };
