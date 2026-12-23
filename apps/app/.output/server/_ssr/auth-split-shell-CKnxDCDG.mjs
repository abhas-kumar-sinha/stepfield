import { __toESM } from "../_runtime.mjs";
import { CONSOLE_CONFIG, StepfieldMark, authClient } from "./router-R3FQ48pc.mjs";
import { Link, useNavigate } from "../_libs/@tanstack/react-router+[2...].mjs";
import { require_lucide_react } from "../_libs/lucide-react.mjs";
import { require_react } from "../_libs/react.mjs";
import { require_jsx_dev_runtime } from "../_libs/react3.mjs";
// node_modules/.nitro/vite/services/ssr/assets/auth-split-shell-CKnxDCDG.js
var import_lucide_react = require_lucide_react();
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/components/organic-mist.tsx";
var PALETTES = {
	titanium: {
		deep: [
			.055,
			.062,
			.074
		],
		mid: [
			.165,
			.195,
			.235
		],
		light: [
			.42,
			.48,
			.56
		],
		highlight: [
			.84,
			.88,
			.93
		],
		css: "linear-gradient(140deg, #0e1013 0%, #2a323c 46%, #6b7a8f 80%, #121519 100%)"
	},
	"cobalt-steel": {
		deep: [
			.045,
			.062,
			.095
		],
		mid: [
			.115,
			.185,
			.295
		],
		light: [
			.285,
			.435,
			.625
		],
		highlight: [
			.78,
			.87,
			.96
		],
		css: "linear-gradient(140deg, #0b1018 0%, #1d2f4b 48%, #496fa0 82%, #0e141f 100%)"
	},
	"steel-teal": {
		deep: [
			.045,
			.075,
			.078
		],
		mid: [
			.105,
			.225,
			.24
		],
		light: [
			.255,
			.485,
			.505
		],
		highlight: [
			.75,
			.9,
			.9
		],
		css: "linear-gradient(140deg, #0b1314 0%, #1b393d 48%, #417c81 82%, #0e1617 100%)"
	},
	"champagne-bronze": {
		deep: [
			.072,
			.064,
			.052
		],
		mid: [
			.235,
			.195,
			.145
		],
		light: [
			.535,
			.445,
			.325
		],
		highlight: [
			.91,
			.84,
			.72
		],
		css: "linear-gradient(140deg, #12100d 0%, #3c3225 48%, #887153 82%, #171410 100%)"
	},
	"pewter-sage": {
		deep: [
			.055,
			.072,
			.062
		],
		mid: [
			.155,
			.215,
			.18
		],
		light: [
			.365,
			.475,
			.41
		],
		highlight: [
			.81,
			.88,
			.83
		],
		css: "linear-gradient(140deg, #0e1210 0%, #27372e 48%, #5d7968 82%, #111613 100%)"
	},
	"copper-alloy": {
		deep: [
			.074,
			.052,
			.048
		],
		mid: [
			.265,
			.14,
			.11
		],
		light: [
			.585,
			.315,
			.235
		],
		highlight: [
			.92,
			.74,
			.65
		],
		css: "linear-gradient(140deg, #130d0c 0%, #44241c 48%, #95503c 82%, #171110 100%)"
	},
	obsidian: {
		deep: [
			.052,
			.055,
			.06
		],
		mid: [
			.12,
			.13,
			.148
		],
		light: [
			.24,
			.265,
			.3
		],
		highlight: [
			.56,
			.61,
			.68
		],
		css: "linear-gradient(135deg, #0d0e10 0%, #1e2126 52%, #3d444d 88%, #101113 100%)"
	}
};
var VERT = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;
var FRAG = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform float uSeed;
uniform vec3 uDeep;
uniform vec3 uMid;
uniform vec3 uLight;
uniform vec3 uHighlight;
uniform float uHalftone;
uniform float uMetallic;
uniform float uGrain;

