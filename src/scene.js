// 首页 3D 场景：电影式“跃迁之旅”。每一轮飞向一门课程，由导演按镜头表调度：
//   ARRIVE 跃出（第一人称，从隧道中脱出、急刹、巨大行星）→ WIDE_PLANET 远景（宽银幕）→ APPROACH 掠过行星边缘加速（第一人称）
//   → WIDE_ENTRY 远景看光点冲进入口（宽银幕）→ TRANSIT 穿越（全屏漩涡）→ 下一门课程的 ARRIVE
// 每一轮随机组合：行星模板（气态巨行星/环带世界/冰晶/全息）× 入口（超空间跳跃/黑洞/时空漩涡门）× 是否插远景 × 航线参数。
// 课程按洗牌顺序轮换，不占固定位置；在 sites.js 里加一门课就自动加入轮换。要加新花样：往 PLANETS / GATES 模板表里加一项。
// 构建：npm run build → assets/scene.js（IIFE，本地 file:// 也能运行）。
// 与页面的接口：读取 window.SITES / window.SITE_COLORS；派发 window 事件 'scene:pick' {detail:{id}}；
// window.__scene = { setMatch(ids|null), focus(id), jump(i), goto(shot, frac), advance(sec), info(), camera, pause(), play() }
// 注意：不要给 EffectComposer 用 samples>0 的渲染目标，真机 D3D11 显卡上会整屏空白（2026-12-02）。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, PlaneGeometry, RingGeometry,
  LineSegments, Line, ShaderMaterial, BufferGeometry, BufferAttribute, Points, Color, Vector3, Vector2,
  AdditiveBlending, Sprite, SpriteMaterial, CanvasTexture, Timer, WebGLRenderTarget, HalfFloatType,
  BackSide, DoubleSide, MathUtils, MeshBasicMaterial
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';

const SITES = window.SITES || [];
const COLORS = window.SITE_COLORS || ['#38e8ff'];
const hero = document.querySelector('.hero');
const canvas = document.getElementById('gl');
const overlay = document.getElementById('labels');
const readout = document.getElementById('readout');
const chip = document.getElementById('chip');
const strip = document.getElementById('stations');
const pauseBtn = document.getElementById('pause');

const PHONE = matchMedia('(max-width: 899px), (pointer: coarse)').matches;
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TAIL = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;
const NOISE = `
  float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float h1(float n){ return fract(sin(n) * 43758.5453); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < OCT; i++){ s += a * vn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
`;
const OCT = { OCT: PHONE ? 3 : 4 };
const TAU = Math.PI * 2, UP = new Vector3(0, 1, 0);

// ---------- randomness ----------
let seed = (Date.now() ^ 0x9e3779b9) >>> 0;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pick = arr => arr[(rnd() * arr.length) | 0];
const range = (a, b) => a + (b - a) * rnd();
const ease = { out3: t => 1 - Math.pow(1 - t, 3), in2: t => t * t, in3: t => t * t * t };
const clamp01 = x => MathUtils.clamp(x, 0, 1);
const bez = (p0, p1, p2, p3, t, out) => {
  const u = 1 - t;
  return out.copy(p0).multiplyScalar(u * u * u).addScaledVector(p1, 3 * u * u * t).addScaledVector(p2, 3 * u * t * t).addScaledVector(p3, t * t * t);
};

// ================= template tables (add entries here for more variety) =================
// planet looks: type id used by the planet shader; ring = chance of a ring system; moons = how many
const PLANETS = [
  { name: 'GAS GIANT', type: 0, ring: 0.35, moons: [1, 2] },
  { name: 'RING WORLD', type: 0, ring: 1.0, moons: [0, 1] },
  { name: 'ICE WORLD', type: 1, ring: 0.3, moons: [1, 3] },
  { name: 'HOLO WORLD', type: 2, ring: 0.6, moons: [0, 2] }
];
// gates: how the jump happens and which vortex style the crossing uses (0 hyperspace, 1 wormhole, 2 time vortex)
const GATES = [
  { name: 'HYPERJUMP', style: 0, object: 'none', wideEntry: 0 },
  { name: 'BLACK HOLE', style: 1, object: 'blackhole', wideEntry: 0.75 },
  { name: 'TIME VORTEX', style: 2, object: 'vortex', wideEntry: 0.7 }
];
const DUR = { ARRIVE: 5.6, WIDE_PLANET: 3.4, APPROACH: 4.2, WIDE_ENTRY: 2.8, TRANSIT: 4.4 };

