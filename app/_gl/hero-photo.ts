"use client";

/**
 * The hero photo, kept clean: no grading tricks, just motion.
 * - On load it settles from a slight zoom and a soft vertical stretch.
 * - The pointer leans the picture a touch (parallax) and moving it fast
 *   pushes the pixels nearby like liquid, with a faint colour split.
 * - Scrolling away pushes in and dims.
 */
import { bindTexture, createProgram, draw, imageTexture, runScene, trackPointer, whenLoaded } from "./core";

const FRAG = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uSize;
uniform vec2 uRes;
uniform float uTime;
uniform float uReveal;
uniform float uExit;
uniform vec2 uPoint;
uniform vec2 uLean;
uniform vec2 uVel;
varying vec2 vUv;

void main() {
  float aspect = uRes.x / uRes.y;
  float rv = 1.0 - pow(1.0 - uReveal, 3.0);

  vec2 uv = vUv;
  float zoom = 1.06 + (1.0 - rv) * 0.22 + uExit * 0.12;
  uv = (uv - 0.5) / zoom + 0.5;
  uv.y = mix(0.5 + (uv.y - 0.5) * 0.4, uv.y, rv);
  uv += uLean * 0.018;

  vec2 d = (vUv - uPoint) * vec2(aspect, 1.0);
  float fall = exp(-dot(d, d) / 0.04);
  uv -= uVel * fall * 1.6;

  float split = length(uVel) * 0.3 + (1.0 - rv) * 0.008 + uExit * 0.006;
  vec2 o = vec2(split, 0.0);
  vec3 col = vec3(
    texture2D(uTex, cover(uv + o, uRes, uSize)).r,
    texture2D(uTex, cover(uv, uRes, uSize)).g,
    texture2D(uTex, cover(uv - o, uRes, uSize)).b
  );

  // a gentle shade behind the copy and cards, nothing more
  col *= mix(0.62, 1.0, smoothstep(0.0, 0.6, vUv.x * 0.9 + vUv.y * 0.35));
  col *= mix(0.7, 1.0, smoothstep(0.0, 0.3, vUv.y));

  col *= rv * (1.0 - uExit * 0.5);
  col += (hash(vUv * uRes + fract(uTime) * 41.0) - 0.5) * 0.025;
  gl_FragColor = vec4(col, 1.0);
}`;

export type HeroPhotoControls = { reveal: number; exit: number };

export function startHeroPhoto(
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
  controls: HeroPhotoControls,
  callbacks: { onReady?: () => void; onFail?: () => void } = {},
) {
  const pointer = trackPointer(canvas);

  const stop = runScene(
    canvas,
    async (gl) => {
      await whenLoaded(img);
      const prog = createProgram(gl, FRAG);
      const tex = imageTexture(gl, img);
      const p = { x: 0.5, y: 0.5, vx: 0, vy: 0, lx: 0, ly: 0 };

      return {
        frame(time, delta, w, h) {
          const inside = pointer.state.inside;
          const tx = inside ? pointer.state.x : 0.5;
          const ty = inside ? pointer.state.y : 0.5;
          const ease = 1 - Math.pow(0.001, delta);
          const nx = p.x + (tx - p.x) * ease;
          const ny = p.y + (ty - p.y) * ease;
          const k = 1 - Math.pow(0.02, delta);
          p.vx += (nx - p.x - p.vx) * k;
          p.vy += (ny - p.y - p.vy) * k;
          p.x = nx;
          p.y = ny;
          const lk = 1 - Math.pow(0.05, delta);
          p.lx += ((p.x - 0.5) * 2 - p.lx) * lk;
          p.ly += ((p.y - 0.5) * 2 - p.ly) * lk;

          prog.use();
          bindTexture(gl, 0, tex.tex);
          gl.uniform1i(prog.u("uTex"), 0);
          gl.uniform2f(prog.u("uSize"), tex.w, tex.h);
          gl.uniform2f(prog.u("uRes"), w, h);
          gl.uniform1f(prog.u("uTime"), time);
          gl.uniform1f(prog.u("uReveal"), controls.reveal);
          gl.uniform1f(prog.u("uExit"), controls.exit);
          gl.uniform2f(prog.u("uPoint"), p.x, p.y);
          gl.uniform2f(prog.u("uLean"), p.lx, p.ly);
          gl.uniform2f(prog.u("uVel"), Math.max(-0.04, Math.min(0.04, p.vx)), Math.max(-0.04, Math.min(0.04, p.vy)));
          draw(gl);
        },
        dispose() {
          gl.deleteTexture(tex.tex);
        },
      };
    },
    callbacks,
  );

  return () => {
    stop();
    pointer.stop();
  };
}
