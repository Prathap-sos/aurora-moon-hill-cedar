import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { a as useCtaClass, c as MARKET_CONFIG, d as landedQuote, f as markets, g as getProduct, s as cn, u as formatMoney, v as priceFor } from "./router-pebYsDxn.mjs";
import { i as submitOrder } from "./atelier.functions-DKHatpJi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-CeIsXQbq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function CheckoutPage() {
	const cart = useStore((s) => s.cart);
	const market = useStore((s) => s.market);
	const clearCart = useStore((s) => s.clearCart);
	const place = useStore((s) => s.placeOrder);
	const order = useStore((s) => s.order);
	const cta = useCtaClass();
	const user = useStore((s) => s.user);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [modeChoice, setModeChoice] = (0, import_react.useState)("deposit");
	const [placed, setPlaced] = (0, import_react.useState)(order?.id ?? null);
	const rows = cart.map((line) => {
		const product = getProduct(line.slug);
		const unit = line.bespoke ? line.bespoke.price : product ? priceFor(product, market, line.depthCm) : 0;
		return {
			line,
			product,
			unit,
			total: unit * line.qty,
			mattress: product?.tier === "mattress" && !line.bespoke
		};
	});
	const goods = rows.reduce((n, r) => n + r.total, 0);
	const hasMattress = rows.some((r) => r.mattress);
	const quote = landedQuote({
		market,
		goods,
		hasMattress,
		modeOverride: modeChoice === "ddu" ? "ddu" : "deposit"
	});
	const m = markets[market];
	if (placed && order && cart.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-xl px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: ["Order ", order.id]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-2 text-5xl font-light",
				children: "Reserved."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-ink-soft",
				children: [
					"Audit snapshot locked to Market Config ",
					order.configVersion,
					". Collected ",
					formatMoney(order.total, order.market),
					" as ",
					order.mode.toUpperCase(),
					" via ",
					markets[order.market].gateway,
					". No charge was sent — this is the storefront rehearsal."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/",
				className: "mt-8 inline-block text-sm tracking-wide text-bronze uppercase",
				children: "Back to the house"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: ["Checkout · ", m.gateway]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-light",
				children: "One page. No spreadsheet."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				className: "mt-8 divide-y divide-stone border-y border-stone",
				children: [rows.map(({ line, product, total }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex justify-between gap-4 py-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [product?.name, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "block text-ink-soft",
						children: [
							line.bespoke ? "Bespoke · final sale" : product?.tier,
							" · qty ",
							line.qty
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular",
						children: formatMoney(total, market)
					})]
				}, line.id)), rows.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "py-8 text-sm text-ink-soft",
					children: ["Nothing to settle. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/collection",
						className: "text-bronze",
						children: "Browse the library."
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 text-sm text-ink-soft",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					m.methods,
					". Trials: ",
					m.trialMattress,
					"-night mattress, ",
					m.trialSoft,
					"-night pillow and cover.",
					m.reversePickup ? " Reverse pickup is free in this market." : " Return shipping is borne by the sleeper or a local 3PL."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: m.whiteGlove ? "White-glove setup can be requested. Stained mattresses and bed frames are excluded." : "White-glove is not offered by the local 3PL in this market."
				})]
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "border border-stone bg-surface p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-[11px] tracking-[0.16em] text-bronze-muted uppercase",
					children: ["Landed quote · ", MARKET_CONFIG.version]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-2 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Goods",
							v: formatMoney(quote.goods, market)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Configured duty",
							v: m.dutyRate == null ? "GST inside the price book" : formatMoney(quote.duty, market)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Clearance",
							v: formatMoney(quote.clearance, market)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
							k: "Risk mode",
							v: quote.mode.toUpperCase()
						})
					]
				}),
				quote.over && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "mt-4 border border-stone p-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("legend", {
							className: "px-1 text-xs tracking-wide uppercase",
							children: ["Mattress over ", formatMoney(m.deMinimis ?? 0, market)]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-ink-soft",
							children: "Default is a duty deposit. You can fall back to DDU and pay customs on arrival."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: cn("h-10 border px-3", modeChoice !== "ddu" ? "bg-ink text-chalk" : "border-stone"),
								onClick: () => setModeChoice("deposit"),
								children: "Deposit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: cn("h-10 border px-3", modeChoice === "ddu" ? "bg-ink text-chalk" : "border-stone"),
								onClick: () => setModeChoice("ddu"),
								children: "DDU"
							})]
						})
					]
				}),
				!quote.over && rows.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-ink-soft",
					children: hasMattress ? "Mattress ships DDP under the threshold." : "Pillows and covers are mandatory DDP. Consolidation only dilutes the fixed fee."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex items-baseline justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Due now" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tabular text-2xl",
						children: formatMoney(quote.collectedNow, market)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					disabled: rows.length === 0 || busy,
					className: cn("mt-6 h-12 w-full text-sm tracking-[0.14em] uppercase disabled:opacity-40", cta),
					onClick: () => {
						(async () => {
							setBusy(true);
							const saved = await submitOrder({ data: {
								email: user?.email ?? "guest@matters.house",
								market,
								mode: quote.mode,
								total: quote.collectedNow,
								configVersion: MARKET_CONFIG.version,
								gateway: m.gateway,
								lines: rows.map(({ line, product }) => ({
									name: product?.name ?? "Bespoke",
									qty: line.qty,
									spec: line.bespoke ? `${line.bespoke.l}×${line.bespoke.w}×${line.bespoke.d}` : product?.tier ?? ""
								}))
							} });
							place({
								id: saved.id,
								at: saved.at,
								market,
								configVersion: saved.configVersion,
								mode: quote.mode,
								total: quote.collectedNow,
								lines: rows.length
							});
							clearCart();
							setPlaced(saved.id);
							setBusy(false);
						})();
					},
					children: ["Place with ", m.gateway]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-xs text-ink-soft",
					children: [
						"Immutable snapshot ties this order to config ",
						MARKET_CONFIG.version,
						", effective ",
						MARKET_CONFIG.effectiveFrom.slice(0, 10),
						", cache ",
						MARKET_CONFIG.cacheTtlSeconds,
						"s. If a customs API timed out, the rehearsal would hold a high-value mattress in manual review instead of inventing a rate."
					]
				})
			]
		})]
	});
}
function Row({ k, v }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-ink-soft",
			children: k
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "tabular",
			children: v
		})]
	});
}
//#endregion
export { CheckoutPage as component };
