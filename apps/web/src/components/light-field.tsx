"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { mountWebGLShader, TRAIL_LENGTH } from "./webgl-engine";

const FIELD_FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform vec2 uCss;
uniform float uTime;
uniform vec2 uPointer;
uniform vec2 uWake;
uniform float uPointerPower;
uniform vec3 uTrailPoints[${TRAIL_LENGTH}];
uniform vec4 uTrailBounds;
uniform float uReach;
uniform float uSeed;
uniform float uGrain;
uniform float uCell;
uniform float uStrength;
uniform float uCeiling;
uniform vec3 uBase;
uniform vec3 uWarm;
uniform vec3 uMid;
uniform vec3 uDeep;
uniform vec3 uSpark;
uniform vec3 uSparkLit;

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

float fbm2(vec2 p) {
  return noise(p) * 0.68 + noise(p * 2.03 + 11.7) * 0.32;
}

float fbm3(vec2 p) {
  return noise(p) * 0.62 + noise(p * 2.03 + 11.7) * 0.27 +
    noise(p * 4.01 + 3.1) * 0.11;
}

float softMin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

const float TRAIL_RADIUS = 250.0;
const float TRAIL_REACH = TRAIL_RADIUS * 1.12;

float toSegment(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
  return length(pa - ba * h);
}

float glowAt(float dist, float strength, float wobble) {
  float radius = mix(84.0, TRAIL_RADIUS, strength) * wobble;
  float f = clamp(1.0 - dist / radius, 0.0, 1.0);
  float falloff = f * f * (3.0 - 2.0 * f);
  return falloff * falloff * strength;
}

