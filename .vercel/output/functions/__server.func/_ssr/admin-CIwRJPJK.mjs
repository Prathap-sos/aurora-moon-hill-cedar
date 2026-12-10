import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Route$11, u as formatMoney, y as products } from "./router-pebYsDxn.mjs";
import { n as advanceOrder, r as getAtelier, t as adjustStock } from "./atelier.functions-DKHatpJi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-CIwRJPJK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var tabs = [
	"overview",
	"stock",
	"crm",
	"config",
	"queue",
	"ledger",
	"merch"
];
function AdminPage() {
	const { tab } = Route$11.useSearch();
	const navigate = Route$11.useNavigate();
	const [orders, setOrders] = (0, import_react.useState)([]);
	const [stock, setStock] = (0, import_react.useState)([]);
	async function reload() {
		const d = await getAtelier();
		setOrders(d.orders);
		setStock(d.stock);
	}
	(0, import_react.useEffect)(() => {
		reload();
	}, []);
	const revenue = orders.reduce((n, o) => n + o.total, 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise mx-auto max-w-6xl px-4 py-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Control plane"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-4xl font-light",
				children: "Atelier admin"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex flex-wrap gap-2 text-xs tracking-wide uppercase",
				children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => void navigate({ search: { tab: t } }),
					className: tab === t ? "bg-ink px-3 py-2 text-chalk" : "border border-stone px-3 py-2",
					children: t
				}, t))
			}),
			tab === "overview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					["Orders", String(orders.length)],
					["Low SKUs", String(stock.filter((s) => s.onHand <= s.reorder).length)],
					["Queue", String(orders.filter((o) => o.status !== "Delivered").length)],
					["Booked", formatMoney(revenue, "IN")]
				].map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border border-stone bg-surface p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-wide text-bronze-muted uppercase",
						children: k
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display mt-2 text-3xl font-light",
						children: v
					})]
				}, k))
			}),
			tab === "stock" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 divide-y divide-stone border border-stone bg-surface",
				children: stock.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						s.name,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-ink-soft",
							children: s.sku
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs text-ink-soft",
						children: [
							s.dims,
							" · ",
							s.location
						]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: s.onHand <= s.reorder ? "text-bronze" : "",
								children: [s.onHand, " on hand"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-9 w-9 border border-stone",
								onClick: () => void adjustStock({ data: {
									sku: s.sku,
									delta: -1
								} }).then(reload),
								children: "−"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "h-9 w-9 border border-stone",
								onClick: () => void adjustStock({ data: {
									sku: s.sku,
									delta: 1
								} }).then(reload),
								children: "+"
							})
						]
					})]
				}, s.sku))
			}),
			tab === "crm" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 space-y-3",
				children: orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border border-stone bg-surface p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl",
						children: o.email
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-ink-soft",
						children: [
							o.market,
							" · ",
							o.id,
							" · ",
							o.status
						]
					})]
				}, o.id))
			}),
			tab === "config" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfigPanel, {}),
			tab === "queue" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 space-y-3",
				children: orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between border border-stone bg-surface p-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						o.id,
						" · ",
						o.status
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "h-10 bg-bronze px-3 text-chalk",
						onClick: () => void advanceOrder({ data: { id: o.id } }).then(reload),
						children: "Advance"
					})]
				}, o.id))
			}),
			tab === "ledger" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 overflow-x-auto border border-stone bg-surface text-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "text-[11px] tracking-wide uppercase text-ink-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Order"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Market"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Gateway"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Mode"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Total"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-stone",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: o.id
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: o.market
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: o.gateway
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: o.mode
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3 tabular",
								children: formatMoney(o.total, [
									"IN",
									"US",
									"EU"
								].includes(o.market) ? o.market : "IN")
							})
						]
					}, o.id)) })]
				})
			}),
			tab === "merch" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Merch, {})
		]
	});
}
function ConfigPanel() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 grid gap-4 md:grid-cols-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "border border-stone bg-surface p-4 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] tracking-wide uppercase text-bronze-muted",
						children: "India"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2",
						children: "HSN 9404 GST stays unsigned until advisor sign-off."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						disabled: true,
						placeholder: "Locked",
						className: "mt-3 h-10 w-full border border-stone bg-chalk px-2"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "border border-stone bg-surface p-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-wide uppercase text-bronze-muted",
					children: "United States"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: "De minimis $800. Mattresses above it take a duty deposit or DDU."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "border border-stone bg-surface p-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[11px] tracking-wide uppercase text-bronze-muted",
					children: "European Union"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2",
					children: "TARIC duty plus VAT. White-glove is offered."
				})]
			})
		]
	});
}
function Merch() {
	const [firm, setFirm] = (0, import_react.useState)(48);
	const hero = products[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-8 border border-stone bg-surface p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-2xl",
				children: hero.name
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mt-4 block text-sm",
				children: [
					"Softness ",
					firm,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "range",
						min: 0,
						max: 100,
						value: firm,
						onChange: (e) => setFirm(Number(e.target.value)),
						className: "mt-2 w-full"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-ink-soft",
				children: "Local sensory calibration for the house foundation."
			})
		]
	});
}
//#endregion
export { AdminPage as component };
