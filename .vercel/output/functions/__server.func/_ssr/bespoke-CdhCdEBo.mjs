import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { a as useCtaClass, h as bespokeQuote, l as formatDim, p as BESPOKE_BOUNDS, s as cn, u as formatMoney } from "./router-pebYsDxn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bespoke-CdhCdEBo.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function BespokePage() {
	const market = useStore((s) => s.market);
	const unit = useStore((s) => s.unit);
	const addLine = useStore((s) => s.addLine);
	const cta = useCtaClass();
	const [l, setL] = (0, import_react.useState)(200);
	const [w, setW] = (0, import_react.useState)(150);
	const [d, setD] = (0, import_react.useState)(30);
	const quote = (0, import_react.useMemo)(() => bespokeQuote(l, w, d, market), [
		l,
		w,
		d,
		market
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-6xl gap-10 px-4 py-12 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Bespoke"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-light",
				children: "Cut to the bed you have."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 max-w-md text-sm text-ink-soft",
				children: [
					"Length, width, and depth are checked against the loom. Yield pricing inherits the Sunday Percale customs profile — HSN ",
					quote.parent.hsn,
					", origin ",
					quote.parent.originMarket,
					". Final sale, with a fit-alteration guarantee."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 space-y-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dim, {
						label: "Length",
						value: l,
						min: BESPOKE_BOUNDS.l[0],
						max: BESPOKE_BOUNDS.l[1],
						unit,
						onChange: setL
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dim, {
						label: "Width",
						value: w,
						min: BESPOKE_BOUNDS.w[0],
						max: BESPOKE_BOUNDS.w[1],
						unit,
						onChange: setW
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dim, {
						label: "Depth",
						value: d,
						min: BESPOKE_BOUNDS.d[0],
						max: BESPOKE_BOUNDS.d[1],
						unit,
						onChange: setD
					})
				]
			}),
			quote.errors.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 text-sm text-bronze",
				role: "alert",
				children: quote.errors.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: e }, e))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "tabular mt-6 text-2xl",
				children: formatMoney(quote.price, market)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: quote.errors.length > 0,
				className: cn("mt-4 h-12 px-6 text-sm tracking-[0.14em] uppercase disabled:opacity-40", cta),
				onClick: () => addLine({
					slug: quote.parent.slug,
					bespoke: {
						l,
						w,
						d,
						price: quote.price
					}
				}),
				children: "Add bespoke cover"
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex items-center justify-center border border-stone bg-surface p-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border border-bronze bg-chalk",
				style: {
					width: `${Math.min(100, w / BESPOKE_BOUNDS.w[1] * 100)}%`,
					aspectRatio: `${Math.max(w, 1)} / ${Math.max(l, 1)}`,
					maxHeight: 420
				},
				role: "img",
				"aria-label": `Proportion ${l} by ${w} centimetres, depth ${d}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full w-full",
					style: { boxShadow: `inset 0 0 0 ${Math.max(4, d / 4)}px #E2DDD3` }
				})
			})
		})]
	});
}
function Dim({ label, value, min, max, unit, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "block",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "flex justify-between text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "tabular",
				children: formatDim(value, unit)
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			type: "range",
			min,
			max,
			value,
			onChange: (e) => onChange(Number(e.target.value)),
			className: "mt-2 w-full accent-[#6E5A40]",
			"aria-valuemin": min,
			"aria-valuemax": max,
			"aria-valuenow": value,
			"aria-valuetext": formatDim(value, unit)
		})]
	});
}
//#endregion
export { BespokePage as component };
