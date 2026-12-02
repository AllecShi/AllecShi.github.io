// 首页 3D 场景：无限生成的时空隧道，FPV 穿越机视角。
// 隧道由“片段模板”实时拼接：路径形状（巡航/蛇行/螺旋/俯冲/收束/呼吸）× 墙面风格（等离子/蜂巢/螺旋光丝/光环/数据流）
// × 运镜（贴壁/中线冲刺/桶滚/摇摆/侧向跟拍）；每隔几段出现一间舱室（环绕/双螺旋下降/掠过），舱室里是一门课程的行星。
// 课程按“洗牌后轮流”的顺序出现，不占固定位置：在 sites.js 里加一门课，它就自动进入轮换。
// 构建：npm run build → assets/scene.js（IIFE，本地 file:// 也能运行）。
// 与页面的接口：读取 window.SITES / window.SITE_COLORS；派发 window 事件 'scene:pick' {detail:{id}}；
// window.__scene = { setMatch(ids|null), focus(id), jump(i), advance(sec), info(), pause(), play() }
// 注意：不要给 EffectComposer 用 samples>0 的渲染目标，真机 D3D11 显卡上会整屏空白（2026-12-02）。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, IcosahedronGeometry, EdgesGeometry,
  LineSegments, LineBasicMaterial, ShaderMaterial, BufferGeometry, BufferAttribute, Float32BufferAttribute, Points, Color,
  Vector3, Vector2, Matrix4, Quaternion, AdditiveBlending, Sprite, SpriteMaterial, CanvasTexture, Timer, WebGLRenderTarget,
  HalfFloatType, TorusGeometry, RingGeometry, BackSide, DoubleSide, MathUtils, MeshBasicMaterial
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
const TAU = Math.PI * 2, UP = new Vector3(0, 1, 0);
const DS = PHONE ? 1.4 : 0.9;          // sample spacing along the axis
const RADIAL = PHONE ? 40 : 64;        // vertices around the tube
const AHEAD = 720, BEHIND = 90;        // how much tunnel to keep built ahead of / behind the camera

// ---------- seeded randomness ----------
let seed = (Date.now() ^ 0x9e3779b9) >>> 0;
const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const pick = arr => arr[(rnd() * arr.length) | 0];
const range = (a, b) => a + (b - a) * rnd();
const smooth = x => { x = MathUtils.clamp(x, 0, 1); return x * x * (3 - 2 * x); };

