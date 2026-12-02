"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";

/**
 * Tabloyu WebGL ile çizer. Referanstaki (Shopify Editions) iki imza efekti burada:
 *  - "Gravür" geçişi: Sobel kenar algılama ile tablo parlak çizgilere dönüşür, üstünde kıvılcımlar (uEtch 0→1)
 *  - "Portal": iki elin buluştuğu noktada beyaz, parçacıklı ışık halkası (uPortal 0→1)
 * mode="cover": tablo ekranı kaplar. mode="right": tablo sağda tam boy, solu yıldızlı gece göğüne karışır.
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes;      // ekran (px)
uniform vec2 uImg;      // görsel (px)
uniform vec2 uFocus;    // cover kırpma odağı (görsel uv)
uniform float uZoom;
uniform float uEtch;
uniform float uPortal;
uniform vec2 uPortalPos; // görsel uv
uniform float uTime;
uniform float uMode;    // 0 cover, 1 right
uniform float uRight;   // right modunda tablonun ekran genişliğine oranla sağdan başlangıcı
uniform float uDim;     // 0 orijinal, 1 koyu ton

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lum(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

vec2 toImg(vec2 uv, out float inside) {
  inside = 1.0;
  if (uMode < 0.5) {
    float s = max(uRes.x / uImg.x, uRes.y / uImg.y);
    vec2 k = uRes / (uImg * s);            // görselin ekranda görünen oranı
    vec2 iuv = (uv - 0.5) * k + 0.5;
    iuv += (uFocus - 0.5) * (1.0 - k);
    return (iuv - uFocus) / uZoom + uFocus;
  }
  // right: tablo tam yükseklik, sağa yaslı
  float w = uImg.x / uImg.y * uRes.y;     // tablonun ekrandaki genişliği (px)
  float x0 = uRes.x * uRight - w;          // sol kenarı (px)
  vec2 iuv = vec2((uv.x * uRes.x - x0) / w, uv.y);
  iuv = (iuv - 0.5) / uZoom + 0.5;
  inside = smoothstep(0.0, 0.28, iuv.x);   // sol kenarda yumuşak geçiş
  return iuv;
}

vec3 sky(vec2 uv) {
  vec3 top = vec3(0.035, 0.05, 0.11);
  vec3 bot = vec3(0.10, 0.07, 0.17);
  vec3 c = mix(bot, top, uv.y);
  // yıldızlar
  vec2 g = uv * uRes / 3.0;
  vec2 cell = floor(g);
  float h = hash(cell);
  float star = step(0.9965, h) * (0.55 + 0.45 * sin(uTime * (1.0 + h * 3.0) + h * 40.0));
  // birkaç büyük, parlayan yıldız
  vec2 g2 = uv * uRes / 90.0;
  vec2 c2 = floor(g2);
  float h2 = hash(c2 + 7.0);
  vec2 p2 = fract(g2) - vec2(hash(c2 + 1.0), hash(c2 + 2.0));
  float big = step(0.93, h2) * (0.004 / (dot(p2, p2) + 0.004)) * (0.6 + 0.4 * sin(uTime * 1.3 + h2 * 20.0));
  // hafif nebula
  float neb = smoothstep(0.55, 0.0, length((uv - vec2(0.35, 0.62)) * vec2(1.6, 2.4)));
  return c + star + big * 0.8 + vec3(0.10, 0.08, 0.18) * neb;
}

void main() {
  vec2 uv = vUv;
  float inside;
  vec2 iuv = toImg(uv, inside);
  bool outside = iuv.x < 0.0 || iuv.x > 1.0 || iuv.y < 0.0 || iuv.y > 1.0;

  vec3 col = outside ? vec3(0.0) : texture2D(uTex, iuv).rgb;
  // Ton: üstündeki açık renkli metin okunsun diye karart + kontrast + vinyet (referans tabloları koyu tonlu)
  col = pow(col, vec3(1.0 + uDim * 0.5)) * (1.0 - uDim * 0.45);
  float vig = smoothstep(1.15, 0.35, length((uv - vec2(0.5, 0.48)) * vec2(1.15, 1.3)));
  col *= mix(1.0, vig, uDim);
  col *= mix(1.0, smoothstep(0.0, 0.18, 1.0 - uv.y) * 0.4 + 0.6, uDim); // üst bant (menü)

  // ---- Gravür: Sobel kenarları ----
  vec2 t = 1.4 / uImg;
  float tl = lum(texture2D(uTex, iuv + t * vec2(-1.0,  1.0)).rgb);
  float tc = lum(texture2D(uTex, iuv + t * vec2( 0.0,  1.0)).rgb);
  float tr = lum(texture2D(uTex, iuv + t * vec2( 1.0,  1.0)).rgb);
  float ml = lum(texture2D(uTex, iuv + t * vec2(-1.0,  0.0)).rgb);
  float mr = lum(texture2D(uTex, iuv + t * vec2( 1.0,  0.0)).rgb);
  float bl = lum(texture2D(uTex, iuv + t * vec2(-1.0, -1.0)).rgb);
  float bc = lum(texture2D(uTex, iuv + t * vec2( 0.0, -1.0)).rgb);
  float br = lum(texture2D(uTex, iuv + t * vec2( 1.0, -1.0)).rgb);
  float gx = -tl - 2.0 * ml - bl + tr + 2.0 * mr + br;
  float gy = -bl - 2.0 * bc - br + tl + 2.0 * tc + tr;
  float edge = smoothstep(0.05, 0.32, length(vec2(gx, gy)));
  float L = lum(col);
  vec3 etched = vec3(0.07 + L * 0.22) + vec3(0.96, 0.95, 0.90) * edge * 1.15;
  // kıvılcımlar: kenarlarda rastgele parlayan noktalar
  float sp = step(0.985, hash(floor(gl_FragCoord.xy / 2.0) + floor(uTime * 10.0))) * edge;
  etched += sp * 1.4;

  vec3 c = mix(col, etched, uEtch);

  // ---- right modu: sol tarafta yıldızlı gök ----
  if (uMode > 0.5) {
    vec3 s = sky(uv);
    float a = outside ? 0.0 : inside;
    c = mix(mix(s, s * 0.35 + vec3(edge) * 0.0, uEtch), c, a);
  }

  // ---- Portal ----
  if (uPortal > 0.001 && !outside) {
    float asp = uImg.x / uImg.y;
    vec2 d2 = (iuv - uPortalPos) * vec2(asp, 1.0);
    float d = length(d2);
    float r = 0.11 * uPortal;
    float ring = exp(-pow((d - r) / (0.012 + 0.01 * uPortal), 2.0));
    float halo = exp(-pow((d - r) / 0.05, 2.0)) * 0.35;
    float core = smoothstep(r * 0.98, r * 0.6, d);
    float ang = atan(d2.y, d2.x);
    float spark = step(0.94, hash(vec2(floor(ang * 60.0), floor(uTime * 12.0)))) * exp(-pow((d - r) / 0.03, 2.0));
    float dust = step(0.992, hash(floor(gl_FragCoord.xy / 1.5) + floor(uTime * 14.0))) * smoothstep(r * 1.6, r, d);
    c = mix(c, vec3(0.02, 0.02, 0.03), core * 0.92 * uPortal);
    c += vec3(1.0, 0.98, 0.95) * (ring * 1.3 + halo + spark * 1.6 + dust) * uPortal;
  }

  // gren
  c += (hash(gl_FragCoord.xy + fract(uTime) * 100.0) - 0.5) * 0.045;
  gl_FragColor = vec4(c, 1.0);
}`;

type Props = {
  src: string;
  etch?: MotionValue<number>;
  portal?: MotionValue<number>;
  zoom?: MotionValue<number>;
  mode?: "cover" | "right";
  focus?: [number, number];
  portalPos?: [number, number];
  /** right modunda tablonun sağ kenarı (ekran genişliği oranı) */
  right?: number;
  /** Ton koyulaştırma 0–1 (açık tablolarda üstteki beyaz metin okunsun) */
  dim?: number;
  className?: string;
};

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(s));
  }
  return s;
}

