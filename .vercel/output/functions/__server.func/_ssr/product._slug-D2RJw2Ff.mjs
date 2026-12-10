import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { a as useCtaClass, f as markets, g as getProduct, l as formatDim, m as LOFT_FOR_POSITION, n as Route, o as Textile, s as cn, u as formatMoney, v as priceFor, y as products } from "./router-pebYsDxn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product._slug-D2RJw2Ff.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var depths = [
	20,
	25,
	30,
	35
];
var positions = [
	"Side",
	"Back",
	"Stomach"
];
function ProductPage() {
	const { slug } = Route.useParams();
	const product = getProduct(slug);
	const bundle = (0, import_react.useMemo)(() => {
		if (!product) return void 0;
		if (product.tier === "mattress") return products.find((p) => p.tier === "pillow");
		if (product.tier === "pillow") return products.find((p) => p.tier === "cover");
		return products.find((p) => p.tier === "mattress");
	}, [product]);
	const market = useStore((s) => s.market);
	const unit = useStore((s) => s.unit);
	const addLine = useStore((s) => s.addLine);
	const cta = useCtaClass();
	const [depth, setDepth] = (0, import_react.useState)(product?.depthCm ?? 25);
	const [position, setPosition] = (0, import_react.useState)(product?.positions?.[0] ?? "Side");
	const [loft, setLoft] = (0, import_react.useState)(product?.loft ?? LOFT_FOR_POSITION[product?.positions?.[0] ?? "Side"]);
	const [override, setOverride] = (0, import_react.useState)(false);
	const [tab, setTab] = (0, import_react.useState)("composition");
	if (!product) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-3xl px-4 py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-4xl",
			children: "This object is not in the library."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/collection",
			className: "mt-6 inline-block text-bronze",
			children: "Return to the collection"
		})]
	});
	const suggested = LOFT_FOR_POSITION[position];
	const activeLoft = product.tier === "pillow" ? override ? loft : suggested : product.loft;
	const price = priceFor(product, market, product.tier === "mattress" ? depth : void 0);
	const m = markets[market];
	const pocketOk = product.tier !== "cover" || !product.pocketDepthCm || product.pocketDepthCm >= depth;
	function choosePosition(next) {
		setPosition(next);
		if (!override) setLoft(LOFT_FOR_POSITION[next]);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl lg:grid-cols-[1.1fr_0.9fr]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "lg:sticky lg:top-16 lg:self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
					swatch: product.swatch,
					className: "min-h-[420px] lg:min-h-[calc(100vh-4rem)]",
					label: "3/4 styled bed"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "px-4 py-8 pb-28 lg:px-10 lg:pb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
						children: [
							product.ritual,
							" · ",
							product.tier
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display mt-2 text-5xl font-light",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-md text-sm text-ink-soft",
						children: product.blurb
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "tabular mt-4 text-2xl",
						children: formatMoney(price, market)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-ink-soft",
						children: m.priceNote
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spectrum, {
						label: "Cooling",
						low: "Warming",
						high: "Cooling",
						value: product.cooling,
						text: product.cooling > 60 ? "Reads cool" : product.cooling < 40 ? "Reads warm" : "Balanced"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Spectrum, {
						label: "Hand",
						low: "Firm",
						high: "Soft",
						value: product.softness,
						text: product.softness > 60 ? "Soft hand" : "Firmer hand"
					}),
					product.tier === "mattress" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "mt-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-[11px] tracking-[0.16em] text-ink-soft uppercase",
								children: "Depth"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: depths.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setDepth(d),
									className: cn("h-11 border px-3 text-sm tabular", depth === d ? "border-bronze bg-bronze text-chalk" : "border-stone"),
									children: formatDim(d, unit)
								}, d))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 border border-stone bg-chalk p-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mx-auto border border-bronze-muted bg-surface",
									style: {
										width: "70%",
										height: `${48 + (depth - 20) * 3}px`
									},
									"aria-hidden": true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-center text-xs text-ink-soft",
									children: "Pocket illustration scales with depth."
								})]
							})
						]
					}),
					product.tier === "pillow" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
						className: "mt-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
								className: "text-[11px] tracking-[0.16em] text-ink-soft uppercase",
								children: "Sleep position"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								role: "radiogroup",
								"aria-label": "Sleep position",
								children: positions.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									role: "radio",
									"aria-checked": position === p,
									onClick: () => choosePosition(p),
									className: cn("h-11 border px-3 text-sm", position === p ? "border-bronze bg-bronze text-chalk" : "border-stone"),
									children: p
								}, p))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-sm",
								"aria-live": "polite",
								children: [
									position,
									" maps to ",
									suggested,
									" loft",
									override ? " · manual override on" : "",
									"."
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-3 flex flex-wrap gap-2",
								children: [
									"Low",
									"Medium",
									"High"
								].map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => {
										setOverride(true);
										setLoft(l);
									},
									className: cn("h-11 border px-3 text-sm", activeLoft === l ? "border-ink" : "border-stone"),
									children: [l, " loft"]
								}, l))
							})
						]
					}),
					product.tier === "cover" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 border border-stone p-4 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
								"Pocket depth ",
								formatDim(product.pocketDepthCm ?? 0, unit),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "mt-3 block text-xs tracking-wide text-ink-soft uppercase",
								htmlFor: "mattress-depth",
								children: "Compare with mattress depth"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "mattress-depth",
								type: "range",
								min: 20,
								max: 40,
								value: depth,
								onChange: (e) => setDepth(Number(e.target.value)),
								className: "mt-2 w-full accent-[#6E5A40]",
								"aria-valuetext": formatDim(depth, unit)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("mt-2", pocketOk ? "text-ink-soft" : "text-bronze"),
								role: "status",
								children: pocketOk ? `Pocket clears a ${formatDim(depth, unit)} mattress.` : `This cover is too shallow for a ${formatDim(depth, unit)} mattress.`
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							role: "tablist",
							"aria-label": "Anatomy",
							className: "flex border-b border-stone",
							children: [
								"composition",
								"weave",
								"care"
							].map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": tab === key,
								className: cn("h-11 px-3 text-sm capitalize", tab === key ? "border-b-2 border-bronze" : "text-ink-soft"),
								onClick: () => setTab(key),
								children: key === "weave" ? "Macro weave" : key
							}, key))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							role: "tabpanel",
							className: "py-4 text-sm text-ink-soft",
							children: [
								tab === "composition" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									product.composition,
									". Customs origin ",
									product.originMarket,
									", classification ",
									product.hsn,
									"."
								] }),
								tab === "weave" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textile, {
									swatch: product.swatch,
									className: "h-40",
									label: product.handFeel
								}),
								tab === "care" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: product.care })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2 text-xs tracking-wide text-ink-soft uppercase",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "border border-stone px-2 py-2",
								children: [m.trialMattress, "-night trial on mattresses"]
							}),
							m.whiteGlove ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border border-stone px-2 py-2",
								children: "White-glove where 3PL allows"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border border-stone px-2 py-2",
								children: "White-glove not in this market"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "border border-stone px-2 py-2",
								children: m.gateway
							})
						]
					}),
					bundle && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 border border-stone p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] tracking-[0.16em] uppercase text-bronze-muted",
								children: "Complete the bed · 8%"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: bundle.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-ink-soft tabular",
								children: [formatMoney(Math.round(bundle.prices[market] * .92), market), " with this object"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "mt-3 text-sm tracking-wide uppercase text-bronze",
								onClick: () => addLine({
									slug: bundle.slug,
									bespoke: void 0
								}),
								children: "Add the layer"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 hidden lg:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: cn("h-12 w-full text-sm tracking-[0.16em] uppercase", cta),
							onClick: () => addLine({
								slug: product.slug,
								depthCm: product.tier === "mattress" ? depth : void 0,
								loft: product.tier === "pillow" ? activeLoft : void 0
							}),
							children: "Configure & add"
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-x-0 bottom-0 z-30 flex items-center gap-3 border-t border-stone bg-chalk px-4 py-3 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate text-sm",
						children: product.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "tabular text-sm",
						children: formatMoney(price, market)
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: cn("ml-auto h-12 shrink-0 px-4 text-sm tracking-wide uppercase", cta),
					onClick: () => addLine({
						slug: product.slug,
						depthCm: product.tier === "mattress" ? depth : void 0,
						loft: product.tier === "pillow" ? activeLoft : void 0
					}),
					children: "Configure & add"
				})]
			})
		]
	});
}
function Spectrum({ label, low, high, value, text }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex justify-between text-[11px] tracking-[0.14em] text-ink-soft uppercase",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: low }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: high })]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative mt-2 h-2 bg-stone",
			role: "slider",
			"aria-label": label,
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": value,
			"aria-valuetext": text,
			tabIndex: 0,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute top-1/2 size-4 -translate-y-1/2 border border-bronze bg-chalk",
				style: { left: `calc(${value}% - 8px)` }
			})
		})]
	});
}
//#endregion
export { ProductPage as component };
