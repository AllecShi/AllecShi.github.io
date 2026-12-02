// 首页 3D 场景：一镜到底的星际旅程。
// 每门课程是一个星系“航段”（leg）：从上一段虫洞的出口星门冲出 → 回望出口星门 → 远望行星全貌 → 穿越星环碎石带
// → 穿过云层低空掠过地表 → 爬升 → 贴近下一个星门（巨型环形结构）或黑洞吸积盘 → 冲进能量膜 → 三维虫洞通道 → 下一段。
// 全程是同一个三维空间里的连续镜头，没有切镜；虫洞通道放在远处的“口袋”区域，进出时镜头穿过能量膜完成衔接。
// 课程按洗牌顺序轮换，不占固定位置；在 sites.js 里加一门课就自动加入轮换。要加花样：往 PLANETS / GATES 模板表里加一项。
// 构建：npm run build → assets/scene.js（IIFE，本地 file:// 也能运行）。
// 与页面的接口：读取 window.SITES / window.SITE_COLORS；派发 window 事件 'scene:pick' {detail:{id}}；
// window.__scene = { setMatch(ids|null), focus(id), jump(i), goto(label), advance(sec), info(), camera, pause(), play() }
// 注意：不要给 EffectComposer 用 samples>0 的渲染目标，真机 D3D11 显卡上会整屏空白（2026-12-02）。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, PlaneGeometry, RingGeometry, TorusGeometry,
  CircleGeometry, BoxGeometry, IcosahedronGeometry, TubeGeometry, CatmullRomCurve3, LineSegments, ShaderMaterial,
  BufferGeometry, BufferAttribute, Points, Color, Vector3, Vector2, Matrix4, Quaternion, Euler, Object3D,
  AdditiveBlending, Sprite, SpriteMaterial, CanvasTexture, Timer, WebGLRenderTarget, HalfFloatType,
  BackSide, DoubleSide, MathUtils, MeshBasicMaterial, MeshLambertMaterial, InstancedMesh, DirectionalLight, AmbientLight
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
const clamp01 = x => MathUtils.clamp(x, 0, 1);

// ================= template tables (add entries for more variety) =================
// type: terrain/surface shader branch (0 gas cloud-tops, 1 ice, 2 city, 3 rocky canyons); alt: skim altitude above the surface
const PLANETS = [
  { name: 'GAS GIANT', type: 0, ring: 0.7, alt: 7 },
  { name: 'ICE WORLD', type: 1, ring: 0.5, alt: 5.5 },
  { name: 'CITY WORLD', type: 2, ring: 0.4, alt: 9.5 },
  { name: 'CANYON WORLD', type: 3, ring: 0.5, alt: 7.5 }
];
const GATES = [
  { name: 'STAR GATE', kind: 'ring' },
  { name: 'BLACK HOLE', kind: 'blackhole' }
];
const LABELS = {
  EMERGE: '◂ EMERGE · 冲出漩涡', LIMB: '◐ PLANET · 掠过行星边缘', ORBIT: '◑ ORBIT · 绕行星飞行', ASTEROIDS: '◆ ASTEROIDS · 穿越小行星带', MOON: '● MOON · 卫星弹弓', NEBULA: '☁ NEBULA · 穿越星云', STATION: '▤ STATION · 穿越空间站', VORTEX: '◎ VORTEX · 冲向漩涡',
  EXIT: '◂ EXIT GATE · 冲出星门', LOOKBACK: '◂ EXIT GATE · 回望星门', REVEAL: '▣ DESTINATION · 目的地',
  RING: '◇ RING PASS · 穿越星环', ENTRY: '▾ ATMOSPHERE · 进入大气层', LOW: '▸ LOW ALTITUDE · 低空掠过',
  CLIMB: '▴ CLIMB · 爬升离开', GATE: '◎ STAR GATE · 接近星门', HOLE: '◎ BLACK HOLE · 掠过吸积盘', WORM: '⟫ WORMHOLE · 虫洞穿越中'
};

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

// ================= shaders =================
const PLANET_FS = `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uSun; uniform float uType; uniform float uSeed; uniform float uDim;
  varying vec3 vN; varying vec3 vO; varying vec3 vV; ${NOISE}
  void main(){
    vec3 o = normalize(vO), N = normalize(vN);
    float lit = dot(N, uSun), day = smoothstep(-0.12, 0.35, lit);
    vec3 surf; vec3 night = vec3(0.0);
    if (uType < 0.5) {
      float t = fbm(vec3(o.x * 2.0, o.y * 9.0, o.z * 2.0) + uSeed);
      surf = mix(mix(uC1, uC2, 0.5 + 0.5 * sin(o.y * 22.0 + t * 6.0)), uC3, smoothstep(0.55, 0.8, t)) * (0.6 + 0.5 * t);
    } else if (uType < 1.5) {
      float n = fbm(o * 5.0 + uSeed), cr = 1.0 - smoothstep(0.0, 0.03, abs(n - 0.5));
      surf = mix(vec3(0.5, 0.58, 0.66), uC1, 0.3) * (0.55 + 0.45 * fbm(o * 14.0 + uSeed)) + uC2 * cr * 0.4; night = uC2 * cr * 0.6;
    } else if (uType < 2.5) {
      float city = step(0.8, vn(o * 90.0 + uSeed)) * step(0.4, fbm(o * 5.0 + uSeed));
      surf = vec3(0.07, 0.075, 0.09) + uC1 * 0.12 * fbm(o * 8.0 + uSeed); night = uC2 * city * 1.3;
    } else {
      float r = 1.0 - abs(fbm(o * 6.0 + uSeed) * 2.0 - 1.0);
      surf = mix(uC3 * 0.5, mix(vec3(0.62, 0.32, 0.18), uC1, 0.25), pow(r, 2.0)) * (0.7 + 0.4 * fbm(o * 20.0 + uSeed));
    }
    vec3 col = surf * (0.03 + 0.85 * day) + night * (1.0 - day);
    col += vec3(1.0, 0.45, 0.2) * smoothstep(0.0, 0.18, lit) * smoothstep(0.38, 0.12, lit) * 0.18;
    col += uC1 * pow(1.0 - max(dot(N, vV), 0.0), 3.0) * (0.1 + 0.9 * smoothstep(-0.3, 0.4, lit)) * 0.35;
    gl_FragColor = vec4(col * (0.3 + 0.7 * uDim), 1.0); ${TAIL} }`;
const PLANET_VS = `varying vec3 vN; varying vec3 vO; varying vec3 vV;
  void main(){ vO = position; vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz);
    gl_Position = projectionMatrix * viewMatrix * w; }`;

// terrain patch: a grid on the sphere, displaced in the vertex shader; the camera skims over it at a few units' altitude
const TERRAIN_HEIGHT = `
  uniform float uR; uniform float uType; uniform float uSeed; uniform float uTime;
  float hgt(vec3 d){
    vec3 q = d * uR + uSeed;
    if (uType < 0.5) return fbm(q * 0.05 + vec3(0.0, uTime * 0.04, 0.0)) * 5.0;
    if (uType < 1.5) { float cr = 1.0 - smoothstep(0.0, 0.05, abs(vn(q * 0.03 + 3.0) - 0.5)); return fbm(q * 0.04) * 3.6 - cr * 2.4; }
    if (uType < 2.5) { float hh = h3(floor(q * 0.28)); float dist = smoothstep(0.35, 0.6, fbm(q * 0.02)); return 0.3 + step(0.5, hh) * (1.2 + hh * hh * 5.5) * dist; }
    float r = 1.0 - abs(fbm(q * 0.025) * 2.0 - 1.0);
    return pow(r, 3.0) * 5.0 + smoothstep(0.55, 0.62, fbm(q * 0.03 + 7.0)) * 2.4 + fbm(q * 0.15) * 0.7;
  }`;
const TERRAIN_VS = `attribute float aEdge; varying float vEd; varying vec3 vD; varying float vH; varying vec3 vNw; varying float vDepth; varying vec3 vWp; ${NOISE} ${TERRAIN_HEIGHT}
  void main(){
    vec3 d = normalize(position);
    vec3 t1 = normalize(cross(d, abs(d.y) < 0.9 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0))), t2 = cross(d, t1);
    float e = 0.7 / uR;
    float h0 = hgt(d) * aEdge;
    vec3 d1 = normalize(d + t1 * e), d2 = normalize(d + t2 * e);
    vec3 p0 = d * (uR + 0.4 + h0), p1 = d1 * (uR + 0.4 + hgt(d1) * aEdge), p2 = d2 * (uR + 0.4 + hgt(d2) * aEdge);
    vec3 n = normalize(cross(p1 - p0, p2 - p0)); if (dot(n, d) < 0.0) n = -n;
    vEd = aEdge; vD = d; vH = h0; vNw = normalize(mat3(modelMatrix) * n);
    vec4 w = modelMatrix * vec4(p0, 1.0); vWp = w.xyz;
    vec4 mv = viewMatrix * w; vDepth = -mv.z; gl_Position = projectionMatrix * mv;
  }`;
const TERRAIN_FS = `uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uC3; uniform vec3 uSun; uniform vec3 uFog;
  varying float vEd; varying vec3 vD; varying float vH; varying vec3 vNw; varying float vDepth; varying vec3 vWp; ${NOISE} ${TERRAIN_HEIGHT}
  void main(){
    vec3 N = normalize(vNw); float lit = max(dot(N, uSun), 0.0), day = smoothstep(-0.1, 0.3, dot(normalize(vD), uSun));
    vec3 q = vD * uR + uSeed; vec3 col; vec3 em = vec3(0.0);
    if (uType < 0.5) { col = mix(uC2, uC1, smoothstep(0.5, 4.5, vH)) * (0.8 + 0.3 * fbm(q * 0.2)); }
    else if (uType < 1.5) { col = mix(vec3(0.38, 0.48, 0.6), vec3(0.68, 0.74, 0.8), smoothstep(-1.0, 3.0, vH)); em = uC2 * smoothstep(-0.8, -1.8, vH) * 0.9; }
    else if (uType < 2.5) {
      col = mix(vec3(0.08, 0.085, 0.1), vec3(0.16, 0.17, 0.2), smoothstep(0.5, 3.0, vH));
      float win = step(0.5, fract(vH * 2.2)) * step(0.55, fract(dot(q, vec3(0.9, 0.3, 0.6)) * 1.3)) * smoothstep(0.8, 1.5, vH);
      float street = 1.0 - smoothstep(0.0, 0.06, min(abs(fract(q.x * 0.28) - 0.5), abs(fract(q.z * 0.28) - 0.5)));
      em = uC2 * win * 0.9 + uC1 * street * step(vH, 0.5) * 0.8;
    } else { col = mix(uC3 * 0.45, vec3(0.75, 0.42, 0.22), smoothstep(0.0, 4.5, vH)) * (0.75 + 0.25 * sin(vH * 7.0)); }
    vec3 c = col * (0.07 + 0.85 * lit * day) + em * (0.35 + 0.65 * (1.0 - day));
    float f = 1.0 - exp(-vDepth * 0.0045);
    c = mix(c, uFog * (0.25 + 0.75 * day), f * 0.6);
    // fade out at the patch edge and with distance so the planet sphere underneath takes over seamlessly
    float a = smoothstep(0.0, 0.6, vEd) * (1.0 - smoothstep(160.0, 320.0, vDepth));
    gl_FragColor = vec4(c, a); ${TAIL} }`;

