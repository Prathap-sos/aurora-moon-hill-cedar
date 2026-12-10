import { i as __toESM } from "../_runtime.mjs";
import { S as require_jsx_runtime, Y as require_react, b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as useStore } from "./store-DuSHYJ2C.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/login-C77L5kBC.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const setUser = useStore((s) => s.setUser);
	const user = useStore((s) => s.user);
	const navigate = useNavigate();
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [email, setEmail] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [note, setNote] = (0, import_react.useState)("");
	function enter(next) {
		setUser(next);
		navigate({ to: "/account" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rise mx-auto max-w-md px-4 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] tracking-[0.18em] text-bronze-muted uppercase",
				children: "Account access"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "font-display mt-2 text-5xl font-light",
				children: mode === "reset" ? "Reset access" : mode === "signup" ? "Create account" : "Welcome back"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-ink-soft",
				children: "Orders, trials, and the bed profile you saved. No role switcher."
			}),
			user && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 border border-stone bg-surface px-4 py-3 text-sm",
				children: [
					"Already signed in as ",
					user.name,
					". ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/account",
						className: "text-bronze",
						children: "Open sanctuary"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "mt-8 flex h-12 w-full items-center justify-center gap-3 border border-stone bg-surface text-sm",
				onClick: () => enter({
					name: "Google guest",
					email: "guest@gmail.com",
					via: "google"
				}),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMark, {}), "Continue with Google"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-3 border border-stone text-xs tracking-wide uppercase",
				children: [
					"signin",
					"signup",
					"reset"
				].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setMode(m);
						setNote("");
					},
					className: mode === m ? "bg-ink py-3 text-chalk" : "py-3",
					children: m === "signin" ? "Sign in" : m === "signup" ? "Create" : "Reset"
				}, m))
			}),
			note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-bronze",
				children: note
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-6 space-y-3",
				onSubmit: (e) => {
					e.preventDefault();
					if (!email.includes("@")) {
						setNote("Enter a valid email.");
						return;
					}
					if (mode === "reset") {
						setNote("If that address exists, a reset note is queued.");
						return;
					}
					if (mode === "signup" && password.length < 8) {
						setNote("Use at least 8 characters.");
						return;
					}
					enter({
						name: name || email.split("@")[0],
						email,
						via: "email"
					});
				},
				children: [
					mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						value: name,
						onChange: (e) => setName(e.target.value),
						placeholder: "Full name",
						className: "h-12 w-full border border-stone bg-surface px-3",
						required: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "email",
						value: email,
						onChange: (e) => setEmail(e.target.value),
						placeholder: "you@example.com",
						className: "h-12 w-full border border-stone bg-surface px-3",
						required: true
					}),
					mode !== "reset" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "password",
						value: password,
						onChange: (e) => setPassword(e.target.value),
						placeholder: "Password",
						className: "h-12 w-full border border-stone bg-surface px-3",
						required: mode === "signin",
						minLength: mode === "signup" ? 8 : void 0
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "h-12 w-full bg-bronze text-sm tracking-[0.14em] text-chalk uppercase",
						children: mode === "reset" ? "Send reset link" : mode === "signup" ? "Create account" : "Sign in"
					})
				]
			})
		]
	});
}
function GoogleMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 48 48",
		"aria-hidden": true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#EA4335",
				d: "M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285F4",
				d: "M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#FBBC05",
				d: "M10.53 28.59A14.5 14.5 0 0 1 9.77 24c0-1.6.28-3.14.76-4.59l-7.98-6.19A24 24 0 0 0 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34A853",
				d: "M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
			})
		]
	});
}
//#endregion
export { LoginPage as component };
