import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/trade-CbDxv_6r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TradePage() {
	const [rooms, setRooms] = (0, import_react.useState)([{
		name: "Suite 12",
		size: "200 × 180 cm",
		textile: "Atelier Hybrid",
		qty: 8
	}]);
	const [sent, setSent] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise mx-auto max-w-4xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Hospitality"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-light",
				children: "Trade atelier"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 overflow-x-auto border border-stone",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-surface text-[11px] tracking-wide uppercase text-ink-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Room"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Size"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Foundation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Qty"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: rooms.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-t border-stone",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-full bg-transparent",
									value: r.name,
									onChange: (e) => setRooms(rooms.map((x, j) => j === i ? {
										...x,
										name: e.target.value
									} : x))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-full bg-transparent",
									value: r.size,
									onChange: (e) => setRooms(rooms.map((x, j) => j === i ? {
										...x,
										size: e.target.value
									} : x))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-full bg-transparent",
									value: r.textile,
									onChange: (e) => setRooms(rooms.map((x, j) => j === i ? {
										...x,
										textile: e.target.value
									} : x))
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "w-16 bg-transparent tabular",
									type: "number",
									value: r.qty,
									onChange: (e) => setRooms(rooms.map((x, j) => j === i ? {
										...x,
										qty: Number(e.target.value)
									} : x))
								})
							})
						]
					}, i)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 border border-stone px-4",
					onClick: () => setRooms([...rooms, {
						name: "New room",
						size: "198 × 152 cm",
						textile: "Stone Linen",
						qty: 1
					}]),
					children: "Add room"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "h-11 bg-bronze px-4 text-chalk",
					onClick: () => setSent(true),
					children: "Send inquiry"
				})]
			}),
			sent && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-ink-soft",
				children: [
					"Inquiry queued for the CRM desk. ",
					rooms.reduce((n, r) => n + r.qty, 0),
					" pieces specified."
				]
			})
		]
	});
}
//#endregion
export { TradePage as component };
