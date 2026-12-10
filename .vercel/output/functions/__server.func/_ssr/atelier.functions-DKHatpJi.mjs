import { a as string, i as object, r as number, t as array } from "../_libs/zod.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/atelier.functions-DKHatpJi.js
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var getAtelier = createServerFn({ method: "GET" }).handler(createSsrRpc("7d5453fd2651376fc4702903fac02eab2f56676a974fa61d2596f79bda5dd70c"));
var orderInput = object({
	email: string().email(),
	market: string(),
	mode: string(),
	total: number(),
	configVersion: string(),
	gateway: string(),
	lines: array(object({
		name: string(),
		qty: number(),
		spec: string()
	})).min(1)
});
var submitOrder = createServerFn({ method: "POST" }).validator(orderInput).handler(createSsrRpc("89d463dcd675a0952d2a4bc74c29c4f24d60a08bc97486b4fb29e6f455f62b57"));
var adjustStock = createServerFn({ method: "POST" }).validator(object({
	sku: string(),
	delta: number().int()
})).handler(createSsrRpc("923973fda1123ae4f3459da0bef1ca789190087f9242585b04632e59406e30e2"));
var advanceOrder = createServerFn({ method: "POST" }).validator(object({ id: string() })).handler(createSsrRpc("684574004741b031e0fb0b77eafb3888545088f0f54f6176ad006af95a6f864f"));
//#endregion
export { submitOrder as i, advanceOrder as n, getAtelier as r, adjustStock as t };