// ================= template library =================
// wall styles: weights for hex grid, plasma veins, plasma cloud, helix filaments | light rings, data stream
const STYLES = [
  { name: 'PLASMA', w1: [0.15, 1.0, 0.8, 0.25], w2: [0.6, 0.0], ringP: 60, hexP: 1.9, helP: 120 },
  { name: 'HEXGRID', w1: [1.0, 0.45, 0.35, 0.0], w2: [0.45, 0.15], ringP: 40, hexP: 1.7, helP: 140 },
  { name: 'HELIX', w1: [0.1, 0.35, 0.4, 1.0], w2: [0.35, 0.0], ringP: 70, hexP: 2.1, helP: 55 },
  { name: 'RINGWAY', w1: [0.2, 0.3, 0.3, 0.15], w2: [1.0, 0.0], ringP: 9, hexP: 1.9, helP: 160 },
  { name: 'DATASTREAM', w1: [0.25, 0.3, 0.25, 0.2], w2: [0.4, 1.0], ringP: 50, hexP: 1.8, helP: 120 }
];
// camera moves inside tunnels (amp = distance from the axis as a fraction of the radius; rates per arc unit)
const CAMS = [
  { name: 'SKIM', amp: 0.58, phi: 0.022, roll: 0, side: 0, sway: 0 },
  { name: 'RUSH', amp: 0.12, phi: 0.008, roll: 0.006, side: 0, sway: 0, fov: 10 },
  { name: 'BARREL', amp: 0.34, phi: 0.012, roll: 'turn', side: 0, sway: 0 },
  { name: 'SWAY', amp: 0.5, phi: 0.004, roll: 0, side: 0, sway: 1.1 },
  { name: 'TRACK', amp: 0.48, phi: 0.016, roll: 0, side: 0.42, sway: 0 }
];
const PATHS = ['CRUISE', 'SLALOM', 'CORKSCREW', 'DIVE', 'THROAT', 'BREATH'];
const CHAMBERS = ['ORBIT', 'SPIRAL', 'FLYBY'];

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.45)');
  r.addColorStop(0.6, 'rgba(255,255,255,.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

// centripetal Catmull-Rom on one span p1→p2 (p0, p3 are the neighbours)
function crPoint(p0, p1, p2, p3, t, out) {
  const d = (a, b) => Math.max(1e-4, Math.pow(a.distanceToSquared(b), 0.25));
  const t1 = d(p0, p1), t2 = t1 + d(p1, p2), t3 = t2 + d(p2, p3);
  const tt = t1 + (t2 - t1) * t;
  const L = (a, b, ta, tb) => new Vector3().copy(a).multiplyScalar((tb - tt) / (tb - ta)).addScaledVector(b, (tt - ta) / (tb - ta));
  const A1 = L(p0, p1, 0, t1), A2 = L(p1, p2, t1, t2), A3 = L(p2, p3, t2, t3);
  const B1 = A1.multiplyScalar((t2 - tt) / t2).addScaledVector(A2, tt / t2);
  const B2 = A2.clone().multiplyScalar((t3 - tt) / (t3 - t1)).addScaledVector(A3, (tt - t1) / (t3 - t1));
  return out.copy(B1).multiplyScalar((t2 - tt) / (t2 - t1)).addScaledVector(B2, (tt - t1) / (t2 - t1));
}

const TUBE_VS = `attribute vec4 aA; attribute vec4 aB; attribute vec4 aW1; attribute vec2 aW2; attribute vec3 aC1; attribute vec3 aC2;
  varying vec4 vA; varying vec4 vB; varying vec4 vW1; varying vec2 vW2; varying vec3 vC1; varying vec3 vC2; varying float vDepth;
  void main(){ vA = aA; vB = aB; vW1 = aW1; vW2 = aW2; vC1 = aC1; vC2 = aC2;
    vec4 mv = modelViewMatrix * vec4(position, 1.0); vDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
const TUBE_FS = `uniform float uTime; uniform float uGain;
  varying vec4 vA; varying vec4 vB; varying vec4 vW1; varying vec2 vW2; varying vec3 vC1; varying vec3 vC2; varying float vDepth;
  float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
  float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
               mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
  float fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < OCT; i++){ s += a * vn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
  float hexEdge(vec2 p){ p.x *= 1.1547; p.y += mod(floor(p.x), 2.0) * 0.5; p = abs(fract(p) - 0.5); return abs(max(p.x * 1.5 + p.y, p.y * 2.0) - 1.0); }
  void main(){
    float a = vA.x, ringPh = vA.y, hexPh = vA.z, helPh = vA.w;
    float ns = vB.x, ch = vB.y, R = vB.z;
    float near = 1.0 - smoothstep(16.0, 80.0, vDepth);
    // plasma: domain-warped noise on the cylinder, flowing over time
    vec3 p = vec3(cos(a * 6.2832) * R * 0.12, sin(a * 6.2832) * R * 0.12, ns * 1.5);
    float w = fbm(p * 0.8 + vec3(0.0, uTime * 0.12, uTime * 0.08));
    float n = fbm(p + w * 1.7 - vec3(uTime * 0.22));
    float veins = 1.0 - smoothstep(0.0, 0.022, abs(n - 0.52));
    float cloud = smoothstep(0.45, 0.9, n);
    float hx = 1.0 - smoothstep(0.0, 0.08, hexEdge(vec2(a * 30.0, hexPh)));
    float fil = 1.0 - smoothstep(0.0, 0.02, abs(fract(a * 6.0 + helPh - uTime * 0.06) - 0.5));
    float rp = fract(ringPh - uTime * 0.6);
    // rings glow in the distance but dim as they sweep past the camera, so they never flash the whole screen
    float ring = (pow(rp, 20.0) + pow(rp, 140.0) * 2.0) * (0.12 + 0.88 * smoothstep(6.0, 34.0, vDepth));
    float colI = floor(a * 48.0), colF = abs(fract(a * 48.0) - 0.5);
    float rs = h3(vec3(colI, 3.1, 7.7));
    float dd = fract(ns * (0.8 + rs) * 2.0 - uTime * (1.2 + 2.0 * rs) + rs * 9.0);
    float data = smoothstep(0.86, 1.0, dd) * (1.0 - smoothstep(0.18, 0.32, colF)) * step(0.35, rs);
    vec3 c1 = vC1, c2 = vC2;
    vec3 col = vec3(0.012, 0.01, 0.03) + c1 * 0.025
      + c1 * cloud * (0.06 + 0.2 * vW1.z)
      + mix(c2, vec3(1.0), 0.35) * veins * vW1.y * (0.35 + 0.4 * near)
      + c1 * hx * vW1.x * (0.06 + 0.3 * cloud) * (0.25 + 0.75 * near)
      + mix(c2, vec3(0.85, 0.95, 1.0), 0.4) * fil * vW1.w * 0.5 * (0.3 + 0.7 * near)
      + mix(c1, vec3(1.0), 0.5) * ring * (0.15 + 0.6 * vW2.x)
      + mix(c2, vec3(0.8, 1.0, 0.9), 0.3) * data * vW2.y * (0.2 + 0.4 * near);
    float far = smoothstep(60.0, 300.0, vDepth);
    col = mix(col, c1 * 0.3 + vec3(0.03, 0.03, 0.06), far * 0.5);
    gl_FragColor = vec4(col * uGain, 1.0);
    ${TAIL} }`;

function start() {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  renderer.setClearColor(0x04050b, 1);
  let dpr = PHONE ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(72, 1, 0.1, 1200);
  const glowTex = glowTexture();
  const uTime = { value: 0 };
  const NS = Math.max(SITES.length, 1);
  const cols = SITES.map((s, i) => new Color(COLORS[i % COLORS.length]));
  if (!cols.length) cols.push(new Color('#38e8ff'));
  const accentOf = c => { const h = {}; c.getHSL(h); return new Color().setHSL((h.h + 0.5 + range(-0.08, 0.08)) % 1, 0.85, 0.62); };

  // shared GPU resources (one shader program for every tube piece, one for every planet)
  const tubeMat = new ShaderMaterial({ defines: { OCT: PHONE ? 3 : 4 }, uniforms: { uTime, uGain: { value: PHONE ? 1.0 : 0.8 } }, side: DoubleSide, vertexShader: TUBE_VS, fragmentShader: TUBE_FS });
  const planetGeo = new SphereGeometry(1, 64, 40);
  const streakMat = new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, blending: AdditiveBlending, depthWrite: false });

  // ================= course rotation =================
  let bag = [], lastCourse = -1, forced = -1;
  function nextCourse() {
    if (forced >= 0) { const f = forced; forced = -1; lastCourse = f; return f; }
    if (!bag.length) {
      bag = SITES.map((s, i) => i);
      for (let i = bag.length - 1; i > 0; i--) { const j = (rnd() * (i + 1)) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; }
      if (bag.length > 1 && bag[0] === lastCourse) bag.push(bag.shift());
    }
    lastCourse = bag.shift(); return lastCourse;
  }

  // ================= path generator =================
  // control points are appended piece by piece; each piece remembers its kind, style, camera move and course
  const CP = [new Vector3(0, 0, -40), new Vector3(0, 0, 0)];
  const gen = { dir: new Vector3(0, 0, 1), since: 0, every: 2, upcoming: nextCourse(), lastStyle: -1, lastCam: -1, lastPath: '' };
  const plans = []; // {i0, i1, kind, chamber, course, style, cam, R0, params...}
  function turnDir(dir, yaw, pitch) {
    const right = new Vector3().crossVectors(dir, UP).normalize();
    const d = dir.clone().applyAxisAngle(UP, yaw).applyAxisAngle(right, pitch);
    // keep the flight roughly level and near home, so coordinates stay small
    d.y = MathUtils.clamp(d.y, -0.55, 0.55); return d.normalize();
  }
  function steer(pos, dir) {
    const home = new Vector3(-pos.x, -pos.y * 2, -pos.z), dist = Math.hypot(pos.x, pos.z);
    if (dist > 450 || Math.abs(pos.y) > 120) dir.lerp(home.normalize(), MathUtils.clamp((dist - 450) / 600, 0.06, 0.25) + (Math.abs(pos.y) > 120 ? 0.1 : 0)).normalize();
    return dir;
  }
  function planPiece() {
    const i0 = CP.length - 1;
    let p = CP[i0].clone(), dir = steer(p, gen.dir.clone());
    const push = q => { CP.push(q.clone()); p = q.clone(); };
    const chamber = gen.since >= gen.every;
    const plan = { i0, chamber };
    if (chamber) {
      // a straight run that the tube inflates into a chamber; the planet sits at its middle
      plan.kind = pick(CHAMBERS); plan.course = gen.upcoming;
      plan.RC = plan.kind === 'FLYBY' ? range(17, 21) : range(26, 34);
      const step = plan.kind === 'SPIRAL' ? 32 : 26;
      for (let k = 0; k < 5; k++) { dir = turnDir(dir, range(-0.03, 0.03), 0); push(p.clone().addScaledVector(dir, step)); }
      gen.since = 0; gen.every = 1 + ((rnd() * 3) | 0); gen.upcoming = nextCourse();
    } else {
      let kind; do { kind = pick(PATHS); } while (kind === gen.lastPath);
      gen.lastPath = kind; plan.kind = kind; gen.since++;
      const right = new Vector3().crossVectors(dir, UP).normalize(), up = new Vector3().crossVectors(right, dir);
      if (kind === 'CRUISE' || kind === 'THROAT' || kind === 'BREATH') {
        const n = kind === 'CRUISE' ? 5 : 4;
        for (let k = 0; k < n; k++) { dir = turnDir(dir, range(-0.22, 0.22), range(-0.1, 0.1)); push(p.clone().addScaledVector(dir, range(38, 50))); }
      } else if (kind === 'SLALOM') {
        const amp = range(16, 24);
        for (let k = 1; k <= 6; k++) push(CP[i0].clone().addScaledVector(dir, k * 36).addScaledVector(right, (k % 2 ? 1 : -1) * amp * (k < 6 ? 1 : 0.3)).addScaledVector(up, range(-5, 5)));
      } else if (kind === 'CORKSCREW') {
        const r = range(11, 15), turns = pick([1, 1.5]), n = Math.round(turns * 6), sgn = rnd() < 0.5 ? 1 : -1;
        const c0 = CP[i0].clone().addScaledVector(right, -r);
        for (let k = 1; k <= n; k++) {
          const th = sgn * k / 6 * TAU;
          push(c0.clone().addScaledVector(dir, k * 19).addScaledVector(right, Math.cos(th) * r).addScaledVector(up, Math.sin(th) * r));
        }
        // continue from the helix end along the original heading
        push(p.clone().addScaledVector(dir, 30));
      } else if (kind === 'DIVE') {
        const sgn = rnd() < 0.5 ? -1 : 1;
        [0.45, 0.25, -0.2, -0.4, 0].forEach(pt => { const d = turnDir(dir, range(-0.1, 0.1), sgn * pt); push(p.clone().addScaledVector(d, 40)); });
      }
      dir = new Vector3().subVectors(CP[CP.length - 1], CP[CP.length - 2]).normalize();
      dir.y = MathUtils.clamp(dir.y, -0.35, 0.35); dir.normalize();
    }
    gen.dir.copy(dir);
    plan.i1 = CP.length - 1;
    let si; do { si = (rnd() * STYLES.length) | 0; } while (si === gen.lastStyle && STYLES.length > 1);
    let ci; do { ci = (rnd() * CAMS.length) | 0; } while (ci === gen.lastCam && CAMS.length > 1);
    gen.lastStyle = si; gen.lastCam = ci;
    plan.style = STYLES[si]; plan.cam = CAMS[ci];
    plan.R0 = plan.kind === 'CORKSCREW' ? range(6, 7) : range(7, 9.5);
    // wall colours: chambers wear their course colour; tunnels drift toward the course coming next
    plan.c1 = (plan.chamber ? cols[plan.course] : cols[gen.upcoming]).clone();
    plan.c2 = accentOf(plan.c1);
    plan.speed = plan.chamber ? range(20, 26) : range(64, 84) * (PHONE ? 0.9 : 1);
    plan.turnSign = rnd() < 0.5 ? -1 : 1;
    plans.push(plan);
    return plan;
  }

  // ================= building a piece: samples, tube mesh, props =================
  const segs = []; // built pieces, in order
  const phaseLog = [];
  let builtEnd = 0, carryN = null, carryPhi = 0, carryRoll = 0, ringPh = 0, hexPh = 0, helPh = 0, noisePh = 0;
  const tmpA = new Vector3(), tmpB = new Vector3();

  function buildPiece(k) {
    const plan = plans[k], prev = plans[k - 1] || plan, next = plans[k + 1] || plan;
    // 1) sample the spans of this piece densely and resample at roughly DS spacing
    const pts = [];
    for (let i = plan.i0; i < plan.i1; i++) {
      const p0 = CP[Math.max(0, i - 1)], p1 = CP[i], p2 = CP[i + 1], p3 = CP[i + 2] || CP[i + 1];
      const n = Math.max(2, Math.ceil(p1.distanceTo(p2) / DS));
      for (let s = 0; s < n; s++) pts.push(crPoint(p0, p1, p2, p3, s / n, new Vector3()));
    }
    pts.push(CP[plan.i1].clone());
    const n = pts.length;
    const S = new Float32Array(n), P = pts, T = [], NN = [], BB = [];
    for (let j = 0; j < n; j++) {
      if (j) S[j] = S[j - 1] + pts[j].distanceTo(pts[j - 1]);
      const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)];
      let t = new Vector3().subVectors(b, a);
      if (j === n - 1) { const q = CP[plan.i1 + 1]; if (q) t = crPoint(CP[plan.i1 - 1] || CP[plan.i1], CP[plan.i1], q, CP[plan.i1 + 2] || q, 0.02, new Vector3()).sub(CP[plan.i1]); }
      T.push(t.normalize());
    }
    // parallel-transport frame, carried over from the previous piece so the tube twists continuously
    let nPrev = carryN ? carryN.clone() : new Vector3().crossVectors(T[0], UP).normalize();
    for (let j = 0; j < n; j++) {
      const nn = nPrev.clone().addScaledVector(T[j], -nPrev.dot(T[j])).normalize();
      NN.push(nn); BB.push(new Vector3().crossVectors(T[j], nn)); nPrev = nn;
    }
    const len = S[n - 1];
    // 2) per-sample radius, chamber weight, style blend and camera parameters (blended with neighbours near the ends)
    const B = 30;
    const blendW = s => { const ds = Math.min(s, len - s); return ds < B ? 0.5 * (1 - smooth(ds / B)) : 0; };
    const other = s => (s < len / 2 ? prev : next);
    const R = new Float32Array(n), CH = new Float32Array(n), AMP = new Float32Array(n), PHI = new Float32Array(n), ROLL = new Float32Array(n);
    const SIDE = new Float32Array(n), SPD = new Float32Array(n), FOVA = new Float32Array(n), LOOK = new Float32Array(n);
    const W1 = [], W2 = [], C1 = [], C2 = [];
    const chamberW = x => { const d = Math.abs(x - 0.5) * 2; return d < 0.92 ? 0.5 + 0.5 * Math.cos(Math.PI * d / 0.92) : 0; };
    let phi = carryPhi, roll = carryRoll, chSum = 0;
    for (let j = 0; j < n; j++) chSum += plan.chamber ? chamberW(S[j] / len) : 0;
    const cam = plan.cam, rollTurn = cam.roll === 'turn' ? plan.turnSign * TAU / len : 0;
    for (let j = 0; j < n; j++) {
      const s = S[j], x = s / len, bw = blendW(s), o = other(s);
      const ch = plan.chamber ? chamberW(x) : 0;
      let r = plan.R0;
      if (plan.kind === 'THROAT') r *= 1 - 0.5 * Math.pow(Math.sin(Math.PI * x), 2);
      if (plan.kind === 'BREATH') r *= 1 + 0.25 * Math.sin(s * 0.11) * Math.sin(Math.PI * x);
      r = MathUtils.lerp(r, o.R0, bw);
      if (plan.chamber) r = MathUtils.lerp(r, plan.RC, Math.pow(ch, 0.8));
      R[j] = r; CH[j] = ch;
      // camera: tunnels use the piece's move; chambers circle the planet (ORBIT 1 turn, SPIRAL 2 turns, FLYBY a quick pass)
      let amp, dphi, droll = 0, side, sway = 0;
      if (plan.chamber) {
        const turns = plan.kind === 'SPIRAL' ? 2 : plan.kind === 'ORBIT' ? 1 : 0.12;
        amp = MathUtils.lerp(cam.amp, plan.kind === 'FLYBY' ? 0.6 : (plan.kind === 'SPIRAL' ? 0.62 - 0.22 * Math.abs(x - 0.5) * 2 : 0.52), Math.pow(ch, 0.6));
        dphi = cam.phi * (1 - ch) + plan.turnSign * turns * TAU * (ch / Math.max(1, chSum));
        side = 0; LOOK[j] = (plan.kind === 'FLYBY' ? 0.75 : 0.5) * ch;
      } else {
        amp = cam.amp; side = cam.side * plan.turnSign; sway = cam.sway;
        dphi = plan.turnSign * cam.phi * DS + (sway ? sway * 0.035 * Math.cos(s * 0.035) * DS : 0);
        droll = (typeof cam.roll === 'number' ? cam.roll * plan.turnSign * DS : rollTurn * DS * smooth(Math.min(x, 1 - x) * 6));
        LOOK[j] = 0;
      }
      const oc = o.cam, oAmp = o.chamber ? oc.amp : oc.amp;
      AMP[j] = MathUtils.lerp(amp, oAmp, bw) * r;
      SIDE[j] = MathUtils.lerp(side, o.chamber ? 0 : oc.side * o.turnSign, bw);
      SPD[j] = MathUtils.lerp(MathUtils.lerp(plan.speed, plan.speed * 0.32, Math.pow(ch, 0.7)), o.speed, bw);
      FOVA[j] = MathUtils.lerp(plan.chamber ? -6 * ch : (cam.fov || 0), o.chamber ? 0 : (oc.fov || 0), bw);
      const stepLen = j ? S[j] - S[j - 1] : 0;
      phi += dphi * (stepLen / DS); roll += droll * (stepLen / DS);
      PHI[j] = phi; ROLL[j] = roll;
      const st = plan.style, os = o.style;
      W1.push(st.w1.map((v, q) => MathUtils.lerp(v, os.w1[q], bw)));
      W2.push(st.w2.map((v, q) => MathUtils.lerp(v, os.w2[q], bw)));
      C1.push(plan.c1.clone().lerp(o.c1, bw)); C2.push(plan.c2.clone().lerp(o.c2, bw));
    }
    carryN = NN[n - 1].clone(); carryPhi = PHI[n - 1]; carryRoll = ROLL[n - 1];

    // 3) tube mesh: one ring of vertices per sample; pattern phases are integrated so they stay continuous across pieces
    const V = n * (RADIAL + 1);
    const pos = new Float32Array(V * 3), aA = new Float32Array(V * 4), aB = new Float32Array(V * 4), aW1 = new Float32Array(V * 4), aW2 = new Float32Array(V * 2), aC1 = new Float32Array(V * 3), aC2 = new Float32Array(V * 3);
    const dir = new Vector3();
    for (let j = 0; j < n; j++) {
      if (j) {
        const d = S[j] - S[j - 1], st = plan.style;
        ringPh = (ringPh + d / st.ringP) % 4096; hexPh = (hexPh + d / st.hexP) % 4096; helPh = (helPh + d / st.helP) % 4096; noisePh = (noisePh + d * 0.075) % 8192;
      }
      for (let r = 0; r <= RADIAL; r++) {
        const a = r / RADIAL, o = j * (RADIAL + 1) + r;
        dir.copy(NN[j]).multiplyScalar(Math.cos(a * TAU)).addScaledVector(BB[j], Math.sin(a * TAU));
        pos[o * 3] = P[j].x + dir.x * R[j]; pos[o * 3 + 1] = P[j].y + dir.y * R[j]; pos[o * 3 + 2] = P[j].z + dir.z * R[j];
        aA.set([a, ringPh, hexPh, helPh], o * 4); aB.set([noisePh, CH[j], R[j], 0], o * 4);
        aW1.set(W1[j], o * 4); aW2.set(W2[j], o * 2);
        aC1.set([C1[j].r, C1[j].g, C1[j].b], o * 3); aC2.set([C2[j].r, C2[j].g, C2[j].b], o * 3);
      }
    }
    const idx = new (V > 65535 ? Uint32Array : Uint16Array)((n - 1) * RADIAL * 6);
    let q = 0;
    for (let j = 0; j < n - 1; j++) for (let r = 0; r < RADIAL; r++) {
      const a = j * (RADIAL + 1) + r, b = a + RADIAL + 1;
      idx[q++] = a; idx[q++] = b; idx[q++] = a + 1; idx[q++] = b; idx[q++] = b + 1; idx[q++] = a + 1;
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(pos, 3));
    g.setAttribute('aA', new BufferAttribute(aA, 4)); g.setAttribute('aB', new BufferAttribute(aB, 4));
    g.setAttribute('aW1', new BufferAttribute(aW1, 4)); g.setAttribute('aW2', new BufferAttribute(aW2, 2));
    g.setAttribute('aC1', new BufferAttribute(aC1, 3)); g.setAttribute('aC2', new BufferAttribute(aC2, 3));
    g.setIndex(new BufferAttribute(idx, 1));
    g.computeBoundingSphere();
    const group = new Group(); scene.add(group);
    group.add(new Mesh(g, tubeMat));

    // 4) streaks flying past inside the tube
    {
      const m = Math.round(len * (PHONE ? 1.4 : 2.8)), sp = new Float32Array(m * 6), sc = new Float32Array(m * 6);
      for (let i = 0; i < m; i++) {
        const j = (rnd() * (n - 8)) | 0, j2 = j + 2 + ((rnd() * 6) | 0), ang = rnd() * TAU, rr = R[j] * range(0.2, 0.86);
        tmpA.copy(NN[j]).multiplyScalar(Math.cos(ang) * rr).addScaledVector(BB[j], Math.sin(ang) * rr);
        sp.set([P[j].x + tmpA.x, P[j].y + tmpA.y, P[j].z + tmpA.z, P[j2].x + tmpA.x, P[j2].y + tmpA.y, P[j2].z + tmpA.z], i * 6);
        const c = rnd() < 0.6 ? new Color('#dff8ff') : (rnd() < 0.5 ? plan.c1 : plan.c2);
        sc.set([0, 0, 0, c.r, c.g, c.b], i * 6);
      }
      const sg = new BufferGeometry(); sg.setAttribute('position', new BufferAttribute(sp, 3)); sg.setAttribute('color', new BufferAttribute(sc, 3));
      group.add(new LineSegments(sg, streakMat));
    }

    // 5) gates: chamber mouths, and now and then a gate inside a tunnel
    const gates = [];
    const gateAt = (j, c, rf) => {
      const gg = new Group(); gg.position.copy(P[j]); gg.lookAt(tmpB.copy(P[j]).add(T[j])); group.add(gg);
      const rad = R[j] * rf;
      gg.add(new Mesh(new TorusGeometry(rad, 0.14, 8, 120), new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.95, blending: AdditiveBlending, depthWrite: false })));
      const hex = new LineSegments(new EdgesGeometry(new TorusGeometry(rad * 0.82, 0.01, 2, pick([3, 6, 8]))), new LineBasicMaterial({ color: c, transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false }));
      gg.add(hex); gates.push(hex);
    };
    if (plan.chamber) { gateAt(Math.round(n * 0.06), plan.c1, 0.9); gateAt(Math.round(n * 0.94), plan.c1, 0.9); }
    else if (rnd() < 0.55) { const m = 1 + ((rnd() * 3) | 0); for (let i = 0; i < m; i++) gateAt(Math.round(n * (0.3 + 0.4 * i / Math.max(1, m - 1) * (m > 1 ? 1 : 0))), rnd() < 0.5 ? plan.c1 : plan.c2, 0.88); }

    // 6) the course planet in a chamber
    let planet = null;
    if (plan.chamber) {
      const ci = plan.course, col = cols[ci], jm = (n / 2) | 0;
      const pr = (plan.kind === 'FLYBY' ? 3.6 : 4.4) + Math.min(SITES[ci] ? SITES[ci].chapters.length : 0, 12) * 0.15;
      const pg = new Group(); pg.position.copy(P[jm]); group.add(pg);
      const mat = new ShaderMaterial({
        uniforms: { uTime, uColor: { value: col }, uDim: { value: 1 } },
        vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vO;
          void main(){ vO = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform float uTime; uniform vec3 uColor; uniform float uDim; varying vec3 vN; varying vec3 vV; varying vec3 vO;
          void main(){
            float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
            float lat = smoothstep(0.82, 1.0, abs(sin(vO.y * 13.0 + uTime * 0.7)));
            float lon = smoothstep(0.94, 1.0, abs(sin(atan(vO.z, vO.x) * 10.0 - uTime * 0.4)));
            float scan = smoothstep(0.97, 1.0, sin(vO.y * 3.0 - uTime * 2.0));
            vec3 c = uColor * (0.05 + 0.18 * lat + 0.1 * lon + 0.4 * scan) + uColor * f * 1.1 + vec3(1.0) * f * f * 0.2;
            gl_FragColor = vec4(c * (0.2 + 0.8 * uDim), 1.0); ${TAIL} }`
      });
      const body = new Mesh(planetGeo, mat); body.scale.setScalar(pr); pg.add(body);
      const shell = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(pr * range(1.3, 1.5), pick([0, 1]))),
        new LineBasicMaterial({ color: col, transparent: true, opacity: 0.32, blending: AdditiveBlending, depthWrite: false }));
      pg.add(shell);
      const rings = [];
      const nr = plan.kind === 'FLYBY' ? 1 : 1 + ((rnd() * 3) | 0);
      for (let i = 0; i < nr; i++) {
        const rm = new ShaderMaterial({
          uniforms: { uColor: { value: i ? accentOf(col) : col }, uTime, uDim: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
          vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
          fragmentShader: `uniform vec3 uColor; uniform float uTime; uniform float uDim; varying vec2 vP;
            void main(){ float r = length(vP); float a = atan(vP.y, vP.x);
              float bands = 0.3 + 0.7 * pow(0.5 + 0.5 * sin(r * 7.0), 3.0);
              float dash = step(0.3, fract(a * 16.0 / 6.2832 + uTime * 0.04));
              gl_FragColor = vec4(uColor * bands * (0.18 + 0.3 * dash) * uDim, 1.0); ${TAIL} }`
        });
        const r0 = pr * (1.7 + i * 0.9), ring = new Mesh(new RingGeometry(r0, r0 + pr * (i ? 0.25 : 1.0), 160, 1), rm);
        ring.rotation.set(Math.PI / 2 + range(-0.6, 0.6), range(-0.5, 0.5), 0); ring.userData.spin = range(-0.12, 0.12); pg.add(ring); rings.push(ring);
      }
      const glow = new Sprite(new SpriteMaterial({ map: glowTex, color: col, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.6 }));
      glow.scale.setScalar(pr * 6); pg.add(glow);
      let sats = null;
      const nc = SITES[ci] ? SITES[ci].chapters.length : 0;
      if (nc) {
        const sp = [];
        for (let i = 0; i < nc; i++) { const th = i / nc * TAU; sp.push(Math.cos(th) * pr * 3.3, Math.sin(th * 2) * 0.8, Math.sin(th) * pr * 3.3); }
        const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(sp, 3));
        sats = new Points(sg, new ShaderMaterial({
          uniforms: { uColor: { value: col }, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
          vertexShader: `uniform float uPR; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * 10.0 * (30.0 / -mv.z); }`,
          fragmentShader: `uniform vec3 uColor; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d);
            gl_FragColor = vec4((uColor * 0.6 + 0.5) * a, 1.0); ${TAIL} }`
        }));
        sats.rotation.x = range(-0.5, 0.5); pg.add(sats);
      }
      planet = { ci, c: pg.position, pr, mat, body, shell, rings, glow, sats, s: 0, dim: 1 };
    }

    const seg = { k, plan, s0: builtEnd, len, n, S, P, T, NN, BB, R, CH, AMP, PHI, ROLL, SIDE, SPD, FOVA, LOOK, group, gates, planet };
    if (planet) planet.s = builtEnd + S[(n / 2) | 0];
    builtEnd += len;
    phaseLog[k] = [ringPh, hexPh, helPh, noisePh];
    segs.push(seg);
    return seg;
  }

  function disposeSeg(seg) {
    scene.remove(seg.group);
    seg.group.traverse(o => {
      if (o.geometry && o.geometry !== planetGeo) o.geometry.dispose();
      if (o.material && o.material !== tubeMat && o.material !== streakMat) o.material.dispose();
    });
  }

  // keep plans one ahead of built pieces (a piece's last span needs the next piece's first control point)
  function ensureAhead(camS, maxBuild) {
    let built = 0;
    while (builtEnd - camS < AHEAD && built < maxBuild) {
      const nk = segs.length ? segs[segs.length - 1].k + 1 : 0;
      while (plans.length < nk + 2) planPiece();
      buildPiece(nk); built++;
    }
    while (segs.length > 2 && segs[0].s0 + segs[0].len < camS - BEHIND) disposeSeg(segs.shift());
  }

  // ================= sampling the built track =================
  const Q = { P: new Vector3(), T: new Vector3(), N: new Vector3(), B: new Vector3(), R: 0, ch: 0, amp: 0, phi: 0, roll: 0, side: 0, spd: 0, fova: 0, look: 0, seg: null };
  function at(s, out = Q) {
    let seg = segs[segs.length - 1];
    for (const g of segs) if (s < g.s0 + g.len) { seg = g; break; }
    let l = MathUtils.clamp(s - seg.s0, 0, seg.len), lo = 0, hi = seg.n - 1;
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (seg.S[m] <= l) lo = m; else hi = m; }
    const f = seg.S[hi] > seg.S[lo] ? (l - seg.S[lo]) / (seg.S[hi] - seg.S[lo]) : 0;
    const L = (arr) => arr[lo] + (arr[hi] - arr[lo]) * f;
    out.P.copy(seg.P[lo]).lerp(seg.P[hi], f); out.T.copy(seg.T[lo]).lerp(seg.T[hi], f).normalize();
    out.N.copy(seg.NN[lo]).lerp(seg.NN[hi], f).normalize(); out.B.copy(seg.BB[lo]).lerp(seg.BB[hi], f).normalize();
    out.R = L(seg.R); out.ch = L(seg.CH); out.amp = L(seg.AMP); out.phi = L(seg.PHI); out.roll = L(seg.ROLL);
    out.side = L(seg.SIDE); out.spd = L(seg.SPD); out.fova = L(seg.FOVA); out.look = L(seg.LOOK); out.seg = seg;
    return out;
  }
  const Q2 = { P: new Vector3(), T: new Vector3(), N: new Vector3(), B: new Vector3() };
  const offDir = (q, out) => out.copy(q.N).multiplyScalar(Math.cos(q.phi)).addScaledVector(q.B, Math.sin(q.phi));
  function camPoint(s, out, dirOut) { const q = at(s, Q2); offDir(q, tmpA); if (dirOut) dirOut.copy(tmpA); return out.copy(q.P).addScaledVector(tmpA, q.amp); }

  // ================= post processing (desktop only) =================
  let composer = null, warp = null;
  if (!PHONE) {
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(256, 256), 0.6, 0.45, 0.32));
    warp = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uSpeed: { value: 0 }, uCenter: { value: new Vector2(0.5, 0.5) } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uSpeed; uniform vec2 uCenter; varying vec2 vUv;
        void main(){
          vec2 d = vUv - uCenter; float k = uSpeed * 0.07;
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 8; i++) {
            float s = 1.0 - k * float(i) / 7.0;
            acc.r += texture2D(tDiffuse, uCenter + d * (s - 0.006 * uSpeed)).r;
            acc.g += texture2D(tDiffuse, uCenter + d * s).g;
            acc.b += texture2D(tDiffuse, uCenter + d * (s + 0.006 * uSpeed)).b;
          }
          vec3 c = acc / 8.0;
          c *= smoothstep(1.3, 0.35, length(d * vec2(1.2, 1.0)));
          c *= 0.97 + 0.03 * sin(gl_FragCoord.y * 1.6);
          gl_FragColor = vec4(c, 1.0);
        }`
    });
    composer.addPass(warp);
    composer.addPass(new OutputPass());
    composer.addPass(new FXAAPass());
  }

  // ================= HUD: reticle, chip, station strip, pause =================
  const ret = document.createElement('button');
  ret.type = 'button'; ret.className = 'reticle'; ret.setAttribute('aria-label', '定位到这门课程');
  ret.innerHTML = '<i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i><span class="rl"><b></b><em></em></span>';
  overlay.appendChild(ret);
  const retB = ret.querySelector('b'), retE = ret.querySelector('em');
  let retIdx = -1, retFlip = false, retLow = false;
  ret.addEventListener('click', () => { if (retIdx >= 0) pick2(retIdx); });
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
  let paused = false, running = false, visible = true;
  if (pauseBtn && !REDUCE) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener('click', () => {
      paused = !paused; pauseBtn.classList.toggle('on', paused); pauseBtn.textContent = paused ? '▶ 继续飞行' : '❚❚ 暂停飞行';
      if (paused) stop(); else if (visible && !document.hidden) play();
    });
  }
  function pick2(i) { if (SITES[i]) window.dispatchEvent(new CustomEvent('scene:pick', { detail: { id: SITES[i].id } })); }

  // ================= jump: re-plan everything after the next piece so the chosen course comes up, then warp there =================
  let warpTo = -1, dimSet = null;
  function jump(i) {
    if (!SITES[i]) return;
    const cur = at(camS).seg, keepK = cur.k + 1; // keep the current piece and the one after it (its points already shape ours)
    while (segs.length && segs[segs.length - 1].k > cur.k) disposeSeg(segs.pop());
    builtEnd = cur.s0 + cur.len;
    const keepPlan = plans[keepK];
    plans.length = keepK + 1;
    CP.length = keepPlan.i1 + 1;
    // restore generator state at the end of the kept plan
    gen.dir.subVectors(CP[CP.length - 1], CP[CP.length - 2]).normalize();
    // carried frame/phases must match the end of the current piece
    carryN = cur.NN[cur.n - 1].clone(); carryPhi = cur.PHI[cur.n - 1]; carryRoll = cur.ROLL[cur.n - 1];
    if (keepPlan.chamber && keepPlan.course === i) gen.since = 0;
    else {
      gen.since = 99; gen.upcoming = i;
      if (!keepPlan.chamber) { keepPlan.c1 = cols[i].clone(); keepPlan.c2 = accentOf(keepPlan.c1); }
    }
    rebuildPhases(cur);
    warpTo = i; boost = 1;
    ensureAhead(camS, 4);
    if (!running) frame(0);
  }
  // pattern phases are running sums; after dropping pieces, roll them back to the end of the current piece
  function rebuildPhases(cur) { const e = phaseLog[cur.k]; if (e) { ringPh = e[0]; hexPh = e[1]; helPh = e[2]; noisePh = e[3]; } }

  // ================= camera state =================
  let camS = 5, speed = 60, fov = 72, snap = true, boost = 0;
  let Wd = 1, Hd = 1, wide = false, lookYaw = 0, lookPitch = 0, dragging = false, dragX = 0, dragY = 0;
  const pos = new Vector3(), ahead = new Vector3(), tgt = new Vector3(), fwd = new Vector3(), right = new Vector3(), od = new Vector3();
  const qTarget = new Quaternion(), qCam = new Quaternion();
  const upT = new Vector3(), upS = new Vector3(0, 1, 0), upF = new Vector3(), back = new Vector3(), m4 = new Matrix4(), v = new Vector3(), qt = new Quaternion();
  canvas.addEventListener('pointerdown', e => { dragging = true; dragX = e.clientX; dragY = e.clientY; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    lookYaw = MathUtils.clamp(lookYaw + (e.clientX - dragX) * 0.004, -1.2, 1.2); lookPitch = MathUtils.clamp(lookPitch + (e.clientY - dragY) * 0.003, -0.7, 0.7);
    dragX = e.clientX; dragY = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

  window.__scene = {
    setMatch(ids) { dimSet = ids; SITES.forEach((s, i) => { if (stripBtns[i]) stripBtns[i].classList.toggle('dim', !!ids && ids.indexOf(s.id) < 0); }); if (!running) frame(0); },
    focus(id) { const i = SITES.findIndex(s => s.id === id); if (i >= 0) jump(i); },
    jump, camera,
    advance(sec) { for (let k = 0; k < sec * 60; k++) frame(1 / 60, true); frame(0); },
    info() { const q = at(camS); return { s: camS, ch: q.ch, kind: q.seg.plan.kind, chamber: q.seg.plan.chamber, course: q.seg.plan.chamber ? q.seg.plan.course : -1, style: q.seg.plan.style.name, cam: q.seg.plan.chamber ? q.seg.plan.kind : q.seg.plan.cam.name, segs: segs.length }; },
    pause() { if (!paused && pauseBtn) pauseBtn.click(); }, play() { if (paused && pauseBtn) pauseBtn.click(); }
  };

  // ================= sizing =================
  function resize(w, h) {
    Wd = Math.max(1, Math.round(w)); Hd = Math.max(1, Math.round(h));
    wide = Wd / Hd > 1.15;
    camera.aspect = Wd / Hd;
    if (wide) camera.setViewOffset(Wd, Hd, -Wd * 0.16, 0, Wd, Hd); else camera.setViewOffset(Wd, Hd, 0, -Hd * 0.14, Wd, Hd);
    camera.updateProjectionMatrix();
    renderer.setSize(Wd, Hd, false);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(Wd, Hd); }
    if (!running) frame(0);
  }

  // ================= frame =================
  let t = 0, firstFrame = true, ro = 0, fps = 0, fpsAcc = 0, fpsN = 0, lastChip = '', lastActive = -1;
  function frame(dt, noRender) {
    t += dt; uTime.value = t;
    ensureAhead(camS, dt ? 1 : 6);
    let q = at(camS);
    // speed follows the piece (surging in tunnels, slow in chambers); a jump warps at triple speed until the target chamber
    boost = Math.max(0, boost - dt * 0.5);
    let warpK = 0;
    if (warpTo >= 0) {
      const tg = segs.find(g => g.planet && g.planet.ci === warpTo && g.planet.s > camS - 5);
      if (!tg || tg.planet.s - camS > 70) warpK = 1; else warpTo = -1;
    }
    const vT = q.spd * (1 + boost * 0.4 + warpK * 2.2);
    speed += (vT - speed) * Math.min(1, dt * 2); if (snap) speed = vT;
    camS += speed * dt;
    q = at(camS);
    offDir(q, od);
    pos.copy(q.P).addScaledVector(od, q.amp);
    camPoint(camS + 22, ahead);
    const seg = q.seg, pl = seg.planet;
    tgt.copy(ahead); if (pl && q.look > 0) tgt.lerp(pl.c, q.look);
    fwd.subVectors(tgt, pos).normalize();
    // up points from the wall toward the axis, then rolled by the move's roll angle
    upT.copy(od).negate(); upT.addScaledVector(fwd, -upT.dot(fwd)).normalize();
    qt.setFromAxisAngle(fwd, q.roll); upT.applyQuaternion(qt);
    if (snap) upS.copy(upT); else upS.lerp(upT, Math.min(1, dt * 3)).normalize();
    // side look (tracking shot)
    if (Math.abs(q.side) > 0.001) { qt.setFromAxisAngle(upS, q.side); fwd.applyQuaternion(qt); }
    right.crossVectors(fwd, upS).normalize(); upF.crossVectors(right, fwd); back.copy(fwd).negate();
    m4.makeBasis(right, upF, back);
    camera.position.copy(pos);
    // damped orientation: follow the target smoothly so tight turns never whip the view
    qTarget.setFromRotationMatrix(m4);
    if (snap) qCam.copy(qTarget); else if (dt) qCam.slerp(qTarget, 1 - Math.exp(-dt * 5));
    camera.quaternion.copy(qCam);
    const sh = REDUCE ? 0 : 0.001 + 0.003 * (1 - q.ch);
    if (!dragging) { const k = Math.pow(0.08, dt); lookYaw *= k; lookPitch *= k; }
    camera.rotateY(-lookYaw + (Math.sin(t * 13.1) + Math.sin(t * 7.3)) * sh);
    camera.rotateX(-lookPitch + Math.sin(t * 11.7 + 1.3) * sh);
    const fT = (PHONE ? 80 : 70) + q.fova + MathUtils.clamp((speed - 30) / 50, 0, 1) * 14 + warpK * 22;
    fov += (fT - fov) * Math.min(1, dt * 2.2); if (snap) fov = fT;
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    snap = false;
    if (noRender) return;

    // props
    for (const g of segs) {
      for (const h of g.gates) h.rotation.z += dt * 0.5;
      const P2 = g.planet;
      if (P2) {
        P2.body.rotation.y += dt * 0.3; P2.shell.rotation.y -= dt * 0.18;
        for (const r of P2.rings) r.rotation.z += dt * r.userData.spin;
        if (P2.sats) P2.sats.rotation.y += dt * 0.45;
        const want = !dimSet || dimSet.indexOf(SITES[P2.ci].id) >= 0 ? 1 : 0.15;
        P2.dim += (want - P2.dim) * (dt ? Math.min(1, dt * 5) : 1);
        const dq = camera.position.distanceTo(P2.c);
        P2.mat.uniforms.uDim.value = P2.dim; for (const r of P2.rings) r.material.uniforms.uDim.value = P2.dim;
        P2.glow.material.opacity = 0.55 * P2.dim * MathUtils.clamp((dq - 10) / 50, 0.1, 1);
      }
    }
    if (warp) {
      warp.uniforms.uSpeed.value = REDUCE ? 0 : MathUtils.clamp((speed - 24) / 60, 0, 1.4);
      v.copy(ahead).project(camera);
      if (v.z < 1) warp.uniforms.uCenter.value.set(MathUtils.clamp(v.x * 0.5 + 0.5, 0.2, 0.8), MathUtils.clamp(v.y * 0.5 + 0.5, 0.2, 0.8));
    }

    // HUD target: the planet in this chamber, else the next planet ahead
    let tp = null;
    for (const g of segs) if (g.planet && g.planet.s > camS - (g === seg ? g.len : 8)) { tp = g.planet; break; }
    const inCh = q.ch >= 0.3 && !!pl;
    if (inCh) tp = pl;
    if (tp) {
      const ti = tp.ci, dist = Math.max(0, Math.round((tp.s - camS) * 10));
      v.copy(tp.c).project(camera);
      const sx = (v.x * 0.5 + 0.5) * Wd, sy = (-v.y * 0.5 + 0.5) * Hd;
      const dCam = camera.position.distanceTo(tp.c);
      const px = MathUtils.clamp(tp.pr * 2.6 / dCam * Hd / (2 * Math.tan(fov * Math.PI / 360)), 46, Math.min(Wd, Hd) * 0.42);
      const onScr = v.z < 1 && sx > px * 0.3 && sx < Wd - px * 0.3 && sy > 70 && sy < Hd - 60;
      const op = onScr ? MathUtils.clamp(1.6 - dCam / 90, 0, 1) * (0.35 + 0.65 * tp.dim) : 0;
      ret.style.transform = 'translate3d(' + (sx - px / 2).toFixed(1) + 'px,' + (sy - px / 2).toFixed(1) + 'px,0)';
      ret.style.width = ret.style.height = px.toFixed(1) + 'px';
      ret.style.opacity = op.toFixed(3);
      ret.style.pointerEvents = op > 0.2 ? 'auto' : 'none';
      const flip = sx + px / 2 + 240 > Wd;
      if (flip !== retFlip) { retFlip = flip; ret.classList.toggle('flip', flip); }
      const low = sy - px / 2 < 200; // keep the label clear of the station chip in the top-right corner
      if (low !== retLow) { retLow = low; ret.classList.toggle('low', low); }
      if (retIdx !== ti) { retIdx = ti; ret.style.setProperty('--c', COLORS[ti % COLORS.length]); retB.textContent = SITES[ti].title; }
      if ((ro += dt) > 0.1 || dt === 0) {
        ro = 0;
        const lockTxt = inCh ? 'LOCKED · ' + (SITES[ti].chapters.length ? SITES[ti].chapters.length + ' 页' : '交互讲义') : 'TARGET · ' + String(dist).padStart(4, '0') + ' m';
        if (retE.textContent !== lockTxt) retE.textContent = lockTxt;
        const ct = (warpTo >= 0 ? 'W' : inCh ? 'O' : 'N') + ti;
        if (chip && ct !== lastChip) {
          lastChip = ct; chip.hidden = false; chip.style.setProperty('--c', COLORS[ti % COLORS.length]);
          chip.innerHTML = '<span class="k">' + (warpTo >= 0 ? '⟫ WARP JUMP · 跃迁中' : inCh ? '▣ ORBITING · 环绕中' : '▸ NEXT STATION · 下一站') + '</span><b></b>';
          chip.querySelector('b').textContent = String(ti + 1).padStart(2, '0') + '  ' + SITES[ti].title;
          chip.onclick = () => pick2(ti);
        }
        if (lastActive !== ti) { if (stripBtns[lastActive]) stripBtns[lastActive].classList.remove('on'); if (stripBtns[ti]) stripBtns[ti].classList.add('on'); lastActive = ti; }
      }
    } else ret.style.opacity = '0';
    if (readout && (ro === 0 || dt === 0)) {
      const p = seg.plan;
      readout.textContent = 'SPD ' + String(Math.round(speed * 12)).padStart(4, '0') + ' km/s  ' + (p.chamber ? p.kind : p.kind + ' · ' + p.style.name + ' · ' + p.cam.name) + '  FPS ' + fps;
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
    const dt = Math.min(timer.getDelta(), 0.05);
    fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
    if (frames < 90) {
      frames++; const ms = now - last; last = now; if (frames > 10) slowSum += ms;
      if (frames === 90 && slowSum / 80 > 30 && composer) { composer = null; dpr = 1; renderer.setPixelRatio(1); renderer.setSize(Wd, Hd, false); }
    }
    frame(dt);
  }
  function play() { if (running || REDUCE || paused) return; running = true; timer.reset(); last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  ensureAhead(camS, 8);
  if (REDUCE) { // a still frame inside the first chamber
    const g = segs.find(x => x.planet); if (g) camS = g.planet.s - 12;
    ensureAhead(camS, 8); snap = true;
  }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? play() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { visible && !document.hidden ? play() : stop(); });
  new ResizeObserver(es => { const c = es[0].contentRect; resize(c.width, c.height); }).observe(hero);
}

const go = () => { try { start(); } catch (e) { console.warn('3D scene disabled: ' + (e && (e.stack || e.message) || e)); } };
if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 600 }); else setTimeout(go, 60);