float trailAt(vec2 p, float wobble) {
  vec3 head = uTrailPoints[0];
  float lit = glowAt(length(p - head.xy), head.z, wobble);
  for (int i = 0; i < ${TRAIL_LENGTH - 1}; i++) {
    vec3 a = uTrailPoints[i];
    vec3 b = uTrailPoints[i + 1];
    vec2 pa = p - a.xy;
    vec2 ba = b.xy - a.xy;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 0.0001), 0.0, 1.0);
    lit = max(lit, glowAt(length(pa - ba * h), mix(a.z, b.z, h), wobble));
    lit = max(lit, glowAt(length(p - b.xy), b.z, wobble));
  }
  return lit;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 css = vec2(uv.x, 1.0 - uv.y) * uCss;
  vec2 p = vec2(uv.x * uCss.x / uCss.y, uv.y) + uSeed;

  float reach = toSegment(css, uPointer, uWake);
  float halo = exp(-reach * reach / 52000.0) * uPointerPower;

  vec2 warp = vec2(
    fbm2(p * 0.7 + vec2(0.0, uTime * 0.5)),
    fbm2(p * 0.7 + vec2(4.7, -uTime * 0.4))
  ) - 0.5;
  float lift = fbm3(p * 0.42 + warp * 1.1 + vec2(uTime * 0.3, 0.0)) - 0.5;

  float cap = uCeiling > 0.0 ? uCeiling / uCss.y : 2.0;
  float horizon = softMin(
    uReach + lift * 1.25 + (uv.x - 0.5) * 0.2 + halo * 0.09,
    cap,
    0.1
  );
  float depth = clamp((horizon - uv.y) / max(horizon, 0.0001), 0.0, 1.0);
  float presence = smoothstep(0.0, 0.62, depth);

  float silk = sin(
    (p.x * 1.5 + p.y * 2.3) * 2.6 + warp.x * 7.0 + lift * 9.0 - uTime * 2.4
  );
  float crest = smoothstep(0.15, 1.0, silk);
  float trough = smoothstep(-0.15, -1.0, silk);

  float band = depth + warp.x * 0.7 - crest * 0.2 + trough * 0.1 - halo * 0.1;
  vec3 light = mix(uWarm, uMid, smoothstep(0.1, 0.62, band));
  light = mix(light, uDeep, smoothstep(0.52, 1.02, band + warp.y * 0.5));
  vec3 color = mix(uBase, light, presence);

  float originX = (uCss.x - uCell) * 0.5;
  vec2 grid = vec2(css.x - originX, css.y) / uCell;
  vec2 cell = floor(grid);
  vec2 inCell = fract(grid) * uCell;
  vec2 center = (cell + 0.5) * uCell + vec2(originX, 0.0);
  float seed = hash(cell + 3.1);
  float near = 0.0;
  if (
    uPointerPower > 0.001 &&
    center.x > uTrailBounds.x - TRAIL_REACH &&
    center.y > uTrailBounds.y - TRAIL_REACH &&
    center.x < uTrailBounds.z + TRAIL_REACH &&
    center.y < uTrailBounds.w + TRAIL_REACH
  ) {
    float wobble =
      0.9 + 0.2 * noise(center / 170.0 + vec2(uTime * 1.6, -uTime));
    near = trailAt(center, wobble) * uStrength;
  }
  float shimmer = 0.84 + 0.16 * sin(uTime * 11.0 + seed * 43.0);
  float tile =
    smoothstep(1.0, 2.5, inCell.x) * smoothstep(1.0, 2.5, inCell.y) *
    smoothstep(uCell + 0.5, uCell - 1.0, inCell.x) *
    smoothstep(uCell + 0.5, uCell - 1.0, inCell.y);
  float weight = mix(0.5, 1.0, smoothstep(0.1, 0.95, seed));
  float fill = near * weight * shimmer * tile;
  float lines = min(
    2.0 - smoothstep(0.5, 1.5, inCell.x) - smoothstep(0.5, 1.5, inCell.y),
    1.0
  ) * near;

  vec3 spark = mix(uSpark, uSparkLit, smoothstep(0.55, 1.0, presence));
  color = mix(color, spark, clamp(fill * 0.5 + lines * 0.42, 0.0, 1.0));
  color = mix(color, spark, halo * 0.07 * uStrength);
  color += (hash(gl_FragCoord.xy) - 0.5) * uGrain;
  outColor = vec4(color, 1.0);
}
`;

const FIELD_COLORS = {
  uBase: "--field-base",
  uWarm: "--field-warm",
  uMid: "--field-mid",
  uDeep: "--field-deep",
  uSpark: "--field-spark",
  uSparkLit: "--field-spark-lit",
};

interface LightFieldProps {
  className?: string;
  reach?: number;
  seed?: number;
  tone?: "dark" | "light";
}

const LIGHT_FIELD_VARS = {
  "--field-base": "#f6f5f2",
  "--field-warm": "#f4e5d8",
  "--field-mid": "#f1be97",
  "--field-deep": "#e88446",
  "--field-spark": "#edb082",
  "--field-spark-lit": "#d95218",
} as React.CSSProperties;

export function LightField({
  className = "",
  reach = 0.66,
  seed = 0,
  tone = "dark",
}: LightFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ceilingRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = Boolean(useReducedMotion());
  const isLight = tone === "light";

  useEffect(() => {
    const container = containerRef.current;
    const ceiling = ceilingRef.current;
    if (!container || !ceiling) return;

    return mountWebGLShader(container, {
      fragment: FIELD_FRAGMENT,
      colors: FIELD_COLORS,
      floats: {
        uReach: reach,
        uSeed: seed,
        uGrain: isLight ? 0.018 : 0.026,
        uCell: 28,
        uStrength: isLight ? 0.65 : 1,
      },
      measures: {
        uCeiling: () => ceiling.offsetHeight,
      },
      dprCap: 1.5,
      speed: 0.11,
      stillTime: 7.5,
      transparent: false,
      pointer: true,
      reducedMotion,
    });
  }, [reach, seed, reducedMotion, isLight]);

  return (
    <>
      <div
        ref={containerRef}
        aria-hidden="true"
        style={isLight ? LIGHT_FIELD_VARS : undefined}
        className={`sf-field-fallback pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <span
          ref={ceilingRef}
          className="absolute bottom-0 left-0 h-[var(--field-ceiling)] w-px"
        />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-[length:28px_28px] bg-top [mask-image:linear-gradient(to_top,black_18%,transparent_82%)] ${
          isLight
            ? "bg-[linear-gradient(to_right,rgba(13,13,12,0.065)_1px,transparent_1px),linear-gradient(to_bottom,rgba(13,13,12,0.065)_1px,transparent_1px)]"
            : "bg-[linear-gradient(to_right,var(--color-grid-line)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-grid-line)_1px,transparent_1px)]"
        }`}
      />
    </>
  );
}
