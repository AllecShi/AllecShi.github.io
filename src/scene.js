// 首页 3D 场景：一镜到底的星际旅程，按固定航线依次飞过每门课程的星系。
// 每个星系由 SCRIPTS 里的脚本决定：跃出超空间后减速 → 行星段（星环 / 低空掠地 / 掠过边缘 / 绕飞）与附加段（小行星带 / 卫星 / 星云 / 空间站）
// → 加速离开：冲进漩涡（体积光线步进的漩涡漏斗）、直线跃迁或穿过黑洞 → 超空间（屏幕空间隧道，完全遮住画面时才切换到下一个星系）。
// 新课程自动接在航线末尾，循环套用 SCRIPTS（颜色和随机种子各不相同）。要加花样：在 BEATS 里加段落函数，再写进 SCRIPTS。
// 构建：npm run build → assets/scene.js（IIFE，本地 file:// 也能运行）。
// 与页面的接口：读取 window.SITES / window.SITE_COLORS；派发 window 事件 'scene:pick' {detail:{id}}；
// window.__scene = { setMatch(ids|null), focus(id), jump(i), goto(label), advance(sec), info(), camera, pause(), play() }
// 注意：不要给 EffectComposer 用 samples>0 的渲染目标，真机 D3D11 显卡上会整屏空白（2026-12-02）。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, PlaneGeometry, RingGeometry, TorusGeometry,
  CircleGeometry, BoxGeometry, IcosahedronGeometry, TubeGeometry, CatmullRomCurve3, LineSegments, ShaderMaterial,
  BufferGeometry, BufferAttribute, Points, Color, Vector3, Vector2, Matrix4, Quaternion, Euler, Object3D,
  AdditiveBlending, Sprite, SpriteMaterial, CanvasTexture, Timer, WebGLRenderTarget, HalfFloatType,
  BackSide, DoubleSide, MathUtils, MeshBasicMaterial, MeshLambertMaterial, InstancedMesh, DirectionalLight, AmbientLight, Line, LineBasicMaterial
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