const CLOUD_FS = `uniform vec3 uTint; uniform vec3 uSun; uniform float uR; uniform float uTime; uniform float uSeed; varying vec3 vD; varying float vEdge; ${NOISE}
  void main(){ vec3 q = vD * uR + uSeed;
    float n = fbm(q * 0.012 + vec3(uTime * 0.01, 0.0, 0.0) + fbm(q * 0.03) * 0.6);
    float a = smoothstep(0.48, 0.78, n) * vEdge * 0.8;
    float lit = smoothstep(-0.2, 0.5, dot(normalize(vD), uSun));
    vec3 c = mix(uTint * 0.15, mix(uTint, vec3(1.0), 0.65), lit);
    gl_FragColor = vec4(c, a); ${TAIL} }`;
const CLOUD_VS = `attribute float aEdge; varying vec3 vD; varying float vEdge; void main(){ vD = normalize(position); vEdge = aEdge; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;

function start() {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  renderer.setClearColor(0x020309, 1);
  let dpr = PHONE ? Math.min(window.devicePixelRatio || 1, 1.25) : Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(60, 1, 0.5, 40000);
  scene.add(camera);
  const uTime = { value: 0 };
  const cols = SITES.map((s, i) => new Color(COLORS[i % COLORS.length]));
  if (!cols.length) cols.push(new Color('#38e8ff'));
  const hueShift = (c, dh, s, l) => { const h = {}; c.getHSL(h); return new Color().setHSL((h.h + dh + 1) % 1, s ?? h.s, l ?? h.l); };
  const GLOW = glowTex(), RING = ringTex();
  const sunLight = new DirectionalLight(0xffffff, 2.2); scene.add(sunLight); scene.add(sunLight.target);
  scene.add(new AmbientLight(0x404a66, 0.5));

  // ================= sky, stars, dust, sun (they follow the camera) =================
  const sky = new Mesh(new SphereGeometry(30000, 48, 24), new ShaderMaterial({
    defines: OCT, uniforms: { uA: { value: new Color() }, uB: { value: new Color() }, uSeed: { value: 0 } }, side: BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uA; uniform vec3 uB; uniform float uSeed; varying vec3 vD; ${NOISE}
      void main(){ vec3 p = vD * 2.2 + uSeed; float n = fbm(p + fbm(p * 1.6) * 0.8);
        float band = exp(-pow(dot(vD, normalize(vec3(0.3, 1.0, 0.2))) * 2.4, 2.0));
        gl_FragColor = vec4(mix(uA, uB, smoothstep(0.35, 0.75, n)) * smoothstep(0.38, 0.9, n) * (0.25 + 0.75 * band) * 0.13, 1.0); ${TAIL} }`
  }));
  sky.renderOrder = -10; scene.add(sky);
  function wrapField(n, box, size, streak) {
    const pos = new Float32Array(n * (streak ? 6 : 3)), end = new Float32Array(n * (streak ? 2 : 1)), br = new Float32Array(n * (streak ? 2 : 1));
    for (let i = 0; i < n; i++) {
      const x = rnd() * box, y = rnd() * box, z = rnd() * box, b = 0.35 + Math.pow(rnd(), 3) * 1.6;
      if (streak) { pos.set([x, y, z, x, y, z], i * 6); end.set([0, 1], i * 2); br.set([b, b], i * 2); } else { pos.set([x, y, z], i * 3); br[i] = b; }
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('aEnd', new BufferAttribute(end, 1)); g.setAttribute('aB', new BufferAttribute(br, 1));
    const mat = new ShaderMaterial({
      uniforms: { uCam: { value: new Vector3() }, uBox: { value: box }, uDir: { value: new Vector3(0, 0, -1) }, uLen: { value: 0 }, uPR: { value: dpr }, uSize: { value: size }, uFade: { value: box * 0.5 }, uA: { value: 1 } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute float aEnd; attribute float aB; uniform vec3 uCam; uniform float uBox; uniform vec3 uDir; uniform float uLen; uniform float uPR; uniform float uSize; uniform float uFade; uniform float uA;
        varying float vB;
        void main(){ vec3 p = mod(position - uCam + uBox * 0.5, uBox) - uBox * 0.5; float d = length(p);
          vB = aB * uA * smoothstep(uFade, uFade * 0.6, d); p -= uDir * uLen * aEnd;
          vec4 mv = viewMatrix * vec4(p + uCam, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * uSize * aB; }`,
      fragmentShader: streak ? `varying float vB; void main(){ gl_FragColor = vec4(vec3(0.75, 0.88, 1.0) * vB, 1.0); }`
        : `varying float vB; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(0.85, 0.92, 1.0) * a * a * vB, 1.0); }`
    });
    const o = streak ? new LineSegments(g, mat) : new Points(g, mat);
    o.frustumCulled = false; scene.add(o); return mat;
  }
  const starPts = wrapField(PHONE ? 2500 : 6000, 12000, 2.2, false);
  const dust = wrapField(PHONE ? 600 : 1400, 500, 1, true);
  dust.uniforms.uFade.value = 240;
  const sunGlow = new Sprite(new SpriteMaterial({ map: GLOW, color: '#fff2d6', transparent: true, blending: AdditiveBlending, depthWrite: false }));
  sunGlow.scale.setScalar(4000); scene.add(sunGlow);
  const sunCore = new Sprite(new SpriteMaterial({ map: GLOW, color: '#ffffff', transparent: true, blending: AdditiveBlending, depthWrite: false }));
  sunCore.scale.setScalar(700); scene.add(sunCore);

  // ================= shared materials (one shader program each; every leg clones uniforms only) =================
  const planetBase = new ShaderMaterial({ defines: OCT, uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() }, uC3: { value: new Color() }, uSun: { value: new Vector3() }, uType: { value: 0 }, uSeed: { value: 0 }, uDim: { value: 1 } }, vertexShader: PLANET_VS, fragmentShader: PLANET_FS });
  const terrainBase = new ShaderMaterial({ transparent: true, defines: OCT, uniforms: { uTime, uR: { value: 300 }, uType: { value: 0 }, uSeed: { value: 0 }, uC1: { value: new Color() }, uC2: { value: new Color() }, uC3: { value: new Color() }, uSun: { value: new Vector3() }, uFog: { value: new Color() } }, vertexShader: TERRAIN_VS, fragmentShader: TERRAIN_FS });
  const cloudBase = new ShaderMaterial({ defines: OCT, uniforms: { uTime, uR: { value: 300 }, uSeed: { value: 0 }, uTint: { value: new Color() }, uSun: { value: new Vector3() } }, vertexShader: CLOUD_VS, fragmentShader: CLOUD_FS, transparent: true, depthWrite: false, side: DoubleSide });
  const atmoBase = new ShaderMaterial({
    uniforms: { uC: { value: new Color() }, uSun: { value: new Vector3() } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uC; uniform vec3 uSun; varying vec3 vN; varying vec3 vV;
      void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 4.0); float s = smoothstep(-0.35, 0.5, dot(normalize(vN), uSun));
        gl_FragColor = vec4(uC * f * (0.08 + 0.8 * s), 1.0); ${TAIL} }`
  });
  const ringBase = new ShaderMaterial({
    defines: OCT, uniforms: { uC1: { value: new Color() }, uC2: { value: new Color() }, uSun: { value: new Vector3() }, uSeed: { value: 0 }, uR: { value: 300 }, uCtr: { value: new Vector3() } },
    transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: `varying vec2 vL; varying vec3 vW; void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uSun; uniform float uSeed; uniform float uR; uniform vec3 uCtr; varying vec2 vL; varying vec3 vW; ${NOISE}
      void main(){ float r = length(vL);
        float b = h1(floor(r * 90.0) + uSeed) * 0.6 + 0.4 * vn(vec3(r * 40.0, uSeed, 0.0));
        float gap = smoothstep(0.02, 0.0, abs(r - 2.25)) + smoothstep(0.015, 0.0, abs(r - 1.72));
        float edge = smoothstep(1.45, 1.55, r) * smoothstep(2.7, 2.45, r);
        vec3 w = vW - uCtr; float along = dot(w, uSun); float perp = length(w - uSun * along);
        float shadow = (along < 0.0 && perp < uR) ? 0.12 : 1.0;
        gl_FragColor = vec4(mix(uC1, uC2, b) * b * edge * (1.0 - gap * 0.9) * shadow * 0.5, 1.0); ${TAIL} }`
  });
  const membraneBase = new ShaderMaterial({
    defines: OCT, uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() } }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: `varying vec2 vU; void main(){ vU = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; varying vec2 vU; ${NOISE}
      void main(){ float r = length(vU), a = atan(vU.y, vU.x);
        float tw = a + 2.0 / (r + 0.2) - uTime * 0.8;
        vec3 q = vec3(cos(tw) * 2.0, sin(tw) * 2.0, r * 3.0 - uTime * 0.5);
        float c = fbm(q + fbm(q * 1.4));
        float ripple = 0.5 + 0.5 * sin(r * 40.0 - uTime * 4.0);
        vec3 col = mix(uC1, uC2, smoothstep(0.35, 0.8, c)) * smoothstep(0.25, 0.85, c) * (0.55 + 0.25 * ripple) + uC2 * exp(-r * 6.0) * 0.6;
        col *= smoothstep(1.0, 0.9, r);
        gl_FragColor = vec4(col, 1.0); ${TAIL} }`
  });
  const hullBase = new ShaderMaterial({
    uniforms: { uTime, uC: { value: new Color() }, uSun: { value: new Vector3() } },
    vertexShader: `varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position,1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC; uniform vec3 uSun; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main(){ vec3 N = normalize(vN);
        vec2 g = vec2(vUv.x * 260.0, vUv.y * 14.0);
        float panel = 0.85 + 0.15 * fract(sin(dot(floor(g), vec2(12.9, 78.2))) * 43758.5);
        float seam = 1.0 - smoothstep(0.0, 0.06, min(abs(fract(g.x) - 0.5), abs(fract(g.y) - 0.5)) - 0.44);
        float lit = max(dot(N, uSun), 0.0);
        vec3 base = vec3(0.24, 0.26, 0.3) * panel * (1.0 - seam * 0.5);
        float strip = smoothstep(0.03, 0.0, abs(fract(vUv.y * 2.0) - 0.5) - 0.02);
        float chase = 0.4 + 0.6 * smoothstep(0.9, 1.0, sin(vUv.x * 6.2832 * 6.0 - uTime * 2.0));
        float spec = pow(max(dot(reflect(-uSun, N), normalize(vV)), 0.0), 24.0);
        vec3 col = base * (0.06 + 1.0 * lit) + vec3(1.0) * spec * 0.35 + uC * strip * chase * 1.2 + uC * pow(1.0 - max(dot(N, normalize(vV)), 0.0), 3.0) * 0.15;
        gl_FragColor = vec4(col, 1.0); ${TAIL} }`
  });
  const diskBase = new ShaderMaterial({
    defines: OCT, uniforms: { uTime }, transparent: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending,
    vertexShader: `varying vec2 vL; varying vec3 vT; varying vec3 vV;
      void main(){ vL = position.xy; vec4 w = modelMatrix * vec4(position,1.0);
        vT = normalize(mat3(modelMatrix) * normalize(vec3(-position.y, position.x, 0.0))); vV = normalize(w.xyz - cameraPosition);
        gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uTime; varying vec2 vL; varying vec3 vT; varying vec3 vV; ${NOISE}
      void main(){ float r = length(vL), a = atan(vL.y, vL.x);
        float x = (r - 1.5) / 5.5;
        float ak = a - uTime * 1.2 * pow(1.5 / r, 1.5);
        float dens = 0.4 + 0.9 * fbm(vec3(cos(ak) * r * 1.6, sin(ak) * r * 1.6, r * 2.4));
        float temp = 1.0 - clamp(x, 0.0, 1.0);
        vec3 col = mix(vec3(0.7, 0.15, 0.05), mix(vec3(1.0, 0.55, 0.2), vec3(1.0, 0.95, 0.85), smoothstep(0.55, 1.0, temp)), smoothstep(0.0, 0.6, temp));
        float dop = 1.0 + 0.8 * dot(vT, -vV);
        float edge = smoothstep(0.0, 0.05, x) * smoothstep(1.0, 0.55, x);
        gl_FragColor = vec4(col * dens * dop * edge * 0.55, 1.0); ${TAIL} }`
  });
  const wallBase = new ShaderMaterial({
    defines: OCT, uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() }, uLen: { value: 1000 }, uTwist: { value: 1 }, uFunnel: { value: 0 } }, side: DoubleSide,
    vertexShader: `varying vec2 vUv; varying float vDepth; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform float uLen; uniform float uTwist; uniform float uFunnel; varying vec2 vUv; varying float vDepth; ${NOISE}
      float hexEdge(vec2 p){ p.x *= 1.1547; p.y += mod(floor(p.x), 2.0) * 0.5; p = abs(fract(p) - 0.5); return abs(max(p.x * 1.5 + p.y, p.y * 2.0) - 1.0); }
      void main(){
        float s = vUv.x * uLen, a = vUv.y;
        vec3 p = vec3(cos(a * 6.2832) * 2.2, sin(a * 6.2832) * 2.2, s * 0.06);
        float w = fbm(p * 0.8 + vec3(0.0, 0.0, -uTime * 0.6));
        float n = fbm(p + w * 1.7 - vec3(0.0, 0.0, uTime * 0.9));
        float veins = 1.0 - smoothstep(0.0, 0.025, abs(n - 0.52));
        float hx = 1.0 - smoothstep(0.0, 0.08, hexEdge(vec2(a * 36.0, s / 2.4)));
        float rp = fract(s / 45.0 - uTime * 1.4);
        float ring = (pow(rp, 18.0) + pow(rp, 120.0) * 2.0) * (0.12 + 0.88 * smoothstep(8.0, 40.0, vDepth));
        float near = 1.0 - smoothstep(20.0, 110.0, vDepth);
        vec3 col = vec3(0.012, 0.01, 0.03) + uC1 * smoothstep(0.45, 0.9, n) * 0.18 + mix(uC2, vec3(1.0), 0.3) * veins * (0.22 + 0.28 * near)
                 + uC1 * hx * (0.05 + 0.22 * smoothstep(0.45, 0.9, n)) * near + mix(uC1, vec3(1.0), 0.4) * ring * 0.4;
        // twisting bands of energy spiralling along the wall (the vortex look; same in funnel and wormhole)
        float tw = a * 6.2832 * 3.0 * uTwist + s * 0.035 - uTime * 1.3;
        float band = smoothstep(0.55, 0.98, 0.5 + 0.5 * sin(tw + fbm(p * 0.6) * 3.0));
        col += mix(uC1, uC2, 0.5 + 0.5 * sin(tw * 0.5)) * band * 0.3;
        col = mix(col, uC1 * 0.35 + vec3(0.03, 0.03, 0.06), smoothstep(80.0, 400.0, vDepth) * 0.5);
        // funnel: x = 0 at the throat, 1 at the mouth; the mouth dissolves into space (no rim)
        float al = uFunnel > 0.5 ? (1.0 - smoothstep(0.35, 1.0, vUv.x)) * (0.55 + 0.45 * band) : 1.0;
        gl_FragColor = vec4(col * (uFunnel > 0.5 ? 1.0 + band * 0.6 : 1.0), al); ${TAIL} }`
  });
  const funnelBase = wallBase.clone(); funnelBase.uniforms.uTime = uTime; funnelBase.uniforms.uFunnel.value = 1; funnelBase.transparent = true; funnelBase.depthWrite = false;
  // matter streaming into a vortex mouth: (angle, radius fraction, depth phase) animated in the vertex shader
  const inflowBase = new ShaderMaterial({
    uniforms: { uTime, uC: { value: new Color() }, uTwist: { value: 1 }, uMouth: { value: 360 }, uR: { value: 260 }, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aPh; uniform float uTime; uniform float uTwist; uniform float uMouth; uniform float uR; uniform float uPR; varying float vA;
      void main(){ float k = fract(position.z + uTime * 0.12 + aPh);
        float r = uR * position.y * (1.0 - k * 0.85);
        float ang = position.x + uTwist * k * 7.0;
        vec3 p = vec3(cos(ang) * r, sin(ang) * r, -uMouth - 120.0 * (1.0 - k) + k * 140.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        vA = smoothstep(0.0, 0.2, k) * smoothstep(1.0, 0.75, k); gl_PointSize = uPR * clamp(900.0 / -mv.z, 1.5, 7.0); }`,
    fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4((uC * 0.7 + 0.35) * smoothstep(0.5, 0.0, d) * vA, 1.0); }`
  });
  const swirlBase = new ShaderMaterial({
    defines: OCT, uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() }, uLen: { value: 1000 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
    vertexShader: `varying vec2 vUv; varying float vDepth; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform float uLen; varying vec2 vUv; varying float vDepth; ${NOISE}
      void main(){ float s = vUv.x * uLen, a = vUv.y;
        float tw = a * 6.2832 * 2.0 + s * 0.03 - uTime * 1.6;
        vec3 q = vec3(cos(tw) * 1.5, sin(tw) * 1.5, s * 0.02 - uTime * 0.8);
        float c = fbm(q * 1.3);
        float band = smoothstep(0.5, 0.8, c);
        vec3 col = mix(uC1, uC2, c) * band * 0.35 * smoothstep(3.0, 18.0, vDepth);
        gl_FragColor = vec4(col, 1.0); ${TAIL} }`
  });
  const streakMat = new ShaderMaterial({
    vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec3 vC; void main(){ vC = color; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.0); }`
  });
  const rockMat = new MeshLambertMaterial({ color: 0xffffff, emissive: 0x05070c });
  const blockMat = new MeshLambertMaterial({ color: 0x3a3f4a, emissive: 0x06080d });
  const lightBase = new ShaderMaterial({
    uniforms: { uTime, uC: { value: new Color() }, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aPh; uniform float uTime; uniform float uPR; varying float vA; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
      vA = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.4 + aPh)); gl_PointSize = uPR * clamp(2400.0 / -mv.z, 2.0, 18.0); }`,
    fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4((uC * 0.7 + 0.4) * smoothstep(0.5, 0.0, d) * vA, 1.0); }`
  });
  const cloneMat = (m, map) => { const c = m.clone(); for (const k in c.uniforms) if (k === 'uTime') c.uniforms[k] = uTime; if (map) for (const k in map) { const v = c.uniforms[k].value; if (v && v.copy) v.copy(map[k]); else c.uniforms[k].value = map[k]; } return c; };

  // ================= the crossing overlay (screen space, peaks while passing a membrane) =================
  const overlayMat = new ShaderMaterial({
    defines: OCT, uniforms: { uTime, uInt: { value: 0 }, uAspect: { value: 1 }, uC1: { value: new Color() }, uC2: { value: new Color() }, uCenter: { value: new Vector2(0.5, 0.5) } },
    transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform float uTime; uniform float uInt; uniform float uAspect; uniform vec3 uC1; uniform vec3 uC2; uniform vec2 uCenter; varying vec2 vUv; ${NOISE}
      void main(){ vec2 p = (vUv - uCenter) * vec2(uAspect, 1.0); float r = length(p) + 1e-4, a = atan(p.y, p.x);
        float tw = a + 1.2 / r * 0.25 + uTime * 0.6;
        vec3 q = vec3(cos(tw) * 1.8, sin(tw) * 1.8, 0.3 / r + uTime * 2.0);
        float c = fbm(q + fbm(q * 1.3));
        vec3 col = mix(uC1, uC2, smoothstep(0.3, 0.75, c)) * smoothstep(0.25, 0.8, c) * 0.9 + uC2 * exp(-r * 3.0) * 0.4;
        gl_FragColor = vec4(col * uInt, 1.0); }`
  });
  const overlayQuad = new Mesh(new PlaneGeometry(2, 2), overlayMat);
  overlayQuad.frustumCulled = false; overlayQuad.renderOrder = 999; camera.add(overlayQuad);
  const blackU = { value: 0 };
  const blackQuad = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: { uO: blackU }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`, fragmentShader: `uniform float uO; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, uO); }` }));
  blackQuad.frustumCulled = false; blackQuad.renderOrder = 1000; blackQuad.visible = false; camera.add(blackQuad);

  // ================= course rotation =================
  let bag = [], lastCourse = -1, matchIds = null;
  const allowed = i => !matchIds || (SITES[i] && matchIds.indexOf(SITES[i].id) >= 0);
  function nextCourse() {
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

  // ================= tracks: a curve the camera flies along, with per-control-point properties =================
  // props per point: spd (speed), wP (look at planet), wB (look back at the exit gate), wF (look at the gate frame), wG (look at the next gate), rad (planet-up), lab
  function makeTrack(points, props, extra) {
    const curve = new CatmullRomCurve3(points, false, 'centripetal');
    const n = points.length, M = (n - 1) * 60 + 1;
    const P = [], S = new Float32Array(M), PR = {};
    const keys = ['spd', 'wP', 'wB', 'wF', 'wG', 'rad'];
    keys.forEach(k => { PR[k] = new Float32Array(M); });
    const LAB = [];
    for (let j = 0; j < M; j++) {
      const t = j / (M - 1), p = curve.getPoint(t); P.push(p);
      if (j) S[j] = S[j - 1] + p.distanceTo(P[j - 1]);
      const f = t * (n - 1), i0 = Math.min(n - 2, Math.floor(f)), u = f - i0;
      keys.forEach(k => { const a = props[i0][k] ?? 0, b = props[i0 + 1][k] ?? 0; PR[k][j] = a + (b - a) * (u * u * (3 - 2 * u)); });
      LAB.push(props[u < 0.5 ? i0 : i0 + 1].lab || props[i0].lab);
    }
    return Object.assign({ curve, P, S, PR, LAB, M, len: S[M - 1] }, extra || {});
  }
  function trackAt(tr, s) {
    s = MathUtils.clamp(s, 0, tr.len);
    let lo = 0, hi = tr.M - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (tr.S[m] <= s) lo = m; else hi = m; }
    const f = tr.S[hi] > tr.S[lo] ? (s - tr.S[lo]) / (tr.S[hi] - tr.S[lo]) : 0;
    return { lo, hi, f };
  }
  const tv = new Vector3();
  function trackPoint(tr, s, out) { const q = trackAt(tr, s); out.copy(tr.P[q.lo]).lerp(tr.P[q.hi], q.f); if (tr.offset) tr.offset(s, out); return out; }
  const trackProp = (tr, s, k) => { const q = trackAt(tr, s); const a = tr.PR[k]; return a[q.lo] + (a[q.hi] - a[q.lo]) * q.f; };

  // ================= building one leg (a star system for one course) =================
  const v1 = new Vector3(), v2 = new Vector3(), v3 = new Vector3();
  const rotAround = (v, axis, ang) => v.clone().applyAxisAngle(axis, ang);
  function makeCap(m, t1, A, B, nu, nv, R) {
    const t2 = new Vector3().crossVectors(m, t1).normalize();
    const pos = new Float32Array((nu + 1) * (nv + 1) * 3), edge = new Float32Array((nu + 1) * (nv + 1));
    let o = 0;
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const u = (i / nu * 2 - 1), w = (j / nv * 2 - 1);
      const d = m.clone().addScaledVector(t1, u * A).addScaledVector(t2, w * B).normalize();
      pos.set([d.x * R, d.y * R, d.z * R], o * 3);
      edge[o] = 1 - smoothstep01(Math.max(Math.abs(u), Math.abs(w)), 0.72, 1.0); o++;
    }
    const idx = new Uint32Array(nu * nv * 6); let q = 0;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = i * (nv + 1) + j, b = a + nv + 1;
      idx[q++] = a; idx[q++] = b; idx[q++] = a + 1; idx[q++] = b; idx[q++] = b + 1; idx[q++] = a + 1;
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('aEdge', new BufferAttribute(edge, 1)); g.setIndex(new BufferAttribute(idx, 1));
    g.computeBoundingSphere(); return g;
  }
  function smoothstep01(x, a, b) { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); }

  function buildGateRing(group, center, normal, RG, col, sun) {
    const g = new Group(); g.position.copy(center); g.lookAt(v1.copy(center).add(normal)); group.add(g);
    const hull = new Mesh(new TorusGeometry(RG, 7, 24, PHONE ? 160 : 260), cloneMat(hullBase, { uC: col, uSun: sun }));
    g.add(hull);
    g.add(new Mesh(new TorusGeometry(RG - 8, 0.7, 8, 220), new MeshBasicMaterial({ color: col, transparent: true, blending: AdditiveBlending, depthWrite: false })));
    const nb = 28, blocks = new InstancedMesh(new BoxGeometry(16, 12, 26), blockMat, nb), o3 = new Object3D();
    for (let i = 0; i < nb; i++) { const a = i / nb * TAU; o3.position.set(Math.cos(a) * (RG + 9), Math.sin(a) * (RG + 9), 0); o3.rotation.set(0, 0, a); o3.updateMatrix(); blocks.setMatrixAt(i, o3.matrix); }
    g.add(blocks);
    const nl = 90, lp = new Float32Array(nl * 3), ph = new Float32Array(nl);
    for (let i = 0; i < nl; i++) { const a = i / nl * TAU; lp.set([Math.cos(a) * (RG + 17), Math.sin(a) * (RG + 17), (i % 2 ? 1 : -1) * 6], i * 3); ph[i] = i * 0.35; }
    const lg = new BufferGeometry(); lg.setAttribute('position', new BufferAttribute(lp, 3)); lg.setAttribute('aPh', new BufferAttribute(ph, 1));
    g.add(new Points(lg, cloneMat(lightBase, { uC: col })));
    const mem = new Mesh(new CircleGeometry(RG - 7, 96), cloneMat(membraneBase, { uC1: hueShift(col, 0.5, 0.8, 0.45), uC2: hueShift(col, 0, 0.8, 0.62) }));
    mem.scale.setScalar(1); mem.geometry.scale(1 / (RG - 7), 1 / (RG - 7), 1); mem.scale.setScalar(RG - 7);
    g.add(mem);
    return g;
  }

  // ================= vortex funnel: a 3D horn of swirling energy, wide soft-edged mouth narrowing to a throat =================
  // the throat has the wormhole's radius and the same wall shader, so flying through it is one continuous motion
  const THROAT = 20, HORN = 360;
  function makeHorn(len, r0, r1, nAlong, nAround) {
    const pos = new Float32Array((nAlong + 1) * (nAround + 1) * 3), uv = new Float32Array((nAlong + 1) * (nAround + 1) * 2);
    let o = 0;
    for (let i = 0; i <= nAlong; i++) {
      const x = i / nAlong, z = x * len, r = r0 * Math.pow(r1 / r0, Math.pow(x, 1.6));
      for (let j = 0; j <= nAround; j++) { const a = j / nAround * TAU; pos.set([Math.cos(a) * r, Math.sin(a) * r, -z], o * 3); uv.set([x, j / nAround], o * 2); o++; }
    }
    const idx = []; for (let i = 0; i < nAlong; i++) for (let j = 0; j < nAround; j++) { const a = i * (nAround + 1) + j, b = a + nAround + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(pos, 3)); g.setAttribute('uv', new BufferAttribute(uv, 2)); g.setIndex(idx); g.computeBoundingSphere();
    return g;
  }
  // throat at `throat`, mouth opening toward -axis (axis points from the mouth into the throat, i.e. the flight direction when entering)
  function buildVortex(grp, throat, axis, c1, c2, twist) {
    const g = new Group(); g.position.copy(throat); g.lookAt(v1.copy(throat).add(axis)); grp.add(g);
    // local +z = axis; the horn extends toward -z (back toward the mouth)
    const horn = new Mesh(makeHorn(HORN, THROAT, range(170, 230), PHONE ? 60 : 110, PHONE ? 40 : 64), cloneMat(funnelBase, { uC1: c1, uC2: c2, uLen: HORN, uTwist: twist }));
    horn.frustumCulled = false; g.add(horn);
    // matter spiralling in toward the mouth
    const n = PHONE ? 500 : 1400, p = new Float32Array(n * 3), ph = new Float32Array(n);
    for (let i = 0; i < n; i++) { p.set([range(0, TAU), range(0.15, 1), range(0, 1)], i * 3); ph[i] = rnd(); }
    const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(p, 3)); pg.setAttribute('aPh', new BufferAttribute(ph, 1));
    const pts = new Points(pg, cloneMat(inflowBase, { uC: c2, uTwist: twist, uMouth: HORN, uR: 260 }));
    pts.frustumCulled = false; g.add(pts);
    return g;
  }

  // ================= beats: pieces of a star system the route can be assembled from =================
  // each beat appends forward-moving waypoints (never backwards) from the cursor {p, d}, builds its scenery, and moves the cursor on
  const PLANET_BEATS = ['LIMB', 'RING', 'SKIM', 'ORBIT'];
  const EXTRA_BEATS = ['ASTEROIDS', 'MOON', 'NEBULA', 'STATION'];
  let lastPlanetBeat = '', lastExtra = '', lastEntry = '';
  const frameOf = d => { const side = new Vector3().crossVectors(d, UP); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize(); return { side, u: new Vector3().crossVectors(side, d).normalize() }; };

  let legSeq = 0;
  function buildLeg(n0, origin, course) {
    const k = legSeq++;
    const grp = new Group(); scene.add(grp);
    const pt = pick(PLANETS), col = cols[course] || cols[0];
    const c1 = hueShift(col, 0, 0.75, 0.55), c2 = hueShift(col, range(0.06, 0.14), 0.6, 0.35), c3 = hueShift(col, range(-0.5, -0.35), 0.5, 0.7);
    const sun = new Vector3(range(-1, 1), range(0.1, 0.7), range(-1, 1)).normalize();
    const route = [], props = [];
    const cur = { p: origin.clone(), d: n0.clone() };
    const add = (p, pr) => { route.push(p.clone()); props.push(pr); };
    const step = (along, sideOff, upOff, pr) => { const f = frameOf(cur.d); add(cur.p.clone().addScaledVector(cur.d, along).addScaledVector(f.side, sideOff).addScaledVector(f.u, upOff), pr); };
    const moveTo = () => { const a = route[route.length - 1], b = route[route.length - 2]; cur.d.subVectors(a, b).normalize(); cur.d.y = MathUtils.clamp(cur.d.y, -0.45, 0.45); cur.d.normalize(); cur.p.copy(a); };
    const leg = { k, grp, course, pt, col, sun, c1, c2 };

    // --- emerge from the exit funnel (we start in its throat and fly out of the mouth) ---
    const tw0 = rnd() < 0.5 ? 1 : -1;
    buildVortex(grp, origin, n0.clone().negate(), hueShift(col, 0.5, 0.85, 0.45), hueShift(col, 0, 0.85, 0.6), tw0);
    leg.G0 = origin.clone().addScaledVector(n0, HORN * 0.6);
    const emerge = pick(['STRAIGHT', 'LOOKBACK', 'RISE']);
    add(origin, { spd: 230, lab: 'EMERGE' });
    step(HORN * 0.55, 0, 0, { spd: 200, lab: 'EMERGE' });
    if (emerge === 'LOOKBACK') step(HORN + 260, range(-90, 90), 70, { spd: 120, wB: 0.6, lab: 'EMERGE' });
    else if (emerge === 'RISE') step(HORN + 300, 0, 160, { spd: 150, lab: 'EMERGE' });
    else step(HORN + 320, range(-60, 60), range(-40, 40), { spd: 165, lab: 'EMERGE' });
    moveTo();

    // --- choose this system's beats (never the same planet beat / extra as the previous system) ---
    let pb; do { pb = pick(PLANET_BEATS); } while (pb === lastPlanetBeat && PLANET_BEATS.length > 1);
    lastPlanetBeat = pb;
    let ex = null;
    if (rnd() < 0.7) { do { ex = pick(EXTRA_BEATS); } while (ex === lastExtra && EXTRA_BEATS.length > 1); lastExtra = ex; } else lastExtra = '';
    const order = ex ? (rnd() < 0.5 ? [ex, pb] : [pb, ex]) : [pb];
    leg.beats = order.slice();
    for (const b of order) BEATS[b](leg, cur, step, add, moveTo, { pt, col, c1, c2, c3, sun, route });

    // --- entrance: a vortex funnel (approach straight or curving in), or a black hole ---
    let en; do { en = rnd() < 0.68 ? 'VORTEX' : 'HOLE'; } while (en === lastEntry && rnd() < 0.5);
    lastEntry = en; leg.entry = en;
    const f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1;
    if (en === 'VORTEX') {
      const mouth = cur.p.clone().addScaledVector(cur.d, range(850, 1050)).addScaledVector(f.side, sg * range(80, 260)).addScaledVector(f.u, range(-120, 120));
      const n1 = new Vector3().subVectors(mouth, cur.p.clone().addScaledVector(cur.d, 250)).normalize();
      const throat = mouth.clone().addScaledVector(n1, HORN);
      const f1 = frameOf(n1), style = pick(['DIRECT', 'CURVE', 'SPIRAL']);
      buildVortex(grp, throat, n1, hueShift(col, 0.5, 0.85, 0.45), hueShift(col, 0.12, 0.85, 0.6), rnd() < 0.5 ? 1 : -1);
      if (style === 'CURVE') {
        add(mouth.clone().addScaledVector(n1, -620).addScaledVector(f1.side, sg * 260), { spd: 160, wG: 0.35, lab: 'VORTEX' });
        add(mouth.clone().addScaledVector(n1, -300).addScaledVector(f1.side, sg * 90), { spd: 170, wG: 0.3, lab: 'VORTEX' });
      } else if (style === 'SPIRAL') {
        for (let i = 0; i < 4; i++) { const a = i * 1.4 * sg; add(mouth.clone().addScaledVector(n1, -620 + i * 130).addScaledVector(f1.side, Math.cos(a) * 140 * (1 - i / 4)).addScaledVector(f1.u, Math.sin(a) * 140 * (1 - i / 4)), { spd: 150 + i * 15, wG: 0.3, lab: 'VORTEX' }); }
      } else add(mouth.clone().addScaledVector(n1, -450), { spd: 170, wG: 0.25, lab: 'VORTEX' });
      add(mouth.clone().addScaledVector(n1, -110), { spd: 190, lab: 'VORTEX' });
      add(mouth.clone().addScaledVector(n1, HORN * 0.45), { spd: 220, lab: 'VORTEX' });
      add(throat, { spd: 240, lab: 'VORTEX' });
      leg.G1 = mouth; leg.endDir = n1.clone();
    } else {
      const rh = range(48, 60);
      const G1 = cur.p.clone().addScaledVector(cur.d, range(1100, 1300)).addScaledVector(f.side, sg * range(100, 260));
      const gObj = new Group(); gObj.position.copy(G1); grp.add(gObj);
      gObj.add(new Mesh(new SphereGeometry(rh, 64, 48), new MeshBasicMaterial({ color: 0x000000, side: DoubleSide })));
      const dn = rotAround(f.u, cur.d, range(-0.5, 0.5)).normalize();
      const disk = new Mesh(new RingGeometry(rh * 1.5, rh * 7, 256, 8), cloneMat(diskBase, {}));
      disk.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), dn); gObj.add(disk);
      [[3.0, '#ffd9a0', 0.5], [5.2, '#ff9a50', 0.2]].forEach(([sc, c, o]) => { const sp = new Sprite(new SpriteMaterial({ map: RING, color: c, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: o })); sp.scale.setScalar(rh * sc); gObj.add(sp); });
      const inD = new Vector3().subVectors(cur.p, G1); inD.addScaledVector(dn, -inD.dot(dn)).normalize();
      const sgd = Math.sign(new Vector3().subVectors(cur.p, G1).dot(dn)) || 1;
      const tang = new Vector3().crossVectors(dn, inD).normalize().multiplyScalar(sg);
      add(G1.clone().addScaledVector(inD, rh * 10).addScaledVector(dn, sgd * rh * 1.8), { spd: 160, wG: 0.4, lab: 'HOLE' });
      add(G1.clone().addScaledVector(inD, rh * 6).addScaledVector(tang, rh * 2.2).addScaledVector(dn, sgd * 8), { spd: 125, wG: 0.25, lab: 'HOLE' });
      add(G1.clone().addScaledVector(inD, rh * 3.2).addScaledVector(tang, rh * 1.6).addScaledVector(dn, sgd * 4), { spd: 150, wG: 0.4, lab: 'HOLE' });
      add(G1.clone().addScaledVector(inD, rh * 1.1).addScaledVector(dn, sgd * 2), { spd: 200, lab: 'HOLE' });
      add(G1.clone(), { spd: 220, lab: 'HOLE' });
      leg.G1 = G1; leg.endDir = new Vector3().subVectors(route[route.length - 1], route[route.length - 2]).normalize();
    }
    const endDir = leg.endDir;
    route.push(route[route.length - 1].clone().addScaledVector(endDir, 30)); props.push(props[props.length - 1]);
    leg.space = makeTrack(route, props, { kind: 'space' });
    leg.space.len -= 30 * 0.98;
    if (!leg.C) leg.C = cur.p.clone().addScaledVector(cur.d, 1e5); // no planet nearby (shouldn't happen)
    leg.label = SITES[course] ? SITES[course].title : '';
    leg.gt = { name: en === 'HOLE' ? 'BLACK HOLE' : 'VORTEX', kind: en === 'HOLE' ? 'blackhole' : 'vortex' };
    return leg;
  }

  // ---- planet: one per system, placed by the planet beat ----
  function makePlanet(leg, C, R, o, withRing, ringN) {
    const pg = new Group(); pg.position.copy(C); leg.grp.add(pg);
    pg.add(new Mesh(new SphereGeometry(R, PHONE ? 96 : 160, PHONE ? 64 : 100), cloneMat(planetBase, { uC1: o.c1, uC2: o.c2, uC3: o.c3, uSun: o.sun, uType: o.pt.type, uSeed: range(0, 90) })));
    pg.add(new Mesh(new SphereGeometry(R * 1.045, 96, 64), cloneMat(atmoBase, { uC: hueShift(o.col, 0, 0.9, 0.6), uSun: o.sun })));
    if (withRing) {
      const ring = new Mesh(new RingGeometry(R * 1.45, R * 2.7, 256, 4), cloneMat(ringBase, { uC1: hueShift(o.col, 0.05, 0.4, 0.72), uC2: hueShift(o.col, -0.1, 0.3, 0.45), uSun: o.sun, uSeed: range(0, 50), uR: R, uCtr: C }));
      ring.position.copy(C); ring.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), ringN); leg.grp.add(ring);
    }
    leg.C = C; leg.R = R;
  }
  function addRocks(grp, n, placer, tint) {
    const rocks = new InstancedMesh(new IcosahedronGeometry(1, 0), rockMat, n), o3 = new Object3D(), rc = new Color();
    for (let i = 0; i < n; i++) {
      placer(o3.position);
      o3.rotation.set(range(0, TAU), range(0, TAU), range(0, TAU));
      const sc = 0.3 + Math.pow(rnd(), 4) * 5; o3.scale.set(sc, sc * range(0.6, 1.2), sc * range(0.6, 1.2)); o3.updateMatrix();
      rocks.setMatrixAt(i, o3.matrix); rocks.setColorAt(i, rc.copy(tint).multiplyScalar(range(0.45, 1.0)));
    }
    rocks.frustumCulled = false; grp.add(rocks);
  }
  // keep generated objects out of a corridor around the route segment a→b
  const clearOf = (pnt, pts, r) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], ab = v2.subVectors(b, a), t = clamp01(v3.subVectors(pnt, a).dot(ab) / ab.lengthSq()); if (v3.copy(a).addScaledVector(ab, t).distanceTo(pnt) < r) return false; } return true; };

  const BEATS = {
    // pass the planet's limb close enough that it fills half the screen
    LIMB(leg, cur, step, add, moveTo, o) {
      const R = range(250, 330), f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1;
      const C = cur.p.clone().addScaledVector(cur.d, 950).addScaledVector(f.side, sg * (R + range(55, 90))).addScaledVector(f.u, range(-0.25, 0.25) * R);
      makePlanet(leg, C, R, o, rnd() < o.pt.ring, rotAround(f.u, cur.d, range(-0.5, 0.5)));
      step(380, 0, 0, { spd: 150, wP: 0.45, lab: 'LIMB' });
      step(760, sg * 15, 0, { spd: 125, wP: 0.35, lab: 'LIMB' });
      step(980, 0, 0, { spd: 115, wP: 0.15, lab: 'LIMB' });
      step(1250, -sg * 50, range(-30, 30), { spd: 140, lab: 'LIMB' });
      step(1550, -sg * 90, 0, { spd: 160, lab: 'LIMB' });
      moveTo();
    },
    // dive through the ring plane among ice and rock
    RING(leg, cur, step, add, moveTo, o) {
      const R = range(250, 320), f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1;
      const Q = cur.p.clone().addScaledVector(cur.d, 700);
      const ringN = rotAround(f.u, cur.d, range(-0.25, 0.25)).normalize();
      const inPlane = f.side.clone().multiplyScalar(sg);
      const C = Q.clone().addScaledVector(inPlane, R * 1.95);
      makePlanet(leg, C, R, o, true, ringN);
      step(300, 0, 120, { spd: 140, wP: 0.4, lab: 'RING' });
      step(560, 0, 30, { spd: 120, wP: 0.15, lab: 'RING' });
      step(700, 0, 0, { spd: 115, lab: 'RING' });
      step(860, 0, -45, { spd: 125, lab: 'RING' });
      step(1150, -sg * 60, -70, { spd: 150, wP: 0.3, lab: 'RING' });
      const ry = cur.d.clone();
      addRocks(leg.grp, PHONE ? 900 : 2600, out => {
        out.copy(Q).addScaledVector(ry, range(-200, 200)).addScaledVector(inPlane, range(-160, 160)).addScaledVector(ringN, (rnd() - 0.5) * (rnd() < 0.8 ? 6 : 18));
      }, hueShift(o.col, 0.05, 0.25, 0.75));
      moveTo();
    },
    // descend through the cloud decks and skim the surface, then climb away
    SKIM(leg, cur, step, add, moveTo, o) {
      const R = range(250, 320), f = frameOf(cur.d), alt = o.pt.alt;
      const L1 = 0.41 * (R + 90) + 260;
      const C = cur.p.clone().addScaledVector(cur.d, L1).addScaledVector(f.u, -(R + 90));
      // light the dayside we skim over
      o.sun.copy(f.u).multiplyScalar(0.8).addScaledVector(cur.d, 0.4).addScaledVector(f.side, range(-0.5, 0.5)).normalize();
      makePlanet(leg, C, R, o, rnd() < o.pt.ring * 0.6, rotAround(f.u, cur.d, range(-0.4, 0.4)));
      const axis = f.side.clone().negate(), dS = f.u.clone();
      const onSurf = (ang, h) => C.clone().addScaledVector(rotAround(dS, axis, ang), R + h);
      add(onSurf(-0.42, 90), { spd: 115, rad: 0.6, lab: 'ENTRY' });
      add(onSurf(-0.3, 30), { spd: 95, rad: 1, lab: 'ENTRY' });
      [-0.2, -0.12, -0.04, 0.04, 0.12, 0.2].forEach((a, i) => add(onSurf(a, alt + (i === 0 ? 4 : 0) + Math.sin(i * 1.7) * 1.2), { spd: 95, rad: 1, lab: 'LOW' }));
      add(onSurf(0.3, 26), { spd: 120, rad: 1, lab: 'CLIMB' });
      add(onSurf(0.46, 140), { spd: 155, rad: 0.5, lab: 'CLIMB' });
      const along = new Vector3().crossVectors(axis, dS).normalize();
      const terrain = new Mesh(makeCap(dS, along, 0.44, 0.34, PHONE ? 140 : 300, PHONE ? 110 : 240, R),
        cloneMat(terrainBase, { uR: R, uType: o.pt.type, uSeed: range(0, 90), uC1: o.c1, uC2: o.c2, uC3: o.c3, uSun: o.sun, uFog: hueShift(o.col, 0, 0.5, 0.55) }));
      terrain.position.copy(C); terrain.frustumCulled = false; terrain.visible = false; leg.grp.add(terrain);
      leg.terrain = terrain; leg.clouds = [];
      [alt + 14, alt + 26].forEach((h, i) => {
        const cl = new Mesh(makeCap(dS, along, 0.55, 0.48, PHONE ? 60 : 100, PHONE ? 50 : 90, R + h), cloneMat(cloudBase, { uR: R + h, uSeed: range(0, 90) + i * 17, uTint: hueShift(o.col, 0, 0.3, 0.8), uSun: o.sun }));
        cl.position.copy(C); cl.frustumCulled = false; cl.visible = false; leg.grp.add(cl); leg.clouds.push(cl);
      });
      moveTo();
    },
    // a long sweeping arc around the planet, terminator and night side rolling past
    ORBIT(leg, cur, step, add, moveTo, o) {
      const R = range(240, 300), f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1, rr = R * range(1.45, 1.65);
      const S0 = cur.p.clone().addScaledVector(cur.d, 520);
      const C = S0.clone().addScaledVector(f.side, sg * rr);
      makePlanet(leg, C, R, o, rnd() < o.pt.ring, rotAround(f.u, cur.d, range(-0.5, 0.5)));
      const r0 = new Vector3().subVectors(S0, C);
      const sigma = Math.sign(new Vector3().crossVectors(f.u, r0).dot(cur.d)) || 1;
      step(260, 0, 0, { spd: 140, wP: 0.4, lab: 'ORBIT' });
      for (let i = 0; i <= 4; i++) add(C.clone().add(rotAround(r0, f.u, sigma * i * 0.38)).addScaledVector(f.u, Math.sin(i * 0.9) * 25), { spd: 135, wP: 0.3, lab: 'ORBIT' });
      moveTo();
      step(320, 0, 0, { spd: 160, lab: 'ORBIT' });
      moveTo();
    },
    // slalom through a dense asteroid field
    ASTEROIDS(leg, cur, step, add, moveTo, o) {
      const sgn = rnd() < 0.5 ? 1 : -1;
      const pts = [];
      [[250, 0, 0], [480, 45 * sgn, 12], [700, -40 * sgn, -10], [920, 35 * sgn, 8], [1140, 0, 0]].forEach(([a, s, u], i) => { step(a, s, u, { spd: i ? 120 : 140, lab: 'ASTEROIDS' }); });
      const base = cur.p.clone(), d = cur.d.clone(), f = frameOf(d);
      o.route.slice(-6).forEach(q => pts.push(q));
      addRocks(leg.grp, PHONE ? 800 : 2200, out => {
        for (let tries = 0; tries < 6; tries++) {
          out.copy(base).addScaledVector(d, range(150, 1250)).addScaledVector(f.side, range(-140, 140)).addScaledVector(f.u, range(-90, 90));
          if (clearOf(out, pts, 9)) return;
        }
        out.addScaledVector(f.u, 40);
      }, hueShift(o.col, 0.1, 0.15, 0.6));
      moveTo();
    },
    // slingshot close around a moon
    MOON(leg, cur, step, add, moveTo, o) {
      const rm = range(70, 105), f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1, rr = rm * 1.5;
      const S0 = cur.p.clone().addScaledVector(cur.d, 480), C = S0.clone().addScaledVector(f.side, sg * rr);
      const mm = new Mesh(new SphereGeometry(rm, 96, 64), cloneMat(planetBase, { uC1: hueShift(o.col, 0.2, 0.2, 0.6), uC2: hueShift(o.col, 0.4, 0.3, 0.45), uC3: hueShift(o.col, -0.3, 0.2, 0.6), uSun: o.sun, uType: pick([1, 3]), uSeed: range(0, 90) }));
      mm.position.copy(C); leg.grp.add(mm);
      const r0 = new Vector3().subVectors(S0, C), sigma = Math.sign(new Vector3().crossVectors(f.u, r0).dot(cur.d)) || 1;
      step(230, 0, 0, { spd: 140, lab: 'MOON' });
      for (let i = 0; i <= 4; i++) add(C.clone().add(rotAround(r0, f.u, sigma * i * 0.42)), { spd: 125, lab: 'MOON' });
      moveTo(); step(300, 0, 0, { spd: 170, lab: 'MOON' }); moveTo();
    },
    // straight through a glowing nebula
    NEBULA(leg, cur, step, add, moveTo, o) {
      const f = frameOf(cur.d), base = cur.p.clone(), d = cur.d.clone();
      const nc = PHONE ? 40 : 80, ca = hueShift(o.col, range(0.3, 0.6), 0.8, 0.5), cb = hueShift(o.col, 0, 0.8, 0.55);
      for (let i = 0; i < nc; i++) {
        const sp = new Sprite(new SpriteMaterial({ map: GLOW, color: rnd() < 0.5 ? ca : cb, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: range(0.05, 0.13) }));
        sp.position.copy(base).addScaledVector(d, range(100, 1200)).addScaledVector(f.side, range(-260, 260)).addScaledVector(f.u, range(-160, 160));
        sp.scale.setScalar(range(160, 460)); leg.grp.add(sp);
      }
      step(400, range(-60, 60), range(-30, 30), { spd: 150, lab: 'NEBULA' });
      step(800, range(-80, 80), range(-50, 50), { spd: 150, lab: 'NEBULA' });
      step(1250, 0, 0, { spd: 160, lab: 'NEBULA' });
      moveTo();
    },
    // thread through the rotating rings of a giant station
    STATION(leg, cur, step, add, moveTo, o) {
      const f = frameOf(cur.d), base = cur.p.clone().addScaledVector(cur.d, 300), d = cur.d.clone(), sg = rnd() < 0.5 ? 1 : -1;
      const g = new Group(); leg.grp.add(g);
      const nR = 4 + ((rnd() * 2) | 0), gap = range(170, 220), Rr = range(110, 150);
      const spineOff = f.side.clone().multiplyScalar(sg * (Rr + 40));
      const spine = new Mesh(new BoxGeometry(24, 24, nR * gap + 300), cloneMat(hullBase, { uC: o.col, uSun: o.sun }));
      spine.position.copy(base).addScaledVector(d, (nR - 1) * gap / 2).add(spineOff); spine.lookAt(v1.copy(spine.position).add(d)); g.add(spine);
      leg.spinners = [];
      for (let i = 0; i < nR; i++) {
        const ctr = base.clone().addScaledVector(d, i * gap);
        const r = new Mesh(new TorusGeometry(Rr, 7, 20, 200), cloneMat(hullBase, { uC: i % 2 ? o.col : hueShift(o.col, 0.5, 0.8, 0.6), uSun: o.sun }));
        r.position.copy(ctr); r.lookAt(v1.copy(ctr).add(d)); g.add(r); leg.spinners.push([r, (i % 2 ? 1 : -1) * range(0.15, 0.35)]);
        const arm = new Mesh(new BoxGeometry(10, 10, 40), cloneMat(hullBase, { uC: o.col, uSun: o.sun }));
        arm.position.copy(ctr).addScaledVector(f.side, sg * (Rr + 20)); arm.lookAt(v1.copy(arm.position).add(f.side)); g.add(arm);
      }
      step(160, 0, 0, { spd: 150, wF: 0.0, lab: 'STATION' });
      for (let i = 0; i < nR; i++) step(300 + i * gap, Math.sin(i * 1.3) * 12, Math.cos(i * 1.7) * 10, { spd: 135, lab: 'STATION' });
      step(300 + nR * gap + 200, 0, 0, { spd: 165, lab: 'STATION' });
      moveTo();
    }
  };

  // the wormhole between systems: built in a far "pocket" so its outside is never seen
  function buildTunnel(leg, pocket) {
    const grp = new Group(); scene.add(grp);
    const d0 = leg.endDir.clone();
    const pts = [pocket.clone().addScaledVector(d0, -30), pocket.clone(), pocket.clone().addScaledVector(d0, 140)];
    let dir = d0.clone(), p = pts[2].clone();
    for (let i = 0; i < 6; i++) {
      const right = new Vector3().crossVectors(dir, UP).normalize();
      dir.applyAxisAngle(UP, range(-0.55, 0.55)).applyAxisAngle(right, range(-0.35, 0.35)).normalize();
      dir.y = MathUtils.clamp(dir.y, -0.5, 0.5); dir.normalize();
      p = p.clone().addScaledVector(dir, range(150, 190)); pts.push(p);
    }
    const last = pts[pts.length - 1], endD = new Vector3().subVectors(last, pts[pts.length - 2]).normalize();
    pts.push(last.clone().addScaledVector(endD, 60));
    const curve = new CatmullRomCurve3(pts, false, 'centripetal');
    const len = curve.getLength(), RT = THROAT;
    const nextCol = cols[leg.nextCourse ?? leg.course] || cols[0];
    const c1 = hueShift(leg.col, 0.5, 0.85, 0.45), c2 = hueShift(nextCol, 0, 0.85, 0.6);
    const wall = new Mesh(new TubeGeometry(curve, Math.round(len / (PHONE ? 2.5 : 1.6)), RT, PHONE ? 40 : 64, false), cloneMat(wallBase, { uC1: c1, uC2: c2, uLen: len, uTwist: 1 }));
    wall.frustumCulled = false; grp.add(wall);
    const inner = new Mesh(new TubeGeometry(curve, Math.round(len / 4), RT * 0.62, 32, false), cloneMat(swirlBase, { uC1: c1, uC2: c2, uLen: len }));
    inner.frustumCulled = false; grp.add(inner);
    const tube = wall.geometry, ns = Math.round(len * (PHONE ? 1.5 : 3)), sp = new Float32Array(ns * 6), sc = new Float32Array(ns * 6);
    for (let i = 0; i < ns; i++) {
      const u = range(0.02, 0.97), u2 = Math.min(1, u + range(4, 14) / len), ang = range(0, TAU), r = RT * range(0.15, 0.85);
      const a = curve.getPointAt(u), b = curve.getPointAt(u2), fi = Math.round(u * (tube.tangents.length - 1));
      const off = tube.normals[fi].clone().multiplyScalar(Math.cos(ang) * r).addScaledVector(tube.binormals[fi], Math.sin(ang) * r);
      sp.set([a.x + off.x, a.y + off.y, a.z + off.z, b.x + off.x, b.y + off.y, b.z + off.z], i * 6);
      const c = rnd() < 0.6 ? new Color('#dff8ff') : (rnd() < 0.5 ? c1 : c2);
      sc.set([0, 0, 0, c.r, c.g, c.b], i * 6);
    }
    const sg = new BufferGeometry(); sg.setAttribute('position', new BufferAttribute(sp, 3)); sg.setAttribute('color', new BufferAttribute(sc, 3));
    const streaks = new LineSegments(sg, streakMat); streaks.frustumCulled = false; grp.add(streaks);
    const frames = { T: tube.tangents, N: tube.normals, B: tube.binormals };
    const tpts = [], tprops = [];
    for (let i = 1; i < pts.length - 1; i++) { tpts.push(pts[i]); tprops.push({ spd: i === 1 ? 240 : 260 + i * 22, lab: 'WORM' }); }
    tpts.push(pts[pts.length - 1]); tprops.push({ spd: 260, lab: 'WORM' });
    const tr = makeTrack(tpts, tprops, { kind: 'tunnel', frames, curve2: curve, len2: len, roll: rnd() < 0.5 ? 1 : -1 });
    tr.len -= 60 * 0.98;
    tr.offset = (s, out) => {
      const amp = RT * 0.36 * smoothstep01(s, 0, 140) * smoothstep01(tr.len - s, 0, 140);
      const u = MathUtils.clamp((s + 30) / len, 0, 1), fi = Math.round(u * (frames.T.length - 1)), ph = s * 0.012 * tr.roll;
      out.addScaledVector(frames.N[fi], Math.cos(ph) * amp).addScaledVector(frames.B[fi], Math.sin(ph) * amp);
    };
    tr.grp = grp; tr.endDir = endD.clone(); tr.c1 = c1; tr.c2 = c2;
    return tr;
  }

  function disposeGroup(g) {
    scene.remove(g);
    g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material && ![rockMat, blockMat, streakMat].includes(o.material)) o.material.dispose(); });
  }

  // ================= HUD =================
  const card = document.createElement('button');
  card.type = 'button'; card.className = 'dest';
  card.innerHTML = '<span class="k"></span><b></b><em></em>';
  overlay.appendChild(card);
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

  // ================= the journey: legs and tunnels in sequence =================
  const SLOT = [new Vector3(0, 0, 0), new Vector3(90000, 0, 0)], POCKET = [new Vector3(0, 0, 180000), new Vector3(90000, 0, 180000)];
  let legs = [];          // legs[0] = current, legs[1] = next
  let segKind = 'space';  // flying the current leg's space track, or its tunnel
  let s = 0, warpTo = -1;
  function newLeg(n0, slot, course) { const L = buildLeg(n0, SLOT[slot], course); L.slot = slot; return L; }
  function attachTunnel(L) { L.tunnel = buildTunnel(L, POCKET[L.slot]); }
  {
    const n0 = new Vector3(range(-1, 1), range(-0.15, 0.15), range(-1, 1)).normalize();
    const a = newLeg(n0, 0, nextCourse()); a.nextCourse = undefined;
    legs = [a];
  }
  // builds what is missing; with onlyOne, at most one heavy piece per call (spreads the work over frames)
  function ensureNext(onlyOne) {
    const cur = legs[0];
    if (!cur.tunnel) { cur.nextCourse = warpTo >= 0 ? warpTo : nextCourse(); attachTunnel(cur); if (onlyOne) return false; }
    if (!legs[1]) { legs[1] = newLeg(cur.tunnel.endDir, 1 - cur.slot, cur.nextCourse); if (onlyOne) return false; }
    return true;
  }
  ensureNext();
  function advanceSegment() {
    const cur = legs[0];
    if (segKind === 'space') { if (!cur.tunnel || !legs[1]) ensureNext(); segKind = 'tunnel'; crossT = 0; return cur.tunnel; }
    // out of the tunnel into the next leg: drop the old leg and its tunnel
    disposeGroup(cur.grp); disposeGroup(cur.tunnel.grp);
    legs.shift(); segKind = 'space'; crossT = 0;
    if (warpTo >= 0 && legs[0].course === warpTo) warpTo = -1;
    pendingNext = true;
    return legs[0].space;
  }
  let pendingNext = false, crossT = 9;
  const track = () => segKind === 'space' ? legs[0].space : legs[0].tunnel;
  function jump(i) {
    if (!SITES[i]) return;
    warpTo = i;
    const cur = legs[0];
    if (segKind === 'space' && legs[1] && legs[1].course !== i) {
      // re-plan the next system for the chosen course (it is not visible yet)
      disposeGroup(legs[1].grp); disposeGroup(cur.tunnel.grp); cur.tunnel = null; legs[1] = null;
      cur.nextCourse = i; attachTunnel(cur); legs[1] = newLeg(cur.tunnel.endDir, 1 - cur.slot, i);
    }
  }
  function gotoLabel(lab) {
    for (let k = 0; k < 6; k++) {
      const tr = track();
      const j = tr.LAB.indexOf(lab);
      if (j >= 0) { s = tr.S[j]; snap = true; if (!running && ready) frame(0); return true; }
      s = tr.len; frame(0.001, true);
    }
    return false;
  }

  // ================= camera rig =================
  const pos = new Vector3(), look = new Vector3(), prev = new Vector3(), vel = new Vector3(), fwd = new Vector3(), upv = new Vector3();
  const m4 = new Matrix4(), qT = new Quaternion(), qC = new Quaternion(), qRoll = new Quaternion(), zAxis = new Vector3(0, 0, 1);
  let fov = 60, speed = 120, roll = 0, speedFx = 0, snap = true, Wd = 1, Hd = 1, wide = false;
  let lookYaw = 0, lookPitch = 0, dragging = false, dragX = 0, dragY = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; dragX = e.clientX; dragY = e.clientY; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    lookYaw = MathUtils.clamp(lookYaw + (e.clientX - dragX) * 0.004, -1.0, 1.0); lookPitch = MathUtils.clamp(lookPitch + (e.clientY - dragY) * 0.003, -0.6, 0.6);
    dragX = e.clientX; dragY = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

  // ================= post processing (desktop only) =================
  let composer = null, post = null;
  if (!PHONE) {
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(256, 256), 0.6, 0.5, 0.62));
    post = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uSpeed: { value: 0 }, uCenter: { value: new Vector2(0.5, 0.5) } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uSpeed; uniform vec2 uCenter; varying vec2 vUv;
        void main(){ vec2 d = vUv - uCenter; float kz = uSpeed * 0.07;
          float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 12; i++) { float s = 1.0 - kz * (float(i) + jit) / 12.0;
            acc.r += texture2D(tDiffuse, clamp(uCenter + d * (s - 0.005 * uSpeed), 0.001, 0.999)).r;
            acc.g += texture2D(tDiffuse, clamp(uCenter + d * s, 0.001, 0.999)).g;
            acc.b += texture2D(tDiffuse, clamp(uCenter + d * (s + 0.005 * uSpeed), 0.001, 0.999)).b; }
          vec3 c = acc / 12.0; c *= smoothstep(1.35, 0.35, length((vUv - 0.5) * vec2(1.25, 1.0)));
          c += (jit - 0.5) / 160.0;   // dither: hides banding in dark gradients
          gl_FragColor = vec4(c, 1.0); }`
    });
    composer.addPass(post); composer.addPass(new OutputPass()); composer.addPass(new FXAAPass());
  }
  function resize(w, h) {
    Wd = Math.max(1, Math.round(w)); Hd = Math.max(1, Math.round(h));
    wide = Wd / Hd > 1.15;
    camera.aspect = Wd / Hd;
    if (wide) camera.setViewOffset(Wd, Hd, -Wd * 0.15, 0, Wd, Hd); else camera.setViewOffset(Wd, Hd, 0, -Hd * 0.12, Wd, Hd);
    camera.updateProjectionMatrix();
    renderer.setSize(Wd, Hd, false);
    overlayMat.uniforms.uAspect.value = Wd / Hd; overlayMat.uniforms.uCenter.value.set(wide ? 0.65 : 0.5, wide ? 0.5 : 0.38);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(Wd, Hd); post.uniforms.uCenter.value.set(wide ? 0.65 : 0.5, wide ? 0.5 : 0.38); }
    if (!running && ready) frame(0);
  }

  window.__scene = {
    setMatch(ids) { matchIds = ids && ids.length ? ids : null; SITES.forEach((x, i) => { if (stripBtns[i]) stripBtns[i].classList.toggle('dim', !allowed(i)); }); },
    focus(id) { const i = SITES.findIndex(x => x.id === id); if (i >= 0) jump(i); },
    jump, camera, goto: gotoLabel,
    advance(sec) { for (let k = 0; k < sec * 60; k++) frame(1 / 60, true); frame(0); },
    info() { const tr = track(), q = trackAt(tr, s); return { seg: segKind, lab: tr.LAB[q.lo], course: legs[0].course, planet: legs[0].pt.name, gate: legs[0].gt.name, s: Math.round(s), len: Math.round(tr.len) }; },
    pause() { if (!paused && pauseBtn) pauseBtn.click(); }, play() { if (paused && pauseBtn) pauseBtn.click(); }
  };

  // ================= frame =================
  let t = 0, firstFrame = true, ro = 0, fps = 0, fpsAcc = 0, fpsN = 0, lastChip = '', lastActive = -1, cardOn = false;
  function frame(dt, noRender) {
    t += dt; uTime.value = t; crossT += dt;
    if (pendingNext && crossT > 0.5) pendingNext = !ensureNext(true);
    let tr = track();
    const spdT = trackProp(tr, s, 'spd') * (warpTo >= 0 ? 3 : 1);
    speed += (spdT - speed) * Math.min(1, dt * 1.6); if (snap) speed = spdT;
    if (!REDUCE) s += speed * dt;
    if (s >= tr.len) { s -= tr.len; tr = advanceSegment(); }
    const leg = legs[0];
    trackPoint(tr, s, pos);
    const la = MathUtils.clamp(speed * 0.35, 18, 90);
    trackPoint(tr, s + la, look);
    // look-at blending toward planet / exit gate / gate frame / next gate
    if (tr.kind === 'space') {
      const wP = trackProp(tr, s, 'wP'), wB = trackProp(tr, s, 'wB'), wF = trackProp(tr, s, 'wF'), wG = trackProp(tr, s, 'wG');
      if (wB > 0.001) look.lerp(leg.G0, wB);
      if (wP > 0.001) look.lerp(leg.C, wP);
      if (wG > 0.001) look.lerp(leg.G1, wG);
    }
    // up vector: local vertical near the planet, world up elsewhere; spiralling roll inside the wormhole
    let rollT = 0;
    if (tr.kind === 'space') {
      const rad = trackProp(tr, s, 'rad');
      upv.copy(UP).lerp(v1.subVectors(pos, leg.C).normalize(), rad).normalize();
      // bank into turns
      trackPoint(tr, s + 25, v2); v3.subVectors(v2, look);
      fwd.subVectors(look, pos).normalize();
      const right = v1.crossVectors(fwd, upv).normalize();
      const turn = new Vector3().subVectors(v2, pos).normalize().dot(right);
      rollT = MathUtils.clamp(-turn * 0.9, -0.45, 0.45);
    } else {
      // world up (as outside), with a swaying roll that is zero at both mouths so entry and exit stay continuous
      upv.copy(UP);
      rollT = Math.sin(s * 0.006) * 0.75 * tr.roll * smoothstep01(s, 0, 200) * smoothstep01(tr.len - s, 0, 200);
    }
    m4.lookAt(pos, look, upv); qT.setFromRotationMatrix(m4);
    roll += (rollT - roll) * Math.min(1, dt * 2.5); if (snap) roll = rollT;
    qRoll.setFromAxisAngle(zAxis, roll); qT.multiply(qRoll);
    if (snap) qC.copy(qT); else if (dt) qC.slerp(qT, 1 - Math.exp(-dt * 3.2));
    camera.position.copy(pos); camera.quaternion.copy(qC);
    if (!dragging) { const k = Math.pow(0.1, dt); lookYaw *= k; lookPitch *= k; }
    const shake = REDUCE ? 0 : (tr.kind === 'tunnel' ? 0.006 : 0.0015 + 0.003 * clamp01((speed - 90) / 120));
    camera.rotateY(-lookYaw + (Math.sin(t * 17.3) + Math.sin(t * 9.1)) * shake);
    camera.rotateX(-lookPitch + (Math.sin(t * 13.7 + 1.1) + Math.sin(t * 6.3)) * shake);
    const fovT = (PHONE ? 68 : 58) + clamp01((speed - 60) / 220) * 34 + (warpTo >= 0 ? 12 : 0);
    fov += (fovT - fov) * Math.min(1, dt * 2.5); if (snap) fov = fovT;
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (snap || !dt) vel.set(0, 0, 0); else vel.subVectors(pos, prev).divideScalar(dt);
    if (vel.length() > 2000) vel.set(0, 0, 0); // teleport through a membrane
    prev.copy(pos); camera.getWorldDirection(fwd);
    snap = false;

    // the terrain patch and cloud decks only exist near the surface (from afar they would show as a patch)
    if (tr.kind === 'space' && leg.terrain) { const altNow = pos.distanceTo(leg.C) - leg.R, low = altNow < 210; leg.terrain.visible = low; leg.clouds.forEach(c => { c.visible = low; }); }
    if (leg.spinners) for (const [m, w] of leg.spinners) m.rotateZ(w * dt);
    // environment follows the camera
    sky.position.copy(camera.position);
    sunLight.position.copy(camera.position).addScaledVector(leg.sun, 1000); sunLight.target.position.copy(camera.position);
    sunGlow.position.copy(camera.position).addScaledVector(leg.sun, 15000); sunCore.position.copy(sunGlow.position);
    const inTunnel = tr.kind === 'tunnel';
    sunGlow.visible = sunCore.visible = !inTunnel;
    starPts.uniforms.uCam.value.copy(camera.position); starPts.uniforms.uA.value = inTunnel ? 0 : 1;
    dust.uniforms.uCam.value.copy(camera.position);
    const vlen = vel.length();
    dust.uniforms.uDir.value.copy(vlen > 1 ? v1.copy(vel).normalize() : fwd);
    dust.uniforms.uLen.value = MathUtils.clamp(vlen * 0.06, 0, 120);
    const skyU = sky.material.uniforms; skyU.uA.value.copy(hueShift(leg.col, 0.1, 0.6, 0.33)); skyU.uB.value.copy(hueShift(leg.col, 0.45, 0.6, 0.42));
    // membrane crossing glow: rises as we reach the end of a track and fades after the start of the next
    const toEnd = (tr.len - s) / Math.max(speed, 1), cross = Math.max(clamp01(1 - toEnd / 0.3), clamp01(1 - crossT / 0.45));
    overlayMat.uniforms.uInt.value = REDUCE ? 0 : cross * 0.12;
    // through a black hole: darkness first, then the wormhole fades in
    blackU.value = inTunnel && leg.entry === 'HOLE' ? clamp01(1 - crossT / 0.9) : 0; blackQuad.visible = blackU.value > 0.01;
    overlayQuad.visible = cross > 0.01;
    const oc = inTunnel ? tr : leg.tunnel;
    if (oc) { overlayMat.uniforms.uC1.value.copy(oc.c1); overlayMat.uniforms.uC2.value.copy(oc.c2); }
    if (post) { speedFx += (clamp01((speed - 90) / 260) * 1.2 + cross * 0.6 - speedFx) * Math.min(1, (dt || 1) * 4); post.uniforms.uSpeed.value = REDUCE ? 0 : speedFx; }

    // HUD
    const q = trackAt(tr, s), lab = tr.LAB[q.lo];
    const showCard = tr.kind === 'space' && ['LIMB', 'RING', 'ENTRY', 'LOW', 'ORBIT'].includes(lab);
    if (cardOn !== showCard) { cardOn = showCard; card.classList.toggle('on', showCard); }
    if ((ro += dt) > 0.1 || !dt) {
      ro = 0;
      const ci = inTunnel ? leg.nextCourse : leg.course, site = SITES[ci];
      if (site && card.dataset.ci !== String(leg.k)) {
        card.dataset.ci = String(leg.k); card.style.setProperty('--c', COLORS[leg.course % COLORS.length]);
        const st = SITES[leg.course];
        card.querySelector('.k').textContent = 'DESTINATION · ' + String(leg.course + 1).padStart(2, '0') + ' · ' + leg.pt.name;
        card.querySelector('b').textContent = st.title;
        card.querySelector('em').textContent = (st.chapters.length ? st.chapters.length + ' 页 · ' : '') + '点击查看课程';
        card.onclick = () => pickCourse(leg.course);
      }
      const label = warpTo >= 0 ? '⟫ WARP · 加速前往' : (LABELS[lab] || '');
      const ct = label + ci;
      if (chip && site && ct !== lastChip) {
        lastChip = ct; chip.hidden = false; chip.style.setProperty('--c', COLORS[ci % COLORS.length]);
        chip.innerHTML = '<span class="k"></span><b></b>';
        chip.querySelector('.k').textContent = label;
        chip.querySelector('b').textContent = (inTunnel || ['VORTEX', 'HOLE'].includes(lab) ? '下一站 ' : '') + String(ci + 1).padStart(2, '0') + '  ' + site.title;
        chip.onclick = () => pickCourse(ci);
      }
      if (lastActive !== leg.course) { if (stripBtns[lastActive]) stripBtns[lastActive].classList.remove('on'); if (stripBtns[leg.course]) stripBtns[leg.course].classList.add('on'); lastActive = leg.course; }
      if (readout) readout.textContent = 'SPD ' + String(Math.round(speed * 10)).padStart(4, '0') + ' km/s  ALT ' + (tr.kind === 'space' ? String(Math.max(0, Math.round(pos.distanceTo(leg.C) - leg.R))).padStart(4, '0') : '----') + '  FPS ' + fps;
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
      if (frames === 90 && slowSum / 80 > 30) { if (composer) { composer = null; post = null; } dpr = 1; renderer.setPixelRatio(1); renderer.setSize(Wd, Hd, false); }
    }
    frame(dt);
  }
  function play() { if (running || REDUCE || paused || !ready) return; running = true; timer.reset(); last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  if (REDUCE) { const j = Math.max(...['LIMB', 'RING', 'LOW', 'ORBIT'].map(l => legs[0].space.LAB.indexOf(l))); s = j >= 0 ? legs[0].space.S[j] : 0; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? play() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { visible && !document.hidden ? play() : stop(); });
  new ResizeObserver(es => { const c = es[0].contentRect; resize(c.width, c.height); }).observe(hero);
  // compile every shader up front (for the composer's half-float target when post-processing is on);
  // a throwaway group holds one object per material kind so later legs never compile anything mid-flight
  overlayQuad.visible = true;
  const warmGrp = new Group(); scene.add(warmGrp);
  {
    const tg = new BufferGeometry(); tg.setAttribute('position', new BufferAttribute(new Float32Array(9), 3)); tg.setAttribute('aEdge', new BufferAttribute(new Float32Array(3), 1));
    tg.setAttribute('aPh', new BufferAttribute(new Float32Array(3), 1)); tg.setAttribute('color', new BufferAttribute(new Float32Array(9), 3));
    const box = new BoxGeometry(1, 1, 1), sph = new SphereGeometry(1, 8, 6);
    [planetBase, atmoBase, ringBase, membraneBase, hullBase, diskBase, wallBase, funnelBase, swirlBase].forEach(m => warmGrp.add(new Mesh(box, m)));
    warmGrp.add(new Points(tg, inflowBase)); warmGrp.add(new Sprite(new SpriteMaterial({ map: GLOW, transparent: true, blending: AdditiveBlending, depthWrite: false })));
    [terrainBase, cloudBase].forEach(m => warmGrp.add(new Mesh(tg, m)));
    warmGrp.add(new Points(tg, lightBase)); warmGrp.add(new LineSegments(tg, streakMat));
    const r1 = new InstancedMesh(new IcosahedronGeometry(1, 0), rockMat, 1); r1.setMatrixAt(0, new Matrix4()); r1.setColorAt(0, new Color()); warmGrp.add(r1);
    const b1 = new InstancedMesh(box, blockMat, 1); b1.setMatrixAt(0, new Matrix4()); warmGrp.add(b1);
    warmGrp.add(new Mesh(sph, new MeshBasicMaterial({ color: 0x000000, side: DoubleSide })));
    warmGrp.add(new Mesh(sph, new MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: AdditiveBlending, depthWrite: false })));
    warmGrp.add(new Sprite(new SpriteMaterial({ map: RING, transparent: true, blending: AdditiveBlending, depthWrite: false })));
    warmGrp.position.copy(camera.position).add(new Vector3(0, 0, -50));
    warmGrp.traverse(o => { o.frustumCulled = false; });
  }
  const begin = () => { scene.remove(warmGrp); ready = true; frame(0); if (visible && !document.hidden) play(); };
  if (composer) renderer.setRenderTarget(composer.renderTarget1);
  const compiles = [renderer.compileAsync ? renderer.compileAsync(scene, camera) : Promise.resolve()];
  if (composer) renderer.setRenderTarget(null);
  if (composer && renderer.compileAsync) {
    const warm = new Scene(), quad = new PlaneGeometry(2, 2), seen = new Set();
    const addMat = m => { if (m && m.isMaterial && !seen.has(m)) { seen.add(m); const q = new Mesh(quad, m); q.frustumCulled = false; warm.add(q); } };
    composer.passes.forEach(ps => Object.values(ps).forEach(v => { if (Array.isArray(v)) v.forEach(addMat); else addMat(v); if (v && v.material) addMat(v.material); }));
    compiles.push(renderer.compileAsync(warm, camera));
  }
  Promise.all(compiles).then(begin, begin);
}

const go = () => { try { start(); } catch (e) { console.warn('3D scene disabled: ' + (e && (e.stack || e.message) || e)); } };
if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 600 }); else setTimeout(go, 60);