export default function ShaderPainting({
  src,
  etch,
  portal,
  zoom,
  mode = "cover",
  focus = [0.5, 0.5],
  portalPos = [0.39, 0.47],
  right = 1,
  dim = 0,
  className = "",
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false });
    if (!gl) return;

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes"), uImg = u("uImg"), uFocus = u("uFocus"), uZoom = u("uZoom"), uEtch = u("uEtch"),
      uPortal = u("uPortal"), uPortalPos = u("uPortalPos"), uTime = u("uTime"), uMode = u("uMode"), uRight = u("uRight"), uDim = u("uDim");

    const tex = gl.createTexture();
    let imgW = 1, imgH = 1, ready = false;
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      imgW = img.naturalWidth;
      imgH = img.naturalHeight;
      ready = true;
    };
    img.src = src;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(canvas.clientWidth * dpr);
      const h = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    let raf = 0;
    const t0 = performance.now();
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible || !ready) return;
      resize();
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uImg, imgW, imgH);
      gl.uniform2f(uFocus, focus[0], focus[1]);
      gl.uniform1f(uZoom, zoom?.get() ?? 1);
      gl.uniform1f(uEtch, etch?.get() ?? 0);
      gl.uniform1f(uPortal, portal?.get() ?? 0);
      gl.uniform2f(uPortalPos, portalPos[0], portalPos[1]);
      gl.uniform1f(uTime, (performance.now() - t0) / 1000);
      gl.uniform1f(uMode, mode === "right" ? 1 : 0);
      gl.uniform1f(uRight, right);
      gl.uniform1f(uDim, dim);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
    // focus/portalPos dizileri sabit; değişirse yeniden kurulur
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src, mode, right, dim, etch, portal, zoom, focus[0], focus[1], portalPos[0], portalPos[1]]);

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
