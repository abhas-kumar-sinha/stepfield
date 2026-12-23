globalThis.__nitro_main__ = import.meta.url;
import { H3Core, HTTPError, NodeResponse, composeMiddleware, createMatcherFromFind, defineHandler, defineLazyEventHandler, headers, memoizeRouteRulesMatcher, serve as serve$1, toEventHandler } from "./_libs/h3+rou3+srvx.mjs";
import { promises } from "node:fs";
import { Readable } from "node:stream";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/polyfills/fast-response.mjs
if (globalThis.Response !== NodeResponse) globalThis.Response = NodeResponse;
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/_libs/hookable.mjs
function e$2(t, n, r, i) {
	for (let a = r; a < t.length; a += 1) try {
		let r = i ? i.run(() => t[a](...n)) : t[a](...n);
		if (r && typeof r.then == `function`) return Promise.resolve(r).then(() => e$2(t, n, a + 1, i));
	} catch (e) {
		return Promise.reject(e);
	}
}
var t$1 = class {
	_hooks;
	constructor() {
		this._hooks = {};
	}
	hook(e, t) {
		return !e || typeof t != `function` ? () => {} : (this._hooks[e] = this._hooks[e] || [], this._hooks[e].push(t), () => {
			t &&= (this.removeHook(e, t), void 0);
		});
	}
	removeHook(e, t) {
		let n = this._hooks[e];
		if (n) {
			let r = n.indexOf(t);
			r !== -1 && n.splice(r, 1), n.length === 0 && (this._hooks[e] = void 0);
		}
	}
	callHook(t, ...n) {
		let r = this._hooks[t];
		if (r && r.length !== 0) return e$2(r.slice(), n, 0);
	}
};
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/_libs/ufo.mjs
var e$1 = /%2f/gi;
function t(e = ``) {
	try {
		return decodeURIComponent(`` + e);
	} catch {
		return `` + e;
	}
}
function n(n) {
	return t(n.replace(e$1, `%252F`));
}
var r = /\/$|\/\?|\/#/;
function a(e = ``, t) {
	return t ? r.test(e) : e.endsWith(`/`);
}
function o(e = ``, t) {
	if (!t) return (a(e) ? e.slice(0, -1) : e) || `/`;
	if (!a(e, !0)) return e || `/`;
	let n = e, r = ``, i = e.indexOf(`#`);
	i !== -1 && (n = e.slice(0, i), r = e.slice(i));
	let [o, ...s] = n.split(`?`);
	return ((o.endsWith(`/`) ? o.slice(0, -1) : o) || `/`) + (s.length > 0 ? `?${s.join(`?`)}` : ``) + r;
}
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/api-CLJ3wS7K.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/api-CLJ3wS7K.js",
		"etag": "\"9q6~tFk76fgNe8V0KQLgx_WqA0fRU8T48qQbGpYrKn1Sxbs\"",
		"mtime": "2026-12-23T21:09:43.945Z",
		"size": 10054
	},
	"/assets/approvals-CYcTL3GH.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/approvals-CYcTL3GH.js",
		"etag": "\"3u1~n6WaGx0zse6-So1xsdgbbXFW6-qYojapZbG6b0pZSog\"",
		"mtime": "2026-12-23T21:09:43.945Z",
		"size": 4033
	},
	"/assets/audit-CM0rMlPt.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/audit-CM0rMlPt.js",
		"etag": "\"31c~cywtkKBVsWzJcipqtDbNbygemCWtbkOkcTwCdqwL5XU\"",
		"mtime": "2026-12-23T21:09:43.950Z",
		"size": 3116
	},
	"/assets/auth-card-Sl4ZXC7s.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/auth-card-Sl4ZXC7s.js",
		"etag": "\"1gv~l3oDtp601Z-QbI_6W8IcNMsf-vPROiE3xK0Y6UWMdgg\"",
		"mtime": "2026-12-23T21:09:43.945Z",
		"size": 1567
	},
	"/assets/auth-split-shell-8PEdicer.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/auth-split-shell-8PEdicer.js",
		"etag": "\"vs6~GIxTMzPQoxTbe_OO6LSZNMd8s94_i8bV2kzOrzlQV-0\"",
		"mtime": "2026-12-23T21:09:43.951Z",
		"size": 32646
	},
	"/assets/board-CKPQlh79.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/board-CKPQlh79.js",
		"etag": "\"75l7~xelWiAEcrNMPQULPFPKi12Z7ESmhmG0mbgl-2f2KBYs\"",
		"mtime": "2026-12-23T21:09:43.946Z",
		"size": 235175
	},
	"/assets/check-BIBYgACD.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/check-BIBYgACD.js",
		"etag": "\"4p~HQ6vBw182v3LYGzWPKTPneZN3SkCjieCQDU_jiafvoU\"",
		"mtime": "2026-12-23T21:09:43.952Z",
		"size": 153
	},
	"/assets/connections-DqMDz3RK.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/connections-DqMDz3RK.js",
		"etag": "\"fg7~9lwpOIHOXxBl_oskf_KX6rwalySQjMaNMdi6GuzTE4I\"",
		"mtime": "2026-12-23T21:09:43.948Z",
		"size": 15879
	},
	"/assets/d3-interpolate-W8a65rO5.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/d3-interpolate-W8a65rO5.js",
		"etag": "\"eog~GaWSktvzf2R8nUF6226ueS8eWb6PeaYrfZ1mUx_uKy8\"",
		"mtime": "2026-12-23T21:09:43.952Z",
		"size": 15120
	},
	"/assets/deployments-B9ac2sCB.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/deployments-B9ac2sCB.js",
		"etag": "\"579~Wf8N7LbFi9W02_7kJrCd6kI1j19jvRS5lqnBgwBrWic\"",
		"mtime": "2026-12-23T21:09:43.950Z",
		"size": 5353
	},
	"/assets/incidents-C1CYeMKP.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/incidents-C1CYeMKP.js",
		"etag": "\"39p~OiLbsR2tQzk9aqkmG4oTTVR2x_EmMZy-5Al1VdeM7Qo\"",
		"mtime": "2026-12-23T21:09:43.952Z",
		"size": 3385
	},
	"/assets/index-DqfDDHV1.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/index-DqfDDHV1.js",
		"etag": "\"gfm6~6BVci0PdrWGLLoenHL8q4WndJ0MtTVGaFUKFgY3qCAs\"",
		"mtime": "2026-12-23T21:09:43.943Z",
		"size": 540358
	},
	"/assets/invite._id-DjrjLL-7.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/invite._id-DjrjLL-7.js",
		"etag": "\"1j5~pEjq7zjhjSGHYx-EUBJrPEJNStH9zIbehK7Pi6EE_RY\"",
		"mtime": "2026-12-23T21:09:43.950Z",
		"size": 1637
	},
	"/assets/key-round-HEpftYdt.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/key-round-HEpftYdt.js",
		"etag": "\"c0~UBvv-4XAJnxEGUi8C4yKa6l8LQM2a7i7aysIA2MhE2g\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 384
	},
	"/assets/logs-DWhkyQ9u.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/logs-DWhkyQ9u.js",
		"etag": "\"1fmb~C6AH1iVy39Yrd8htNGaHgmloY6URpGpXmrdfWNeJ9GM\"",
		"mtime": "2026-12-23T21:09:43.952Z",
		"size": 48843
	},
	"/assets/mcp-DQeVPgoJ.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/mcp-DQeVPgoJ.js",
		"etag": "\"4ou~tOGoMe8Zz0I_PGyd3JG1Rx9wy399tKvZ5jew0XPuhoE\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 4894
	},
	"/assets/oauth.consent-KpigIAze.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/oauth.consent-KpigIAze.js",
		"etag": "\"4ld~95_O6dr9IDBd_EWBTaZHI9S1HPY8QHJ_wlOcnWdYJGw\"",
		"mtime": "2026-12-23T21:09:43.952Z",
		"size": 4781
	},
	"/assets/oauth.select-org-C51ewBHJ.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/oauth.select-org-C51ewBHJ.js",
		"etag": "\"2cs~j17wvrvdb52dYxFSw_NnFMBsAr5xxou87KqxLdZApv0\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 2460
	},
	"/assets/reset-password-DpFyZG4w.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/reset-password-DpFyZG4w.js",
		"etag": "\"2dh~Gd_tTLripdZkohVtl1x_9vx81NvXdWjBng1OEHO1Ae4\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 2481
	},
	"/assets/routes-DyYNWY4s.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/routes-DyYNWY4s.js",
		"etag": "\"9q8~E8hy7nZ549PkooASOAOHsmtGzkdi6cYUZd_TvQdIDx0\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 10056
	},
	"/assets/settings-DCow2RmH.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/settings-DCow2RmH.js",
		"etag": "\"5fs~-pPxwukUxyqdEolGMuVR49hUe5ct9lKIWmI6FrWoIjw\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 5628
	},
	"/assets/sign-in-DUAhh7uR.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/sign-in-DUAhh7uR.js",
		"etag": "\"ah~U9sqFqyg3u8MsrbpHDQKaBXXi3bxHg8eVJLYCffofBk\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 337
	},
	"/assets/sign-up-ZbGEoF-f.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/sign-up-ZbGEoF-f.js",
		"etag": "\"ah~2l2oWHPimCzAO1xxrJZbT8I4ZV6Ne9W9OmME8y9ijiw\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 337
	},
	"/assets/spend-CXLT4XmB.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/spend-CXLT4XmB.js",
		"etag": "\"c9pu~5JBR-hPLwYc2AcCM586z-ufAm2cDjjiHFlNj0i6qR5Q\"",
		"mtime": "2026-12-23T21:09:43.967Z",
		"size": 403262
	},
	"/assets/styles-C8weHECP.css": {
		"type": "text/css; charset=utf-8",
		"path": "../public/assets/styles-C8weHECP.css",
		"etag": "\"1n37~58lGYzZx-91JFaQdy6rvOvNbdUzhR5NGJ-i63CbZSD8\"",
		"mtime": "2026-12-23T21:09:43.969Z",
		"size": 56423
	},
	"/assets/two-factor-BEpkx1I3.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/two-factor-BEpkx1I3.js",
		"etag": "\"1rv~_MLxWSgjYK0Fb_r4J-2yH9WEoZyfm6NIXzXIJdLwyCE\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 1919
	},
	"/assets/ui-CrbHC9Sq.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/ui-CrbHC9Sq.js",
		"etag": "\"48i~bl22ZqLJv9IBZhv3YImyLX1LqpCWWMkJ1TPQ_CqSNWU\"",
		"mtime": "2026-12-23T21:09:43.970Z",
		"size": 4370
	},
	"/assets/useMutation-DNLjR6Me.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/useMutation-DNLjR6Me.js",
		"etag": "\"27k~Gyqk7gT4KW55dUTkvH86d_1vGiqXrRcDjorJRlSQl6g\"",
		"mtime": "2026-12-23T21:09:43.958Z",
		"size": 2292
	},
	"/assets/verify-email-CdgtLONp.js": {
		"type": "text/javascript; charset=utf-8",
		"path": "../public/assets/verify-email-CdgtLONp.js",
		"etag": "\"up~gancbI_abfwND1phnGPlmkfqo1dvaL-C2UgBvLX_x48\"",
		"mtime": "2026-12-23T21:09:43.970Z",
		"size": 985
	}
};
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/public-assets.mjs
var ENCODING_EXTS = Object.assign(Object.create(null), {
	br: ".br",
	gzip: ".gz",
	zstd: ".zst"
});
function createPublicAssetsLookup(manifest) {
	let entries;
	let dirs;
	function load() {
		entries = /* @__PURE__ */ new Map();
		dirs = /* @__PURE__ */ new Map();
		for (const id in manifest) {
			entries.set(id, manifest[id]);
			if (id.endsWith("/index.html")) {
				const dir = id.slice(0, -11) || "/";
				dirs.set(dir, id);
				if (!(dir in manifest)) entries.set(dir, DIR);
			}
		}
		return entries;
	}
	function resolveCopy(id) {
		const n = id.length;
		const encoding = id.charCodeAt(n - 3) === 46 ? id.endsWith("br") ? "br" : id.endsWith("gz") ? "gzip" : void 0 : id.charCodeAt(n - 4) === 46 && id.endsWith("zst") ? "zstd" : void 0;
		if (encoding) {
			const plainId = id.slice(0, -ENCODING_EXTS[encoding].length);
			const entry = entries.get(plainId);
			return entry && serve(plainId, entry, encoding);
		}
	}
	return {
		hasAsset(id) {
			return (entries || load()).has(id) || !!resolveCopy(id);
		},
		isAssetFile(id) {
			const map = entries || load();
			const entry = map.get(id);
			if (entry?.etag !== void 0) return true;
			if (entry || id.endsWith("/")) {
				const dir = id.length > 1 && id.endsWith("/") ? id.slice(0, -1) : id;
				if (map.get(dirs.get(dir))?.etag !== void 0) return true;
			}
			return !!resolveCopy(id);
		},
		hasEncodedVariants(id) {
			const map = entries || load();
			return !!(map.get(id)?.variants || map.get(dirs.get(id))?.variants);
		},
		resolveAsset(id, encodings) {
			const map = entries || load();
			const found = map.get(id);
			const entry = found === DIR ? void 0 : found;
			const indexId = dirs.get(id);
			const index = indexId && map.get(indexId);
			for (const encoding of encodings) {
				const served = entry && serve(id, entry, encoding) || !encoding && resolveCopy(id) || index && serve(indexId, index, encoding);
				if (served) return served;
			}
		}
	};
}
var DIR = {};
var lookup = createPublicAssetsLookup(public_assets_data_default);
var hasAsset = lookup.hasAsset;
lookup.isAssetFile;
var hasEncodedVariants = lookup.hasEncodedVariants;
var resolveAsset = lookup.resolveAsset;
function serve(id, entry, encoding) {
	if (!encoding) return entry.etag === void 0 ? void 0 : entry._served ??= {
		id,
		asset: entry
	};
	const ext = ENCODING_EXTS[encoding];
	const variant = ext && entry.variants?.[encoding];
	if (variant) return variant._served ??= {
		id,
		asset: {
			type: entry.type,
			encoding,
			etag: variant.etag,
			mtime: variant.mtime ?? entry.mtime,
			size: variant.size,
			path: entry.path + ext
		}
	};
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/public-assets-node.mjs
var MAX_BUFFERED_SIZE = 2 ** 30;
function readAsset(id, { encoding, range } = {}) {
	const entry = public_assets_data_default[id];
	const assetPath = entry.path + (encoding ? ENCODING_EXTS[encoding] : "");
	const size = (encoding ? entry.variants?.[encoding]?.size : entry.size) ?? 0;
	const main = globalThis.__nitro_main__;
	const path = main ? resolve(dirname(fileURLToPath(main)), assetPath) : assetPath;
	return (range || size > MAX_BUFFERED_SIZE ? readStream(path, range) : promises.readFile(path)).catch((error) => {
		if (error?.code !== "ENOENT") throw error;
	});
}
async function readStream(path, range) {
	const handle = await promises.open(path);
	return Readable.toWeb(handle.createReadStream(range && {
		start: range.start,
		end: range.end
	}));
}
// #nitro/virtual/public-assets
function isPublicAssetBaseURL(id = "") {
	return id.startsWith("/assets/");
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var encodingsCache = /* @__PURE__ */ new Map();
var noCacheHeaders = { "cache-control": "no-store" };
var RANGE_RE = /^bytes=(\d*)-(\d*)$/i;
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	const path = o(event.url.pathname);
	const id = path.includes("%") ? n(path) : path;
	if (!hasAsset(id) && !isPublicAssetBaseURL(id)) return;
	const served = resolveAsset(id, getEncodings(event.req.headers.get("accept-encoding") || ""));
	if (hasEncodedVariants(id)) {
		event.res.headers.append("Vary", "Accept-Encoding");
		event.res.errHeaders.append("Vary", "Accept-Encoding");
	}
	if (!served) {
		if (isPublicAssetBaseURL(id)) throw new HTTPError({
			status: 404,
			headers: noCacheHeaders
		});
		return;
	}
	const { asset } = served;
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", asset._lastModified ??= new Date(asset.mtime).toUTCString());
	const precondition = evaluatePreconditions(event.req.headers, asset);
	if (precondition === 412) throw new HTTPError({
		status: 412,
		headers: noCacheHeaders
	});
	if (precondition === 304) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	let range;
	if (!asset.encoding && asset.size > 0) {
		event.res.headers.set("Accept-Ranges", "bytes");
		const ifRange = event.req.headers.get("if-range");
		if (event.req.method === "GET" && (!ifRange || ifRange === asset.etag && !ifRange.startsWith("W/"))) range = parseRange(event.req.headers.get("range") || "", asset.size);
	}
	if (range === "unsatisfiable") throw new HTTPError({
		status: 416,
		headers: {
			...noCacheHeaders,
			"Content-Range": `bytes */${asset.size}`
		}
	});
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	const toBody = (data) => {
		if (data === null || data === void 0) throw new HTTPError({
			status: 404,
			headers: noCacheHeaders
		});
		if (event.req.method === "HEAD" && data instanceof ReadableStream) data.cancel().catch(() => {});
		if (!range) return data;
		const length = range.end - range.start + 1;
		event.res.status = 206;
		event.res.headers.set("Content-Range", `bytes ${range.start}-${range.end}/${asset.size}`);
		event.res.headers.set("Content-Length", length.toString());
		return data instanceof Uint8Array && data.byteLength > length ? data.subarray(range.start, range.end + 1) : data;
	};
	const data = readAsset(served.id, {
		encoding: asset.encoding,
		range
	});
	return typeof data?.then === "function" ? data.then(toBody) : toBody(data);
});
function evaluatePreconditions(headers, asset) {
	const ifMatch = headers.get("if-match");
	if (ifMatch === null ? isModifiedSince(asset.mtime, headers.get("if-unmodified-since")) : !matchesETag(ifMatch, asset.etag, true)) return 412;
	const ifNoneMatch = headers.get("if-none-match");
	if (ifNoneMatch === null ? isModifiedSince(asset.mtime, headers.get("if-modified-since")) === false : matchesETag(ifNoneMatch, asset.etag, false)) return 304;
}
function matchesETag(header, etag, strong) {
	if (header.trim() === "*") return true;
	if (!etag || strong && etag.startsWith("W/")) return false;
	const opaque = etag.replace(/^W\//, "");
	return header.split(",").some((candidate) => {
		candidate = candidate.trim();
		return strong ? candidate === etag : candidate.replace(/^W\//, "") === opaque;
	});
}
function isModifiedSince(mtime, header) {
	if (!header) return;
	const since = Date.parse(header);
	const modified = Date.parse(mtime);
	if (Number.isNaN(since) || Number.isNaN(modified)) return;
	return Math.floor(modified / 1e3) * 1e3 > since;
}
function getEncodings(header) {
	let encodings = encodingsCache.get(header);
	if (!encodings) {
		encodings = parseAcceptEncoding(header);
		if (header.length > 256) return encodings;
		if (encodingsCache.size >= 64) encodingsCache.delete(encodingsCache.keys().next().value);
		encodingsCache.set(header, encodings);
	}
	return encodings;
}
function parseAcceptEncoding(header) {
	const weights = /* @__PURE__ */ new Map();
	for (const entry of header.split(",")) {
		const [name, ...parameters] = entry.split(";");
		const quality = parameters.map((parameter) => parameter.trim().split("=")).find(([key]) => key.trim().toLowerCase() === "q")?.[1];
		const weight = quality === void 0 ? 1 : Number.parseFloat(quality);
		const token = name.trim().toLowerCase();
		weights.set(token, Math.max(weights.get(token) ?? 0, Number.isNaN(weight) ? 1 : weight));
	}
	const encodings = [...Object.keys(ENCODING_EXTS), "identity"].map((name) => ({
		encoding: name === "identity" ? "" : name,
		weight: weights.get(name) ?? weights.get("*") ?? 0
	})).filter((entry) => entry.weight > 0).sort((a, b) => b.weight - a.weight).map((entry) => entry.encoding);
	return encodings.includes("") ? encodings : [...encodings, ""];
}
function parseRange(header, size) {
	const match = RANGE_RE.exec(header);
	if (!match || size === 0) return;
	const [, startStr, endStr] = match;
	if (!startStr) {
		if (!endStr) return;
		const suffix = Number(endStr);
		if (suffix === 0) return "unsatisfiable";
		return {
			start: Math.max(size - suffix, 0),
			end: size - 1
		};
	}
	const start = Number(startStr);
	if (endStr && Number(endStr) < start) return;
	if (start >= size) return "unsatisfiable";
	return {
		start,
		end: endStr ? Math.min(Number(endStr), size - 1) : size - 1
	};
}
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = {
		route: "/assets/**",
		rank: 0,
		rules: [{
			name: "headers",
			route: "/assets/**",
			handler: headers,
			options: { "cache-control": "public, max-age=31536000, immutable" }
		}]
	};
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		let s = p.split("/");
		let l = s.length;
		let _w;
		if (l > 1) {
			if (s[1] === "assets") r.push(l > 2 ? {
				data: $0,
				params: {
					"0": _w = p.slice(8),
					_: _w
				}
			} : {
				data: $0,
				params: {}
			});
		}
		return r.reverse();
	};
})();
var _lazy_d1de775ec3dd2a36 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_d1de775ec3dd2a36
	};
	return ((_m, p) => {
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		const w = p.slice(1);
		return {
			data,
			params: w ? {
				"0": w,
				_: w
			} : {}
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/error/utils.mjs
function createErrorHeaders(error, event, unhandled) {
	const headers = new Headers(unhandled ? {} : error.headers);
	const errHeaders = event.res?.errHeaders;
	if (errHeaders) for (const [name, value] of errHeaders) if (name === "set-cookie") headers.append(name, value);
	else headers.set(name, value);
	return headers;
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
			const path = url.pathname === baseURL.slice(0, -1) ? "" : url.pathname.slice(1);
			return {
				status: 302,
				headers: new Headers({ location: `${baseURL}${path}${url.search}` })
			};
		}
	}
	const headers = createErrorHeaders(error, event, unhandled);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => {
		event.context.routeRules = getRouteRules(event.req.method, event.url.pathname).routeRules;
		return findRoute(event.req.method, event.url.pathname);
	};
	h3App["~middleware"].push(createRouteRulesMiddleware());
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~middleware"].push(createCacheRuleMiddleware());
	return h3App;
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new t$1();
}
function getRouteRules(method, pathname) {
	return matchRouteRules(method, pathname);
}
function createRouteRulesMiddleware() {
	const middleware = (event, next) => {
		const { rules, cache } = resolveRouteRuleChains(event.req.method, event.url.pathname);
		if (cache) event[kCacheRule] = cache;
		return rules ? rules(event, next) : next();
	};
	return markUntraced(middleware);
}
function createCacheRuleMiddleware() {
	const middleware = (event, next) => {
		const cache = event[kCacheRule];
		return cache ? cache(event, next) : next();
	};
	return markUntraced(middleware);
}
var _matchRouteRules;
function matchRouteRules(method, pathname) {
	return (_matchRouteRules ??= memoizeRouteRulesMatcher(createMatcherFromFind(findRouteRules)))(method, pathname);
}
var kCacheRule = /* @__PURE__ */ Symbol("nitro.cacheRule");
var _routeRuleChains = /* @__PURE__ */ new WeakMap();
function resolveRouteRuleChains(method, pathname) {
	const { matchedRules, routeRuleMiddleware } = matchRouteRules(method, pathname);
	if (routeRuleMiddleware.length === 0) return {};
	let chains = _routeRuleChains.get(routeRuleMiddleware);
	if (!chains) {
		const hasCache = !!matchedRules.cache?.handler;
		const rules = hasCache ? routeRuleMiddleware.slice(0, -1) : routeRuleMiddleware;
		chains = {
			rules: rules.length > 0 ? composeMiddleware(rules) : void 0,
			cache: hasCache ? routeRuleMiddleware.at(-1) : void 0
		};
		_routeRuleChains.set(routeRuleMiddleware, chains);
	}
	return chains;
}
function markUntraced(middleware) {
	middleware.__traced__ = true;
	return middleware;
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/_libs/croner.mjs
function e(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = e >= 0 && e < 100, c = Date.UTC(s ? e + 400 : e, t, n, r, i, a, o);
	return s ? c - 126227808e5 : c;
}
e(1, 0, 1);
var D = (e) => (e < 10 ? `0` : ``) + e;
({
	everyMinute: `Every minute`,
	everySecond: `Every second`,
	everyXMinutes: (e) => `every ${e} minutes`,
	everyXSeconds: (e) => `every ${e} seconds`,
	everyXHours: (e) => `of every ${e} hours`,
	everyXMonths: (e) => `every ${e} months`,
	everyXYears: (e) => `every ${e} years`,
	timeOfDay: (e, t, n) => `${D(e)}:${D(t)}` + (n === void 0 ? `` : `:${D(n)}`),
	atTime: (e) => `At ${e}`,
	atTimeAndEveryXSeconds: (e, t) => `At ${e}, every ${t} seconds`,
	atTimeAtSecond: (e, t) => `At ${e}, at second ${t}`,
	atPhrase: (e) => `At ${e}`,
	onPhrase: (e) => `on ${e}`,
	inPhrase: (e) => `in ${e}`,
	secondPhrase: (e) => `second ${e}`,
	minutePhrase: (e) => `minute ${e}`,
	minutePastEveryHourPhrase: (e) => `${e} past every hour`,
	hourPhrase: (e) => `of hour ${e}`,
	everyPastPhrase: (e, t) => `${e} past ${t}`,
	pastHourPhrase: (e) => `hour ${e}`,
	yearPhrase: (e) => `year ${e}`,
	dayPhrase: (e) => `day ${e}`,
	lastDayOfMonth: `the last day of the month`,
	lastWeekdayOfMonth: `the last weekday of the month`,
	weekdayNearestDay: (e) => `the weekday nearest day ${e}`,
	lastDayOfWeekOfMonth: (e) => `the last ${e} of the month`,
	nthDayOfWeekOfMonth: (e, t) => `the ${e}${[
		`st`,
		`nd`,
		`rd`
	][e - 1] ?? `th`} ${t} of the month`,
	ifAlso: (e) => `(if it is also ${e})`,
	ifAlsoOneOf: (e) => `(if it is also one of: ${e})`,
	and: `and`,
	serialAnd: `, and`,
	or: `or`,
	dayNames: [
		`Sunday`,
		`Monday`,
		`Tuesday`,
		`Wednesday`,
		`Thursday`,
		`Friday`,
		`Saturday`
	],
	monthNames: [
		`January`,
		`February`,
		`March`,
		`April`,
		`May`,
		`June`,
		`July`,
		`August`,
		`September`,
		`October`,
		`November`,
		`December`
	]
}).timeOfDay;
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/server-entry
var serverEntryOptions = {};
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/serve.mjs
function resolveServeOptions(opts) {
	const { port, hostname, tls, ...entryOptions } = serverEntryOptions;
	const env = globalThis.process?.env || {};
	const _parsedPort = Number.parseInt(env.NITRO_PORT || env.PORT || "");
	const cert = env.NITRO_SSL_CERT;
	const key = env.NITRO_SSL_KEY;
	const socketPath = env.NITRO_UNIX_SOCKET;
	const resolved = {
		...entryOptions,
		port: Number.isNaN(_parsedPort) ? port ?? 3e3 : _parsedPort,
		hostname: env.NITRO_HOST || env.HOST || hostname,
		tls: cert && key ? {
			cert,
			key
		} : tls,
		...opts,
		plugins: [...tracingSrvxPlugins, ...opts.plugins || []]
	};
	for (const runtime of [
		"node",
		"bun",
		"deno"
	]) if (entryOptions[runtime] && opts[runtime]) resolved[runtime] = {
		...entryOptions[runtime],
		...opts[runtime]
	};
	if (socketPath) {
		resolved.node = {
			...resolved.node,
			path: socketPath
		};
		resolved.bun = {
			...resolved.bun,
			unix: socketPath
		};
		resolved.deno = {
			...resolved.deno,
			path: socketPath
		};
	}
	return resolved;
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/runtime/internal/shutdown.mjs
function setupCloseHooks(server) {
	const closeServer = server.close.bind(server);
	let shutdown;
	let closeHooks;
	server.close = (closeActiveConnections) => {
		const closing = closeServer(closeActiveConnections);
		shutdown ??= callShutdownHooks({
			timeout: resolveShutdownTimeout(server),
			closing
		});
		return closing.finally(() => closeHooks ??= shutdown.then(callCloseHooks));
	};
}
async function callCloseHooks() {
	try {
		await useNitroHooks().callHook("close");
	} catch (error) {
		console.error("[nitro] Error while calling `close` hooks:", error);
	}
}
async function callShutdownHooks({ timeout, closing }) {
	const controller = new AbortController();
	let pending = 0;
	let timer;
	await new Promise((resolve) => {
		timer = setTimeout(() => {
			console.warn(`[nitro] Shutdown did not finish within ${timeout}ms.`);
			controller.abort();
			resolve();
		}, timeout);
		const waitUntil = (promise) => {
			pending++;
			Promise.resolve(promise).catch((error) => console.error("[nitro] Error while shutting down:", error)).finally(() => --pending || resolve());
		};
		waitUntil(closing.catch(() => {}));
		waitUntil(Promise.resolve(useNitroHooks().callHook("shutdown", {
			waitUntil,
			signal: controller.signal
		})));
	});
	clearTimeout(timer);
}
function resolveShutdownTimeout(server) {
	const config = server.options?.gracefulShutdown;
	return (typeof config === "object" && config.gracefulTimeout || Number.parseInt(globalThis.process?.env?.SERVER_SHUTDOWN_TIMEOUT || "") || 5) * 1e3;
}
// ../../node_modules/.pnpm/nitro@3.0.26122300/node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var nitroApp = useNitroApp();
var server = serve$1(resolveServeOptions({ fetch: nitroApp.fetch }));
server.ready().catch((error) => {
	console.error("[nitro] Failed to start server:", error);
	process.exit(1);
});
setupCloseHooks(server);
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
