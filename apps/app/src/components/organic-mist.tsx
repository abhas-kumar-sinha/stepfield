import { useEffect, useRef, useState } from "react";

/**
 * Metallic alloy + dark atmospheric palettes mirrored from apps/web/src/components/organic-mist.tsx.
 * Smoothly cross-fades between palettes with specular relief normals, diagonal sheen bands,
 * optional halftone matrix, and authentic WebGL2 film grain.
 */
export type MistPalette =
  | "titanium"
  | "cobalt-steel"
  | "steel-teal"
  | "champagne-bronze"
  | "pewter-sage"
  | "copper-alloy"
  | "obsidian";

const PALETTES: Record<
  MistPalette,
  {
    deep: [number, number, number];
    mid: [number, number, number];
    light: [number, number, number];
    highlight: [number, number, number];
    css: string;
  }
> = {
  titanium: {
    deep: [0.055, 0.062, 0.074],
    mid: [0.165, 0.195, 0.235],
    light: [0.42, 0.48, 0.56],
    highlight: [0.84, 0.88, 0.93],
    css: "linear-gradient(140deg, #0e1013 0%, #2a323c 46%, #6b7a8f 80%, #121519 100%)",
  },
  "cobalt-steel": {
    deep: [0.045, 0.062, 0.095],
    mid: [0.115, 0.185, 0.295],
    light: [0.285, 0.435, 0.625],
    highlight: [0.78, 0.87, 0.96],
    css: "linear-gradient(140deg, #0b1018 0%, #1d2f4b 48%, #496fa0 82%, #0e141f 100%)",
  },
  "steel-teal": {
    deep: [0.045, 0.075, 0.078],
    mid: [0.105, 0.225, 0.24],
    light: [0.255, 0.485, 0.505],
    highlight: [0.75, 0.9, 0.9],
    css: "linear-gradient(140deg, #0b1314 0%, #1b393d 48%, #417c81 82%, #0e1617 100%)",
  },
  "champagne-bronze": {
    deep: [0.072, 0.064, 0.052],
    mid: [0.235, 0.195, 0.145],
    light: [0.535, 0.445, 0.325],
    highlight: [0.91, 0.84, 0.72],
    css: "linear-gradient(140deg, #12100d 0%, #3c3225 48%, #887153 82%, #171410 100%)",
  },
  "pewter-sage": {
    deep: [0.055, 0.072, 0.062],
    mid: [0.155, 0.215, 0.18],
    light: [0.365, 0.475, 0.41],
    highlight: [0.81, 0.88, 0.83],
    css: "linear-gradient(140deg, #0e1210 0%, #27372e 48%, #5d7968 82%, #111613 100%)",
  },
  "copper-alloy": {
    deep: [0.074, 0.052, 0.048],
    mid: [0.265, 0.14, 0.11],
    light: [0.585, 0.315, 0.235],
    highlight: [0.92, 0.74, 0.65],
    css: "linear-gradient(140deg, #130d0c 0%, #44241c 48%, #95503c 82%, #171110 100%)",
  },
  obsidian: {
    deep: [0.052, 0.055, 0.06],
    mid: [0.12, 0.13, 0.148],
    light: [0.24, 0.265, 0.3],
    highlight: [0.56, 0.61, 0.68],
    css: "linear-gradient(135deg, #0d0e10 0%, #1e2126 52%, #3d444d 88%, #101113 100%)",
  },
};

const VERT = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAG = `#version 300 es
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
    // Analytic surface normal from domain-warped alloy relief for metallic sheen
    vec2 grad = vec2(dFdx(field), dFdy(field)) * 18.0;
    vec3 N = normalize(vec3(-grad.x, -grad.y, 1.0));
    vec3 L = normalize(vec3(0.45, 0.55, 0.7));
    vec3 H = normalize(L + vec3(0.0, 0.0, 1.0));
    float spec = pow(max(dot(N, H), 0.0), 18.0);

    // Sweeping anodized diagonal specular band across the brushed plate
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

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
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

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export function OrganicMist({
  palette,
  halftone = false,
  metallic = true,
  grain = 0.055,
  seed = 2.8,
  className = "",
}: {
  palette: MistPalette;
  halftone?: boolean;
  metallic?: boolean;
  grain?: number;
  seed?: number;
  className?: string;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef(PALETTES[palette]);
  const kickRef = useRef<(() => void) | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    targetRef.current = PALETTES[palette];
    kickRef.current?.();
  }, [palette]);

  useEffect(() => {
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
      powerPreference: "low-power",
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
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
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
      deep: [...targetRef.current.deep] as [number, number, number],
      mid: [...targetRef.current.mid] as [number, number, number],
      light: [...targetRef.current.light] as [number, number, number],
      highlight: [...targetRef.current.highlight] as [number, number, number],
    };

    let t = 4.2;
    let raf = 0;
    let last = performance.now();
    let visible = false;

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

    const lerpVec = (
      a: [number, number, number],
      b: [number, number, number],
      k: number,
    ) => {
      let moved = false;
      for (let i = 0; i < 3; i += 1) {
        const diff = (b[i] ?? 0) - (a[i] ?? 0);
        if (Math.abs(diff) > 0.002) {
          a[i] = (a[i] ?? 0) + diff * k;
          moved = true;
        } else {
          a[i] = b[i] ?? 0;
        }
      }
      return moved;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const k = 1 - Math.pow(0.04, dt);
      const tgt = targetRef.current;
      const moving =
        lerpVec(cur.deep, tgt.deep, k) ||
        lerpVec(cur.mid, tgt.mid, k) ||
        lerpVec(cur.light, tgt.light, k) ||
        lerpVec(cur.highlight, tgt.highlight, k);

      if (!reducedMotion) {
        t += dt;
      } else if (!moving) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      draw();
    };

    const start = () => {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    kickRef.current = () => {
      if (visible && !document.hidden) start();
      else draw();
    };

    const ro = new ResizeObserver(resize);
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? false;
        if (visible && !document.hidden) start();
        else stop();
      },
      { rootMargin: "140px" },
    );

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (visible) start();
    };

    host.append(canvas);
    resize();
    ro.observe(host);
    io.observe(host);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      kickRef.current = null;
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      canvas.remove();
    };
  }, [halftone, metallic, grain, seed, reducedMotion]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{ background: PALETTES[palette].css }}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    />
  );
}