out vec4 outColor;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  v += 0.56 * noise(p);
  v += 0.28 * noise(p * 2.04 + vec2(5.2, 1.3));
  v += 0.16 * noise(p * 4.02 + vec2(1.7, 9.2));
  return v;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = vec2(uv.x * (uRes.x / max(uRes.y, 1.0)), uv.y);

  vec2 q = vec2(
    fbm(p * 1.1 + vec2(uTime * 0.07, uTime * 0.04) + uSeed),
    fbm(p * 1.1 + vec2(-uTime * 0.05, uTime * 0.06) + vec2(3.7, 8.1) + uSeed)
  );

  float field = fbm(p * 1.3 + q * 1.35 + vec2(uTime * 0.035, -uTime * 0.025));

  float pocketA = exp(-length((uv - vec2(0.72, 0.44)) * vec2(1.15, 1.45)) * 2.15);
  float pocketB = exp(-length((uv - vec2(0.24, 0.28)) * vec2(1.25, 1.35)) * 2.35);
  float tone = clamp(field * 0.78 + pocketA * 0.4 + pocketB * 0.22 - 0.12, 0.0, 1.0);

  vec3 col = mix(uDeep, uMid, smoothstep(0.06, 0.44, tone));
  col = mix(col, uLight, smoothstep(0.4, 0.76, tone));
  col = mix(col, uHighlight, smoothstep(0.74, 0.98, tone));

  if (uMetallic > 0.5) {
    vec2 grad = vec2(dFdx(field), dFdy(field)) * 18.0;
    vec3 N = normalize(vec3(-grad.x, -grad.y, 1.0));
    vec3 L = normalize(vec3(0.45, 0.55, 0.7));
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(N, H), 0.0), 18.0);

    float diag = uv.x * 0.68 + uv.y * 0.52 + (field - 0.5) * 0.24;
    float sheenA = exp(-pow((diag - 0.62) * 5.2, 2.0));
    float sheenB = exp(-pow((diag - 0.28) * 7.5, 2.0)) * 0.45;
    float brushed = (noise(vec2(uv.x * 6.0 + field * 1.4, gl_FragCoord.y * 0.42)) - 0.5) * 0.045;

    vec3 specTint = mix(uLight, uHighlight, 0.78);
    col += specTint * (spec * 0.26 + (sheenA * 0.22 + sheenB * 0.14));
    col += brushed * mix(vec3(0.55), uHighlight, 0.5);
  }

  float vig = smoothstep(0.0, 0.22, uv.x) * smoothstep(1.0, 0.78, uv.x) *
              smoothstep(0.0, 0.2, uv.y) * smoothstep(1.0, 0.8, uv.y);
  col = mix(uDeep * 0.84, col, 0.64 + 0.36 * vig);

  if (uHalftone > 0.5) {
    vec2 cell = fract(gl_FragCoord.xy / 6.0) - 0.5;
    float dotMask = smoothstep(0.32, 0.18, length(cell));
    col += dotMask * 0.032;
  }

  float g = (hash(gl_FragCoord.xy + fract(uTime * 0.35) * 17.0) - 0.5) * uGrain;
  float fineGrain = (hash(floor(gl_FragCoord.xy * 0.75) + 19.3) - 0.5) * (uGrain * 0.85);
  col += g + fineGrain;
  outColor = vec4(col, 1.0);
}
`;
function compile(gl, type, src) {
	const s = gl.createShader(type);
	if (!s) return null;
	gl.shaderSource(s, src);
	gl.compileShader(s);
	if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
		gl.deleteShader(s);
		return null;
	}
	return s;
}
function usePrefersReducedMotion() {
	const [reduced, setReduced] = import_react.useState(false);
	import_react.useEffect(() => {
		const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mq.matches);
		const onChange = (e) => setReduced(e.matches);
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);
	return reduced;
}
function OrganicMist({ palette, halftone = false, metallic = true, grain = .068, seed = 2.4, className = "" }) {
	const hostRef = import_react.useRef(null);
	const targetRef = import_react.useRef(PALETTES[palette]);
	const reducedMotion = usePrefersReducedMotion();
	import_react.useEffect(() => {
		targetRef.current = PALETTES[palette];
	}, [palette]);
	import_react.useEffect(() => {
		const host = hostRef.current;
		if (!host) return;
		const canvas = document.createElement("canvas");
		canvas.className = "absolute inset-0 size-full";
		canvas.setAttribute("aria-hidden", "true");
		const gl = canvas.getContext("webgl2", {
			alpha: false,
			antialias: false,
			depth: false,
			stencil: false,
			powerPreference: "low-power"
		});
		if (!gl) return;
		const vs = compile(gl, gl.VERTEX_SHADER, VERT);
		const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG);
		const prog = gl.createProgram();
		const buf = gl.createBuffer();
		if (!vs || !fs || !prog || !buf) return;
		gl.attachShader(prog, vs);
		gl.attachShader(prog, fs);
		gl.linkProgram(prog);
		if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
		gl.useProgram(prog);
		gl.bindBuffer(gl.ARRAY_BUFFER, buf);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
			-1,
			-1,
			3,
			-1,
			-1,
			3
		]), gl.STATIC_DRAW);
		const pos = gl.getAttribLocation(prog, "aPosition");
		gl.enableVertexAttribArray(pos);
		gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
		const uRes = gl.getUniformLocation(prog, "uRes");
		const uTime = gl.getUniformLocation(prog, "uTime");
		const uSeed = gl.getUniformLocation(prog, "uSeed");
		const uDeep = gl.getUniformLocation(prog, "uDeep");
		const uMid = gl.getUniformLocation(prog, "uMid");
		const uLight = gl.getUniformLocation(prog, "uLight");
		const uHighlight = gl.getUniformLocation(prog, "uHighlight");
		const uHalftone = gl.getUniformLocation(prog, "uHalftone");
		const uMetallic = gl.getUniformLocation(prog, "uMetallic");
		const uGrain = gl.getUniformLocation(prog, "uGrain");
		gl.uniform1f(uSeed, seed);
		gl.uniform1f(uHalftone, halftone ? 1 : 0);
		gl.uniform1f(uMetallic, metallic ? 1 : 0);
		gl.uniform1f(uGrain, grain);
		const cur = {
			deep: [...targetRef.current.deep],
			mid: [...targetRef.current.mid],
			light: [...targetRef.current.light],
			highlight: [...targetRef.current.highlight]
		};
		let t = 4.2;
		let raf = 0;
		let last = performance.now();
		const draw = () => {
			gl.uniform2f(uRes, canvas.width, canvas.height);
			gl.uniform1f(uTime, t);
			gl.uniform3fv(uDeep, cur.deep);
			gl.uniform3fv(uMid, cur.mid);
			gl.uniform3fv(uLight, cur.light);
			gl.uniform3fv(uHighlight, cur.highlight);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		};
		const resize = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
			const w = Math.max(1, Math.round(host.clientWidth * dpr));
			const h = Math.max(1, Math.round(host.clientHeight * dpr));
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
				gl.viewport(0, 0, w, h);
				draw();
			}
		};
		const tick = (now) => {
			raf = requestAnimationFrame(tick);
			const dt = Math.min((now - last) / 1e3, .05);
			last = now;
			if (!reducedMotion) t += dt;
			draw();
		};
		const ro = new ResizeObserver(resize);
		host.append(canvas);
		resize();
		ro.observe(host);
		if (!reducedMotion) raf = requestAnimationFrame(tick);
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			gl.deleteBuffer(buf);
			gl.deleteProgram(prog);
			gl.deleteShader(vs);
			gl.deleteShader(fs);
			gl.getExtension("WEBGL_lose_context")?.loseContext();
			canvas.remove();
		};
	}, [
		halftone,
		metallic,
		grain,
		seed,
		reducedMotion
	]);
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		ref: hostRef,
		"aria-hidden": "true",
		style: { background: PALETTES[palette].css },
		className: `pointer-events-none absolute inset-0 overflow-hidden ${className}`
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 339,
		columnNumber: 5
	}, this);
}
var _jsxFileName = "C:/Users/Abhas Kumar Sinha/Desktop/stepfield/apps/app/src/components/auth-split-shell.tsx";
var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
function validateEmail(raw) {
	const value = raw.trim();
	if (!value) return "Enter your email address to continue.";
	if (!EMAIL_PATTERN.test(value)) return "Enter a valid email address (e.g. you@company.dev).";
	if (value.includes("..")) return "Email address cannot contain consecutive dots.";
	return null;
}
function GoogleIcon() {
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("svg", {
		viewBox: "0 0 24 24",
		className: "size-4 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("path", {
			fill: "currentColor",
			d: "M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
function GitHubIcon() {
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("svg", {
		viewBox: "0 0 24 24",
		className: "size-4 shrink-0",
		"aria-hidden": "true",
		children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("path", {
			fill: "currentColor",
			d: "M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.18-.02-2.14-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 43,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 42,
		columnNumber: 5
	}, this);
}
function formatAuthError(err, fallback) {
	const raw = typeof err === "object" && err !== null && "message" in err ? String(err.message ?? "") : err instanceof Error ? err.message : "";
	if (/failed to fetch|connection refused|networkerror/i.test(raw)) return `Could not reach the auth server (${CONSOLE_CONFIG.authUrl}). Start the API server with pnpm dev:api (or pnpm dev).`;
	return raw || fallback;
}
var pillOutlineBtn = "inline-flex h-10.5 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-white/14 bg-white/3 px-5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-white/24 hover:bg-white/7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50";
var pillInput = "h-10.5 w-full rounded-full border border-white/14 bg-transparent px-4 text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors duration-200 focus:border-accent focus:bg-white/2 focus:outline-none";
function AuthSplitForm({ initialMode }) {
	const navigate = useNavigate();
	const [mode, setMode] = import_react.useState(initialMode);
	const [step, setStep] = import_react.useState("email");
	const [direction, setDirection] = import_react.useState("forward");
	const [name, setName] = import_react.useState("");
	const [email, setEmail] = import_react.useState("");
	const [password, setPassword] = import_react.useState("");
	const [acceptedTerms, setAcceptedTerms] = import_react.useState(false);
	const [error, setError] = import_react.useState("");
	const [done, setDone] = import_react.useState(false);
	const [pending, setPending] = import_react.useState(false);
	const nameInputRef = import_react.useRef(null);
	const passwordInputRef = import_react.useRef(null);
	const isSignUp = mode === "signup";
	const termsUrl = `${CONSOLE_CONFIG.webUrl}/terms`;
	const privacyUrl = `${CONSOLE_CONFIG.webUrl}/privacy`;
	import_react.useEffect(() => {
		if (step !== "details") return;
		const t = window.setTimeout(() => {
			if (isSignUp) nameInputRef.current?.focus();
			else passwordInputRef.current?.focus();
		}, 80);
		return () => window.clearTimeout(t);
	}, [step, isSignUp]);
	function switchMode(next) {
		setMode(next);
		setStep("email");
		setDirection("back");
		setError("");
		setDone(false);
		navigate({
			to: next === "signup" ? "/sign-up" : "/sign-in",
			replace: true
		});
	}
	function handleContinueEmail(e) {
		e.preventDefault();
		const validationError = validateEmail(email);
		if (validationError) {
			setError(validationError);
			return;
		}
		setEmail(email.trim());
		setError("");
		setDirection("forward");
		setStep("details");
	}
	function handleBack() {
		setError("");
		setDirection("back");
		setStep("email");
	}
	async function handleSocial(provider) {
		setError("");
		try {
			const res = await authClient.signIn.social({
				provider,
				callbackURL: window.location.origin
			});
			if (res?.error) setError(formatAuthError(res.error, `Could not start ${provider} sign-in.`));
		} catch (err) {
			setError(formatAuthError(err, `Could not start ${provider} sign-in.`));
		}
	}
	async function handlePasskey() {
		setError("");
		setPending(true);
		try {
			const res = await authClient.signIn.passkey();
			setPending(false);
			if (res?.error) {
				setError(formatAuthError(res.error, "Passkey authentication failed."));
				return;
			}
			window.location.href = "/";
		} catch (err) {
			setPending(false);
			setError(formatAuthError(err, "Passkey authentication failed."));
		}
	}
	async function onSubmitDetails(e) {
		e.preventDefault();
		setError("");
		const emailErr = validateEmail(email);
		if (emailErr) {
			setError(emailErr);
			return;
		}
		if (isSignUp && !name.trim()) {
			setError("Enter your full name to continue.");
			return;
		}
		if (isSignUp && !acceptedTerms) {
			setError("Please accept the Terms of Service and Privacy Policy to create an account.");
			return;
		}
		setPending(true);
		try {
			if (isSignUp) {
				const res = await authClient.signUp.email({
					name: name.trim(),
					email: email.trim(),
					password,
					callbackURL: window.location.origin
				});
				setPending(false);
				if (res.error) {
					setError(formatAuthError(res.error, "Could not create account."));
					return;
				}
				setDone(true);
				return;
			}
			const res = await authClient.signIn.email({
				email: email.trim(),
				password,
				callbackURL: window.location.origin
			});
			setPending(false);
			if (res.error) {
				setError(formatAuthError(res.error, "Sign in failed. Check your credentials."));
				return;
			}
			window.location.href = "/";
		} catch (err) {
			setPending(false);
			setError(formatAuthError(err, isSignUp ? "Could not create account." : "Sign in failed."));
		}
	}
	const stepAnimClass = direction === "forward" ? "sf-step-forward" : "sf-step-back";
	return /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
		className: "grid min-h-dvh w-full bg-background text-foreground lg:h-dvh lg:grid-cols-2 lg:overflow-hidden",
		children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "flex flex-col justify-between px-6 py-5 sm:px-10 lg:h-dvh lg:overflow-hidden lg:px-14 lg:py-6",
			children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "mx-auto flex w-full max-w-88 flex-1 flex-col justify-center overflow-hidden",
				children: done ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "sf-step-forward space-y-4",
					children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
							href: CONSOLE_CONFIG.webUrl,
							"aria-label": "Stepfield home",
							className: "mb-4 inline-flex w-fit items-center rounded-full text-foreground",
							children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StepfieldMark, {
								size: 24,
								className: "text-foreground"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 233,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 228,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h1", {
							className: "text-[1.75rem] leading-[1.1] font-medium tracking-[-0.032em] text-foreground",
							children: "Account created"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 235,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
							className: "text-sm leading-relaxed text-muted-foreground",
							children: [
								"Workspace ready for",
								" ",
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "font-medium text-foreground",
									children: email
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 240,
									columnNumber: 17
								}, this),
								". Check your inbox if verification is enabled, or open the console now."
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 238,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
							href: "/",
							className: "inline-flex h-10.5 w-full items-center justify-center rounded-full bg-[#f6f5f2] px-5 text-sm font-medium text-[#0a0a09] transition-colors hover:bg-white",
							children: "Open console"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 243,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 227,
					columnNumber: 13
				}, this) : step === "email" ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: stepAnimClass,
					children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
							href: CONSOLE_CONFIG.webUrl,
							"aria-label": "Stepfield home",
							className: "mb-5 inline-flex w-fit items-center rounded-full text-foreground transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
							children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StepfieldMark, {
								size: 24,
								className: "text-foreground"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 257,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 252,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h1", {
							className: "text-[1.85rem] leading-[1.1] font-medium tracking-[-0.032em] text-foreground",
							children: isSignUp ? "Create your account" : "Log in"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 260,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "mt-6 flex flex-col gap-2.5",
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "button",
									disabled: pending,
									onClick: () => void handleSocial("google"),
									className: pillOutlineBtn,
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(GoogleIcon, {}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 271,
										columnNumber: 19
									}, this), "Continue with Google"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 265,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "button",
									disabled: pending,
									onClick: () => void handleSocial("github"),
									className: pillOutlineBtn,
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(GitHubIcon, {}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 280,
										columnNumber: 19
									}, this), "Continue with GitHub"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 274,
									columnNumber: 17
								}, this),
								!isSignUp ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "button",
									disabled: pending,
									onClick: () => void handlePasskey(),
									className: pillOutlineBtn,
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.KeyRound, {
										className: "size-4 shrink-0",
										strokeWidth: 1.7,
										"aria-hidden": "true"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 290,
										columnNumber: 21
									}, this), "Continue with passkey"]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 284,
									columnNumber: 19
								}, this) : null
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 264,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "my-4 flex items-center gap-3",
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { className: "h-px flex-1 bg-white/10" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 301,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "text-xs font-medium text-muted-foreground",
									children: "OR"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 302,
									columnNumber: 17
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { className: "h-px flex-1 bg-white/10" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 303,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 300,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
							onSubmit: handleContinueEmail,
							noValidate: true,
							className: "space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
									htmlFor: "auth-email-step1",
									className: "mb-1.5 block text-xs font-medium text-foreground",
									children: "Email"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 308,
									columnNumber: 19
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
									id: "auth-email-step1",
									type: "email",
									autoComplete: "email",
									value: email,
									onChange: (e) => {
										setEmail(e.target.value);
										if (error) setError("");
									},
									placeholder: "Email",
									className: pillInput
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 314,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 307,
									columnNumber: 17
								}, this),
								error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
									role: "alert",
									className: "rounded-2xl border border-status-alert/35 bg-accent-soft px-3.5 py-2 text-xs leading-relaxed text-accent-ink",
									children: error
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 329,
									columnNumber: 19
								}, this) : null,
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "submit",
									disabled: pending,
									className: "inline-flex h-10.5 w-full cursor-pointer items-center justify-center rounded-full bg-[#f6f5f2] px-5 text-sm font-medium text-[#0a0a09] transition-[background-color,transform] duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
									children: "Continue"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 337,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 306,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
							className: "mt-4 text-center text-sm text-muted-foreground",
							children: isSignUp ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_jsx_dev_runtime.Fragment, { children: [
								"Already have an account?",
								" ",
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "button",
									onClick: () => switchMode("signin"),
									className: "cursor-pointer font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground",
									children: "Log in"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 350,
									columnNumber: 21
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 348,
								columnNumber: 19
							}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_jsx_dev_runtime.Fragment, { children: [
								"Don't have an account?",
								" ",
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "button",
									onClick: () => switchMode("signup"),
									className: "cursor-pointer font-medium text-foreground underline decoration-foreground/35 underline-offset-4 transition-colors hover:decoration-foreground",
									children: "Create your account"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 361,
									columnNumber: 21
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 359,
								columnNumber: 19
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 346,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "mt-5 flex items-center justify-center gap-2 border-t border-white/10 pt-4 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Lock, {
								className: "size-3.5 text-foreground/70",
								strokeWidth: 1.65,
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 373,
								columnNumber: 17
							}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: [
								"Read-only by default ·",
								" ",
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
									className: "font-medium text-foreground/90",
									children: "zero migration"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 380,
									columnNumber: 19
								}, this)
							] }, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 378,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 372,
							columnNumber: 15
						}, this)
					]
				}, `email-${mode}`, true, {
					fileName: _jsxFileName,
					lineNumber: 251,
					columnNumber: 13
				}, this) : /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: stepAnimClass,
					children: [
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
							type: "button",
							onClick: handleBack,
							className: "mb-5 inline-flex cursor-pointer items-center gap-1.5 rounded-full text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.ArrowLeft, {
								className: "size-3.5",
								strokeWidth: 1.75,
								"aria-hidden": "true"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 391,
								columnNumber: 17
							}, this), "Back"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 386,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("h1", {
							className: "text-[1.75rem] leading-[1.1] font-medium tracking-[-0.032em] text-foreground",
							children: isSignUp ? "Finish creating account" : "Enter your password"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 395,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("form", {
							onSubmit: onSubmitDetails,
							noValidate: true,
							className: "mt-5 space-y-3",
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
									htmlFor: "auth-email-step2",
									className: "mb-1.5 block text-xs font-medium text-foreground",
									children: "Email"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 401,
									columnNumber: 19
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
									id: "auth-email-step2",
									type: "email",
									required: true,
									autoComplete: "email",
									value: email,
									onChange: (e) => {
										setEmail(e.target.value);
										if (error) setError("");
									},
									placeholder: "Email",
									className: pillInput
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 407,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 400,
									columnNumber: 17
								}, this),
								isSignUp ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
									htmlFor: "auth-name",
									className: "mb-1.5 block text-xs font-medium text-foreground",
									children: "Full name"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 424,
									columnNumber: 21
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
									ref: nameInputRef,
									id: "auth-name",
									type: "text",
									required: true,
									autoComplete: "name",
									value: name,
									onChange: (e) => {
										setName(e.target.value);
										if (error) setError("");
									},
									placeholder: "Ada Lovelace",
									className: pillInput
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 430,
									columnNumber: 21
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 423,
									columnNumber: 19
								}, this) : null,
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
									className: "mb-1.5 flex items-center justify-between",
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
										htmlFor: "auth-password",
										className: "text-xs font-medium text-foreground",
										children: ["Password", isSignUp ? " (min. 10 chars)" : ""]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 449,
										columnNumber: 21
									}, this), !isSignUp ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(Link, {
										to: "/reset-password",
										className: "text-xs text-muted-foreground transition-colors hover:text-foreground",
										children: "Forgot?"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 456,
										columnNumber: 23
									}, this) : null]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 448,
									columnNumber: 19
								}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
									ref: passwordInputRef,
									id: "auth-password",
									type: "password",
									required: true,
									minLength: isSignUp ? 10 : void 0,
									autoComplete: isSignUp ? "new-password" : "current-password",
									value: password,
									onChange: (e) => {
										setPassword(e.target.value);
										if (error) setError("");
									},
									placeholder: "Password",
									className: pillInput
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 464,
									columnNumber: 19
								}, this)] }, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 447,
									columnNumber: 17
								}, this),
								isSignUp ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("label", {
									className: "flex cursor-pointer items-start gap-2.5 px-1 pt-0.5 text-xs leading-relaxed text-muted-foreground",
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("input", {
										type: "checkbox",
										checked: acceptedTerms,
										onChange: (e) => {
											setAcceptedTerms(e.target.checked);
											if (error) setError("");
										},
										className: "mt-0.5 size-4 shrink-0 cursor-pointer rounded border border-white/20 bg-transparent accent-[#ff7d42]"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 483,
										columnNumber: 21
									}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: [
										"I agree to the",
										" ",
										/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
											href: termsUrl,
											target: "_blank",
											rel: "noreferrer",
											className: "text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground",
											children: "Terms of Service"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 494,
											columnNumber: 23
										}, this),
										" ",
										"and",
										" ",
										/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
											href: privacyUrl,
											target: "_blank",
											rel: "noreferrer",
											className: "text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground",
											children: "Privacy Policy"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 503,
											columnNumber: 23
										}, this),
										"."
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 492,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 482,
									columnNumber: 19
								}, this) : null,
								error ? /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
									role: "alert",
									className: "rounded-2xl border border-status-alert/35 bg-accent-soft px-3.5 py-2 text-xs leading-relaxed text-accent-ink",
									children: error
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 517,
									columnNumber: 19
								}, this) : null,
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("button", {
									type: "submit",
									disabled: pending,
									className: "mt-1 inline-flex h-10.5 w-full cursor-pointer items-center justify-center rounded-full bg-[#f6f5f2] px-5 text-sm font-medium text-[#0a0a09] transition-[background-color,transform] duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
									children: pending ? isSignUp ? "Creating account…" : "Signing in…" : isSignUp ? "Create account" : "Log in"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 525,
									columnNumber: 17
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 399,
							columnNumber: 15
						}, this)
					]
				}, `details-${mode}`, true, {
					fileName: _jsxFileName,
					lineNumber: 385,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 225,
				columnNumber: 9
			}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				className: "flex shrink-0 items-center justify-between text-xs text-muted-foreground",
				children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { children: "console.stepfield.dev" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 544,
					columnNumber: 11
				}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
					className: "flex items-center gap-4",
					children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
						href: termsUrl,
						className: "transition-colors hover:text-foreground",
						children: "Terms"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 546,
						columnNumber: 13
					}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("a", {
						href: privacyUrl,
						className: "transition-colors hover:text-foreground",
						children: "Privacy"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 549,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 545,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 543,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 224,
			columnNumber: 7
		}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
			className: "hidden p-3.5 lg:flex lg:h-dvh xl:p-4",
			children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
				"aria-hidden": "true",
				className: "relative isolate flex flex-1 flex-col justify-between overflow-hidden rounded-[28px] border border-white/12 bg-[#0e1013] p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] xl:rounded-4xl xl:p-11",
				children: [
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(OrganicMist, {
						palette: "titanium",
						metallic: true,
						grain: .07,
						seed: 2.4
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 562,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", { className: "pointer-events-none absolute inset-0 bg-linear-to-b from-black/48 via-black/22 to-black/68" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 563,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "relative flex items-center justify-between",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "inline-flex items-center gap-2 text-sm font-medium text-white/90",
							children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(StepfieldMark, {
								size: 16,
								className: "text-white"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 567,
								columnNumber: 15
							}, this), "Stepfield"]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 566,
							columnNumber: 13
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
							className: "rounded-full border border-white/14 bg-black/30 px-3 py-1 font-mono text-xs text-white/80 backdrop-blur-md",
							children: "sample · prod"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 570,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 565,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "relative mx-auto w-full max-w-md",
						children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
							className: "overflow-hidden rounded-[22px] border border-white/14 bg-[#0d0e10]/82 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_32px_72px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl",
							children: [
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
									className: "flex items-center justify-between border-b border-white/9 px-5 py-3",
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
										className: "inline-flex items-center gap-2 text-xs font-medium text-foreground",
										children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { className: "size-2 rounded-full bg-status-ok" }, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 579,
											columnNumber: 19
										}, this), "acme-prod"]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 578,
										columnNumber: 17
									}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
										className: "font-mono text-xs text-muted-foreground",
										children: "release graph"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 582,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 577,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("ul", {
									className: "divide-y divide-white/8",
									children: [
										/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("li", {
											className: "flex items-center justify-between gap-4 px-5 py-3.5",
											children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
												className: "flex min-w-0 items-center gap-3",
												children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
													className: "flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/90",
													children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.GitBranch, {
														className: "size-4",
														strokeWidth: 1.65
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 591,
														columnNumber: 23
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 590,
													columnNumber: 21
												}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
														className: "text-sm font-medium text-foreground",
														children: "GitHub"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 594,
														columnNumber: 23
													}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
														className: "truncate font-mono text-xs text-muted-foreground",
														children: "main · 9f4c2a1"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 595,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 593,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 589,
												columnNumber: 19
											}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
												className: "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-status-ok/12 px-2.5 py-0.5 text-xs font-medium text-status-ok",
												children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { className: "size-1.5 rounded-full bg-current" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 601,
													columnNumber: 21
												}, this), "linked"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 600,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 588,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("li", {
											className: "flex items-center justify-between gap-4 px-5 py-3.5",
											children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
												className: "flex min-w-0 items-center gap-3",
												children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
													className: "flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/90",
													children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.Activity, {
														className: "size-4",
														strokeWidth: 1.65
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 609,
														columnNumber: 23
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 608,
													columnNumber: 21
												}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
														className: "text-sm font-medium text-foreground",
														children: "Vercel"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 612,
														columnNumber: 23
													}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
														className: "truncate font-mono text-xs text-muted-foreground",
														children: "production · edge"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 613,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 611,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 607,
												columnNumber: 19
											}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
												className: "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent-ink",
												children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { className: "size-1.5 rounded-full bg-accent" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 619,
													columnNumber: 21
												}, this), "watched"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 618,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 606,
											columnNumber: 17
										}, this),
										/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("li", {
											className: "flex items-center justify-between gap-4 px-5 py-3.5",
											children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
												className: "flex min-w-0 items-center gap-3",
												children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
													className: "flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-foreground/90",
													children: /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV(import_lucide_react.ShieldCheck, {
														className: "size-4",
														strokeWidth: 1.65
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 627,
														columnNumber: 23
													}, this)
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 626,
													columnNumber: 21
												}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
													className: "min-w-0",
													children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
														className: "text-sm font-medium text-foreground",
														children: "Remote MCP"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 630,
														columnNumber: 23
													}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
														className: "truncate font-mono text-xs text-muted-foreground",
														children: "Claude Code · Codex · Cursor"
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 631,
														columnNumber: 23
													}, this)]
												}, void 0, true, {
													fileName: _jsxFileName,
													lineNumber: 629,
													columnNumber: 21
												}, this)]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 625,
												columnNumber: 19
											}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
												className: "inline-flex shrink-0 items-center gap-1.5 rounded-full bg-status-warn/12 px-2.5 py-0.5 text-xs font-medium text-status-warn",
												children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", { className: "size-1.5 rounded-full bg-current" }, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 637,
													columnNumber: 21
												}, this), "gated"]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 636,
												columnNumber: 19
											}, this)]
										}, void 0, true, {
											fileName: _jsxFileName,
											lineNumber: 624,
											columnNumber: 17
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 587,
									columnNumber: 15
								}, this),
								/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
									className: "flex items-center justify-between border-t border-white/9 bg-white/3 px-5 py-2.5 text-xs",
									children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
										className: "text-muted-foreground",
										children: "Dry-run validated · awaiting sign-off"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 644,
										columnNumber: 17
									}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("span", {
										className: "rounded-full bg-[#f6f5f2] px-3 py-1 font-medium text-[#0a0a09]",
										children: "Review"
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 647,
										columnNumber: 17
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 643,
									columnNumber: 15
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 576,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 575,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("div", {
						className: "relative max-w-md",
						children: [/* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
							className: "text-[clamp(1.6rem,2.3vw,2.1rem)] leading-[1.08] font-medium tracking-[-0.03em] text-white",
							children: "Follow the release."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 655,
							columnNumber: 13
						}, this), /* @__PURE__ */ import_jsx_dev_runtime.jsxDEV("p", {
							className: "mt-2 text-sm leading-relaxed text-white/75",
							children: "Unified deployments, live logs, and human-approved MCP controls across your existing stack."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 658,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 654,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 558,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 557,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 222,
		columnNumber: 5
	}, this);
}
export { AuthSplitForm };
