import { S as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as MARKET_CONFIG, f as markets } from "./router-pebYsDxn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/system-CoISAdD8.js
var import_jsx_runtime = require_jsx_runtime();
var phases = [
	[
		"1 · Foundation",
		"Weeks 1–4",
		"Half-white tokens, Next.js edge, versioned Market Config. Hard gate: written India GST sign-off."
	],
	[
		"2 · Commerce",
		"Weeks 5–8",
		"Collection, unified PDP, bespoke bounds, risk-gated checkout, audit snapshots."
	],
	[
		"3 · Editorial",
		"Weeks 9–12",
		"Journal, LCP media, Reserve Yours webhooks, trial and white-glove portals."
	],
	[
		"4 · Optimize",
		"Weeks 13–16",
		"Bronze versus ink CTA study, thumb-zone heatmaps, fabric-matching search."
	]
];
function SystemPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-5xl px-4 py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Architecture · proposal 2.4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-2 max-w-3xl text-5xl font-light",
				children: "Configuration drives the border. Code does not."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 max-w-2xl text-sm text-ink-soft",
				children: "This storefront rehearses the composable topology: a Next.js edge shell, regional price books, and a versioned market config. Shopify, Sanity, Algolia, Razorpay, and Stripe stay behind that shell in production. Nothing here hardcodes an India GST rate."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-3 md:grid-cols-3",
				children: [
					["Sanity + Market Config", "Versioned, effective-dated. Journal, tax, trials."],
					["Next.js + CDN", `Edge SSR. Cache TTL ${MARKET_CONFIG.cacheTtlSeconds}s. LCP ≤ 2.5s.`],
					["Algolia", "Sensorial search across hand-feel, loft, ritual."],
					["Checkout", "Razorpay in India. Stripe in USD and EUR. DDP or DDU by risk."],
					["Shopify core", "Regional price books. Never a naive FX multiply."],
					["ERP & customs", "Webhooks, 3PL, HTS. Reserve Yours when stock is out."]
				].map(([title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border border-stone bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-2xl font-light",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-ink-soft",
						children: body
					})]
				}, title))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "font-display mt-14 text-3xl font-light",
				children: ["Market config ", MARKET_CONFIG.version]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-sm text-ink-soft",
				children: [
					"Effective ",
					MARKET_CONFIG.effectiveFrom,
					". India remains a Phase 1 blocker until the advisor letter is stored beside this version."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto border border-stone",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[640px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-ink text-chalk",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Market"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Classification"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Rule"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "px-3 py-3 font-medium",
								children: "Checkout"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: Object.keys(markets).map((id) => {
						const m = markets[id];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "border-t border-stone align-top",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-3 py-3",
									children: [m.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-ink-soft",
										children: m.currency
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3",
									children: id === "IN" ? "HSN 9404 / 6302" : id === "US" ? "HTSUS 9404" : "TARIC 9404"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-3 py-3 text-ink-soft",
									children: m.priceNote
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
									className: "px-3 py-3",
									children: [m.gateway, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block text-ink-soft",
										children: m.dutyLabel
									})]
								})
							]
						}, id);
					}) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mt-14 text-3xl font-light",
				children: "Three tiers"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
				className: "mt-4 grid gap-3 md:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border border-stone p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.16em] uppercase text-bronze-muted",
							children: "01 Foundation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: "Mattresses. Firmness, core, depth 20–35 cm."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border border-stone p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.16em] uppercase text-bronze-muted",
							children: "02 Ergonomics"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: "Pillows. Position maps to loft, with override."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border border-stone p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] tracking-[0.16em] uppercase text-bronze-muted",
							children: "03 Skin"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2",
							children: "Covers. Pocket depth must clear the mattress."
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display mt-14 text-3xl font-light",
				children: "Sixteen weeks"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-4 divide-y divide-stone border-y border-stone",
				children: phases.map(([name, when, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "grid gap-2 py-4 md:grid-cols-[200px_120px_1fr]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-ink-soft",
							children: when
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-sm text-ink-soft",
							children: body
						})
					]
				}, name))
			})
		]
	});
}
//#endregion
export { SystemPage as component };
