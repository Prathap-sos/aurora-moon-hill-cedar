import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
import { u as formatMoney, y as products } from "./router-pebYsDxn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/finder-BLlPsb9r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var positions = [
	"Side",
	"Back",
	"Stomach"
];
var firms = [
	"Plush",
	"Med-Firm",
	"Firm"
];
var climates = [
	"Hot climate",
	"Shared bed",
	"Standard"
];
function FinderPage() {
	const market = useStore((s) => s.market);
	const addLine = useStore((s) => s.addLine);
	const [step, setStep] = (0, import_react.useState)(0);
	const [position, setPosition] = (0, import_react.useState)(null);
	const [firm, setFirm] = (0, import_react.useState)(null);
	const [climate, setClimate] = (0, import_react.useState)(null);
	const matches = (0, import_react.useMemo)(() => {
		return products.filter((p) => p.tier === "mattress").filter((p) => !firm || p.firmness === firm).slice(0, 2);
	}, [firm]);
	const options = step === 0 ? positions : step === 1 ? firms : climates;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise mx-auto max-w-5xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Ergonomics"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-light",
				children: "Find your foundation"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 max-w-lg text-sm text-ink-soft",
				children: "Posture, firmness, climate. No ratings, no countdown."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex gap-2 text-xs tracking-wide uppercase",
				children: [
					"Position",
					"Firmness",
					"Climate"
				].map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: i === step ? "border border-ink px-3 py-2" : "border border-stone px-3 py-2 text-ink-soft",
					children: label
				}, label))
			}),
			step < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-3 md:grid-cols-3",
				children: options.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "border border-stone bg-surface px-4 py-8 text-left font-display text-2xl transition hover:-translate-y-0.5",
					onClick: () => {
						if (step === 0) setPosition(opt);
						if (step === 1) setFirm(opt);
						if (step === 2) setClimate(opt);
						setStep((s) => s + 1);
					},
					children: opt
				}, opt))
			}),
			step === 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid gap-4 md:grid-cols-2",
				children: matches.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "border border-stone bg-surface p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-[11px] tracking-[0.16em] text-bronze-muted uppercase",
							children: [
								position,
								" · ",
								climate
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display mt-2 text-3xl font-light",
							children: p.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-ink-soft",
							children: p.blurb
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 h-1 bg-stone",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-1 bg-bronze",
								style: { width: `${p.softness}%` }
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 tabular",
							children: formatMoney(p.prices[market], market)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/product/$slug",
								params: { slug: p.slug },
								className: "text-bronze",
								children: "View"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => addLine({ slug: p.slug }),
								children: "Add to bag"
							})]
						})
					]
				}, p.slug))
			})
		]
	});
}
//#endregion
export { FinderPage as component };
