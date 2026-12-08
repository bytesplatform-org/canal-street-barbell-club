"use client";

/**
 * A very small WebGL 1 layer shared by the WebGL effects on the page:
 * a fullscreen triangle, shader compilation, image textures, render targets
 * and a runner that sizes the canvas, renders only while it is on screen and
 * gives up cleanly (leaving the DOM image in place) if WebGL is missing or lost.
 */
import { gsap } from "../_components/gsap";

export type GL = WebGLRenderingContext;

export const VERT = /* glsl */ `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

/** Shared GLSL: hashing, value noise, fbm and a cover-fit for images. */
export const COMMON = /* glsl */ `
precision highp float;
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = r * p * 2.02;
    a *= 0.5;
  }
  return v;
}
// Maps a canvas uv to image uv so the image covers the canvas, centred.
vec2 cover(vec2 uv, vec2 canvas, vec2 image) {
  float rc = canvas.x / canvas.y;
  float ri = image.x / image.y;
  vec2 s = rc > ri ? vec2(1.0, ri / rc) : vec2(rc / ri, 1.0);
  return (uv - 0.5) * s + 0.5;
}
float luma(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }
`;

export type Program = {
  program: WebGLProgram;
  u: (name: string) => WebGLUniformLocation | null;
  use: () => void;
};

function compile(gl: GL, type: number, src: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS) && !gl.isContextLost()) {
    throw new Error(gl.getShaderInfoLog(shader) || "shader compile failed");
  }
  return shader;
}

export function createProgram(gl: GL, frag: string): Program {
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, COMMON + frag));
  gl.bindAttribLocation(program, 0, "aPos");
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS) && !gl.isContextLost()) {
    throw new Error(gl.getProgramInfoLog(program) || "program link failed");
  }
  const cache = new Map<string, WebGLUniformLocation | null>();
  return {
    program,
    u: (name) => {
      if (!cache.has(name)) cache.set(name, gl.getUniformLocation(program, name));
      return cache.get(name)!;
    },
    use: () => gl.useProgram(program),
  };
}

/** One triangle that covers the viewport; bound to attribute 0. */
export function bindTriangle(gl: GL) {
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}

export const draw = (gl: GL) => gl.drawArrays(gl.TRIANGLES, 0, 3);

function emptyTexture(gl: GL, w: number, h: number) {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  return tex;
}

export type ImageTexture = { tex: WebGLTexture; w: number; h: number };

/** Uploads a loaded <img> (its natural size, whatever box it sits in). */
export function imageTexture(gl: GL, img: HTMLImageElement): ImageTexture {
  const tex = emptyTexture(gl, 1, 1);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  return { tex, w: img.naturalWidth, h: img.naturalHeight };
}

/** Resolves once the image has pixels, asking a lazy one to load now. */
export function whenLoaded(img: HTMLImageElement): Promise<HTMLImageElement> {
  if (img.loading === "lazy") img.loading = "eager";
  if (img.complete && img.naturalWidth) return Promise.resolve(img);
  return new Promise((resolve, reject) => {
    img.addEventListener("load", () => resolve(img), { once: true });
    img.addEventListener("error", reject, { once: true });
  });
}

export type Target = { fb: WebGLFramebuffer; tex: WebGLTexture; size: number };

export function createTarget(gl: GL, size: number, fill = [128, 128, 0, 255]): Target {
  const tex = emptyTexture(gl, size, size);
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < data.length; i += 4) data.set(fill, i);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, size, size, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  const fb = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return { fb, tex, size };
}

export function bindTexture(gl: GL, unit: number, tex: WebGLTexture) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
}

export type Scene = {
  /** time in seconds, delta in seconds, canvas size in device pixels */
  frame: (time: number, delta: number, w: number, h: number) => void;
  dispose?: () => void;
};

type RunOptions = {
  maxDpr?: number;
  /** called when WebGL is unavailable or lost; the DOM fallback should show */
  onFail?: () => void;
  /** called after the first frame is drawn */
  onReady?: () => void;
};

/**
 * Starts a scene on a canvas. `setup` gets the context and returns the scene
 * (or a promise of it, e.g. after textures load). Returns a cleanup function.
 */
export function runScene(
  canvas: HTMLCanvasElement,
  setup: (gl: GL) => Scene | Promise<Scene>,
  { maxDpr = 1.75, onFail, onReady }: RunOptions = {},
) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    premultipliedAlpha: true,
    powerPreference: "high-performance",
  }) as GL | null;

  if (!gl) {
    onFail?.();
    return () => {};
  }

  let scene: Scene | null = null;
  let disposed = false;
  let visible = false;
  let ready = false;
  let w = 1;
  let h = 1;
  let last = 0;

  const size = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, Math.round(rect.width * dpr));
    h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const tick = (time: number) => {
    if (!scene || !visible || disposed) return;
    const delta = last ? Math.min(time - last, 0.1) : 1 / 60;
    last = time;
    gl.viewport(0, 0, w, h);
    scene.frame(time, delta, w, h);
    if (!ready) {
      ready = true;
      onReady?.();
    }
  };

  const fail = () => {
    disposed = true;
    gsap.ticker.remove(tick);
    onFail?.();
  };

  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  size();

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
    },
    { rootMargin: "120px" },
  );
  io.observe(canvas);

  const lost = (e: Event) => {
    e.preventDefault();
    fail();
  };
  canvas.addEventListener("webglcontextlost", lost);

  try {
    bindTriangle(gl);
    Promise.resolve(setup(gl))
      .then((s) => {
        if (disposed) return s.dispose?.();
        scene = s;
        gsap.ticker.add(tick);
      })
      .catch((err) => {
        console.warn("[gl]", err);
        fail();
      });
  } catch (err) {
    console.warn("[gl]", err);
    fail();
  }

  return () => {
    disposed = true;
    gsap.ticker.remove(tick);
    ro.disconnect();
    io.disconnect();
    canvas.removeEventListener("webglcontextlost", lost);
    scene?.dispose?.();
  };
}

/** Pointer position over an element in 0..1 (y up), eased by the caller. */
export function trackPointer(el: HTMLElement) {
  const state = { x: 0.5, y: 0.5, inside: false, moved: 0 };
  const move = (e: PointerEvent) => {
    const r = el.getBoundingClientRect();
    state.x = (e.clientX - r.left) / r.width;
    state.y = 1 - (e.clientY - r.top) / r.height;
    state.inside = state.x >= 0 && state.x <= 1 && state.y >= 0 && state.y <= 1;
    state.moved = performance.now();
  };
  const leave = () => {
    state.inside = false;
  };
  window.addEventListener("pointermove", move, { passive: true });
  document.documentElement.addEventListener("pointerleave", leave);
  return {
    state,
    stop: () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    },
  };
}