const SITES = window.SITES || [];
const COLORS = window.SITE_COLORS || ['#38e8ff'];
const hero = document.querySelector('.hero');
const canvas = document.getElementById('gl');
const overlay = document.getElementById('labels');
const readout = document.getElementById('readout');
const chip = document.getElementById('chip');
const strip = document.getElementById('stations');
const pauseBtn = document.getElementById('pause');
const mapBtn = document.getElementById('mapBtn');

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
const LABELS = {
  MAP: '◎ STAR MAP · 星图', EMERGE: '◂ ARRIVAL · 跃出超空间', JUMP: '⟫ JUMP · 加速跃迁', WARP: '⟫ HYPERSPACE · 超空间航行', LIMB: '◐ PLANET · 掠过行星边缘', ORBIT: '◑ ORBIT · 绕行星飞行', ASTEROIDS: '◆ ASTEROIDS · 穿越小行星带', MOON: '● MOON · 卫星弹弓', NEBULA: '☁ NEBULA · 穿越星云', STATION: '▤ STATION · 穿越空间站', VORTEX: '◎ VORTEX · 冲向漩涡',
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
    vec3 col = surf * (0.045 + 0.85 * day) + night * (1.0 - day);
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
        float fw = pow(max(dot(-normalize(vV), uSun), 0.0), 8.0);
        gl_FragColor = vec4(uC * f * (0.08 + 0.8 * s) + mix(uC, vec3(1.0), 0.4) * f * fw * 1.6, 1.0); ${TAIL} }`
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
  // ---- vortex: a raymarched whirlpool funnel inside a proxy sphere (no mesh surface, so no rings, seams or triangles) ----
  // local frame: unit sphere, +z = flight direction; wide whirlpool mouth at z = -0.5, narrow throat at z = +0.35
  const VOL_GEO = new SphereGeometry(1, 40, 24);
  const volBase = new ShaderMaterial({
    defines: Object.assign({ STEPS: PHONE ? 22 : 40 }, OCT), uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() }, uTwist: { value: 1 }, uCamL: { value: new Vector3() }, uGain: { value: 1 } },
    transparent: true, depthWrite: false, blending: AdditiveBlending, side: BackSide,
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform float uTwist; uniform vec3 uCamL; uniform float uGain; varying vec3 vP; ${NOISE}
      // emission (rgb) and density (a) at p; noise is sampled in swirl coordinates so the gas winds into the throat
      vec4 field(vec3 p){
        float r = length(p.xy), z = p.z;
        float x = clamp((z + 0.6) / 0.95, 0.0, 1.0);
        float Rf = 0.06 + 0.8 * pow(1.0 - x, 1.8), w = 0.02 + 0.1 * (1.0 - x);
        float sw = atan(p.y, p.x) - uTwist * (1.8 * log(r + 0.04) + uTime * 0.6);
        vec3 sp = vec3(cos(sw) * (r * 3.0 + 0.4), sin(sw) * (r * 3.0 + 0.4), z * 2.5 - uTime * 0.25);
        float n = fbm(sp * 1.6);
        float shell = exp(-pow((r - Rf + (n - 0.5) * 0.14) / w, 2.0)) * smoothstep(-0.9, -0.5, z) * smoothstep(0.62, 0.42, z);
        float disc = exp(-pow((z + 0.5 + (n - 0.5) * 0.1) / 0.06, 2.0)) * smoothstep(0.18, 0.55, r);
        float lanes = smoothstep(0.2, 0.95, 0.5 + 0.5 * sin(3.0 * sw + n * 5.0)) * smoothstep(0.3, 0.72, n);
        float dens = (shell + disc * 0.7) * lanes * smoothstep(1.0, 0.75, length(p));
        float core = exp(-(r * r) / 0.002) * smoothstep(0.1, 0.4, z) * smoothstep(0.75, 0.45, z);
        vec3 c = mix(uC1, uC2, clamp(x + (n - 0.5) * 0.6, 0.0, 1.0)) * (0.35 + 1.3 * n) + mix(uC2, vec3(1.0), 0.5) * x * x * 0.8;
        return vec4(c * dens + mix(uC2, vec3(1.0), 0.6) * core * 0.5, dens);
      }
      void main(){
        vec3 ro = uCamL, rd = normalize(vP - ro);
        float b = dot(ro, rd), c = dot(ro, ro) - 1.0, h = b * b - c;
        if (h <= 0.0) discard;
        h = sqrt(h); float t0 = max(-b - h, 0.0), t1 = -b + h;
        if (t1 <= t0) discard;
        float dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        // emission with absorption: dark lanes, depth, and no blow-out when looking along the funnel wall
        vec3 acc = vec3(0.0); float T = 1.0;
        for (int i = 0; i < STEPS; i++) { vec4 f = field(ro + rd * t); acc += T * f.rgb * dt; T *= exp(-f.a * dt * 18.0); t += dt; }
        gl_FragColor = vec4(acc * uGain, 1.0); ${TAIL} }`
  });
  const nebBase = new ShaderMaterial({
    defines: Object.assign({ STEPS: PHONE ? 18 : 32 }, OCT), uniforms: { uTime, uC1: { value: new Color() }, uC2: { value: new Color() }, uCamL: { value: new Vector3() }, uGain: { value: 1 }, uSeed: { value: 0 } },
    transparent: true, premultipliedAlpha: true, depthWrite: false, side: BackSide,
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; uniform vec3 uCamL; uniform float uGain; uniform float uSeed; varying vec3 vP; ${NOISE}
      vec4 field(vec3 p){
        vec3 q = p * 2.2 + uSeed;
        float n = fbm(q + fbm(q * 0.7 + 3.0) * 1.2 + vec3(0.0, 0.0, uTime * 0.03));
        float dens = smoothstep(0.42, 0.8, n) * smoothstep(1.0, 0.55, length(p)) * smoothstep(0.06, 0.3, length(p.xy));
        float hi = smoothstep(0.5, 0.85, n);
        vec3 c = mix(uC1, uC2, smoothstep(0.4, 0.8, n + p.z * 0.25)) * (0.2 + 2.2 * hi * hi) + vec3(1.0, 0.95, 0.9) * pow(hi, 6.0) * 0.6;
        return vec4(c * dens, dens);
      }
      void main(){
        vec3 ro = uCamL, rd = normalize(vP - ro);
        float b = dot(ro, rd), c = dot(ro, ro) - 1.0, h = b * b - c;
        if (h <= 0.0) discard;
        h = sqrt(h); float t0 = max(-b - h, 0.0), t1 = -b + h;
        if (t1 <= t0) discard;
        float dt = (t1 - t0) / float(STEPS), t = t0 + dt * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        vec3 acc = vec3(0.0); float T = 1.0;
        for (int i = 0; i < STEPS; i++) { vec4 f = field(ro + rd * t); acc += T * f.rgb * dt * uGain; T *= exp(-f.a * dt * 3.5); t += dt; }
        gl_FragColor = vec4(acc, 1.0); ${TAIL}
        gl_FragColor.a = 1.0 - T; }`
  });
  // sparks riding the funnel wall from the mouth into the throat (same profile as the volume above, unit coordinates)
  const inflowBase = new ShaderMaterial({
    uniforms: { uTime, uC: { value: new Color() }, uTwist: { value: 1 }, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aPh; uniform float uTime; uniform float uTwist; uniform float uPR; varying float vA;
      void main(){ float k = fract(uTime * 0.09 + aPh);
        float x = pow(k, 1.6), z = mix(-0.55, 0.38, x);
        float r = (0.06 + 0.8 * pow(1.0 - x, 1.8)) * position.y;
        float ang = position.x + uTwist * k * 9.0;
        vec4 mv = modelViewMatrix * vec4(cos(ang) * r, sin(ang) * r, z, 1.0); gl_Position = projectionMatrix * mv;
        vA = smoothstep(0.0, 0.15, k) * smoothstep(1.0, 0.8, k); gl_PointSize = uPR * clamp(600.0 / -mv.z, 1.2, 5.0); }`,
    fragmentShader: `uniform vec3 uC; varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4((uC * 0.7 + 0.35) * smoothstep(0.5, 0.0, d) * vA, 1.0); }`
  });
  // rocks: a few lumpy variants (smooth-shaded, displaced spheres with a flattened face or two)
  const rockMat = new MeshLambertMaterial({ color: 0xffffff, emissive: 0x05070c });
  const ROCK_GEOS = [0, 1, 2].map(v => {
    let g = new IcosahedronGeometry(1, 2); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g);
    const p = g.attributes.position, sv = v * 17.3 + 2.1;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const f = 1 + 0.3 * Math.sin(x * 3.1 + sv) * Math.sin(y * 2.7 + sv * 1.3) * Math.sin(z * 3.7 + sv * 0.7) + 0.12 * Math.sin((x + y * 1.7 - z) * 5.3 + sv)
        + 0.05 * Math.sin(x * 11.0 + sv) * Math.sin(y * 9.0 - z * 7.0) - 0.18 * Math.max(0, Math.sin(x * 2.0 - y * 1.3 + z * 1.7 + sv * 2.0)) ** 6;
      p.setXYZ(i, x * f * (v === 1 ? 1.35 : 1), y * f * (v === 2 ? 0.7 : 1), z * f);
    }
    g.computeVertexNormals(); return g;
  });
  const cloneMat = (m, map) => { const c = m.clone(); for (const k in c.uniforms) if (k === 'uTime') c.uniforms[k] = uTime; if (map) for (const k in map) { const v = c.uniforms[k].value; if (v && v.copy) v.copy(map[k]); else c.uniforms[k].value = map[k]; } return c; };

  // ================= hyperspace: a screen-space tunnel drawn over the scene =================
  // uK 0..1: stars stretch into streaks first, then the walls close in until the view is fully covered (uK = 1).
  // The camera moves from one star system to the next only while it is fully covered, so the hand-over is never seen.
  // The tunnel is analytic (a unit cylinder along the view axis), so there is no mesh: no rings, seams or triangles.
  const warpU = { uTime, uK: { value: 0 }, uTravel: { value: 0 }, uTwist: { value: 1 }, uRoll: { value: 0 }, uAspect: { value: 1 }, uTan: { value: 0.6 },
    uC1: { value: new Color() }, uC2: { value: new Color() }, uCenter: { value: new Vector2(0.5, 0.5) }, uBend: { value: new Vector2() } };
  const warpMat = new ShaderMaterial({
    defines: Object.assign({ LAYERS: PHONE ? 1 : 2 }, OCT), uniforms: warpU, transparent: true, premultipliedAlpha: true, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform float uTime; uniform float uK; uniform float uTravel; uniform float uTwist; uniform float uRoll; uniform float uAspect; uniform float uTan;
      uniform vec3 uC1; uniform vec3 uC2; uniform vec2 uCenter; uniform vec2 uBend; varying vec2 vUv; ${NOISE}
      void main(){
        vec2 p = (vUv - uCenter) * vec2(uAspect, 1.0) * 2.0 * uTan;
        p -= uBend / (1.0 + length(p) * 5.0);
        float r = max(length(p), 1e-3), z = 1.0 / r;
        float a = atan(p.y, p.x) + uRoll;
        float aW = smoothstep(0.45, 0.95, uK);
        // walls: twisting energy and thin filaments, fading into light toward the far end
        float tw = a + uTwist * (z * 0.09 - uTime * 0.3);
        vec3 q = vec3(cos(tw) * 1.4, sin(tw) * 1.4, z * 0.2 - uTravel * 0.2);
        float n = fbm(q + fbm(q * 1.6 + 4.0) * 0.9);
        float fil = 1.0 - smoothstep(0.0, 0.03, abs(n - 0.52));
        float fog = 1.0 - exp(-z * 0.07);
        vec3 wall = vec3(0.01, 0.012, 0.03) + mix(uC1, uC2, smoothstep(0.3, 0.75, n)) * smoothstep(0.3, 0.8, n) * 0.85 + mix(uC2, vec3(1.0), 0.4) * fil * 0.6;
        float band = smoothstep(0.55, 1.0, 0.5 + 0.5 * sin(tw * 4.0 + z * 0.15 - uTravel * 0.5 + n * 3.0));
        wall += mix(uC1, uC2, 0.5) * band * 0.3;
        wall *= 0.55 + 0.45 * smoothstep(0.8, 3.0, z);
        wall = min(mix(wall, mix(uC2, vec3(1.0), 0.45) * 0.22, fog * 0.8), vec3(0.85));
        // streaks: dashes rushing past along the wall (stars stretching into hyperspace)
        vec3 st = vec3(0.0);
        float len = mix(0.03, 0.75, smoothstep(0.0, 0.7, uK));
        for (int L = 0; L < LAYERS; L++) {
          float fl = float(L), NA = 64.0 + fl * 70.0;
          float A = fract(a / 6.2831853 + fl * 0.37) * NA, ci = floor(A), fa = fract(A) - 0.5;
          float hc = h1(ci * 1.37 + fl * 17.0);
          float zz = z * (0.3 + 0.25 * hc) - uTravel * (0.6 + 0.5 * hc) + hc * 31.0;
          float cell = floor(zz), fz = fract(zz), hd = h1(cell * 7.31 + ci * 3.17 + fl * 5.0);
          float dash = step(0.62, hd) * smoothstep(0.0, 0.015, fz) * (1.0 - smoothstep(0.0, len, fz)) * smoothstep(0.16, 0.02, abs(fa + (hd - 0.5) * 0.5));
          st += mix(vec3(0.85, 0.93, 1.0), mix(uC1, uC2, hc), 0.45 * fract(hd * 13.7)) * dash * (0.5 + fract(hd * 7.1));
        }
        st *= smoothstep(70.0, 10.0, z) * smoothstep(0.0, 0.2, uK) * (1.0 - 0.45 * aW);
        float core = exp(-r * 9.0) * uK * 0.45;
        vec3 col = wall * aW + st + mix(uC2, vec3(1.0), 0.6) * core * (0.25 + 0.6 * aW);
        gl_FragColor = vec4(col, aW); }`
  });
  const warpQuad = new Mesh(new PlaneGeometry(2, 2), warpMat);
  warpQuad.frustumCulled = false; warpQuad.renderOrder = 999; warpQuad.visible = false; camera.add(warpQuad);
  const blackU = { value: 0 };
  const blackQuad = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: { uO: blackU }, transparent: true, depthTest: false, depthWrite: false,
    vertexShader: `void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }`, fragmentShader: `uniform float uO; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, uO); }` }));
  blackQuad.frustumCulled = false; blackQuad.renderOrder = 1000; blackQuad.visible = false; camera.add(blackQuad);
  // lens flare: anamorphic streak, glare and ghosts along the line through the sun and the centre of the view
  const flareU = { uSun: { value: new Vector2() }, uAspect: { value: 1 }, uI: { value: 0 }, uCenter: { value: new Vector2(0.5, 0.5) }, uTint: { value: new Color('#ffe2b8') } };
  const flareQuad = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: flareU, transparent: true, depthTest: false, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform vec2 uSun; uniform float uAspect; uniform float uI; uniform vec2 uCenter; uniform vec3 uTint; varying vec2 vUv;
      void main(){ vec2 asp = vec2(uAspect, 1.0); vec2 p = (vUv - uCenter) * asp, s = (uSun - uCenter) * asp, d = p - s;
        vec3 col = vec3(0.55, 0.75, 1.0) * exp(-abs(d.y) * 120.0) * exp(-abs(d.x) * 1.8) * 0.5 + uTint * exp(-length(d) * 7.0) * 0.35;
        for (int i = 0; i < 6; i++) { float f = float(i);
          float k = -0.25 - f * 0.32 + (f > 3.5 ? 1.4 : 0.0);
          float r = 0.025 + 0.045 * fract(f * 0.618 + 0.3), dd = length(p - s * k);
          float disc = (1.0 - smoothstep(r * 0.8, r, dd)) * 0.25 + (1.0 - smoothstep(0.0, r * 0.08, abs(dd - r * 0.9))) * 0.6;
          col += mix(vec3(0.4, 0.8, 1.0), vec3(1.0, 0.55, 0.3), fract(f * 0.37)) * disc * 0.09; }
        gl_FragColor = vec4(col * uI, 1.0); }`
  }));
  flareQuad.frustumCulled = false; flareQuad.renderOrder = 998; flareQuad.visible = false; camera.add(flareQuad);

  // ================= course order: a fixed route through every course in turn (filtered by the search box) =================
  let lastCourse = -1, matchIds = null;
  const allowed = i => !matchIds || (SITES[i] && matchIds.indexOf(SITES[i].id) >= 0);
  function nextCourse() {
    const n = Math.max(1, SITES.length);
    for (let k = 1; k <= n; k++) { const i = (lastCourse + k + n) % n; if (allowed(i)) return (lastCourse = i); }
    return (lastCourse = (lastCourse + 1 + n) % n);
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

  // ================= vortex: the camera dives through the whirlpool's mouth into its throat =================
  const RV = 300;
  function buildVortex(leg, center, axis, c1, c2, twist) {
    const g = new Group(); g.position.copy(center); g.lookAt(v1.copy(center).add(axis)); g.scale.setScalar(RV); leg.grp.add(g);
    const vol = new Mesh(VOL_GEO, cloneMat(volBase, { uC1: c1, uC2: c2, uTwist: twist, uGain: 7 }));
    g.add(vol);
    const n = PHONE ? 500 : 1400, p = new Float32Array(n * 3), ph = new Float32Array(n);
    for (let i = 0; i < n; i++) { p.set([range(0, TAU), range(0.85, 1.2), 0], i * 3); ph[i] = rnd(); }
    const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(p, 3)); pg.setAttribute('aPh', new BufferAttribute(ph, 1));
    const pts = new Points(pg, cloneMat(inflowBase, { uC: c2, uTwist: twist })); pts.frustumCulled = false; g.add(pts);
    g.updateMatrixWorld(true);
    leg.vols.push(vol);
    return g;
  }

  // ================= the curated route: every course has its own scripted star system =================
  // SCRIPTS[i % SCRIPTS.length] belongs to course i (new courses reuse the list with their own colours and seed).
  // pt: planet template; beats: pieces from BEATS in order (each appends forward-only waypoints); entry: how we leave the system
  //   VORTEX (dive through a whirlpool, style DIRECT / CURVE / SPIRAL), HYPER (straight run to lightspeed), HOLE (black hole).
  // Pacing alternates: out of hyperspace fast, brake into a slow showcase, then accelerate hard into the next jump.
  const SCRIPTS = [
    { pt: 0, beats: ['RING', 'ASTEROIDS'], entry: 'VORTEX', style: 'SPIRAL' },
    { pt: 3, beats: ['SKIM'], entry: 'HYPER' },
    { pt: 2, beats: ['STATION', 'ORBIT'], entry: 'HOLE' },
    { pt: 1, beats: ['LIMB', 'MOON'], entry: 'VORTEX', style: 'CURVE' },
    { pt: 0, beats: ['NEBULA', 'LIMB'], entry: 'HYPER' },
    { pt: 3, beats: ['MOON', 'RING'], entry: 'VORTEX', style: 'DIRECT' }
  ];
  const frameOf = d => { const side = new Vector3().crossVectors(d, UP); if (side.lengthSq() < 1e-4) side.set(1, 0, 0); side.normalize(); return { side, u: new Vector3().crossVectors(side, d).normalize() }; };

  let legSeq = 0;
  function buildLeg(n0, origin, course) {
    const k = legSeq++;
    seed = (Math.imul(course + 1, 2654435761) ^ 0x5bd1e995) >>> 0; rnd(); rnd();
    const sc = SCRIPTS[course % SCRIPTS.length];
    const grp = new Group(); scene.add(grp);
    const pt = PLANETS[sc.pt], col = cols[course] || cols[0];
    const c1 = hueShift(col, 0, 0.75, 0.55), c2 = hueShift(col, range(0.06, 0.14), 0.6, 0.35), c3 = hueShift(col, range(-0.5, -0.35), 0.5, 0.7);
    const sun = new Vector3(range(-1, 1), range(0.1, 0.7), range(-1, 1)).normalize();
    const route = [], props = [];
    const cur = { p: origin.clone(), d: n0.clone() };
    const add = (p, pr) => { route.push(p.clone()); props.push(pr); };
    const step = (along, sideOff, upOff, pr) => { const f = frameOf(cur.d); add(cur.p.clone().addScaledVector(cur.d, along).addScaledVector(f.side, sideOff).addScaledVector(f.u, upOff), pr); };
    const moveTo = () => { const a = route[route.length - 1], b = route[route.length - 2]; cur.d.subVectors(a, b).normalize(); cur.d.y = MathUtils.clamp(cur.d.y, -0.45, 0.45); cur.d.normalize(); cur.p.copy(a); };
    const leg = { k, grp, course, pt, col, sun, c1, c2, entry: sc.entry, twist: rnd() < 0.5 ? 1 : -1, vols: [],
      vc1: hueShift(col, 0.5, 0.85, 0.42), vc2: hueShift(col, 0.12, 0.85, 0.52) };

    // --- arrival: out of hyperspace at speed, braking into a slow drift ---
    add(origin, { spd: 420, lab: 'EMERGE' });
    step(380, 0, 0, { spd: 190, lab: 'EMERGE' });
    step(760, range(-50, 50), range(-20, 30), { spd: 95, lab: 'EMERGE' });
    moveTo();

    for (const b of sc.beats) BEATS[b](leg, cur, step, add, moveTo, { pt, col, c1, c2, c3, sun, route });

    // --- departure ---
    const en = sc.entry, f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1;
    if (en === 'VORTEX') {
      const mouth = cur.p.clone().addScaledVector(cur.d, range(950, 1100)).addScaledVector(f.side, sg * range(80, 260)).addScaledVector(f.u, range(-120, 120));
      const n1 = new Vector3().subVectors(mouth, cur.p.clone().addScaledVector(cur.d, 250)).normalize();
      const f1 = frameOf(n1), style = sc.style || 'DIRECT';
      buildVortex(leg, mouth.clone().addScaledVector(n1, 0.5 * RV), n1, leg.vc1, leg.vc2, leg.twist);
      if (style === 'CURVE') {
        add(mouth.clone().addScaledVector(n1, -660).addScaledVector(f1.side, sg * 260), { spd: 120, wG: 0.35, lab: 'VORTEX' });
        add(mouth.clone().addScaledVector(n1, -330).addScaledVector(f1.side, sg * 80), { spd: 150, wG: 0.3, lab: 'VORTEX' });
      } else if (style === 'SPIRAL') {
        for (let i = 0; i < 4; i++) { const a = i * 1.4 * sg; add(mouth.clone().addScaledVector(n1, -660 + i * 130).addScaledVector(f1.side, Math.cos(a) * 150 * (1 - i / 4)).addScaledVector(f1.u, Math.sin(a) * 150 * (1 - i / 4)), { spd: 115 + i * 15, wG: 0.3, lab: 'VORTEX' }); }
      } else add(mouth.clone().addScaledVector(n1, -480), { spd: 125, wG: 0.25, lab: 'VORTEX' });
      add(mouth.clone().addScaledVector(n1, -120), { spd: 230, lab: 'VORTEX' });
      add(mouth.clone().addScaledVector(n1, 110), { spd: 330, lab: 'VORTEX' });
      add(mouth.clone().addScaledVector(n1, 0.85 * RV), { spd: 430, lab: 'VORTEX' });
      leg.G1 = mouth; leg.endDir = n1.clone();
    } else if (en === 'HYPER') {
      step(320, 0, 0, { spd: 110, wP: 0.3, rad: 0.4, lab: 'JUMP' });
      step(760, 0, 0, { spd: 230, wP: 0.15, lab: 'JUMP' });
      step(1350, 0, 0, { spd: 560, lab: 'JUMP' });
      step(1900, 0, 0, { spd: 720, lab: 'JUMP' });
      leg.G1 = route[route.length - 1].clone(); leg.endDir = cur.d.clone();
    } else {
      const rh = range(48, 60);
      const G1 = cur.p.clone().addScaledVector(cur.d, range(1100, 1300)).addScaledVector(f.side, sg * range(100, 260));
      const gObj = new Group(); gObj.position.copy(G1); grp.add(gObj);
      gObj.add(new Mesh(new SphereGeometry(rh, 64, 48), new MeshBasicMaterial({ color: 0x000000, side: DoubleSide })));
      const dn = rotAround(f.u, cur.d, range(-0.5, 0.5)).normalize();
      const disk = new Mesh(new RingGeometry(rh * 1.5, rh * 7, 256, 8), cloneMat(diskBase, {}));
      disk.quaternion.setFromUnitVectors(new Vector3(0, 0, 1), dn); gObj.add(disk);
      [[3.0, '#ffd9a0', 0.5], [5.2, '#ff9a50', 0.2]].forEach(([sc2, c, o]) => { const sp = new Sprite(new SpriteMaterial({ map: RING, color: c, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: o })); sp.scale.setScalar(rh * sc2); gObj.add(sp); });
      const inD = new Vector3().subVectors(cur.p, G1); inD.addScaledVector(dn, -inD.dot(dn)).normalize();
      const sgd = Math.sign(new Vector3().subVectors(cur.p, G1).dot(dn)) || 1;
      const tang = new Vector3().crossVectors(dn, inD).normalize().multiplyScalar(sg);
      add(G1.clone().addScaledVector(inD, rh * 10).addScaledVector(dn, sgd * rh * 1.8), { spd: 130, wG: 0.4, lab: 'HOLE' });
      add(G1.clone().addScaledVector(inD, rh * 6).addScaledVector(tang, rh * 2.2).addScaledVector(dn, sgd * 8), { spd: 105, wG: 0.25, lab: 'HOLE' });
      add(G1.clone().addScaledVector(inD, rh * 3.2).addScaledVector(tang, rh * 1.6).addScaledVector(dn, sgd * 4), { spd: 150, wG: 0.4, lab: 'HOLE' });
      add(G1.clone().addScaledVector(inD, rh * 1.1).addScaledVector(dn, sgd * 2), { spd: 230, lab: 'HOLE' });
      add(G1.clone(), { spd: 260, lab: 'HOLE' });
      leg.G1 = G1; leg.endDir = new Vector3().subVectors(route[route.length - 1], route[route.length - 2]).normalize();
    }
    const endDir = leg.endDir;
    route.push(route[route.length - 1].clone().addScaledVector(endDir, 30)); props.push(props[props.length - 1]);
    leg.space = makeTrack(route, props, { kind: 'space' });
    leg.space.len -= 30 * 0.98;
    if (!leg.C) leg.C = cur.p.clone().addScaledVector(cur.d, 1e5); // no planet nearby (shouldn't happen)
    leg.label = SITES[course] ? SITES[course].title : '';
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
  // placer(out) sets a position and may return a size factor
  function addRocks(grp, n, placer, tint) {
    const per = Math.ceil(n / ROCK_GEOS.length), o3 = new Object3D(), rc = new Color();
    ROCK_GEOS.forEach(geo => {
      const rocks = new InstancedMesh(geo, rockMat, per);
      for (let i = 0; i < per; i++) {
        const sz = placer(o3.position) ?? 1;
        o3.rotation.set(range(0, TAU), range(0, TAU), range(0, TAU));
        const sc = (0.3 + Math.pow(rnd(), 4) * 5) * sz; o3.scale.set(sc, sc * range(0.6, 1.2), sc * range(0.6, 1.2)); o3.updateMatrix();
        rocks.setMatrixAt(i, o3.matrix); rocks.setColorAt(i, rc.copy(tint).multiplyScalar(range(0.45, 1.0)));
      }
      rocks.frustumCulled = false; grp.add(rocks);
    });
  }
  // roughly normal(0, 1), bounded at about ±3.5: soft edges without far outliers
  const gauss = () => (rnd() + rnd() + rnd() + rnd() - 2) * 1.732;
  // keep generated objects out of a corridor around the route segment a→b
  const clearOf = (pnt, pts, r) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i], ab = v2.subVectors(b, a), t = clamp01(v3.subVectors(pnt, a).dot(ab) / ab.lengthSq()); if (v3.copy(a).addScaledVector(ab, t).distanceTo(pnt) < r) return false; } return true; };

  const BEATS = {
    // pass the planet's limb close enough that it fills half the screen
    LIMB(leg, cur, step, add, moveTo, o) {
      const R = range(250, 330), f = frameOf(cur.d), sg = rnd() < 0.5 ? 1 : -1;
      const C = cur.p.clone().addScaledVector(cur.d, 950).addScaledVector(f.side, sg * (R + range(55, 90))).addScaledVector(f.u, range(-0.25, 0.25) * R);
      o.sun.copy(cur.d).addScaledVector(f.side, sg * 0.42).addScaledVector(f.u, range(0.02, 0.12)).normalize();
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
      // ring debris in polar coordinates around the planet, gaussian across and along the ring: no straight edges
      const ex = new Vector3().subVectors(Q, C); ex.addScaledVector(ringN, -ex.dot(ringN)).normalize();
      const ey = new Vector3().crossVectors(ringN, ex).normalize(), rpts = o.route.slice(-6);
      addRocks(leg.grp, PHONE ? 1000 : 2800, out => {
        for (let tries = 0; tries < 6; tries++) {
          const rr = R * (1.95 + gauss() * 0.2), an = gauss() * 0.3;
          out.copy(C).addScaledVector(ex, Math.cos(an) * rr).addScaledVector(ey, Math.sin(an) * rr).addScaledVector(ringN, gauss() * (rnd() < 0.8 ? 2.5 : 8));
          if (clearOf(out, rpts, 6)) break;
        }
        return 0.6 + 0.6 * Math.exp(-Math.abs(gauss()));
      }, hueShift(o.col, 0.05, 0.25, 0.36));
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
    // slalom through an asteroid field made of clumps with soft edges, stragglers and a few big boulders
    ASTEROIDS(leg, cur, step, add, moveTo, o) {
      const sgn = rnd() < 0.5 ? 1 : -1;
      [[250, 0, 0], [480, 45 * sgn, 12], [700, -40 * sgn, -10], [920, 35 * sgn, 8], [1140, 0, 0]].forEach(([a, s, u], i) => { step(a, s, u, { spd: i ? 105 : 125, lab: 'ASTEROIDS' }); });
      const base = cur.p.clone(), d = cur.d.clone(), f = frameOf(d), pts = o.route.slice(-6);
      const clumps = [];
      for (let i = 0; i < 34; i++) clumps.push([base.clone().addScaledVector(d, range(80, 1350)).addScaledVector(f.side, gauss() * 110).addScaledVector(f.u, gauss() * 70), range(20, 70)]);
      const lateral = p => { v3.subVectors(p, base); return v3.addScaledVector(d, -v3.dot(d)).length(); };
      const tint = hueShift(o.col, 0.1, 0.15, 0.36);
      addRocks(leg.grp, PHONE ? 900 : 2400, out => {
        for (let tries = 0; tries < 8; tries++) {
          if (rnd() < 0.82) { const [c, r] = pick(clumps); out.copy(c).addScaledVector(f.side, gauss() * r).addScaledVector(f.u, gauss() * r * 0.8).addScaledVector(d, gauss() * r); }
          else out.copy(base).addScaledVector(d, range(-100, 1500)).addScaledVector(f.side, gauss() * 260).addScaledVector(f.u, gauss() * 170);
          if (clearOf(out, pts, 9)) return 1 / (1 + lateral(out) / 260);
        }
        out.addScaledVector(f.u, 60); return 0.4;
      }, tint);
      addRocks(leg.grp, 18, out => {
        for (let tries = 0; tries < 10; tries++) { out.copy(base).addScaledVector(d, range(100, 1300)).addScaledVector(f.side, gauss() * 160).addScaledVector(f.u, gauss() * 100); if (clearOf(out, pts, 130)) break; }
        return range(3, 5.5);
      }, tint);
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
    // through a raymarched nebula: billowing gas, dark dust lanes, a few young stars inside
    NEBULA(leg, cur, step, add, moveTo, o) {
      const d = cur.d.clone(), f = frameOf(d), ctr = cur.p.clone().addScaledVector(d, 780);
      const neb = new Mesh(VOL_GEO, cloneMat(nebBase, { uC1: hueShift(o.col, range(-0.08, 0.08), 0.85, 0.45), uC2: hueShift(o.col, range(0.08, 0.16), 0.9, 0.62), uSeed: range(0, 50), uGain: 2.6 }));
      neb.position.copy(ctr); neb.lookAt(v1.copy(ctr).add(d)); neb.scale.set(420, 300, 760); neb.updateMatrixWorld(true);
      leg.grp.add(neb); leg.vols.push(neb);
      for (let i = 0; i < 7; i++) {
        const sp = new Sprite(new SpriteMaterial({ map: GLOW, color: hueShift(o.col, range(-0.1, 0.1), 0.3, 0.85), transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: range(0.25, 0.5) }));
        sp.position.copy(ctr).addScaledVector(d, range(-600, 600)).addScaledVector(f.side, (rnd() < 0.5 ? -1 : 1) * range(90, 300)).addScaledVector(f.u, range(-180, 180)); sp.scale.setScalar(range(18, 40)); leg.grp.add(sp);
      }
      step(400, range(-30, 30), range(-15, 15), { spd: 120, lab: 'NEBULA' });
      step(800, range(-30, 30), range(-20, 20), { spd: 120, lab: 'NEBULA' });
      step(1250, 0, 0, { spd: 140, lab: 'NEBULA' });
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

  const SHARED_GEO = new Set([VOL_GEO, ...ROCK_GEOS]);
  function disposeGroup(g) {
    scene.remove(g);
    g.traverse(o => { if (o.geometry && !SHARED_GEO.has(o.geometry)) o.geometry.dispose(); if (o.material && o.material !== rockMat) o.material.dispose(); });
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

  // ================= the journey: star systems joined by hyperspace =================
  // legs[0] is flown; legs[1] (the next system) is built in the other slot, far beyond the far plane.
  // segKind 'space' = flying legs[0]; 'warp' = fully inside the hyperspace overlay, where the camera is moved to legs[1].
  const SLOT = [new Vector3(0, 0, 0), new Vector3(90000, 0, 0)];
  const WARP_DUR = 2.4, FORCE_DUR = 1.3, EXIT_DUR = 1.7;
  let legs = [], segKind = 'space', s = 0, legT = 0, warpT = 0, forceT = -1, forceTo = 'leg', warpTo = -1, pendingNext = false;
  function newLeg(n0, slot, course) { const L = buildLeg(n0, SLOT[slot], course); L.slot = slot; return L; }
  legs = [newLeg(new Vector3(range(-1, 1), range(-0.15, 0.15), range(-1, 1)).normalize(), 0, nextCourse())];
  function ensureNext() { if (!legs[1]) legs[1] = newLeg(legs[0].endDir, 1 - legs[0].slot, warpTo >= 0 ? (lastCourse = warpTo) : nextCourse()); }
  function enterWarp() { segKind = 'warp'; warpT = 0; forceT = -1; ensureNext(); }
  function exitWarp() {
    disposeGroup(legs[0].grp); legs.shift();
    segKind = 'space'; s = 0; legT = 0; snap = true; keepFov = true; pendingNext = true;
    if (warpTo === legs[0].course) warpTo = -1;
    if (mapAfterWarp) { mapAfterWarp = false; forceTo = 'map'; forceT = 0; }
  }
  // a station button: re-plan the next system for that course and jump to hyperspace right away
  function jump(i) {
    if (!SITES[i]) return;
    warpTo = i;
    if (legs[1] && legs[1].course !== i) { disposeGroup(legs[1].grp); legs[1] = null; }
    if (!legs[1]) { lastCourse = i; legs[1] = newLeg(legs[0].endDir, 1 - legs[0].slot, i); }
    if (segKind === 'map') { closeMap(); return; }
    if (segKind === 'space') { forceTo = 'leg'; if (forceT < 0) forceT = 0; }
    mapAfterWarp = false;
  }
  function gotoLabel(lab) {
    if (lab === 'MAP') { if (segKind !== 'map') enterMap(); mapT = 3; if (!running && ready) frame(0); return true; }
    for (let n = 0; n < 8; n++) {
      if (segKind === 'space') {
        const tr = legs[0].space, j = lab === 'WARP' ? -1 : tr.LAB.indexOf(lab);
        if (j >= 0) { s = tr.S[j]; legT = 9; forceT = -1; snap = true; if (!running && ready) frame(0); return true; }
        enterWarp();
      }
      if (lab === 'WARP') { warpT = 0.8; if (!running && ready) frame(0); return true; }
      exitWarp();
    }
    return false;
  }

  // ================= star map: every course is a star system on a holographic spiral galaxy =================
  // opened with the 星图 button (through hyperspace); click a system (label, station button) to jump there; idle → cruise on
  const MAPC = new Vector3(0, 0, -260000);
  let mapGrp = null, mapShip = null, mapAz = 0.6, mapEl = 0.62, mapT = 0, mapLeave = -1, mapIdle = 0, mapAfterWarp = false;
  const mapNodes = [];
  const mapPos = i => { const arm = i % 2, rr = 950 + ((i * 360) % 2100), th = arm * Math.PI + 2.1 * Math.log(rr / 300) + 0.35; return new Vector3(Math.cos(th) * rr, 0, Math.sin(th) * rr); };
  const galMat = new ShaderMaterial({
    vertexColors: true, uniforms: { uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aS; uniform float uPR; varying vec3 vC; void main(){ vC = color; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * aS * clamp(9000.0 / -mv.z, 0.8, 6.0); }`,
    fragmentShader: `varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); gl_FragColor = vec4(vC * smoothstep(0.5, 0.0, d) * 0.85, 1.0); }`
  });
  const gridMat = new LineBasicMaterial({ color: '#38e8ff', transparent: true, opacity: 0.13, blending: AdditiveBlending, depthWrite: false });
  const routeMat = new ShaderMaterial({
    uniforms: { uTime }, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `attribute float aU; varying float vU; void main(){ vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform float uTime; varying float vU; void main(){ float d = fract(vU * 36.0 - uTime * 0.5); gl_FragColor = vec4(vec3(0.22, 0.9, 1.0) * (0.18 + 0.8 * smoothstep(0.0, 0.08, d) * smoothstep(0.55, 0.1, d)), 1.0); }`
  });
  const beamMat = new LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, blending: AdditiveBlending, depthWrite: false });
  function buildMap() {
    mapGrp = new Group(); mapGrp.position.copy(MAPC); scene.add(mapGrp);
    const n = PHONE ? 7000 : 20000, P = new Float32Array(n * 3), C = new Float32Array(n * 3), S = new Float32Array(n);
    const core = new Color('#ffd9a8'), armC = new Color('#8fb8ff'), hii = new Color('#ff7cc8'), c = new Color();
    for (let i = 0; i < n; i++) {
      let x, y, z;
      if (rnd() < 0.22) { const r = Math.abs(gauss()) * 420, a = range(0, TAU); x = Math.cos(a) * r; z = Math.sin(a) * r; y = gauss() * 150 * Math.exp(-r / 600); c.copy(core).lerp(armC, Math.min(1, r / 1400)); }
      else {
        const tt = Math.pow(rnd(), 0.75), r = 300 + tt * 3000, th = (rnd() < 0.5 ? 0 : Math.PI) + 2.1 * Math.log(r / 300) + gauss() * 0.22, sc = 40 + r * 0.06;
        x = Math.cos(th) * r + gauss() * sc; z = Math.sin(th) * r + gauss() * sc; y = gauss() * (55 - tt * 30);
        c.copy(core).lerp(armC, Math.min(1, tt * 1.6)); if (rnd() < 0.04) c.copy(hii);
      }
      P.set([x, y, z], i * 3); C.set([c.r, c.g, c.b], i * 3); S[i] = 0.6 + Math.pow(rnd(), 6) * 3.5;
    }
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('color', new BufferAttribute(C, 3)); g.setAttribute('aS', new BufferAttribute(S, 1));
    const gal = new Points(g, galMat); gal.frustumCulled = false; mapGrp.add(gal);
    // holographic polar grid with a ticked outer ring
    const L = [];
    [1000, 2000, 3000].forEach(r => { for (let i = 0; i < 128; i++) { const a0 = i / 128 * TAU, a1 = (i + 1) / 128 * TAU; L.push(Math.cos(a0) * r, 0, Math.sin(a0) * r, Math.cos(a1) * r, 0, Math.sin(a1) * r); } });
    for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L.push(Math.cos(a) * 300, 0, Math.sin(a) * 300, Math.cos(a) * 3300, 0, Math.sin(a) * 3300); }
    for (let i = 0; i < 120; i++) { const a = i / 120 * TAU, r0 = i % 10 ? 3300 : 3220; L.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * 3360, 0, Math.sin(a) * 3360); }
    const gg = new BufferGeometry(); gg.setAttribute('position', new BufferAttribute(new Float32Array(L), 3));
    mapGrp.add(new LineSegments(gg, gridMat));
    // the cruise route through the courses in order, with light flowing along it
    if (SITES.length > 1) {
      const pts = SITES.map((x, i) => mapPos(i).setY(6)), curve = new CatmullRomCurve3(pts, true, 'centripetal'), sp = curve.getSpacedPoints(600);
      const rg = new BufferGeometry().setFromPoints(sp); rg.setAttribute('aU', new BufferAttribute(new Float32Array(sp.map((q, i) => i / 600)), 1));
      mapGrp.add(new Line(rg, routeMat));
    }
    SITES.forEach((st, i) => {
      const col = new Color(COLORS[i % COLORS.length]), node = new Group(); node.position.copy(mapPos(i)); mapGrp.add(node);
      const glow = new Sprite(new SpriteMaterial({ map: GLOW, color: col, transparent: true, blending: AdditiveBlending, depthWrite: false })); glow.scale.setScalar(300); node.add(glow);
      const ring = new Sprite(new SpriteMaterial({ map: RING, color: col, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.8 })); ring.scale.setScalar(380); node.add(ring);
      const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 0, 340, 0]), 3)); node.add(new LineSegments(bg, beamMat));
      const lab = document.createElement('button');
      lab.type = 'button'; lab.className = 'mlabel'; lab.style.setProperty('--c', COLORS[i % COLORS.length]);
      lab.innerHTML = '<i></i><b></b><em></em>';
      lab.querySelector('i').textContent = String(i + 1).padStart(2, '0') + ' · ' + PLANETS[SCRIPTS[i % SCRIPTS.length].pt].name;
      lab.querySelector('b').textContent = st.title;
      lab.querySelector('em').textContent = (st.chapters.length ? st.chapters.length + ' 页 · ' : '') + '跃迁前往';
      lab.title = '跃迁到：' + st.title;
      lab.addEventListener('click', () => { mapIdle = 0; jump(i); });
      overlay.appendChild(lab);
      mapNodes.push({ node, glow, lab, top: new Vector3(0, 340, 0), dim: false });
    });
    mapShip = new Sprite(new SpriteMaterial({ map: RING, color: '#ffffff', transparent: true, blending: AdditiveBlending, depthWrite: false })); mapGrp.add(mapShip);
    applyMatch();
  }
  function applyMatch() { mapNodes.forEach((m, i) => { const on = allowed(i); m.lab.classList.toggle('dim', !on); m.glow.material.opacity = on ? 1 : 0.25; }); }
  function enterMap() {
    if (!mapGrp) buildMap();
    segKind = 'map'; mapT = 0; mapLeave = -1; mapIdle = 0; forceT = -1; snap = true; keepFov = true;
    hero.classList.add('map-on'); if (mapBtn) { mapBtn.textContent = '✕ 返回巡航'; mapBtn.classList.add('on'); }
  }
  function closeMap() { if (segKind === 'map' && mapLeave < 0) mapLeave = 0; }
  function openMap() {
    if (segKind === 'map') { closeMap(); return; }
    if (paused && pauseBtn) pauseBtn.click();
    if (segKind === 'space') { forceTo = 'map'; if (forceT < 0) forceT = 0; } else mapAfterWarp = true;
  }
  if (mapBtn && !REDUCE) { mapBtn.hidden = false; mapBtn.addEventListener('click', openMap); }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && segKind === 'map' && !(document.activeElement && document.activeElement.tagName === 'INPUT')) closeMap(); });

  // ================= camera rig =================
  const pos = new Vector3(), look = new Vector3(), prev = new Vector3(), vel = new Vector3(), fwd = new Vector3(), upv = new Vector3();
  const m4 = new Matrix4(), qT = new Quaternion(), qC = new Quaternion(), qRoll = new Quaternion(), zAxis = new Vector3(0, 0, 1);
  let fov = 60, speed = 120, roll = 0, speedFx = 0, snap = true, Wd = 1, Hd = 1, wide = false;
  let lookYaw = 0, lookPitch = 0, dragging = false, dragX = 0, dragY = 0;
  canvas.addEventListener('pointerdown', e => { dragging = true; dragX = e.clientX; dragY = e.clientY; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    if (segKind === 'map') { mapAz += (e.clientX - dragX) * 0.005; mapEl = MathUtils.clamp(mapEl + (e.clientY - dragY) * 0.004, 0.18, 1.3); mapIdle = 0; dragX = e.clientX; dragY = e.clientY; return; }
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
      uniforms: { tDiffuse: { value: null }, uSpeed: { value: 0 }, uCenter: { value: new Vector2(0.5, 0.5) }, uT: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uSpeed; uniform vec2 uCenter; uniform float uT; varying vec2 vUv;
        void main(){ vec2 d = vUv - uCenter; float kz = uSpeed * 0.07;
          float jit = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 12; i++) { float s = 1.0 - kz * (float(i) + jit) / 12.0;
            acc.r += texture2D(tDiffuse, clamp(uCenter + d * (s - 0.005 * uSpeed), 0.001, 0.999)).r;
            acc.g += texture2D(tDiffuse, clamp(uCenter + d * s, 0.001, 0.999)).g;
            acc.b += texture2D(tDiffuse, clamp(uCenter + d * (s + 0.005 * uSpeed), 0.001, 0.999)).b; }
          vec3 c = acc / 12.0; c *= smoothstep(1.35, 0.35, length((vUv - 0.5) * vec2(1.25, 1.0)));
          c += (jit - 0.5) / 160.0;   // dither: hides banding in dark gradients
          float gr = fract(sin(dot(gl_FragCoord.xy + fract(uT * 7.13) * 91.7, vec2(12.9898, 78.233))) * 43758.5453);
          c += (gr - 0.5) * 0.03 * (0.35 + dot(c, vec3(0.3, 0.5, 0.2)));   // film grain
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
    warpU.uAspect.value = flareU.uAspect.value = Wd / Hd; warpU.uCenter.value.set(wide ? 0.65 : 0.5, wide ? 0.5 : 0.38); flareU.uCenter.value.copy(warpU.uCenter.value);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(Wd, Hd); post.uniforms.uCenter.value.set(wide ? 0.65 : 0.5, wide ? 0.5 : 0.38); }
    if (!running && ready) frame(0);
  }

  window.__scene = {
    setMatch(ids) { matchIds = ids && ids.length ? ids : null; SITES.forEach((x, i) => { if (stripBtns[i]) stripBtns[i].classList.toggle('dim', !allowed(i)); }); if (mapGrp) applyMatch(); },
    openMap,
    focus(id) { const i = SITES.findIndex(x => x.id === id); if (i >= 0) jump(i); },
    jump, camera, goto: gotoLabel,
    advance(sec) { for (let k = 0; k < sec * 60; k++) frame(1 / 60, true); frame(0); },
    info() { const tr = legs[0].space, q = trackAt(tr, s); return { seg: segKind, lab: segKind === 'warp' ? 'WARP' : tr.LAB[q.lo], course: legs[0].course, planet: legs[0].pt.name, entry: legs[0].entry, s: Math.round(s), len: Math.round(tr.len), k: +lastK.toFixed(3) }; },
    tick(dt) { frame(dt, true); },
    pause() { if (!paused && pauseBtn) pauseBtn.click(); }, play() { if (paused && pauseBtn) pauseBtn.click(); }
  };

  // ================= frame =================
  let keepFov = false, lastK = 0;
  const LOOK_COS = Math.cos(50 * Math.PI / 180);
  let t = 0, firstFrame = true, ro = 0, fps = 0, fpsAcc = 0, fpsN = 0, lastChip = '', lastActive = -1, cardOn = false, wTwist = 1;
  function frame(dt, noRender) {
    t += dt; uTime.value = t;
    if (segKind === 'warp') { warpT += dt; if (warpT >= WARP_DUR && legs[1]) exitWarp(); }
    if (segKind === 'map') {
      mapT += dt; mapIdle += dt; if (mapLeave >= 0) mapLeave += dt;
      if (mapIdle > 45) closeMap();
      if (mapLeave >= 0.7) { hero.classList.remove('map-on'); if (mapBtn) { mapBtn.textContent = '◎ 星图'; mapBtn.classList.remove('on'); } enterWarp(); }
    }
    const leg = legs[0], tr = leg.space;
    // kIn: closing into hyperspace near the end of a leg (or after a station click); kOut: opening out of it at the start
    let kIn = 0, kOut = 0;
    if (segKind === 'space') {
      legT += dt;
      if (pendingNext && legT > EXIT_DUR + 0.8) { pendingNext = false; ensureNext(); }
      const boost = forceT >= 0 ? 1 + 2.5 * smoothstep01(forceT, 0, FORCE_DUR) : 1;
      const spdT = trackProp(tr, s, 'spd') * boost;
      speed += (spdT - speed) * Math.min(1, dt * 1.8); if (snap) speed = spdT;
      if (!REDUCE) s += speed * dt;
      if (forceT >= 0) forceT += dt;
      const tEnd = (tr.len - s) / Math.max(speed, 1), lead = leg.entry === 'HYPER' ? 1.9 : leg.entry === 'VORTEX' ? 0.8 : 0;
      if (lead) kIn = clamp01(1 - tEnd / lead);
      if (forceT >= 0) kIn = Math.max(kIn, clamp01(forceT / FORCE_DUR));
      kOut = 1 - smoothstep01(legT, 0, EXIT_DUR);
      if (kIn > 0.001) wTwist = leg.twist;
      if (s >= tr.len || forceT >= FORCE_DUR) { s = Math.min(s, tr.len); if (forceT >= FORCE_DUR && forceTo === 'map') enterMap(); else enterWarp(); }
    } else if (segKind === 'warp') speed += (720 - speed) * Math.min(1, dt * 2);
    else speed += (0 - speed) * Math.min(1, dt * 3);
    const inWarp = segKind === 'warp', inMap = segKind === 'map';
    const k = REDUCE ? 0 : inWarp ? 1 : inMap ? Math.max(1 - smoothstep01(mapT, 0, 0.9), clamp01(mapLeave / 0.7)) : Math.max(smoothstep01(kIn, 0, 1), kOut);
    if (mapGrp) mapGrp.visible = inMap;

    // camera pose along the track (held still while hyperspace covers the view)
    let rollT = 0;
    if (inMap) {
      if (!dragging) mapAz += dt * 0.03;
      mapGrp.rotation.y += dt * 0.008;
      pos.set(Math.cos(mapAz) * Math.cos(mapEl), Math.sin(mapEl), Math.sin(mapAz) * Math.cos(mapEl)).multiplyScalar(PHONE ? 9200 : 6000).add(MAPC);
      look.copy(MAPC); upv.copy(UP);
    } else if (!inWarp) {
      trackPoint(tr, s, pos);
      const la = MathUtils.clamp(speed * 0.35, 18, 90);
      trackPoint(tr, s + la, look);
      const wP = trackProp(tr, s, 'wP'), wG = trackProp(tr, s, 'wG');
      if (wP > 0.001) look.lerp(leg.C, wP);
      if (wG > 0.001) look.lerp(leg.G1, wG);
      // never look more than ~50° away from the direction of flight (looking back reads as flying backwards)
      v2.subVectors(v1.copy(trackPoint(tr, s + la, v3)), pos).normalize(); v1.subVectors(look, pos);
      const ll = v1.length(), cosA = v1.normalize().dot(v2);
      if (cosA < LOOK_COS) { v1.addScaledVector(v2, -cosA).normalize(); look.copy(pos).addScaledVector(v2, LOOK_COS * ll).addScaledVector(v1, Math.sqrt(1 - LOOK_COS * LOOK_COS) * ll); }
      // up vector: local vertical near the planet, world up elsewhere; bank into turns
      const rad = trackProp(tr, s, 'rad');
      upv.copy(UP).lerp(v1.subVectors(pos, leg.C).normalize(), rad).normalize();
      trackPoint(tr, s + 25, v2);
      fwd.subVectors(look, pos).normalize();
      const right = v1.crossVectors(fwd, upv).normalize();
      rollT = MathUtils.clamp(-v2.sub(pos).normalize().dot(right) * 0.9, -0.45, 0.45);
    }
    m4.lookAt(pos, look, upv); qT.setFromRotationMatrix(m4);
    roll += (rollT - roll) * Math.min(1, dt * 2.5); if (snap) roll = rollT;
    qRoll.setFromAxisAngle(zAxis, roll); qT.multiply(qRoll);
    if (snap) qC.copy(qT); else if (dt) qC.slerp(qT, 1 - Math.exp(-dt * 3.2));
    camera.position.copy(pos); camera.quaternion.copy(qC);
    if (!dragging) { const kk = Math.pow(0.1, dt); lookYaw *= kk; lookPitch *= kk; }
    const shake = REDUCE || inMap ? 0 : (inWarp ? 0.004 : 0.0015 + 0.003 * clamp01((speed - 90) / 160));
    camera.rotateY(-lookYaw + (Math.sin(t * 17.3) + Math.sin(t * 9.1)) * shake);
    camera.rotateX(-lookPitch + (Math.sin(t * 13.7 + 1.1) + Math.sin(t * 6.3)) * shake);
    const fovT = inMap ? (PHONE ? 62 : 50) : (PHONE ? 68 : 58) + clamp01((speed - 80) / 420) * 30 + k * 10;
    // the hyperspace overlay is scaled by the fov, so hand-overs ease it instead of snapping (no jump while covered)
    fov += (fovT - fov) * Math.min(1, dt * 2.5); if (snap && !keepFov) fov = fovT; keepFov = false; lastK = k;
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    if (snap || !dt) vel.set(0, 0, 0); else vel.subVectors(pos, prev).divideScalar(dt);
    if (vel.length() > 3000) vel.set(0, 0, 0); // the hand-over between systems
    prev.copy(pos); camera.getWorldDirection(fwd);
    snap = false;

    // the terrain patch and cloud decks only exist near the surface (from afar they would show as a patch)
    if (leg.terrain) { const low = !inWarp && !inMap && pos.distanceTo(leg.C) - leg.R < 210; leg.terrain.visible = low; leg.clouds.forEach(c => { c.visible = low; }); }
    if (leg.spinners) for (const [m, w] of leg.spinners) m.rotateZ(w * dt);
    for (const vm of leg.vols) vm.worldToLocal(vm.material.uniforms.uCamL.value.copy(camera.position));
    // environment follows the camera
    sky.position.copy(camera.position);
    sunLight.position.copy(camera.position).addScaledVector(leg.sun, 1000); sunLight.target.position.copy(camera.position);
    sunGlow.position.copy(camera.position).addScaledVector(leg.sun, 15000); sunCore.position.copy(sunGlow.position);
    sunGlow.visible = sunCore.visible = k < 0.98 && !inMap;
    starPts.uniforms.uCam.value.copy(camera.position); starPts.uniforms.uA.value = 1 - k;
    dust.uniforms.uCam.value.copy(camera.position);
    const vlen = vel.length();
    dust.uniforms.uDir.value.copy(vlen > 1 ? v1.copy(vel).normalize() : fwd);
    dust.uniforms.uLen.value = MathUtils.clamp(vlen * 0.06, 0, 120);
    const skyU = sky.material.uniforms; skyU.uA.value.copy(hueShift(leg.col, 0.1, 0.6, 0.33)); skyU.uB.value.copy(hueShift(leg.col, 0.45, 0.6, 0.42));
    // hyperspace overlay
    warpQuad.visible = k > 0.003;
    if (warpQuad.visible) {
      warpU.uK.value = k; warpU.uTwist.value = wTwist; warpU.uTan.value = Math.tan(fov * Math.PI / 360);
      warpU.uTravel.value += dt * (0.8 + 12 * k * k);
      warpU.uRoll.value += dt * 0.4 * wTwist * k * k;
      const bv = smoothstep01(k, 0.75, 1) * 0.14;
      warpU.uBend.value.set(Math.sin(t * 0.55) * bv, Math.sin(t * 0.41 + 1.3) * bv * 0.7);
      if (inWarp && legs[1]) { const u = smoothstep01(warpT, 0.3, WARP_DUR - 0.3); warpU.uC1.value.copy(leg.vc1).lerp(legs[1].vc1, u); warpU.uC2.value.copy(leg.vc2).lerp(legs[1].vc2, u); }
      else { warpU.uC1.value.copy(leg.vc1); warpU.uC2.value.copy(leg.vc2); }
    }
    // through a black hole: darkness first, then hyperspace fades in
    blackU.value = inWarp && leg.entry === 'HOLE' ? clamp01(1 - warpT / 0.9) : 0; blackQuad.visible = blackU.value > 0.01;
    // lens flare: only while the sun is in view and not hidden behind the planet
    let fl = 0;
    if (k < 0.99 && !inMap && fwd.dot(leg.sun) > 0.1) {
      v1.copy(camera.position).addScaledVector(leg.sun, 10000).project(camera);
      const edge = Math.max(Math.abs(v1.x), Math.abs(v1.y));
      if (edge < 1.3) {
        v2.subVectors(camera.position, leg.C); const b = v2.dot(leg.sun), dmin = Math.sqrt(Math.max(0, v2.lengthSq() - b * b));
        fl = (b < 0 ? smoothstep01(dmin, leg.R, leg.R * 1.08) : 1) * (1 - k) * (1 - smoothstep01(edge, 0.9, 1.3));
        flareU.uSun.value.set(v1.x * 0.5 + 0.5, v1.y * 0.5 + 0.5);
      }
    }
    flareU.uI.value = fl; flareQuad.visible = fl > 0.01;
    if (post) { speedFx += (clamp01((speed - 120) / 500) * 0.9 + (inWarp ? 0.2 : 0) - speedFx) * Math.min(1, (dt || 1) * 4); post.uniforms.uSpeed.value = REDUCE ? 0 : speedFx; post.uniforms.uT.value = t; }

    // HUD
    const q = trackAt(tr, s), lab = inWarp ? 'WARP' : inMap ? 'MAP' : tr.LAB[q.lo];
    const showCard = !inWarp && !inMap && k < 0.25 && ['LIMB', 'RING', 'ENTRY', 'LOW', 'ORBIT'].includes(lab);
    if (cardOn !== showCard) { cardOn = showCard; card.classList.toggle('on', showCard); }
    if ((ro += dt) > 0.1 || !dt) {
      ro = 0;
      const ahead = (inWarp || forceT >= 0 || ['VORTEX', 'HOLE', 'JUMP'].includes(lab)) && legs[1];
      const ci = ahead ? legs[1].course : leg.course, site = SITES[ci];
      if (SITES[leg.course] && card.dataset.ci !== String(leg.k)) {
        card.dataset.ci = String(leg.k); card.style.setProperty('--c', COLORS[leg.course % COLORS.length]);
        const st = SITES[leg.course];
        card.querySelector('.k').textContent = 'DESTINATION · ' + String(leg.course + 1).padStart(2, '0') + ' · ' + leg.pt.name;
        card.querySelector('b').textContent = st.title;
        card.querySelector('em').textContent = (st.chapters.length ? st.chapters.length + ' 页 · ' : '') + '点击查看课程';
        card.onclick = () => pickCourse(leg.course);
      }
      const label = warpTo >= 0 && !inWarp ? '⟫ JUMP · 跃迁前往' : (LABELS[lab] || '');
      const ct = label + ci;
      if (inMap && chip && lastChip !== 'MAP') {
        lastChip = 'MAP'; chip.hidden = false; chip.style.setProperty('--c', '#38e8ff');
        chip.innerHTML = '<span class="k"></span><b></b>'; chip.querySelector('.k').textContent = LABELS.MAP; chip.querySelector('b').textContent = '点选星系跃迁 · 拖动旋转'; chip.onclick = null;
      } else if (!inMap && chip && site && ct !== lastChip) {
        lastChip = ct; chip.hidden = false; chip.style.setProperty('--c', COLORS[ci % COLORS.length]);
        chip.innerHTML = '<span class="k"></span><b></b>';
        chip.querySelector('.k').textContent = label;
        chip.querySelector('b').textContent = (ahead ? '下一站 ' : '') + String(ci + 1).padStart(2, '0') + '  ' + site.title;
        chip.onclick = () => pickCourse(ci);
      }
      if (lastActive !== leg.course) { if (stripBtns[lastActive]) stripBtns[lastActive].classList.remove('on'); if (stripBtns[leg.course]) stripBtns[leg.course].classList.add('on'); lastActive = leg.course; }
      if (readout) readout.textContent = 'SPD ' + String(Math.round(speed * 10)).padStart(4, '0') + ' km/s  ALT ' + (!inWarp && !inMap ? String(Math.max(0, Math.round(pos.distanceTo(leg.C) - leg.R))).padStart(4, '0') : '----') + '  FPS ' + fps;
    }
    if (noRender) return;
    // star map labels follow their systems on screen
    if (inMap) {
      mapGrp.updateMatrixWorld();
      const here = mapNodes[leg.course];
      if (here) { mapShip.position.copy(here.node.position); mapShip.scale.setScalar(520 + 90 * Math.sin(t * 3)); mapShip.material.opacity = 0.5 + 0.3 * Math.sin(t * 3); }
      mapNodes.forEach((m, i) => {
        v1.copy(m.top).applyMatrix4(m.node.matrixWorld).project(camera);
        const vis = v1.z < 1 && Math.abs(v1.x) < 1.05 && Math.abs(v1.y) < 1.05 && k < 0.6;
        m.lab.style.visibility = vis ? 'visible' : 'hidden';
        if (vis) m.lab.style.transform = 'translate(' + ((v1.x * 0.5 + 0.5) * Wd).toFixed(1) + 'px,' + ((0.5 - v1.y * 0.5) * Hd).toFixed(1) + 'px) translate(-50%,-100%)';
        m.lab.classList.toggle('here', i === leg.course);
      });
    }
    if (composer) composer.render(); else renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; window.__sceneOK = true; document.documentElement.classList.add('gl-on'); }
  }

  // ================= loop =================
  const timer = new Timer();
  let raf = 0, frames = 0, slowSum = 0, last = performance.now();
  function loop(now) {
    raf = requestAnimationFrame(loop);
    timer.update(now);
    const dt = MathUtils.clamp(timer.getDelta(), 0, 0.05); // the first delta after timer.reset() can be negative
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
  warpQuad.visible = true; flareQuad.visible = true;
  const warmGrp = new Group(); scene.add(warmGrp);
  {
    const tg = new BufferGeometry(); tg.setAttribute('position', new BufferAttribute(new Float32Array(9), 3)); tg.setAttribute('aEdge', new BufferAttribute(new Float32Array(3), 1));
    tg.setAttribute('aPh', new BufferAttribute(new Float32Array(3), 1)); tg.setAttribute('color', new BufferAttribute(new Float32Array(9), 3));
    const box = new BoxGeometry(1, 1, 1), sph = new SphereGeometry(1, 8, 6);
    [planetBase, atmoBase, ringBase, hullBase, diskBase, volBase, nebBase].forEach(m => warmGrp.add(new Mesh(box, m)));
    warmGrp.add(new Points(tg, inflowBase)); warmGrp.add(new Points(tg, galMat)); warmGrp.add(new LineSegments(tg, gridMat)); warmGrp.add(new Line(tg, routeMat)); warmGrp.add(new LineSegments(tg, beamMat)); warmGrp.add(new Sprite(new SpriteMaterial({ map: GLOW, transparent: true, blending: AdditiveBlending, depthWrite: false })));
    [terrainBase, cloudBase].forEach(m => warmGrp.add(new Mesh(tg, m)));
    const r1 = new InstancedMesh(ROCK_GEOS[0], rockMat, 1); r1.setMatrixAt(0, new Matrix4()); r1.setColorAt(0, new Color()); warmGrp.add(r1);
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
