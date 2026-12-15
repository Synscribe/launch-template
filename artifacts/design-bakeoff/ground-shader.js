/*
  ground-shader.js — the photographic ground treatment, rebuilt to the spec.

  The pipeline, in order:
    1. cover()      compares canvas aspect to texture aspect and insets the UVs,
                    so the photograph fills the slot without distorting. Exactly
                    like CSS object-fit: cover. This is the part that makes it
                    survive any container.
    2. blur         24-tap DIRECTIONAL blur along a unit vector, total length
                    `blur` as a fraction of the image. Triangular kernel
                    k = 1 - |f| * 0.7, so the centre tap counts 1.0 and the end
                    taps 0.65 — keeps structure instead of turning to mush.
    3. desaturate   Rec. 709 luma (.2126 .7152 .0722), mix toward grey by `sat`.
    4. lift         c * (1 - lift) + lift. No true black anywhere, which is what
                    reads as film rather than screen.
    5. grain        hash noise keyed to vUv * res, so it is SCREEN-space —
                    constant grain size whatever the image resolution. That is
                    the thing that makes it look like stock rather than like
                    compression.

  Geometry is a single full-screen triangle (-1,-1  3,-1  -1,3), not a quad —
  avoids the diagonal seam you get interpolating across two triangles.

  ICM preset: blur .047 / angle 29 deg / grain .10 / sat .93 / lift .04
*/

import { cpuGround } from "./ground-cpu.js";

export const ICM = { blur: 0.047, angle: 29, grain: 0.10, sat: 0.93, lift: 0.04 };

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main(){
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2  uRes;      // canvas, device px
uniform vec2  uTexRes;   // image, px
uniform float uBlur;
uniform float uAngle;    // radians
uniform float uGrain;
uniform float uSat;
uniform float uLift;

// 1. cover-fit: inset the UVs so the photograph fills without distorting.
vec2 cover(vec2 uv, vec2 res, vec2 texRes){
  float canvasAspect = res.x / res.y;
  float texAspect    = texRes.x / texRes.y;
  vec2 s = canvasAspect > texAspect
    ? vec2(1.0, texAspect / canvasAspect)   // canvas wider: crop top and bottom
    : vec2(canvasAspect / texAspect, 1.0);  // canvas taller: crop the sides
  return (uv - 0.5) * s + 0.5;
}

float hash(vec2 p){
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main(){
  vec2 uv = cover(vUv, uRes, uTexRes);
  vec2 dir = vec2(cos(uAngle), sin(uAngle));

  // 2. 24-tap directional blur, triangular weight.
  vec3 sum = vec3(0.0);
  float wsum = 0.0;
  for (int i = 0; i < 24; i++){
    float f = (float(i) / 23.0) * 2.0 - 1.0;        // -1 .. 1
    float w = 1.0 - abs(f) * 0.7;                   // 1.0 centre, 0.65 ends
    sum  += texture2D(uTex, uv + dir * f * uBlur * 0.5).rgb * w;
    wsum += w;
  }
  vec3 c = sum / wsum;

  // 3. desaturate on Rec. 709 luma.
  float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
  c = mix(vec3(l), c, uSat);

  // 4. lift the blacks.
  c = c * (1.0 - uLift) + uLift;

  // 5. screen-space grain.
  c += (hash(vUv * uRes) - 0.5) * uGrain;

  gl_FragColor = vec4(c, 1.0);
}`;

function compile(gl, type, src) {
  const sh = gl.createShader(type);
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(sh) || "shader compile failed");
  }
  return sh;
}

/**
 * Mount the treatment on a canvas.
 * Falls back to the Canvas2D implementation of the same pipeline where WebGL
 * is missing (headless Chromium, blocked GPU, old devices) so the ground is
 * always treated — never a raw, over-saturated photograph.
 * Returns { setPreset, setSource, redraw, destroy }.
 */
export function mountGround(canvas, src, preset = ICM) {
  const gl =
    canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false }) ||
    canvas.getContext("experimental-webgl");
  if (!gl) return cpuGround(canvas, src, preset);

  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(prog) || "link failed");
    }
  } catch (err) {
    console.warn("[ground] " + err.message + " — falling back to the CPU path");
    return cpuGround(canvas, src, preset);
  }
  gl.useProgram(prog);

  // One full-screen TRIANGLE, not a quad: no diagonal seam.
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const U = {};
  for (const n of ["uTex", "uRes", "uTexRes", "uBlur", "uAngle", "uGrain", "uSat", "uLift"]) {
    U[n] = gl.getUniformLocation(prog, n);
  }

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  // CLAMP_TO_EDGE matters: the blur reads outside [0,1] at the edges.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  let texRes = [1, 1];
  let ready = false;
  let p = { ...preset };
  let ro = null;

  function draw() {
    if (!ready) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(canvas.clientHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(U.uTex, 0);
    gl.uniform2f(U.uRes, canvas.width, canvas.height);
    gl.uniform2f(U.uTexRes, texRes[0], texRes[1]);
    gl.uniform1f(U.uBlur, p.blur);
    gl.uniform1f(U.uAngle, (p.angle * Math.PI) / 180);
    gl.uniform1f(U.uGrain, p.grain);
    gl.uniform1f(U.uSat, p.sat);
    gl.uniform1f(U.uLift, p.lift);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  const img = new Image();
  img.decoding = "async";
  img.onload = () => {
    texRes = [img.naturalWidth, img.naturalHeight];
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    ready = true;
    canvas.dataset.groundReady = "1";
    draw();
    if ("ResizeObserver" in window) {
      ro = new ResizeObserver(draw);
      ro.observe(canvas);
    } else {
      addEventListener("resize", draw);
    }
  };
  img.onerror = () => console.warn("[ground] could not load " + src);
  img.src = src;

  return {
    setPreset(next) { p = { ...p, ...next }; draw(); },
    setSource(nextSrc) { ready = false; canvas.dataset.groundReady = ""; img.src = nextSrc; },
    redraw: draw,
    destroy() { if (ro) ro.disconnect(); gl.deleteTexture(tex); gl.deleteProgram(prog); },
  };
}
