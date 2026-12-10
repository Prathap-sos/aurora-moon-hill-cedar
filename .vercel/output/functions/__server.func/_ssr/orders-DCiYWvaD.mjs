import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as formatMoney } from "./router-pebYsDxn.mjs";
import { r as getAtelier } from "./atelier.functions-DKHatpJi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/orders-DCiYWvaD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function OrdersPage() {
	const [orders, setOrders] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		getAtelier().then((d) => setOrders(d.orders));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise mx-auto max-w-4xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Ledger"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-light",
				children: "Orders"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-4",
				children: [!orders && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-ink-soft",
					children: "Reading the atelier…"
				}), orders?.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border border-stone bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-baseline justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl",
								children: o.id
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs tracking-wide text-bronze uppercase",
								children: o.status
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-ink-soft",
							children: [
								o.email,
								" · ",
								o.gateway,
								" · ",
								o.mode.toUpperCase(),
								" · config ",
								o.configVersion
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 text-sm",
							children: o.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								l.name,
								" · ",
								l.spec,
								" · qty ",
								l.qty
							] }, l.name + l.spec))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 tabular text-sm",
							children: formatMoney(o.total, [
								"IN",
								"US",
								"EU"
							].includes(o.market) ? o.market : "IN")
						})
					]
				}, o.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/trial",
				className: "mt-8 inline-block text-sm text-bronze",
				children: "Schedule a trial return"
			})
		]
	});
}
//#endregion
export { OrdersPage as component };
