export const TRAIL_LENGTH = 16;

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`;

const FRAME_MS = 1000 / 60;

let colorSamplerCtx: CanvasRenderingContext2D | null = null;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function dampFactor(rate: number, dtMs: number): number {
  return 1 - Math.pow(1 - rate, dtMs / FRAME_MS);
}

function sampleCssColor(value: string, target: Float32Array, offset: number): void {
  if (!colorSamplerCtx) {
    const c = document.createElement("canvas");
    c.width = 1;
    c.height = 1;
    colorSamplerCtx = c.getContext("2d", { willReadFrequently: true });
  }
  if (!colorSamplerCtx) return;
  colorSamplerCtx.clearRect(0, 0, 1, 1);
  colorSamplerCtx.fillStyle = "#000000";
  colorSamplerCtx.fillStyle = value.trim();
  colorSamplerCtx.fillRect(0, 0, 1, 1);
  const pixel = colorSamplerCtx.getImageData(0, 0, 1, 1).data;
  target[offset] = (pixel[0] ?? 0) / 255;
  target[offset + 1] = (pixel[1] ?? 0) / 255;
  target[offset + 2] = (pixel[2] ?? 0) / 255;
}

export interface ShaderMountOptions {
  fragment: string;
  colors: Record<string, string>;
  floats: Record<string, number>;
  measures: Record<string, () => number>;
  dprCap: number;
  speed: number;
  stillTime: number;
  transparent: boolean;
  pointer: boolean;
  reducedMotion: boolean;
}

export function mountWebGLShader(
  container: HTMLElement,
  options: ShaderMountOptions
): () => void {
  const { reducedMotion } = options;
  const canvas = document.createElement("canvas");
  canvas.className = "absolute inset-0 size-full opacity-0 transition-opacity duration-700";
  canvas.setAttribute("aria-hidden", "true");

  const gl = canvas.getContext("webgl2", {
    alpha: options.transparent,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });

  if (!gl) {
    return () => {};
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, options.fragment);
  const program = gl.createProgram();
  const buffer = gl.createBuffer();

  const cleanupResources = () => {
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    canvas.remove();
  };

  if (!vs || !fs || !program || !buffer) {
    cleanupResources();
    return () => {};
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    cleanupResources();
    return () => {};
  }

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, "aPosition");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "uRes");
  const uCss = gl.getUniformLocation(program, "uCss");
  const uTime = gl.getUniformLocation(program, "uTime");
  const uPointer = gl.getUniformLocation(program, "uPointer");
  const uWake = gl.getUniformLocation(program, "uWake");
  const uTrailPoints = gl.getUniformLocation(program, "uTrailPoints");
  const uTrailBounds = gl.getUniformLocation(program, "uTrailBounds");
  const uPointerPower = gl.getUniformLocation(program, "uPointerPower");

  for (const [name, value] of Object.entries(options.floats)) {
    gl.uniform1f(gl.getUniformLocation(program, name), value);
  }

  const measureEntries = Object.entries(options.measures).map(
    ([name, fn]) => [gl.getUniformLocation(program, name), fn] as const
  );

  const colorEntries = Object.entries(options.colors);
  const colorLocs = colorEntries.map(([name]) => gl.getUniformLocation(program, name));
  const currentColors = new Float32Array(colorEntries.length * 3);
  const targetColors = new Float32Array(colorEntries.length * 3);

  const refreshColors = () => {
    const style = getComputedStyle(container);
    colorEntries.forEach(([, cssVar], idx) => {
      sampleCssColor(style.getPropertyValue(cssVar), targetColors, idx * 3);
    });
  };

  let simTime = options.stillTime;
  let rafId = 0;
  let lastFrame = 0;
  let lastTick = 0;
  let isVisible = false;
  let cssWidth = 1;
  let cssHeight = 1;

  let pointerX = -9999;
  let pointerY = -9999;
  let wakeX = -9999;
  let wakeY = -9999;
  let trailAcc = 0;
  const trailPoints = new Float32Array(TRAIL_LENGTH * 3).fill(-9999);
  const trailBounds = new Float32Array(4).fill(-9999);
  let targetPointerX = -9999;
  let targetPointerY = -9999;
  let pointerPower = 0;
  let targetPointerPower = 0;

  const draw = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uCss, cssWidth, cssHeight);
    gl.uniform1f(uTime, simTime);
    if (uPointer) gl.uniform2f(uPointer, pointerX, pointerY);
    if (uWake) gl.uniform2f(uWake, wakeX, wakeY);
    if (uTrailPoints) gl.uniform3fv(uTrailPoints, trailPoints);
    if (uTrailBounds) gl.uniform4fv(uTrailBounds, trailBounds);
    if (uPointerPower) gl.uniform1f(uPointerPower, pointerPower);

    for (let i = 0; i < colorLocs.length; i += 1) {
      const idx = i * 3;
      gl.uniform3f(
        colorLocs[i] ?? null,
        currentColors[idx] ?? 0,
        currentColors[idx + 1] ?? 0,
        currentColors[idx + 2] ?? 0
      );
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const stop = () => {
    cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const tick = (now: number) => {
    rafId = requestAnimationFrame(tick);
    const frameDelta = now - lastFrame;
    if (frameDelta < FRAME_MS - 1) return;
    lastFrame = now - Math.min(Math.max(frameDelta - FRAME_MS, 0), FRAME_MS);

    const dt = Math.min(now - lastTick, 50);
    lastTick = now;

    const blend = dampFactor(0.1, dt);
    let colorsMoving = false;
    for (let i = 0; i < currentColors.length; i += 1) {
      const cur = currentColors[i] ?? 0;
      const tgt = targetColors[i] ?? 0;
      if (Math.abs(tgt - cur) > 0.002) {
        currentColors[i] = cur + (tgt - cur) * blend;
        colorsMoving = true;
      } else {
        currentColors[i] = tgt;
      }
    }

    if (reducedMotion) {
      draw();
      if (!colorsMoving) stop();
      return;
    }

    simTime += dt * 0.001 * options.speed;
    pointerX += (targetPointerX - pointerX) * dampFactor(0.2, dt);
    pointerY += (targetPointerY - pointerY) * dampFactor(0.2, dt);
    wakeX += (targetPointerX - wakeX) * dampFactor(0.035, dt);
    wakeY += (targetPointerY - wakeY) * dampFactor(0.035, dt);
    pointerPower += (targetPointerPower - pointerPower) * dampFactor(0.05, dt);

    trailAcc += dt;
    while (trailAcc >= 55) {
      trailAcc -= 55;
      trailPoints.copyWithin(3, 0, (TRAIL_LENGTH - 1) * 3);
    }

    trailPoints[0] = pointerX;
    trailPoints[1] = pointerY;
    const frac = trailAcc / 55;
    trailBounds[0] = pointerX;
    trailBounds[1] = pointerY;
    trailBounds[2] = pointerX;
    trailBounds[3] = pointerY;

    for (let i = 0; i < TRAIL_LENGTH; i += 1) {
      const idx = i * 3;
      const age = i === 0 ? 1 : 1 - (i - 1 + frac) / (TRAIL_LENGTH - 1);
      trailPoints[idx + 2] = Math.pow(Math.max(age, 0), 1.7) * pointerPower;
      const tx = trailPoints[idx] ?? 0;
      const ty = trailPoints[idx + 1] ?? 0;
      trailBounds[0] = Math.min(trailBounds[0] ?? tx, tx);
      trailBounds[1] = Math.min(trailBounds[1] ?? ty, ty);
      trailBounds[2] = Math.max(trailBounds[2] ?? tx, tx);
      trailBounds[3] = Math.max(trailBounds[3] ?? ty, ty);
    }

    draw();
  };

  const start = () => {
    if (!rafId) {
      lastTick = lastFrame = performance.now();
      rafId = requestAnimationFrame(tick);
    }
  };

  const syncPlayState = () => {
    if (!isVisible || document.hidden || reducedMotion) {
      stop();
      currentColors.set(targetColors);
      draw();
    } else {
      start();
    }
  };

  const resize = () => {
    for (const [loc, fn] of measureEntries) {
      if (loc) gl.uniform1f(loc, fn());
    }
    const dpr = Math.min(window.devicePixelRatio || 1, options.dprCap);
    cssWidth = Math.max(1, container.clientWidth);
    cssHeight = Math.max(1, container.clientHeight);
    const w = Math.round(cssWidth * dpr);
    const h = Math.round(cssHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      draw();
    }
  };

  let resizeRaf = 0;
  const resizeObserver = new ResizeObserver(() => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(resize);
  });

  const intersectionObserver = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry?.isIntersecting ?? false;
      syncPlayState();
    },
    { rootMargin: "160px" }
  );

  const mutationObserver = new MutationObserver(() => {
    refreshColors();
    if (!rafId) {
      if (isVisible && !document.hidden) {
        start();
      } else {
        currentColors.set(targetColors);
        draw();
      }
    }
  });

  let clientX = 0;
  let clientY = 0;
  let hasMouse = false;

  const updatePointer = () => {
    if (!hasMouse) return;
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
      targetPointerPower = 0;
      return;
    }
    if (targetPointerPower === 0 && pointerPower < 0.02) {
      pointerX = x;
      pointerY = y;
      wakeX = x;
      wakeY = y;
      for (let i = 0; i < TRAIL_LENGTH; i += 1) {
        trailPoints[i * 3] = x;
        trailPoints[i * 3 + 1] = y;
      }
    }
    targetPointerX = x;
    targetPointerY = y;
    targetPointerPower = 1;
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    clientX = event.clientX;
    clientY = event.clientY;
    hasMouse = true;
    if (isVisible) updatePointer();
  };

  const onScroll = () => {
    if (isVisible) updatePointer();
  };

  const onPointerLeave = () => {
    hasMouse = false;
    targetPointerPower = 0;
  };

  const trackPointer = options.pointer && !reducedMotion;

  refreshColors();
  currentColors.set(targetColors);
  container.append(canvas);
  resize();
  canvas.classList.replace("opacity-0", "opacity-100");

  resizeObserver.observe(container);
  intersectionObserver.observe(container);
  mutationObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme", "style"],
  });
  document.addEventListener("visibilitychange", syncPlayState);

  if (trackPointer) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
  }

  return () => {
    stop();
    cancelAnimationFrame(resizeRaf);
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    mutationObserver.disconnect();
    document.removeEventListener("visibilitychange", syncPlayState);
    if (trackPointer) {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", onPointerLeave);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    }
    cleanupResources();
  };
}