function canvasTex(draw, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size); return new CanvasTexture(c);
}
const glowTex = () => canvasTex((g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.2, 'rgba(255,255,255,.5)'); r.addColorStop(0.55, 'rgba(255,255,255,.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});
const ringTex = () => canvasTex((g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, s * 0.30, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(255,255,255,0)'); r.addColorStop(0.55, 'rgba(255,255,255,1)'); r.addColorStop(0.7, 'rgba(255,255,255,.25)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
}, 256);

function start() {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  renderer.setClearColor(0x020309, 1);
  let dpr = PHONE ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(60, 1, 1, 30000);
  scene.add(camera);
  const uTime = { value: 0 };
  const cols = SITES.map((s, i) => new Color(COLORS[i % COLORS.length]));
  if (!cols.length) cols.push(new Color('#38e8ff'));
  const hueShift = (c, dh, s, l) => { const h = {}; c.getHSL(h); return new Color().setHSL((h.h + dh + 1) % 1, s ?? h.s, l ?? h.l); };
  const GLOW = glowTex(), RING = ringTex();

  // ================= sky: nebula sphere + far stars + near dust =================
  const sky = new Mesh(new SphereGeometry(20000, 48, 24), new ShaderMaterial({
    defines: OCT, uniforms: { uA: { value: new Color() }, uB: { value: new Color() }, uSeed: { value: 0 } }, side: BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uA; uniform vec3 uB; uniform float uSeed; varying vec3 vD; ${NOISE}
      void main(){ vec3 p = vD * 2.2 + uSeed;
        float n = fbm(p + fbm(p * 1.6) * 0.8);
        float band = exp(-pow(dot(vD, normalize(vec3(0.3, 1.0, 0.2))) * 2.4, 2.0));
        vec3 c = mix(uA, uB, smoothstep(0.35, 0.75, n)) * smoothstep(0.38, 0.9, n) * (0.25 + 0.75 * band) * 0.42;
        gl_FragColor = vec4(c, 1.0); ${TAIL} }`
  }));
  sky.renderOrder = -10; scene.add(sky);

  // stars live in a box that wraps around the camera, so the field is endless; a second copy draws them as streaks during jumps
  function wrapField(n, box, size, streak) {
    const pos = new Float32Array(n * (streak ? 6 : 3)), end = new Float32Array(n * (streak ? 2 : 1)), br = new Float32Array(n * (streak ? 2 : 1));
    for (let i = 0; i < n; i++) {
      const x = rnd() * box, y = rnd() * box, z = rnd() * box, b = 0.35 + Math.pow(rnd(), 3) * 1.6;
      if (streak) { pos.set([x, y, z, x, y, z], i * 6); end.set([0, 1], i * 2); br.set([b, b], i * 2); }
      else { pos.set([x, y, z], i * 3); br[i] = b; }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('aEnd', new BufferAttribute(end, 1)); g.setAttribute('aB', new BufferAttribute(br, 1));
    const mat = new ShaderMaterial({
      uniforms: { uCam: { value: new Vector3() }, uBox: { value: box }, uDir: { value: new Vector3(0, 0, -1) }, uLen: { value: 0 }, uPR: { value: dpr }, uSize: { value: size }, uFade: { value: box * 0.5 } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute float aEnd; attribute float aB; uniform vec3 uCam; uniform float uBox; uniform vec3 uDir; uniform float uLen; uniform float uPR; uniform float uSize; uniform float uFade;
        varying float vB;
        void main(){
          vec3 p = mod(position - uCam + uBox * 0.5, uBox) - uBox * 0.5;   // wrap around the camera
          float d = length(p);
          vB = aB * smoothstep(uFade, uFade * 0.6, d);
          p -= uDir * uLen * aEnd;                                         // streak tail
          vec4 mv = viewMatrix * vec4(p + uCam, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = uPR * uSize * aB;
        }`,
      fragmentShader: streak
        ? `varying float vB; void main(){ gl_FragColor = vec4(vec3(0.75, 0.88, 1.0) * vB, 1.0); }`
        : `varying float vB; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(vec3(0.85, 0.92, 1.0) * a * a * vB, 1.0); }`
    });
    const o = streak ? new LineSegments(g, mat) : new Points(g, mat);
    o.frustumCulled = false; scene.add(o); return mat;
  }
  const starPts = wrapField(PHONE ? 2500 : 6000, 9000, 2.2, false);
  const starLines = wrapField(PHONE ? 1500 : 3500, 9000, 1, true);
  const dust = wrapField(PHONE ? 500 : 1200, 700, 1, true);
  dust.uniforms.uFade.value = 330;

  const sunGlow = new Sprite(new SpriteMaterial({ map: GLOW, color: '#fff2d6', transparent: true, blending: AdditiveBlending, depthWrite: false }));
  sunGlow.scale.setScalar(2600); scene.add(sunGlow);
  const sunCore = new Sprite(new SpriteMaterial({ map: GLOW, color: '#ffffff', transparent: true, blending: AdditiveBlending, depthWrite: false }));
  sunCore.scale.setScalar(500); scene.add(sunCore);

  // ================= destination planet (one rig, re-dressed for every course) =================
  const world = new Group(); scene.add(world);
  const planetMat = new ShaderMaterial({
    defines: OCT,
    uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() }, uC3: { value: new Color() }, uSun: { value: new Vector3() }, uType: { value: 0 }, uSeed: { value: 0 }, uDim: { value: 1 } },
    vertexShader: `varying vec3 vN; varying vec3 vO; varying vec3 vV;
      void main(){ vO = position; vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uSun; uniform float uType; uniform float uSeed; uniform float uDim;
      varying vec3 vN; varying vec3 vO; varying vec3 vV; ${NOISE}
      void main(){
        vec3 o = normalize(vO), N = normalize(vN);
        float lit = dot(N, uSun);
        float day = smoothstep(-0.12, 0.35, lit);
        vec3 surf; vec3 night = vec3(0.0);
        if (uType < 0.5) {            // gas giant: turbulent latitude bands
          float t = fbm(vec3(o.x * 2.0, o.y * 9.0, o.z * 2.0) + uSeed + vec3(uTime * 0.01, 0.0, 0.0));
          float b = sin(o.y * 22.0 + t * 6.0);
          surf = mix(mix(uC1, uC2, 0.5 + 0.5 * b), uC3, smoothstep(0.55, 0.8, t)) * (0.6 + 0.5 * t);
        } else if (uType < 1.5) {     // ice world: pale crust with glowing cracks
          float n = fbm(o * 5.0 + uSeed);
          float cr = 1.0 - smoothstep(0.0, 0.03, abs(n - 0.5));
          surf = mix(vec3(0.75, 0.85, 0.95), uC1, 0.35) * (0.55 + 0.45 * fbm(o * 14.0 + uSeed)) + uC2 * cr * 0.6;
          night = uC2 * cr * 0.8;
        } else {                       // holo world: dark sphere with a glowing lat/long grid and city-like lights
          float lat = 1.0 - smoothstep(0.0, 0.03, abs(fract(asin(o.y) * 6.0) - 0.5) * 2.0 - 0.94);
          float lon = 1.0 - smoothstep(0.0, 0.03, abs(fract(atan(o.z, o.x) / 6.2832 * 24.0) - 0.5) * 2.0 - 0.94);
          float city = step(0.86, vn(o * 60.0 + uSeed)) * step(0.45, fbm(o * 4.0 + uSeed));
          surf = vec3(0.04, 0.05, 0.08) + uC1 * 0.15 * fbm(o * 6.0 + uSeed);
          night = uC1 * max(lat, lon) * 0.55 + uC2 * city * 1.2;
          surf += uC1 * max(lat, lon) * 0.35;
        }
        vec3 col = surf * (0.03 + 1.05 * day) + night * (1.0 - day);
        float term = smoothstep(0.0, 0.18, lit) * smoothstep(0.38, 0.12, lit);
        col += vec3(1.0, 0.45, 0.2) * term * 0.25;
        float rim = pow(1.0 - max(dot(N, vV), 0.0), 3.0);
        col += uC1 * rim * (0.15 + 0.85 * smoothstep(-0.3, 0.4, lit)) * 0.9;
        gl_FragColor = vec4(col * (0.25 + 0.75 * uDim), 1.0); ${TAIL} }`
  });
  const planet = new Mesh(new SphereGeometry(1, PHONE ? 96 : 160, PHONE ? 64 : 100), planetMat);
  world.add(planet);
  const atmo = new Mesh(new SphereGeometry(1.045, 96, 64), new ShaderMaterial({
    uniforms: { uC: { value: new Color() }, uSun: { value: new Vector3() }, uDim: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uC; uniform vec3 uSun; uniform float uDim; varying vec3 vN; varying vec3 vV;
      void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 4.0); float s = smoothstep(-0.35, 0.5, dot(normalize(vN), uSun));
        gl_FragColor = vec4(uC * f * (0.1 + 1.6 * s) * uDim, 1.0); ${TAIL} }`
  }));
  world.add(atmo);
  const ringMesh = new Mesh(new RingGeometry(1.45, 2.7, 256, 4), new ShaderMaterial({
    defines: OCT, uniforms: { uC1: { value: new Color() }, uC2: { value: new Color() }, uSun: { value: new Vector3() }, uSeed: { value: 0 }, uR: { value: 300 }, uDim: { value: 1 } },
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: `varying vec2 vL; varying vec3 vW; void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uSun; uniform float uSeed; uniform float uR; uniform float uDim; varying vec2 vL; varying vec3 vW; ${NOISE}
      void main(){ float r = length(vL);
        float b = h1(floor(r * 90.0) + uSeed) * 0.6 + 0.4 * vn(vec3(r * 40.0, uSeed, 0.0));
        float gap = smoothstep(0.02, 0.0, abs(r - 2.05)) + smoothstep(0.015, 0.0, abs(r - 1.72));
        float edge = smoothstep(1.45, 1.55, r) * smoothstep(2.7, 2.45, r);
        vec3 w = vW; float along = dot(w, uSun); float perp = length(w - uSun * along);
        float shadow = (along < 0.0 && perp < uR) ? 0.12 : 1.0;                 // the planet's shadow on the rings
        vec3 c = mix(uC1, uC2, b) * b * edge * (1.0 - gap * 0.9) * shadow * 0.55 * uDim;
        gl_FragColor = vec4(c, 1.0); ${TAIL} }`
  }));
  world.add(ringMesh);
  const moons = [];
  for (let i = 0; i < 3; i++) { const m = new Mesh(new SphereGeometry(1, 48, 32), planetMat.clone()); m.material.uniforms.uTime = uTime; world.add(m); moons.push(m); }
  const satPts = new Points(new BufferGeometry(), new ShaderMaterial({
    uniforms: { uC: { value: new Color() }, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `uniform float uPR; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * 7.0; }`,
    fragmentShader: `uniform vec3 uC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4((uC * 0.6 + 0.6) * smoothstep(0.5, 0.0, d), 1.0); }`
  }));
  world.add(satPts);

  // ================= gates =================
  const gate = new Group(); scene.add(gate);
  // black hole: horizon + swirling accretion disk with doppler brightening + photon ring billboards
  const bh = new Group(); gate.add(bh);
  bh.add(new Mesh(new SphereGeometry(1, 64, 48), new MeshBasicMaterial({ color: 0x000000 })));
  const disk = new Mesh(new RingGeometry(1.5, 7, 256, 8), new ShaderMaterial({
    defines: OCT, uniforms: { uTime }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: `varying vec2 vL; varying vec3 vT; varying vec3 vV;
      void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position,1.0);
        vT = normalize(mat3(modelMatrix) * normalize(vec3(-position.y, position.x, 0.0))); vV = normalize(w.xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime; varying vec2 vL; varying vec3 vT; varying vec3 vV; ${NOISE}
      void main(){ float r = length(vL), a = atan(vL.y, vL.x);
        float x = (r - 1.5) / 5.5;
        float ak = a - uTime * 1.6 * pow(1.5 / r, 1.5);
        float dens = 0.45 + 0.9 * fbm(vec3(cos(ak) * r * 0.9, sin(ak) * r * 0.9, r * 1.3));
        float temp = 1.0 - clamp(x, 0.0, 1.0);
        vec3 col = mix(vec3(0.7, 0.15, 0.05), mix(vec3(1.0, 0.55, 0.2), vec3(1.0, 0.95, 0.85), smoothstep(0.55, 1.0, temp)), smoothstep(0.0, 0.6, temp));
        float dop = 1.0 + 0.85 * dot(vT, -vV);
        float edge = smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.55, x);
        gl_FragColor = vec4(col * dens * dop * edge * 0.5, 1.0); ${TAIL} }`
  }));
  bh.add(disk);
  const photon = new Sprite(new SpriteMaterial({ map: RING, color: '#ffd9a0', transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.55 }));
  photon.scale.setScalar(3.0); bh.add(photon);
  const halo = new Sprite(new SpriteMaterial({ map: RING, color: '#ff9a50', transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.22 }));
  halo.scale.setScalar(5.2); bh.add(halo);
  // time-vortex mouth: a spinning disk of storm clouds facing the camera
  const vmouthMat = new ShaderMaterial({
    defines: OCT, uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; varying vec2 vU; ${NOISE}
      void main(){ float r = length(vU), a = atan(vU.y, vU.x);
        float tw = a + 2.2 / (r + 0.15) - uTime * 0.9;
        vec3 q = vec3(cos(tw) * 2.0, sin(tw) * 2.0, r * 3.0 - uTime * 0.6);
        float c = fbm(q + fbm(q * 1.4));
        float bolt = pow(1.0 - abs(fbm(q * 2.3 + 5.0) * 2.0 - 1.0), 12.0);
        vec3 col = mix(uC1, uC2, smoothstep(0.35, 0.8, c)) * smoothstep(0.3, 0.85, c) * 0.8 + vec3(0.9, 0.95, 1.0) * bolt * 0.6;
        col += uC2 * exp(-r * 7.0) * 0.7;
        float rim = smoothstep(1.0, 0.86, r) * (0.6 + 0.4 * smoothstep(0.7, 0.95, r));
        gl_FragColor = vec4(col * rim, 1.0); ${TAIL} }`
  });
  const vmouth = new Mesh(new PlaneGeometry(2, 2), vmouthMat); gate.add(vmouth);
  const vrim = new Sprite(new SpriteMaterial({ map: RING, color: '#9ad8ff', transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.8 }));
  vrim.scale.setScalar(2.3); vmouth.add(vrim);

  // ================= the craft (a streak of light seen in the wide shots) =================
  const craft = new Sprite(new SpriteMaterial({ map: GLOW, color: '#e8fbff', transparent: true, blending: AdditiveBlending, depthWrite: false }));
  scene.add(craft);
  const TRAIL = 48;
  const trailGeo = new BufferGeometry();
  trailGeo.setAttribute('position', new BufferAttribute(new Float32Array(TRAIL * 3), 3));
  const ta = new Float32Array(TRAIL); for (let i = 0; i < TRAIL; i++) ta[i] = 1 - i / (TRAIL - 1);
  trailGeo.setAttribute('aT', new BufferAttribute(ta, 1));
  const trail = new Line(trailGeo, new ShaderMaterial({
    uniforms: { uC: { value: new Color('#9feaff') } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uC; varying float vT; void main(){ gl_FragColor = vec4(uC * pow(vT, 1.6) * 1.4, 1.0); }`
  }));
  trail.frustumCulled = false; scene.add(trail);

  // ================= crossing: a full-screen vortex drawn in screen space =================
  const vortexMat = new ShaderMaterial({
    defines: OCT,
    uniforms: { uTime, uInt: { value: 0 }, uReveal: { value: 0 }, uRoll: { value: 0 }, uSpeed: { value: 1 }, uAspect: { value: 1 }, uStyle: { value: 0 },
      uCenter: { value: new Vector2(0.5, 0.5) }, uC1: { value: new Color() }, uC2: { value: new Color() }, uC3: { value: new Color() }, uGain: { value: PHONE ? 0.8 : 0.55 } },
    transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform float uTime; uniform float uInt; uniform float uReveal; uniform float uRoll; uniform float uSpeed; uniform float uAspect; uniform float uStyle;
      uniform vec2 uCenter; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform float uGain; varying vec2 vUv; ${NOISE}
      void main(){
        vec2 p = (vUv - uCenter) * vec2(uAspect, 1.0);
        float r = length(p) + 1e-4;
        float a = atan(p.y, p.x) + uRoll;
        float z = 0.32 / r;
        float tz = z + uTime * uSpeed;
        vec3 col;
        if (uStyle < 0.5) {            // hyperspace: thin blue-white streaks rushing outward
          float coord = (a / 6.2832 + 0.5) * 260.0;
          float id = floor(coord), h = h1(id * 13.7);
          float thin = 1.0 - smoothstep(0.0, 0.35, abs(fract(coord) - 0.5));
          float ph = fract(tz * (0.12 + h * 0.25) + h * 7.0);
          float seg = smoothstep(0.0, 0.25, ph) * smoothstep(1.0, 0.6, ph);
          float streak = step(0.45, h) * thin * seg;
          float haze = fbm(vec3(cos(a) * 1.6, sin(a) * 1.6, tz * 0.22));
          col = mix(uC1, vec3(1.0), 0.5) * streak * 1.5 + mix(uC1, uC2, haze) * smoothstep(0.35, 0.8, haze) * 0.45 + vec3(0.8, 0.9, 1.0) * exp(-r * 7.0) * 0.6;
        } else if (uStyle < 1.5) {     // wormhole: lensed star lanes and rotating colour bands
          float lr = log(r);
          float bands = 0.5 + 0.5 * sin(a * 3.0 + lr * 6.0 - uTime * 1.4);
          vec2 g = vec2((a / 6.2832 + 0.5) * 40.0, lr * 5.0 - uTime * uSpeed * 0.7);
          vec2 gi = floor(g), gf = fract(g) - 0.5; float hs = h1(dot(gi, vec2(12.9, 78.2)));
          float star = step(0.8, hs) * smoothstep(0.14, 0.0, length(gf * vec2(1.0, 0.3)));
          float neb = fbm(vec3(cos(a) * 2.0, sin(a) * 2.0, tz * 0.3 + bands));
          col = mix(uC1, uC2, bands) * smoothstep(0.35, 0.85, neb) * 0.6 + vec3(1.0) * star * 0.9 + uC3 * exp(-r * 5.0) * 0.6;
        } else {                       // time vortex: churning storm clouds with travelling lightning
          float tw = a + z * 0.35 + uTime * 0.45;
          vec3 q = vec3(cos(tw) * 1.8, sin(tw) * 1.8, tz * 0.45);
          float c = fbm(q + fbm(q * 1.3 + uTime * 0.2));
          float bolt = pow(1.0 - abs(fbm(q * 2.2 + 7.0) * 2.0 - 1.0), 14.0);
          col = mix(uC1, uC2, smoothstep(0.3, 0.75, c)) * smoothstep(0.3, 0.8, c) * 0.9 + uC3 * bolt * 1.1 + uC2 * exp(-r * 5.0) * 0.5;
        }
        col *= smoothstep(0.0, 0.05, r) * 0.6 + 0.4;
        float reveal = smoothstep(uReveal, uReveal - 0.3, r);
        gl_FragColor = vec4(col * uInt * reveal * uGain, 1.0);
      }`
  });
  const vortex = new Mesh(new PlaneGeometry(2, 2), vortexMat);
  vortex.frustumCulled = false; vortex.renderOrder = 999; camera.add(vortex);

  // ================= post processing (desktop only) =================
  let composer = null, post = null;
  if (!PHONE) {
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(256, 256), 0.7, 0.5, 0.45));
    post = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uSpeed: { value: 0 }, uCenter: { value: new Vector2(0.5, 0.5) }, uBH: { value: new Vector2(-9, -9) }, uBHr: { value: 0 }, uAspect: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uSpeed; uniform vec2 uCenter; uniform vec2 uBH; uniform float uBHr; uniform float uAspect; varying vec2 vUv;
        void main(){
          vec2 uv = vUv;
          // gravitational lensing around the black hole: pull the image toward the hole
          vec2 dv = (uv - uBH) * vec2(uAspect, 1.0); float dr = length(dv);
          if (uBHr > 0.0) { float k = uBHr * uBHr * 0.9 / max(dr, uBHr * 0.8); uv -= normalize(dv) / vec2(uAspect, 1.0) * k * smoothstep(uBHr * 8.0, uBHr * 1.5, dr); }
          uv = clamp(uv, vec2(0.001), vec2(0.999));
          vec2 d = uv - uCenter; float kz = uSpeed * 0.08;
          // radial zoom blur with per-pixel jitter so the taps blend instead of ghosting in steps
          float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 12; i++) {
            float s = 1.0 - kz * (float(i) + jit) / 12.0;
            acc.r += texture2D(tDiffuse, clamp(uCenter + d * (s - 0.006 * uSpeed), 0.001, 0.999)).r;
            acc.g += texture2D(tDiffuse, clamp(uCenter + d * s, 0.001, 0.999)).g;
            acc.b += texture2D(tDiffuse, clamp(uCenter + d * (s + 0.006 * uSpeed), 0.001, 0.999)).b;
          }
          vec3 c = acc / 12.0;
          c *= smoothstep(1.35, 0.35, length((vUv - 0.5) * vec2(1.25, 1.0)));
          gl_FragColor = vec4(c, 1.0);
        }`
    });
    composer.addPass(post);
    composer.addPass(new OutputPass());
    composer.addPass(new FXAAPass());
  }

  // ================= HUD: title card, letterbox, chip, station strip, pause =================
  const card = document.createElement('button');
  card.type = 'button'; card.className = 'dest';
  card.innerHTML = '<span class="k"></span><b></b><em></em>';
  overlay.appendChild(card);
  const lbTop = document.createElement('div'), lbBot = document.createElement('div');
  lbTop.className = 'lbar top'; lbBot.className = 'lbar bot'; overlay.appendChild(lbTop); overlay.appendChild(lbBot);
  const stripBtns = [];
  if (strip) {
    SITES.forEach((s, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.style.setProperty('--c', COLORS[i % COLORS.length]);
      b.innerHTML = '<span>' + String(i + 1).padStart(2, '0') + '</span><b></b>';
      b.querySelector('b').textContent = s.title;
      b.title = '跃迁到：' + s.title;
      b.addEventListener('click', () => jump(i));
      strip.appendChild(b); stripBtns.push(b);
    });
    strip.hidden = false;
  }
  let paused = false, running = false, visible = true, ready = false;
  if (pauseBtn && !REDUCE) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener('click', () => {
      paused = !paused; pauseBtn.classList.toggle('on', paused); pauseBtn.textContent = paused ? '▶ 继续飞行' : '❚❚ 暂停飞行';
      if (paused) stop(); else if (visible && !document.hidden) play();
    });
  }
  const pickCourse = i => { if (SITES[i]) window.dispatchEvent(new CustomEvent('scene:pick', { detail: { id: SITES[i].id } })); };

  // ================= course rotation =================
  let bag = [], lastCourse = -1, forced = -1, matchIds = null;
  const allowed = i => !matchIds || (SITES[i] && matchIds.indexOf(SITES[i].id) >= 0);
  function nextCourse() {
    if (forced >= 0) { const f = forced; forced = -1; return (lastCourse = f); }
    const pool = SITES.map((s, i) => i).filter(allowed);
    if (!pool.length) return (lastCourse = Math.max(0, lastCourse));
    bag = bag.filter(allowed);
    if (!bag.length) {
      bag = pool.slice();
      for (let i = bag.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; }
      if (bag.length > 1 && bag[0] === lastCourse) bag.push(bag.shift());
    }
    return (lastCourse = bag.shift());
  }

  // ================= a "locale": one course's planet, its gate and the camera routes =================
  const L = {};
  const v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3(), v4 = new Vector3();
  function dressLocale(ci) {
    const pt = pick(PLANETS), gt = pick(GATES), col = cols[ci] || cols[0];
    Object.assign(L, { ci, pt, gt, fast: false });
    const R = L.R = range(280, 380);
    L.arr = new Vector3(range(-1, 1), range(-0.25, 0.25), range(-1, 1)).normalize();
    L.lat = new Vector3().crossVectors(L.arr, UP).normalize().multiplyScalar(rnd() < 0.5 ? 1 : -1);
    L.up = new Vector3().crossVectors(L.lat, L.arr).normalize();
    if (L.up.y < 0) L.up.negate();
    // sun mostly behind the planet as seen on arrival: a lit crescent and a glowing rim
    L.sun = L.arr.clone().multiplyScalar(-0.75).addScaledVector(L.lat, range(-0.6, 0.6)).addScaledVector(L.up, range(0.1, 0.5)).normalize();
    planet.scale.setScalar(R); atmo.scale.setScalar(R);
    planet.rotation.set(range(-0.4, 0.4), range(0, TAU), range(-0.3, 0.3));
    const u = planetMat.uniforms;
    u.uC1.value.copy(hueShift(col, 0, 0.75, 0.55)); u.uC2.value.copy(hueShift(col, range(0.06, 0.14), 0.6, 0.35)); u.uC3.value.copy(hueShift(col, range(-0.5, -0.35), 0.5, 0.7));
    u.uType.value = pt.type; u.uSeed.value = range(0, 100); u.uSun.value.copy(L.sun);
    atmo.material.uniforms.uC.value.copy(hueShift(col, 0, 0.9, 0.6)); atmo.material.uniforms.uSun.value.copy(L.sun);
    const hasRing = rnd() < pt.ring;
    ringMesh.visible = hasRing;
    if (hasRing) {
      ringMesh.scale.setScalar(R); ringMesh.rotation.set(Math.PI / 2 + range(-0.45, 0.45), range(-0.4, 0.4), 0);
      const ru = ringMesh.material.uniforms; ru.uC1.value.copy(hueShift(col, 0.05, 0.4, 0.7)); ru.uC2.value.copy(hueShift(col, -0.1, 0.3, 0.45));
      ru.uSun.value.copy(L.sun); ru.uSeed.value = range(0, 50); ru.uR.value = R;
    }
    const nm = Math.round(range(pt.moons[0], pt.moons[1]));
    moons.forEach((m, i) => {
      m.visible = i < nm; if (!m.visible) return;
      const r = R * range(0.06, 0.14), d = R * range(2.0, 3.4), a = range(0, TAU);
      m.scale.setScalar(r); m.position.set(Math.cos(a) * d, range(-0.4, 0.4) * R, Math.sin(a) * d);
      const mu = m.material.uniforms; mu.uC1.value.copy(hueShift(col, range(-0.2, 0.2), 0.2, 0.6)); mu.uC2.value.copy(hueShift(col, 0.3, 0.4, 0.5)); mu.uC3.value.copy(mu.uC1.value);
      mu.uType.value = 1; mu.uSeed.value = range(0, 99); mu.uSun.value.copy(L.sun);
    });
    // chapter satellites on a ring around the planet
    const nc = SITES[ci] ? SITES[ci].chapters.length : 0, sp = new Float32Array(Math.max(nc, 1) * 3);
    for (let i = 0; i < nc; i++) { const a = i / nc * TAU; sp.set([Math.cos(a) * R * 1.6, Math.sin(a * 2) * R * 0.05, Math.sin(a) * R * 1.6], i * 3); }
    satPts.geometry.setAttribute('position', new BufferAttribute(sp, 3)); satPts.geometry.setDrawRange(0, nc);
    satPts.rotation.set(range(-0.5, 0.5), 0, range(-0.3, 0.3)); satPts.material.uniforms.uC.value.copy(col);
    sky.material.uniforms.uA.value.copy(hueShift(col, range(-0.15, 0.15), 0.6, 0.35)); sky.material.uniforms.uB.value.copy(hueShift(col, 0.45, 0.6, 0.45)); sky.material.uniforms.uSeed.value = range(0, 50);
    // routes (the planet sits at the origin)
    L.A0 = L.arr.clone().multiplyScalar(R * 6.5).addScaledVector(L.lat, R * 0.6).addScaledVector(L.up, R * 0.35);
    L.A1 = L.arr.clone().multiplyScalar(R * 1.9).addScaledVector(L.lat, R * 1.45).addScaledVector(L.up, R * range(-0.1, 0.35));
    L.Pp = L.lat.clone().multiplyScalar(R * range(3.6, 4.6)).addScaledVector(L.arr, -R * range(0.6, 1.4)).addScaledVector(L.up, R * range(0.2, 0.8));
    L.toP = new Vector3().subVectors(L.Pp, L.A1).normalize();
    L.Ac1 = L.A1.clone().addScaledVector(L.lat, R * 1.1).addScaledVector(L.arr, -R * 0.9);
    L.Ac2 = L.Pp.clone().addScaledVector(L.toP, -R * 1.6).addScaledVector(L.up, R * 0.3);
    // gate dress
    bh.visible = gt.object === 'blackhole'; vmouth.visible = gt.object === 'vortex';
    gate.position.copy(L.Pp);
    L.gR = gt.object === 'blackhole' ? R * 0.22 : R * 0.9;
    bh.scale.setScalar(L.gR); disk.rotation.set(range(-1.2, -0.8), range(-0.3, 0.3), 0);
    vmouth.scale.setScalar(L.gR);
    vmouthMat.uniforms.uC1.value.copy(hueShift(col, 0.55, 0.8, 0.45)); vmouthMat.uniforms.uC2.value.copy(hueShift(col, 0, 0.8, 0.6));
    setVortexPalette(gt.style, col);
    // wide-shot camera spots
    L.W1 = L.arr.clone().multiplyScalar(R * 5.2).addScaledVector(L.lat, -R * 2.2).addScaledVector(L.up, R * 1.3);
    L.W2 = L.Pp.clone().addScaledVector(L.toP, -R * 0.4).addScaledVector(new Vector3().crossVectors(L.toP, UP).normalize(), R * 1.7).addScaledVector(L.up, R * 0.5);
    // this round's shot list
    const shots = ['ARRIVE'];
    if (rnd() < 0.6) shots.push('WIDE_PLANET');
    shots.push('APPROACH');
    if (rnd() < gt.wideEntry) shots.push('WIDE_ENTRY');
    shots.push('TRANSIT');
    L.shots = shots;
    // the slice of the approach route each shot covers (wide shots show the craft on the same route)
    L.apStart = shots.includes('WIDE_PLANET') ? 0.25 : 0;
    L.apEnd = shots.includes('WIDE_ENTRY') ? 0.78 : 1;
    L.roll0 = range(-0.25, 0.25);
  }
  function setVortexPalette(style, col) {
    const vu = vortexMat.uniforms; vu.uStyle.value = style;
    if (style === 0) { vu.uC1.value.set('#6fb8ff'); vu.uC2.value.set('#5a3cff'); vu.uC3.value.set('#ffffff'); }
    else if (style === 1) { vu.uC1.value.copy(hueShift(col, 0, 0.85, 0.5)); vu.uC2.value.set('#ff9a40'); vu.uC3.value.set('#fff0d0'); }
    else { vu.uC1.value.copy(hueShift(col, 0.55, 0.85, 0.4)); vu.uC2.value.set('#ffb050'); vu.uC3.value.set('#cfe6ff'); }
  }
  const approachAt = (t, out) => bez(L.A1, L.Ac1, L.Ac2, L.Pp, clamp01(t), out);
  const arriveAt = (t, out) => bez(L.A0, v4.copy(L.A0).lerp(L.A1, 0.45).addScaledVector(L.up, L.R * 0.25), v3.copy(L.A1).addScaledVector(L.arr, L.R * 0.8), L.A1, t, out);

  // ================= director =================
  let shotIdx = 0, shotT = 0, cutFlag = true, warpTo = -1;
  let curCourse = nextCourse();
  dressLocale(curCourse);
  const shot = () => L.shots[shotIdx];
  function nextShot() {
    shotIdx++; shotT = 0; cutFlag = true;
    if (shotIdx >= L.shots.length) { curCourse = nextCourse(); dressLocale(curCourse); shotIdx = 0; warpTo = -1; }
  }
  function jump(i) {
    if (!SITES[i]) return;
    forced = i; warpTo = i;
    if (shot() === 'TRANSIT') { if (!running && ready) frame(0); return; } // the crossing already leads to the chosen course
    // switch this round to a hyperjump and go straight to the last stretch of the approach
    L.gt = GATES[0]; bh.visible = vmouth.visible = false; setVortexPalette(0, cols[i]);
    L.shots = ['APPROACH', 'TRANSIT']; shotIdx = 0; shotT = 0; cutFlag = true;
    L.apStart = 0.55; L.apEnd = 1; L.fast = true;
    if (!running && ready) frame(0);
  }
  function gotoShot(name, frac, gateName) {
    for (let k = 0; k < 60 && (!L.shots.includes(name) || (gateName && L.gt.name !== gateName)); k++) { curCourse = nextCourse(); dressLocale(curCourse); }
    shotIdx = Math.max(0, L.shots.indexOf(name)); shotT = (frac || 0) * DUR[shot()]; cutFlag = true;
    if (!running) frame(0);
  }

  // ================= camera rig =================
  const pos = new Vector3(), look = new Vector3(), prev = new Vector3(), vel = new Vector3(), fwd = new Vector3();
  let fov = 60, roll = 0, speedFx = 0, Wd = 1, Hd = 1, wide = false, lookYaw = 0, lookPitch = 0, dragging = false, dragX = 0, dragY = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; dragX = e.clientX; dragY = e.clientY; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    lookYaw = MathUtils.clamp(lookYaw + (e.clientX - dragX) * 0.004, -1.0, 1.0); lookPitch = MathUtils.clamp(lookPitch + (e.clientY - dragY) * 0.003, -0.6, 0.6);
    dragX = e.clientX; dragY = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

  function resize(w, h) {
    Wd = Math.max(1, Math.round(w)); Hd = Math.max(1, Math.round(h));
    wide = Wd / Hd > 1.15;
    camera.aspect = Wd / Hd;
    if (wide) camera.setViewOffset(Wd, Hd, -Wd * 0.15, 0, Wd, Hd); else camera.setViewOffset(Wd, Hd, 0, -Hd * 0.12, Wd, Hd);
    camera.updateProjectionMatrix();
    renderer.setSize(Wd, Hd, false);
    vortexMat.uniforms.uAspect.value = Wd / Hd;
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(Wd, Hd); post.uniforms.uAspect.value = Wd / Hd; }
    if (!running && ready) frame(0);
  }

  window.__scene = {
    setMatch(ids) { matchIds = ids && ids.length ? ids : null; SITES.forEach((s, i) => { if (stripBtns[i]) stripBtns[i].classList.toggle('dim', !allowed(i)); }); if (!running && ready) frame(0); },
    focus(id) { const i = SITES.findIndex(s => s.id === id); if (i >= 0) jump(i); },
    jump, camera, goto: gotoShot,
    advance(sec) { for (let k = 0; k < sec * 60; k++) frame(1 / 60, true); frame(0); },
    info() { return { shot: shot(), t: +(shotT / DUR[shot()]).toFixed(2), course: curCourse, planet: L.pt.name, gate: L.gt.name, shots: L.shots.join('>') }; },
    pause() { if (!paused && pauseBtn) pauseBtn.click(); }, play() { if (paused && pauseBtn) pauseBtn.click(); }
  };

  // ================= frame =================
  let t = 0, firstFrame = true, ro = 0, fps = 0, fpsAcc = 0, fpsN = 0, lastChip = '', lastActive = -1, cardOn = false, cine = false;
  function frame(dt, noRender) {
    t += dt; uTime.value = t;
    shotT += dt;
    let s = shot();
    const durOf = n => DUR[n] * (L.fast && n === 'APPROACH' ? 0.55 : L.fast && n === 'TRANSIT' ? 0.5 : 1);
    if (shotT >= durOf(s) && dt > 0 && !REDUCE) { nextShot(); s = shot(); }
    const D = durOf(s), x = clamp01(shotT / D), R = L.R;
    const cx = wide ? 0.65 : 0.5, cy = wide ? 0.5 : 0.38;
    let vInt = 0, vRev = 0, vSpeed = 1, starLen = 0, fovT = 60, rollT = 0, shake = 0, letter = false, showCard = false, craftOn = false, warpFx = 0;
    let vcx = cx, vcy = cy;
    if (s === 'ARRIVE') {
      // drop out of the jump: the vortex collapses, streaks shrink back to stars, hard braking toward the planet
      const e = ease.out3(x);
      arriveAt(e, pos);
      arriveAt(Math.min(1, e + 0.04), v1);
      look.copy(v1).lerp(v2.copy(L.lat).multiplyScalar(R * 0.55), clamp01(x * 1.6) * 0.75);
      const k = clamp01(1 - shotT / 0.9);
      vInt = k; vRev = 2.6 * k; vSpeed = 2.5;
      starLen = 2400 * k * k + 30 * (1 - x);
      fovT = MathUtils.lerp(96, 56, ease.out3(clamp01(shotT / 1.6)));
      rollT = L.roll0 * (1 - e) + Math.sin(x * Math.PI) * 0.08;
      shake = 0.012 * k; warpFx = k * 1.2 + 0.25 * (1 - x);
      showCard = shotT > 1.0;
    } else if (s === 'WIDE_PLANET') {
      // telephoto wide shot: the planet huge, the craft's light streak sweeping across
      approachAt(ease.in2(MathUtils.lerp(0, L.apStart, x)), v1);
      pos.copy(L.W1).addScaledVector(L.arr, -R * 0.35 * x).addScaledVector(L.lat, R * 0.25 * x);
      look.set(0, 0, 0).lerp(v1, 0.35);
      fovT = PHONE ? 40 : 30; rollT = -0.04; letter = true; showCard = true; craftOn = true;
    } else if (s === 'APPROACH') {
      // first person: skim past the planet's limb and accelerate hard toward the gate
      const hyper = L.gt.name === 'HYPERJUMP';
      const tt = MathUtils.lerp(L.apStart, L.apEnd, hyper ? ease.in3(x) * 0.85 + x * 0.15 : ease.in2(x));
      approachAt(tt, pos);
      approachAt(tt + 0.03, v1);
      look.copy(v1);
      if (L.gt.object !== 'none') look.lerp(L.Pp, clamp01((tt - 0.4) * 1.4) * 0.6);
      const sp = clamp01((tt - 0.2) / 0.8);
      fovT = MathUtils.lerp(58, 92, ease.in2(sp));
      v2.subVectors(v1, pos).normalize();
      rollT = MathUtils.clamp(-v2.dot(L.lat) * 0.6, -0.5, 0.5) + Math.sin(t * 0.9) * 0.05;
      shake = 0.004 + 0.01 * sp * sp; warpFx = sp * 0.9;
      if (hyper && L.apEnd >= 1) {
        // the jump itself: stars stretch into lines, the view snaps forward, the hyperspace tunnel bursts open
        const j = clamp01((x - 0.55) / 0.45);
        starLen = 3500 * Math.pow(j, 2.5); fovT += 18 * j; warpFx += j;
        vInt = clamp01((x - 0.9) / 0.1); vRev = 3 * vInt; vSpeed = 3;
      }
      if (L.gt.object === 'blackhole' && L.apEnd >= 1) shake += 0.02 * clamp01((x - 0.8) / 0.2);
      showCard = x < 0.25 && L.shots[0] === 'ARRIVE' && shotIdx > 0;
    } else if (s === 'WIDE_ENTRY') {
      // wide shot at the gate: the light streak dives in
      approachAt(MathUtils.lerp(L.apEnd, 1, ease.in2(x)), v1);
      pos.copy(L.W2).addScaledVector(L.toP, R * 0.25 * x);
      look.copy(L.Pp).lerp(v1, 0.3 * (1 - x));
      fovT = (PHONE ? 52 : 42) - 6 * x; letter = true; craftOn = x < 0.97;
      shake = 0.003 * x;
    } else {
      // TRANSIT: the vortex grows from the centre, rolls and bends
      pos.copy(L.Pp); look.copy(L.Pp).add(L.toP);
      const r0 = clamp01(shotT / 0.55);
      vInt = 1; vRev = 0.05 + 2.6 * ease.out3(r0); vSpeed = 1.8 + Math.sin(shotT * 1.3) * 0.4;
      fovT = 100 + Math.sin(shotT * 2.1) * 6; rollT = shotT * 0.5 * (L.roll0 >= 0 ? 1 : -1);
      shake = 0.012; warpFx = 1.25; starLen = 2600;
      vcx = cx + Math.sin(shotT * 0.9) * 0.05; vcy = cy + Math.cos(shotT * 0.7) * 0.04;
      if (shotT < 0.3 && L.gt.object === 'blackhole') vInt *= shotT / 0.3;   // through the horizon: dark first, then the wormhole opens
    }
    if (REDUCE) { vInt = 0; starLen = 0; shake = 0; warpFx = 0; }

    // ---- camera ----
    const cut = cutFlag; cutFlag = false;
    if (cut || !dt) { fov = fovT; roll = rollT; } else { fov += (fovT - fov) * Math.min(1, dt * 3.5); roll += (rollT - roll) * Math.min(1, dt * 3); }
    camera.position.copy(pos);
    camera.up.copy(UP); camera.lookAt(look);
    camera.rotateZ(roll);
    if (!dragging) { const k = Math.pow(0.1, dt); lookYaw *= k; lookPitch *= k; }
    camera.rotateY(-lookYaw + (Math.sin(t * 17.3) + Math.sin(t * 9.1)) * shake);
    camera.rotateX(-lookPitch + (Math.sin(t * 13.7 + 1.1) + Math.sin(t * 6.3)) * shake);
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (cut || !dt) vel.set(0, 0, 0); else vel.subVectors(pos, prev).divideScalar(dt);
    prev.copy(pos);
    camera.getWorldDirection(fwd);

    // ---- world ----
    const showWorld = s !== 'TRANSIT';
    world.visible = gate.visible = showWorld;
    planet.rotation.y += dt * 0.01; ringMesh.rotation.z += dt * 0.004; satPts.rotation.y += dt * 0.05;
    if (vmouth.visible) vmouth.quaternion.copy(camera.quaternion);
    sky.position.copy(camera.position);
    sunGlow.position.copy(camera.position).addScaledVector(L.sun, 12000); sunCore.position.copy(sunGlow.position);
    sunGlow.visible = sunCore.visible = showWorld;
    for (const m of [starPts, starLines, dust]) m.uniforms.uCam.value.copy(camera.position);
    starLines.uniforms.uDir.value.copy(fwd); starLines.uniforms.uLen.value = starLen;
    const vlen = vel.length();
    dust.uniforms.uDir.value.copy(vlen > 1 ? v1.copy(vel).normalize() : fwd);
    dust.uniforms.uLen.value = MathUtils.clamp(vlen * 0.05, 0, 160) + starLen * 0.03;
    craft.visible = trail.visible = craftOn;
    if (craftOn) {
      const tt = s === 'WIDE_PLANET' ? ease.in2(MathUtils.lerp(0, L.apStart, x)) : MathUtils.lerp(L.apEnd, 1, ease.in2(x));
      approachAt(tt, v1); craft.position.copy(v1); craft.scale.setScalar(R * 0.08);
      const arr = trailGeo.attributes.position.array;
      for (let i = 0; i < TRAIL; i++) { approachAt(tt - i * 0.006, v2); arr[i * 3] = v2.x; arr[i * 3 + 1] = v2.y; arr[i * 3 + 2] = v2.z; }
      trailGeo.attributes.position.needsUpdate = true;
    }
    const vu = vortexMat.uniforms;
    vu.uInt.value = vInt; vu.uReveal.value = vRev; vu.uSpeed.value = vSpeed; vu.uCenter.value.set(vcx, vcy);
    vu.uRoll.value = s === 'TRANSIT' ? -roll * 0.6 : 0;
    vortex.visible = vInt > 0.001;
    const dim = allowed(L.ci) ? 1 : 0.35;
    planetMat.uniforms.uDim.value = dim; atmo.material.uniforms.uDim.value = dim; ringMesh.material.uniforms.uDim.value = dim;
    if (post) {
      speedFx += (warpFx - speedFx) * Math.min(1, (dt || 1) * 4);
      post.uniforms.uSpeed.value = speedFx;
      post.uniforms.uCenter.value.set(vcx, vcy);
      post.uniforms.uBHr.value = 0;
      if (bh.visible && showWorld) {
        v1.copy(L.Pp).project(camera);
        const dist = camera.position.distanceTo(L.Pp);
        if (v1.z < 1) { post.uniforms.uBH.value.set(v1.x * 0.5 + 0.5, v1.y * 0.5 + 0.5); post.uniforms.uBHr.value = Math.min(L.gR / dist / Math.tan(fov * Math.PI / 360) * 0.5, 0.22); }
      }
    }

    // ---- HUD ----
    if (cine !== letter) { cine = letter; hero.classList.toggle('cine', letter); }
    if (cardOn !== showCard) { cardOn = showCard; card.classList.toggle('on', showCard); }
    if ((ro += dt) > 0.1 || !dt) {
      ro = 0;
      const ci = L.ci, site = SITES[ci];
      if (site && card.dataset.ci !== String(ci) + L.pt.name) {
        card.dataset.ci = String(ci) + L.pt.name; card.style.setProperty('--c', COLORS[ci % COLORS.length]);
        card.querySelector('.k').textContent = 'DESTINATION · ' + String(ci + 1).padStart(2, '0') + ' · ' + L.pt.name;
        card.querySelector('b').textContent = site.title;
        card.querySelector('em').textContent = (site.chapters.length ? site.chapters.length + ' 页 · ' : '') + '点击查看课程';
        card.onclick = () => pickCourse(ci);
      }
      const label = s === 'TRANSIT' ? '⟫ ' + L.gt.name + ' · 穿越中' : warpTo >= 0 ? '⟫ WARP JUMP · 跃迁中' : (s === 'APPROACH' || s === 'WIDE_ENTRY') ? '▸ ' + L.gt.name + ' · 接近入口' : '▣ ARRIVED · 已抵达';
      const nextCi = s === 'TRANSIT' ? (forced >= 0 ? forced : ci) : ci;
      const ct = label + nextCi;
      if (chip && ct !== lastChip) {
        lastChip = ct; chip.hidden = false; chip.style.setProperty('--c', COLORS[nextCi % COLORS.length]);
        chip.innerHTML = '<span class="k"></span><b></b>';
        chip.querySelector('.k').textContent = label;
        chip.querySelector('b').textContent = s === 'TRANSIT' ? '前往下一门课程' : String(ci + 1).padStart(2, '0') + '  ' + (site ? site.title : '');
        chip.onclick = () => pickCourse(ci);
      }
      if (lastActive !== ci) { if (stripBtns[lastActive]) stripBtns[lastActive].classList.remove('on'); if (stripBtns[ci]) stripBtns[ci].classList.add('on'); lastActive = ci; }
      if (readout) readout.textContent = 'CAM ' + String(shotIdx + 1).padStart(2, '0') + ' · ' + s.replace('_', ' ') + '  FOV ' + Math.round(fov) + '°  FPS ' + fps;
    }
    if (noRender) return;
    if (composer) composer.render(); else renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; window.__sceneOK = true; document.documentElement.classList.add('gl-on'); }
  }

  // ================= loop =================
  const timer = new Timer();
  let raf = 0, frames = 0, slowSum = 0, last = performance.now();
  function loop(now) {
    raf = requestAnimationFrame(loop);
    timer.update(now);
    const dt = Math.min(timer.getDelta(), 0.05);
    fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
    if (frames < 90) {
      frames++; const ms = now - last; last = now; if (frames > 10) slowSum += ms;
      // slow device: drop post-processing first, then pixel ratio
      if (frames === 90 && slowSum / 80 > 30) {
        if (composer) { composer = null; post = null; }
        dpr = 1; renderer.setPixelRatio(1); renderer.setSize(Wd, Hd, false);
      }
    }
    frame(dt);
  }
  function play() { if (running || REDUCE || paused || !ready) return; running = true; timer.reset(); last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  if (REDUCE) { shotIdx = 0; shotT = DUR.ARRIVE * 0.75; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? play() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { visible && !document.hidden ? play() : stop(); });
  new ResizeObserver(es => { const c = es[0].contentRect; resize(c.width, c.height); }).observe(hero);
  // compile every shader up front (in parallel where the browser supports it) so neither the first frame
  // nor the first black hole / vortex stalls the page; everything is made visible just for the compile
  const tmpShow = [world, gate, bh, vmouth, ringMesh, craft, trail, vortex, sunGlow, sunCore, ...moons].map(o => [o, o.visible]);
  tmpShow.forEach(([o]) => { o.visible = true; });
  const begin = () => {
    tmpShow.forEach(([o, vis]) => { o.visible = vis; });
    ready = true; frame(0);
    if (visible && !document.hidden) play();
  };
  // with post-processing the scene renders into a half-float target, which needs different shader variants than the canvas
  if (composer) renderer.setRenderTarget(composer.renderTarget1);
  const compiles = [renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve()];
  if (composer) renderer.setRenderTarget(null);
  if (composer && renderer.compileAsync) {
    // post-processing materials are not in the scene; put them on throwaway quads and compile those too
    const warm = new Scene(), quad = new PlaneGeometry(2, 2), seen = new Set();
    const addMat = m => { if (m && m.isMaterial && !seen.has(m)) { seen.add(m); const q = new Mesh(quad, m); q.frustumCulled = false; warm.add(q); } };
    composer.passes.forEach(ps => Object.values(ps).forEach(v => { if (Array.isArray(v)) v.forEach(addMat); else addMat(v); if (v && v.material) addMat(v.material); }));
    compiles.push(renderer.compileAsync(warm, camera));
  }
  Promise.all(compiles).then(begin, begin);
}

const go = () => { try { start(); } catch (e) { console.warn('3D scene disabled: ' + (e && (e.stack || e.message) || e)); } };
if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 600 }); else setTimeout(go, 60);
