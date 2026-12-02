// 首页 3D 场景：FPV 穿越机视角沿闭合航线飞行——在时空隧道里高速穿行，到达每门课程（行星）时绕它盘旋一圈，再加速冲进下一段隧道。
// 构建：npm run build → assets/scene.js（IIFE，本地 file:// 也能运行）。
// 与页面的接口：读取 window.SITES / window.SITE_COLORS；派发 window 事件 'scene:pick' {detail:{id}}；
// window.__scene = { setMatch(ids|null), focus(id), seek(u), seekStation(i), pause(), play(), stations, tunnels }
// 注意：不要给 EffectComposer 用 samples>0 的渲染目标，真机 D3D11 显卡上会整屏空白（2026-12-02）。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, IcosahedronGeometry, EdgesGeometry,
  LineSegments, LineBasicMaterial, ShaderMaterial, BufferGeometry, Float32BufferAttribute, Points, Color,
  Vector3, Vector2, Matrix4, AdditiveBlending, Sprite, SpriteMaterial, CanvasTexture, Timer, WebGLRenderTarget,
  HalfFloatType, CatmullRomCurve3, Curve, TubeGeometry, TorusGeometry, RingGeometry, BackSide, DoubleSide, MathUtils,
  MeshBasicMaterial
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
const smooth = (a, b, x) => { const t = MathUtils.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.45)');
  r.addColorStop(0.6, 'rgba(255,255,255,.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

// a slice [u0,u1] of the closed flight curve, so tunnels can be built with TubeGeometry
class SubCurve extends Curve {
  constructor(base, u0, u1) { super(); this.base = base; this.u0 = u0; this.u1 = u1; }
  getPoint(t, target = new Vector3()) { let u = this.u0 + (this.u1 - this.u0) * t; u -= Math.floor(u); return this.base.getPointAt(u, target); }
}

function start() {
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false }); } catch (e) { return; }
  if (!renderer.getContext()) return;
  renderer.setClearColor(0x04050b, 1);
  let dpr = PHONE ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(60, 1, 0.1, 3000);
  const glowTex = glowTexture();
  const uTime = { value: 0 };
  const N = Math.max(SITES.length, 1);
  const cols = SITES.map((s, i) => new Color(COLORS[i % COLORS.length]));

  // ================= flight path =================
  // stations sit on a big ring; at each one the path corkscrews once around the planet, between them it runs through a wavy tunnel
  const Rb = 70 + N * 14, UP = new Vector3(0, 1, 0);
  const stations = SITES.map((s, i) => {
    const th = i / N * Math.PI * 2;
    const c = new Vector3(Math.cos(th) * Rb, Math.sin(i * 1.9) * 16, Math.sin(th) * Rb);
    const o = new Vector3(Math.cos(th), 0, Math.sin(th)), d = new Vector3(-Math.sin(th), 0, Math.cos(th));
    const pr = 2.6 + Math.min(s.chapters.length, 12) * 0.11; // planet radius
    return { i, id: s.id, c, o, d, pr, ro: 12 + pr };
  });
  const ctrl = [];
  stations.forEach((st, i) => {
    const h = 7; // corkscrew rise over one loop
    for (let k = 0; k < 8; k++) {
      const ph = k / 8 * Math.PI * 2;
      ctrl.push(st.c.clone().addScaledVector(st.o, Math.cos(ph) * st.ro).addScaledVector(st.d, Math.sin(ph) * st.ro).addScaledVector(UP, (k / 8 - 0.5) * h));
    }
    const nx = stations[(i + 1) % N];
    const a = st.c.clone().addScaledVector(st.o, st.ro).addScaledVector(UP, h / 2);
    const b = nx.c.clone().addScaledVector(nx.o, nx.ro).addScaledVector(UP, -h / 2);
    const side = new Vector3().subVectors(b, a).cross(UP).normalize();
    for (const s of [0.18, 0.36, 0.52, 0.68, 0.84]) {
      ctrl.push(a.clone().lerp(b, s).addScaledVector(side, Math.sin(s * Math.PI * 2 + i) * 13).addScaledVector(UP, Math.sin(s * Math.PI * 3 + i * 1.3) * 9));
    }
  });
  const curve = new CatmullRomCurve3(ctrl, true, 'centripetal');
  const L = curve.getLength();
  const M = 3000;
  const S = { pos: [], tan: [], near: new Float32Array(M), st: new Int16Array(M) };
  for (let j = 0; j < M; j++) {
    const u = j / M, p = curve.getPointAt(u), t = curve.getTangentAt(u);
    S.pos.push(p); S.tan.push(t);
    let best = 0, bd = 1e9;
    stations.forEach((st, k) => { const dd = p.distanceTo(st.c); if (dd < bd) { bd = dd; best = k; } });
    S.st[j] = best; S.near[j] = smooth(stations[best].ro + 24, stations[best].ro + 5, bd);
  }
  // u of each station = sample closest to its planet; tunnels = runs of samples far from every planet
  stations.forEach(st => {
    let bj = 0, bd = 1e9;
    for (let j = 0; j < M; j++) { if (S.st[j] !== st.i) continue; const dd = S.pos[j].distanceTo(st.c); if (dd < bd) { bd = dd; bj = j; } }
    st.u = bj / M;
  });
  const tunnels = [];
  {
    const inT = j => S.near[((j % M) + M) % M] < 0.02;
    let j0 = 0; while (inT(j0) && j0 < M) j0++; // start scanning from a non-tunnel sample
    let run = -1;
    for (let k = 1; k <= M; k++) {
      const j = j0 + k;
      if (inT(j) && run < 0) run = j;
      if (!inT(j) && run >= 0) { tunnels.push([run / M, j / M]); run = -1; }
    }
  }
  const sample = u => { u -= Math.floor(u); const f = u * M, j = Math.floor(f) % M; return { j, f: f - Math.floor(f), j2: (j + 1) % M }; };

  // ================= background: stars + far time core =================
  {
    const n = PHONE ? 1400 : 3600, pos = [], size = [], ph = [], col = [];
    const tint = [new Color('#9fdcff'), new Color('#ffffff'), new Color('#c9a8ff'), new Color('#ffd9a8')];
    for (let i = 0; i < n; i++) {
      const r = 500 + Math.random() * 700, th = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u);
      pos.push(r * s * Math.cos(th), r * u, r * s * Math.sin(th));
      size.push(0.8 + Math.pow(Math.random(), 3) * 3); ph.push(Math.random() * 6.283);
      const c = tint[(Math.random() * tint.length) | 0]; col.push(c.r, c.g, c.b);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setAttribute('aSize', new Float32BufferAttribute(size, 1));
    g.setAttribute('aPhase', new Float32BufferAttribute(ph, 1));
    g.setAttribute('color', new Float32BufferAttribute(col, 3));
    const stars = new Points(g, new ShaderMaterial({
      uniforms: { uTime, uPR: { value: dpr } }, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute float aSize; attribute float aPhase; uniform float uTime; uniform float uPR; varying float vA; varying vec3 vC;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPR * 1.6; vA = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase * 0.25) + aPhase * 7.0); vC = color; }`,
      fragmentShader: `varying float vA; varying vec3 vC; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); a *= a;
          gl_FragColor = vec4(vC * a * vA, 1.0); ${TAIL} }`
    }));
    stars.frustumCulled = false; scene.add(stars);
  }
  const core = new Group(); scene.add(core);
  {
    core.add(new LineSegments(new EdgesGeometry(new IcosahedronGeometry(26, 1)),
      new LineBasicMaterial({ color: '#4fd8ff', transparent: true, opacity: 0.35, blending: AdditiveBlending, depthWrite: false })));
    core.add(new LineSegments(new EdgesGeometry(new IcosahedronGeometry(38, 0)),
      new LineBasicMaterial({ color: '#9a7bff', transparent: true, opacity: 0.25, blending: AdditiveBlending, depthWrite: false })));
    const g = new Sprite(new SpriteMaterial({ map: glowTex, color: '#3a7bff', transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.5 }));
    g.scale.setScalar(150); core.add(g);
  }

  // ================= tunnels =================
  const portals = [];
  const streakPos = [], streakCol = [];
  tunnels.forEach(([u0, u1]) => {
    const len = (u1 - u0) * L;
    const sub = new SubCurve(curve, u0, u1);
    // colour blends from the station behind to the station ahead
    const ca = cols[S.st[sample(u0 - 0.002).j]] || cols[0], cb = cols[S.st[sample(u1 + 0.002).j]] || cols[0];
    const geo = new TubeGeometry(sub, Math.max(24, Math.round(len / 1.5)), 4.6, PHONE ? 18 : 28, false);
    const mat = new ShaderMaterial({
      uniforms: { uTime, uLen: { value: len }, uA: { value: ca }, uB: { value: cb }, uGain: { value: PHONE ? 0.6 : 0.5 } },
      transparent: true, depthWrite: false, blending: AdditiveBlending, side: BackSide,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uTime; uniform float uLen; uniform vec3 uA; uniform vec3 uB; uniform float uGain; varying vec2 vUv;
        float line(float x, float w){ float d = abs(fract(x) - 0.5); return smoothstep(w, 0.0, 0.5 - d); }
        void main(){
          float s = vUv.x * uLen;                 // distance along the tunnel
          float a = vUv.y;                        // angle around it
          float rings = line(s / 7.0, 0.05) * 0.75;
          float ribs = line(a * 14.0, 0.035) * 0.35;
          float swirl = pow(0.5 + 0.5 * sin((a * 3.0 + s * 0.045 - uTime * 0.9) * 6.2832), 6.0);
          float flow = pow(0.5 + 0.5 * sin(s * 0.35 - uTime * 7.0 + a * 6.2832 * 2.0), 18.0);
          vec3 c = mix(uA, uB, smoothstep(0.1, 0.9, vUv.x));
          vec3 col = c * (0.05 + rings + ribs + swirl * 0.4) + mix(c, vec3(1.0), 0.35) * flow * 0.35;
          float edge = smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);
          gl_FragColor = vec4(col * edge * uGain, 1.0); ${TAIL} }`
    });
    scene.add(new Mesh(geo, mat));

    // portal rings at both mouths
    [[u0, ca], [u1, cb]].forEach(([uu, c]) => {
      const w = uu - Math.floor(uu), p = curve.getPointAt(w), t = curve.getTangentAt(w);
      const g = new Group(); g.position.copy(p); g.lookAt(p.clone().add(t)); scene.add(g);
      g.add(new Mesh(new TorusGeometry(5.6, 0.12, 8, 96), new MeshBasicMaterial({ color: c, transparent: true, opacity: 0.95, blending: AdditiveBlending, depthWrite: false })));
      const hex = new LineSegments(new EdgesGeometry(new TorusGeometry(7.4, 0.01, 2, 6)), new LineBasicMaterial({ color: c, transparent: true, opacity: 0.6, blending: AdditiveBlending, depthWrite: false }));
      g.add(hex); g.userData.spin = hex; portals.push(g);
    });

    // warp streaks inside the tunnel: short segments along the path at random angles
    const n = Math.round(len * (PHONE ? 3 : 7));
    for (let k = 0; k < n; k++) {
      const ua = u0 + Math.random() * (u1 - u0), seg = (2 + Math.random() * 7) / L;
      const A = sample(ua), B = sample(ua + seg);
      const pa = S.pos[A.j], pb = S.pos[B.j], ta = S.tan[A.j];
      const side = new Vector3().crossVectors(ta, UP).normalize(), up = new Vector3().crossVectors(side, ta).normalize();
      const ang = Math.random() * Math.PI * 2, r = 1.2 + Math.random() * 2.9;
      const off = side.multiplyScalar(Math.cos(ang) * r).addScaledVector(up, Math.sin(ang) * r);
      streakPos.push(pa.x + off.x, pa.y + off.y, pa.z + off.z, pb.x + off.x, pb.y + off.y, pb.z + off.z);
      const c = Math.random() < 0.6 ? new Color('#e6fbff') : (Math.random() < 0.5 ? ca : cb);
      streakCol.push(c.r * 0.15, c.g * 0.15, c.b * 0.15, c.r, c.g, c.b);
    }
  });
  if (streakPos.length) {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(streakPos, 3));
    g.setAttribute('color', new Float32BufferAttribute(streakCol, 3));
    const lines = new LineSegments(g, new LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, blending: AdditiveBlending, depthWrite: false }));
    lines.frustumCulled = false; scene.add(lines);
  }

  // ================= planets (one per course) =================
  const planetGeo = new SphereGeometry(1, 48, 32);
  stations.forEach((st, i) => {
    const col = cols[i], g = new Group(); g.position.copy(st.c); scene.add(g); st.g = g;
    st.mat = new ShaderMaterial({
      uniforms: { uTime, uColor: { value: col }, uDim: { value: 1 } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vO;
        void main(){ vO = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uTime; uniform vec3 uColor; uniform float uDim; varying vec3 vN; varying vec3 vV; varying vec3 vO;
        void main(){
          float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
          float lat = smoothstep(0.82, 1.0, abs(sin(vO.y * 11.0 + uTime * 0.7)));
          float lon = smoothstep(0.93, 1.0, abs(sin(atan(vO.z, vO.x) * 8.0 - uTime * 0.4)));
          vec3 c = uColor * (0.06 + 0.2 * lat + 0.1 * lon) + uColor * f * 1.15 + vec3(1.0) * f * f * 0.22;
          gl_FragColor = vec4(c * (0.2 + 0.8 * uDim), 1.0); ${TAIL} }`
    });
    const body = new Mesh(planetGeo, st.mat); body.scale.setScalar(st.pr); g.add(body); st.body = body;
    const shell = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(st.pr * 1.35, 1)),
      new LineBasicMaterial({ color: col, transparent: true, opacity: 0.35, blending: AdditiveBlending, depthWrite: false }));
    g.add(shell); st.shell = shell;
    const ring = new Mesh(new RingGeometry(st.pr * 1.7, st.pr * 2.6, 128, 1), new ShaderMaterial({
      uniforms: { uColor: { value: col }, uTime, uDim: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending, side: DoubleSide,
      vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uTime; uniform float uDim; varying vec2 vP;
        void main(){ float r = length(vP); float a = atan(vP.y, vP.x);
          float bands = 0.35 + 0.65 * pow(0.5 + 0.5 * sin(r * 9.0), 3.0);
          float dash = step(0.35, fract(a * 12.0 / 6.2832 + uTime * 0.05));
          gl_FragColor = vec4(uColor * bands * (0.25 + 0.35 * dash) * uDim, 1.0); ${TAIL} }`
    }));
    ring.rotation.x = Math.PI / 2 - 0.35; ring.rotation.y = 0.2 * (i % 2 ? 1 : -1); g.add(ring); st.ring = ring;
    const glow = new Sprite(new SpriteMaterial({ map: glowTex, color: col, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.7 }));
    glow.scale.setScalar(st.pr * 7); g.add(glow); st.glow = glow;
    // chapter satellites
    const nc = SITES[i].chapters.length;
    if (nc) {
      const sp = [];
      for (let k = 0; k < nc; k++) { const th = k / nc * Math.PI * 2; sp.push(Math.cos(th) * st.pr * 3.2, Math.sin(th * 2) * 0.6, Math.sin(th) * st.pr * 3.2); }
      const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(sp, 3));
      st.sats = new Points(sg, new ShaderMaterial({
        uniforms: { uColor: { value: col }, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
        vertexShader: `uniform float uPR; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * 9.0 * (30.0 / -mv.z); }`,
        fragmentShader: `uniform vec3 uColor; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4((uColor * 0.6 + 0.5) * a, 1.0); ${TAIL} }`
      }));
      st.sats.rotation.x = 0.3; g.add(st.sats);
    }
    st.dim = 1; st.dimT = 1;
  });

  // ================= post processing (desktop only) =================
  let composer = null, warp = null;
  if (!PHONE) {
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType }));
    composer.addPass(new RenderPass(scene, camera));
    composer.addPass(new UnrealBloomPass(new Vector2(256, 256), 0.55, 0.45, 0.24));
    warp = new ShaderPass({
      uniforms: { tDiffuse: { value: null }, uSpeed: { value: 0 }, uCenter: { value: new Vector2(0.5, 0.5) } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform sampler2D tDiffuse; uniform float uSpeed; uniform vec2 uCenter; varying vec2 vUv;
        void main(){
          vec2 d = vUv - uCenter; float k = uSpeed * 0.055;
          vec3 acc = vec3(0.0);
          for (int i = 0; i < 8; i++) {
            float s = 1.0 - k * float(i) / 7.0;
            acc.r += texture2D(tDiffuse, uCenter + d * (s - 0.004 * uSpeed)).r;
            acc.g += texture2D(tDiffuse, uCenter + d * s).g;
            acc.b += texture2D(tDiffuse, uCenter + d * (s + 0.004 * uSpeed)).b;
          }
          vec3 c = acc / 8.0;
          c *= smoothstep(1.25, 0.3, length(d * vec2(1.25, 1.0)));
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
  let retIdx = -1, retFlip = false;
  ret.addEventListener('click', () => { if (retIdx >= 0) pick(retIdx); });

  const stripBtns = [];
  if (strip) {
    stations.forEach((st, i) => {
      const b = document.createElement('button');
      b.type = 'button'; b.style.setProperty('--c', COLORS[i % COLORS.length]);
      b.innerHTML = '<span>' + String(i + 1).padStart(2, '0') + '</span><b></b>';
      b.querySelector('b').textContent = SITES[i].title;
      b.title = '飞到：' + SITES[i].title;
      b.addEventListener('click', () => seekStation(i));
      strip.appendChild(b); stripBtns.push(b);
    });
    strip.hidden = false;
  }
  let paused = false, running = false;
  if (pauseBtn && !REDUCE) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener('click', () => {
      paused = !paused; pauseBtn.classList.toggle('on', paused); pauseBtn.textContent = paused ? '▶ 继续飞行' : '❚❚ 暂停飞行';
      if (paused) stop(); else if (visible && !document.hidden) play();
    });
  }
  function pick(i) { window.dispatchEvent(new CustomEvent('scene:pick', { detail: { id: stations[i].id } })); }

  // ================= camera state =================
  let u = stations.length ? stations[0].u - 0.012 : 0, speed = 30, fov = 60, bank = 0, snap = true, boost = 0;
  let W = 1, H = 1, wide = false, lookYaw = 0, lookPitch = 0, dragging = false, dragX = 0, dragY = 0;
  const pos = new Vector3(), ahead = new Vector3(), tgt = new Vector3(), fwd = new Vector3(), right = new Vector3(), upv = new Vector3();
  const rb = new Vector3(), ub = new Vector3(), back = new Vector3(), m4 = new Matrix4(), v = new Vector3();
  function lerpS(arr, s, out) { return out.copy(arr[s.j]).lerp(arr[s.j2], s.f); }
  function seek(nu) { u = nu - Math.floor(nu); snap = true; boost = 1; if (!running) frame(0); }
  function seekStation(i) { seek(stations[i].u - 40 / L); }

  canvas.addEventListener('pointerdown', e => { dragging = true; dragX = e.clientX; dragY = e.clientY; if (e.pointerType === 'mouse') canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => {
    if (!dragging) return;
    lookYaw = MathUtils.clamp(lookYaw + (e.clientX - dragX) * 0.004, -1.2, 1.2); lookPitch = MathUtils.clamp(lookPitch + (e.clientY - dragY) * 0.003, -0.7, 0.7);
    dragX = e.clientX; dragY = e.clientY;
  });
  const endDrag = () => { dragging = false; };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);

  window.__scene = {
    stations: stations.map(s => s.u), tunnels,
    setMatch(ids) { stations.forEach((st, i) => { st.dimT = !ids || ids.indexOf(st.id) >= 0 ? 1 : 0.15; if (stripBtns[i]) stripBtns[i].classList.toggle('dim', st.dimT < 1); }); if (!running) frame(0); },
    focus(id) { const i = stations.findIndex(s => s.id === id); if (i >= 0) seekStation(i); },
    seek, seekStation,
    pause() { if (!paused && pauseBtn) pauseBtn.click(); }, play() { if (paused && pauseBtn) pauseBtn.click(); }
  };

  // ================= sizing =================
  function resize(w, h) {
    W = Math.max(1, Math.round(w)); H = Math.max(1, Math.round(h));
    wide = W / H > 1.15;
    camera.aspect = W / H;
    // push the vanishing point away from the title: right on wide screens, down on narrow ones
    if (wide) camera.setViewOffset(W, H, -W * 0.17, 0, W, H); else camera.setViewOffset(W, H, 0, -H * 0.14, W, H);
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(W, H); warp.uniforms.uCenter.value.set(wide ? 0.67 : 0.5, wide ? 0.5 : 0.36); }
    if (!running) frame(0);
  }

  // ================= frame =================
  let t = 0, firstFrame = true, ro = 0, fps = 0, fpsAcc = 0, fpsN = 0, lastChip = '', lastActive = -1;
  function frame(dt) {
    t += dt; uTime.value = t;
    const s0 = sample(u);
    const near0 = S.near[s0.j] + (S.near[s0.j2] - S.near[s0.j]) * s0.f;
    // speed ramps: fast in tunnels, slow while circling a planet; a seek adds a short burst
    boost = Math.max(0, boost - dt * 0.8);
    const vT = MathUtils.lerp(20, PHONE ? 52 : 62, 1 - near0) * (1 + boost * 0.6);
    speed += (vT - speed) * Math.min(1, dt * 2.5);
    if (snap) speed = vT;
    u += speed * dt / L; u -= Math.floor(u);

    const s = sample(u);
    const near = S.near[s.j] + (S.near[s.j2] - S.near[s.j]) * s.f, tun = 1 - near;
    lerpS(S.pos, s, pos);
    lerpS(S.pos, sample(u + 9 / L), ahead);
    const stI = S.st[s.j], st = stations[stI];
    // look ahead, but swing toward the planet while orbiting it (the orbit shot)
    tgt.copy(ahead).lerp(st.c, near * 0.62);
    fwd.subVectors(tgt, pos).normalize();
    right.crossVectors(fwd, UP).normalize(); upv.crossVectors(right, fwd);
    // FPV bank: roll into the turn, capped at 25°
    const tA = S.tan[s.j], tB = S.tan[sample(u + 6 / L).j];
    const turn = tA.dot(right) - tB.dot(right); // >0 when the path turns left
    const bT = MathUtils.clamp(turn / 6 * speed * 0.32, -0.44, 0.44);
    bank += (bT - bank) * Math.min(1, dt * 3); if (snap) bank = bT;
    const cb = Math.cos(bank), sb = Math.sin(bank);
    rb.copy(right).multiplyScalar(cb).addScaledVector(upv, sb);
    ub.copy(upv).multiplyScalar(cb).addScaledVector(right, -sb);
    back.copy(fwd).negate();
    m4.makeBasis(rb, ub, back);
    camera.position.copy(pos);
    camera.quaternion.setFromRotationMatrix(m4);
    // subtle shake (stronger at speed) + drag-to-look that springs back
    const sh = REDUCE ? 0 : 0.0012 + 0.0035 * tun;
    if (!dragging) { const k = Math.pow(0.08, dt); lookYaw *= k; lookPitch *= k; }
    camera.rotateY(-lookYaw + (Math.sin(t * 13.1) + Math.sin(t * 7.3)) * sh);
    camera.rotateX(-lookPitch + Math.sin(t * 11.7 + 1.3) * sh);
    // FOV pump with speed
    const fT = (PHONE ? 68 : 56) + (PHONE ? 24 : 30) * tun + boost * 12;
    fov += (fT - fov) * Math.min(1, dt * 2.2); if (snap) fov = fT;
    camera.fov = fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    snap = false;

    // world animation
    core.rotation.y += dt * 0.05; core.rotation.x += dt * 0.02;
    for (const p of portals) p.userData.spin.rotation.z += dt * 0.6;
    stations.forEach(q => {
      q.body.rotation.y += dt * 0.35; q.shell.rotation.y -= dt * 0.2; q.ring.rotation.z += dt * 0.08;
      if (q.sats) q.sats.rotation.y += dt * 0.5;
      q.dim += (q.dimT - q.dim) * (dt ? Math.min(1, dt * 5) : 1);
      // the glow sprite would fill the screen up close, so fade it with camera distance
      const dq = camera.position.distanceTo(q.c);
      q.mat.uniforms.uDim.value = q.dim; q.ring.material.uniforms.uDim.value = q.dim; q.glow.material.opacity = 0.6 * q.dim * MathUtils.clamp((dq - 10) / 50, 0.08, 1);
    });
    if (warp) warp.uniforms.uSpeed.value = REDUCE ? 0 : MathUtils.clamp((speed - 20) / 42, 0, 1);

    // target: the station being orbited, else the next one ahead
    let ti = stI;
    if (near < 0.35) { let best = 1e9; stations.forEach((q, k) => { let d = q.u - u; d -= Math.floor(d); if (d < best) { best = d; ti = k; } }); }
    const tq = stations[ti];
    let du = tq.u - u; du -= Math.floor(du); if (du > 0.5) du = 0;
    const dist = Math.round(du * L * 10);
    // reticle around the target planet (continuous opacity, never toggled per frame)
    v.copy(tq.c).project(camera);
    const sx = (v.x * 0.5 + 0.5) * W, sy = (-v.y * 0.5 + 0.5) * H;
    const dCam = camera.position.distanceTo(tq.c);
    const px = MathUtils.clamp(tq.pr * 2.6 / dCam * H / (2 * Math.tan(fov * Math.PI / 360)), 46, Math.min(W, H) * 0.42);
    const onScr = v.z < 1 && sx > px * 0.3 && sx < W - px * 0.3 && sy > 70 && sy < H - 60;
    const op = onScr ? MathUtils.clamp(1.4 - dCam / 140, 0, 1) * (0.35 + 0.65 * tq.dim) : 0;
    ret.style.transform = 'translate3d(' + (sx - px / 2).toFixed(1) + 'px,' + (sy - px / 2).toFixed(1) + 'px,0)';
    ret.style.width = ret.style.height = px.toFixed(1) + 'px';
    ret.style.opacity = op.toFixed(3);
    ret.style.pointerEvents = op > 0.2 ? 'auto' : 'none';
    const flip = sx + px / 2 + 240 > W;
    if (flip !== retFlip) { retFlip = flip; ret.classList.toggle('flip', flip); }
    if (retIdx !== ti) { retIdx = ti; ret.style.setProperty('--c', COLORS[ti % COLORS.length]); retB.textContent = SITES[ti].title; }
    if ((ro += dt) > 0.1 || dt === 0) {
      ro = 0;
      const lockTxt = near > 0.35 ? 'LOCKED · ' + (SITES[ti].chapters.length ? SITES[ti].chapters.length + ' 页' : '交互讲义') : 'TARGET · ' + String(dist).padStart(4, '0') + ' m';
      if (retE.textContent !== lockTxt) retE.textContent = lockTxt;
      const ct = (near > 0.35 ? 'O' : 'N') + ti;
      if (chip && ct !== lastChip) {
        lastChip = ct; chip.hidden = false; chip.style.setProperty('--c', COLORS[ti % COLORS.length]);
        chip.innerHTML = '<span class="k">' + (near > 0.35 ? '▣ ORBITING · 环绕中' : '▸ NEXT STATION · 下一站') + '</span><b></b>';
        chip.querySelector('b').textContent = String(ti + 1).padStart(2, '0') + '  ' + SITES[ti].title;
        chip.onclick = () => pick(ti);
      }
      if (lastActive !== ti) { if (stripBtns[lastActive]) stripBtns[lastActive].classList.remove('on'); if (stripBtns[ti]) stripBtns[ti].classList.add('on'); lastActive = ti; }
      if (readout) readout.textContent = 'SPD ' + String(Math.round(speed * 12)).padStart(4, '0') + ' km/s  FOV ' + Math.round(fov) + '°  ' + (tun > 0.5 ? 'WARP' : 'ORBIT') + '  FPS ' + fps;
    }

    if (composer) composer.render(); else renderer.render(scene, camera);
    if (firstFrame) { firstFrame = false; window.__sceneOK = true; document.documentElement.classList.add('gl-on'); }
  }

  // ================= loop =================
  const timer = new Timer();
  let raf = 0, frames = 0, slowSum = 0, last = performance.now(), visible = true;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    timer.update(now);
    const dt = Math.min(timer.getDelta(), 0.05);
    fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
    // adaptive quality: if the first ~90 frames are slow, drop post-processing and pixel ratio
    if (frames < 90) {
      frames++; const ms = now - last; last = now; if (frames > 10) slowSum += ms;
      if (frames === 90 && slowSum / 80 > 30 && composer) { composer = null; dpr = 1; renderer.setPixelRatio(1); renderer.setSize(W, H, false); }
    }
    frame(dt);
  }
  function play() { if (running || REDUCE || paused) return; running = true; timer.reset(); last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  if (REDUCE && stations.length) { u = stations[0].u - 0.004; snap = true; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? play() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { visible && !document.hidden ? play() : stop(); });
  new ResizeObserver(es => { const c = es[0].contentRect; resize(c.width, c.height); }).observe(hero);
}

const go = () => { try { start(); } catch (e) { console.warn('3D scene disabled: ' + (e && (e.stack || e.message) || e)); } };
if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 600 }); else setTimeout(go, 60);
