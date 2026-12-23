"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { mountWebGLShader } from "./webgl-engine";

const GLOW_FRAGMENT = `#version 300 es
precision highp float;

uniform vec2 uRes;
uniform vec2 uCss;
uniform float uTime;
uniform vec2 uPointer;
uniform float uPointerPower;
uniform float uRadius;
uniform float uInset;
uniform vec3 uCore;
uniform vec3 uWarm;
uniform vec3 uMid;
uniform vec3 uDeep;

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
  return noise(p) * 0.62 + noise(p * 2.03 + 11.7) * 0.27 +
    noise(p * 4.01 + 3.1) * 0.11;
}

float roundedBox(vec2 p, vec2 halfSize, float radius) {
  vec2 q = abs(p) - halfSize + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}

void main() {
  vec2 css = gl_FragCoord.xy / uRes * uCss;
  vec2 p = css - uCss * 0.5;
  vec2 halfSize = uCss * 0.5 - uInset;
  float edge = roundedBox(p, halfSize, uRadius);
  float inside = 1.0 - smoothstep(-0.6, 0.6, edge);

  float x = p.x / halfSize.x;
  float up = p.y + halfSize.y;
  float height = halfSize.y * 2.0;

  vec2 n = vec2(p.x, up) / 190.0;
  float cloud = fbm(n * vec2(1.0, 1.5) + vec2(uTime * 0.9, -uTime * 0.35));
  float wisp = fbm(n * vec2(2.1, 2.6) + vec2(-uTime * 0.6, uTime * 0.5) + 9.4);

  float pointerX = (uPointer.x - uCss.x * 0.5) / halfSize.x;
  float swell = uPointerPower * exp(-(x - pointerX) * (x - pointerX) * 1.6);

  float reach = height * (0.4 + (cloud - 0.5) * 0.5 + x * 0.06 + swell * 0.1);
  float rise = clamp(up / max(reach, 1.0), 0.0, 1.0);
  float body = pow(1.0 - rise, 1.5);

  float band = up / 58.0 + (wisp - 0.5) * 0.6;
  vec3 glow = mix(uCore, uWarm, smoothstep(0.0, 0.45, band));
  glow = mix(glow, uMid, smoothstep(0.32, 1.05, band));
  glow = mix(glow, uDeep, smoothstep(0.95, 2.7, band));
  float glowAlpha =
    body * inside * (0.5 + 0.5 * smoothstep(1.5, 0.0, band));

  float line = 1.0 - smoothstep(0.0, 1.1, abs(edge + 0.8));
  float low = smoothstep(height * 0.52, 0.0, up);
  float rim = line * (0.13 + 0.87 * low * low);
  vec3 rimColor = mix(uMid, uCore, low);

  float bleed = exp(-max(edge, 0.0) / 5.0) * step(0.0, edge) *
    smoothstep(uInset, uInset * 0.3, edge) *
    smoothstep(height * 0.3, 0.0, up) * (0.3 + 0.2 * cloud);

  vec3 rgb = mix(glow * glowAlpha, rimColor, rim) + uMid * bleed;
  float alpha = mix(glowAlpha, 1.0, rim) + bleed;
  outColor = vec4(rgb, min(alpha, 1.0));
}
`;

const GLOW_COLORS = {
  uCore: "--glow-core",
  uWarm: "--glow-warm",
  uMid: "--glow-mid",
  uDeep: "--glow-deep",
};

interface CardGlowProps {
  radius?: number;
}

export function CardGlow({ radius = 28 }: CardGlowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    return mountWebGLShader(el, {
      fragment: GLOW_FRAGMENT,
      colors: GLOW_COLORS,
      floats: { uRadius: radius, uInset: 16 },
      measures: {},
      dprCap: 2,
      speed: 0.16,
      stillTime: 3.4,
      transparent: true,
      pointer: true,
      reducedMotion,
    });
  }, [radius, reducedMotion]);

  return (
    <>
      <div
        aria-hidden="true"
        className="sf-glow-fallback pointer-events-none absolute inset-0 rounded-[28px]"
      />
      <div ref={ref} aria-hidden="true" className="pointer-events-none absolute -inset-4" />
    </>
  );
}
