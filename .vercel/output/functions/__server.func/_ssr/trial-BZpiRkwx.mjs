import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/trial-BZpiRkwx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var steps = [
	"Select item",
	"Slot",
	"Confirm"
];
function TrialPage() {
	const [step, setStep] = (0, import_react.useState)(0);
	const [item, setItem] = (0, import_react.useState)("Atelier Hybrid");
	const [slot, setSlot] = (0, import_react.useState)("Saturday morning");
	const [done, setDone] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise mx-auto max-w-xl px-4 py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Care"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display text-5xl font-light",
				children: "Trial & white-glove"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 flex gap-2 text-xs uppercase tracking-wide",
				children: steps.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: i === step ? "bg-ink px-3 py-2 text-chalk" : "border border-stone px-3 py-2",
					children: [
						i + 1,
						" ",
						s
					]
				}, s))
			}),
			!done && step === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				className: "mt-8 space-y-2 text-sm",
				children: [[
					"Atelier Hybrid",
					"Mulberry Loft",
					"Stone Linen"
				].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "flex items-center gap-2 border border-stone bg-surface px-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "radio",
						name: "item",
						checked: item === n,
						onChange: () => setItem(n)
					}), n]
				}, n)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 h-12 w-full bg-bronze text-chalk",
					onClick: () => setStep(1),
					children: "Continue"
				})]
			}),
			!done && step === 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-2",
				children: [[
					"Thursday evening",
					"Saturday morning",
					"Monday white-glove"
				].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: slot === s ? "border border-ink bg-surface px-4 py-4 text-left" : "border border-stone px-4 py-4 text-left",
					onClick: () => setSlot(s),
					children: s
				}, s)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "mt-4 h-12 bg-bronze text-chalk",
					onClick: () => setStep(2),
					children: "Continue"
				})]
			}),
			!done && step === 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 border border-stone bg-surface p-5 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-ink-soft",
						children: [slot, ". Mattress trials stay 100 nights in India; stained pieces are excluded."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "mt-4 h-12 w-full bg-bronze text-chalk",
						onClick: () => setDone(true),
						children: "Confirm"
					})
				]
			}),
			done && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-8 text-sm",
				children: ["Request held. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/orders",
					className: "text-bronze",
					children: "Return to orders"
				})]
			})
		]
	});
}
//#endregion
export { TrialPage as component };
