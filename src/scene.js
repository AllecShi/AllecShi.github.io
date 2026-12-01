// 首页 3D 场景：中心核心 + 每门课程一颗行星（轨道、拖尾、数据光束）+ 章节卫星 + 星空 + 透视网格。
// 构建：npm run build → assets/scene.js（IIFE，本地 file:// 也能运行）。
// 与页面的接口：读取 window.SITES / window.SITE_COLORS；点击行星派发 window 事件 'scene:pick' {detail:{id}}；
// 页面可调用 window.__scene.setMatch(ids|null) 让不匹配的行星变暗、__scene.focus(id) 高亮某颗行星。
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, SphereGeometry, IcosahedronGeometry,
  EdgesGeometry, LineSegments, LineBasicMaterial, ShaderMaterial, BufferGeometry, Float32BufferAttribute,
  Points, Color, Vector3, Vector2, Raycaster, AdditiveBlending, Line, PlaneGeometry, Sprite, SpriteMaterial,
  CanvasTexture, Timer, WebGLRenderTarget, HalfFloatType
} from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const SITES = window.SITES || [];
const COLORS = window.SITE_COLORS || ['#38e8ff'];
const hero = document.querySelector('.hero');
const canvas = document.getElementById('gl');
const labelBox = document.getElementById('labels');
const readout = document.getElementById('readout');

const mqPhone = matchMedia('(max-width: 899px), (pointer: coarse)');
const mqReduce = matchMedia('(prefers-reduced-motion: reduce)');
const PHONE = mqPhone.matches;
const REDUCE = mqReduce.matches;

const TAIL = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;

function glowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(0.25, 'rgba(255,255,255,.45)');
  r.addColorStop(0.6, 'rgba(255,255,255,.08)'); r.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = r; g.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

function start() {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false });
  } catch (e) { return; }
  if (!renderer.getContext()) return;
  renderer.setClearColor(0x05070d, 1);
  let dpr = PHONE ? 1 : Math.min(window.devicePixelRatio || 1, 1.75);
  renderer.setPixelRatio(dpr);

  const scene = new Scene();
  const camera = new PerspectiveCamera(PHONE ? 52 : 42, 1, 0.1, 600);
  const sys = new Group(); scene.add(sys);
  const glowTex = glowTexture();
  const uTime = { value: 0 };

  // ---------- starfield ----------
  {
    const n = PHONE ? 900 : 2600, pos = [], size = [], ph = [], col = [];
    const tint = [new Color('#9fdcff'), new Color('#ffffff'), new Color('#c9a8ff'), new Color('#ffd9a8')];
    for (let i = 0; i < n; i++) {
      const r = 90 + Math.random() * 220, th = Math.random() * Math.PI * 2, u = Math.random() * 2 - 1, s = Math.sqrt(1 - u * u);
      pos.push(r * s * Math.cos(th), r * u * 0.7, r * s * Math.sin(th));
      size.push(0.6 + Math.pow(Math.random(), 3) * 2.6); ph.push(Math.random() * 6.283);
      const c = tint[(Math.random() * tint.length) | 0]; col.push(c.r, c.g, c.b);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setAttribute('aSize', new Float32BufferAttribute(size, 1));
    g.setAttribute('aPhase', new Float32BufferAttribute(ph, 1));
    g.setAttribute('color', new Float32BufferAttribute(col, 3));
    const m = new ShaderMaterial({
      uniforms: { uTime, uPR: { value: dpr } },
      vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `
        attribute float aSize; attribute float aPhase; uniform float uTime; uniform float uPR;
        varying float vA; varying vec3 vC;
        void main(){
          vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPR * (260.0 / -mv.z) * 1.6;
          vA = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase * 0.25) + aPhase * 7.0);
          vC = color;
        }`,
      fragmentShader: `
        varying float vA; varying vec3 vC;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d); a *= a;
          gl_FragColor = vec4(vC * a * vA, 1.0);
          ${TAIL}
        }`
    });
    const stars = new Points(g, m); stars.frustumCulled = false; scene.add(stars);
    scene.userData.stars = stars;
  }

  // ---------- nebula glow behind the system (the canvas is opaque) ----------
  if (PHONE) [['#2f5cff', 0.22, 150, 0, 0], ['#7a4dff', 0.16, 90, 10, -4], ['#13c8ff', 0.10, 60, -8, 3]].forEach(([c, o, sc, x, y]) => {
    const sp = new Sprite(new SpriteMaterial({ map: glowTex, color: c, transparent: true, blending: AdditiveBlending, depthWrite: false, depthTest: false, opacity: o }));
    sp.scale.setScalar(sc); sp.position.set(x, y, 0); sp.renderOrder = -10; scene.add(sp);
  });

  // ---------- grid floor ----------
  {
    const g = new PlaneGeometry(260, 260, 1, 1);
    const m = new ShaderMaterial({
      uniforms: { uTime, uColor: { value: new Color('#1fd3ff') } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `varying vec2 vP; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vP = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `
        uniform float uTime; uniform vec3 uColor; varying vec2 vP;
        float gridLine(vec2 p, float s){ vec2 g = abs(fract(p / s - 0.5) - 0.5) / fwidth(p / s); return 1.0 - min(min(g.x, g.y), 1.0); }
        void main(){
          float r = length(vP);
          float l = gridLine(vP, 4.0) * 0.35 + gridLine(vP, 20.0) * 0.6;
          float fade = smoothstep(95.0, 8.0, r);
          float ring = smoothstep(1.6, 0.0, abs(r - mod(uTime * 9.0, 110.0))) * 0.55;
          float a = (l * 0.2 + ring * (0.15 + l * 0.8)) * fade * fade;
          gl_FragColor = vec4(uColor * a, 1.0);
          ${TAIL}
        }`
    });
    const floor = new Mesh(g, m); floor.rotation.x = -Math.PI / 2; floor.position.y = -9;
    scene.add(floor);
  }

  // ---------- core ----------
  const core = new Group(); sys.add(core);
  const coreMat = new ShaderMaterial({
    uniforms: { uTime, uC1: { value: new Color('#6ff6ff') }, uC2: { value: new Color('#7a5cff') } },
    transparent: true,
    vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vO;
      void main(){ vO = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float uTime; uniform vec3 uC1; uniform vec3 uC2; varying vec3 vN; varying vec3 vV; varying vec3 vO;
      void main(){
        float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
        float bands = 0.5 + 0.5 * sin(vO.y * 6.0 - uTime * 2.2);
        float pulse = 0.75 + 0.25 * sin(uTime * 1.7);
        vec3 c = mix(uC2, uC1, f) * (0.35 + 0.4 * bands) + uC1 * f * 1.6 * pulse;
        gl_FragColor = vec4(c, 0.92);
        ${TAIL}
      }`
  });
  core.add(new Mesh(new SphereGeometry(2.1, 48, 32), coreMat));
  const ico = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(3.4, 1)),
    new LineBasicMaterial({ color: '#7fe9ff', transparent: true, opacity: 0.55, blending: AdditiveBlending, depthWrite: false }));
  core.add(ico);
  const ico2 = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(4.6, 0)),
    new LineBasicMaterial({ color: '#b48cff', transparent: true, opacity: 0.35, blending: AdditiveBlending, depthWrite: false }));
  core.add(ico2);
  {
    const shell = new IcosahedronGeometry(5.6, PHONE ? 3 : 4);
    const dots = new Points(shell, new ShaderMaterial({
      uniforms: { uTime, uPR: { value: dpr } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `uniform float uTime; uniform float uPR; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = uPR * 2.2 * (40.0 / -mv.z);
          vA = 0.25 + 0.75 * smoothstep(0.6, 1.0, sin(position.y * 1.4 + uTime * 1.8) * 0.5 + 0.5); }`,
      fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
          gl_FragColor = vec4(vec3(0.45, 0.9, 1.0) * vA, 1.0); ${TAIL} }`
    }));
    core.add(dots); core.userData.dots = dots;
  }
  const coreGlow = new Sprite(new SpriteMaterial({ map: glowTex, color: '#3fd8ff', transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.8 }));
  coreGlow.scale.setScalar(16); core.add(coreGlow);

  // ---------- planets ----------
  const planets = [];
  const N = SITES.length;
  const R0 = 8.5, DR = N > 6 ? 18 / (N - 1) : 3.3;
  const planetGeo = new SphereGeometry(1, 40, 24);
  const hitGeo = new SphereGeometry(2.2, 12, 8);
  SITES.forEach((s, i) => {
    const col = new Color(COLORS[i % COLORS.length]);
    const r = R0 + i * DR;
    const orbit = new Group();
    orbit.rotation.x = (i % 2 ? 1 : -1) * (0.06 + 0.035 * i);
    orbit.rotation.z = (i % 3 - 1) * 0.07;
    sys.add(orbit);

    // orbit ring with a bright trail behind the planet
    const seg = 220, pos = [], a = [];
    for (let k = 0; k <= seg; k++) { const t = k / seg, th = t * Math.PI * 2; pos.push(Math.cos(th) * r, 0, Math.sin(th) * r); a.push(t); }
    const rg = new BufferGeometry();
    rg.setAttribute('position', new Float32BufferAttribute(pos, 3));
    rg.setAttribute('aT', new Float32BufferAttribute(a, 1));
    const ringMat = new ShaderMaterial({
      uniforms: { uHead: { value: 0 }, uColor: { value: col }, uDim: { value: 1 } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute float aT; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uHead; uniform vec3 uColor; uniform float uDim; varying float vT;
        void main(){ float d = fract(uHead - vT); float a = 0.10 + 0.95 * pow(1.0 - d, 7.0);
          gl_FragColor = vec4(uColor * a * uDim, 1.0); ${TAIL} }`
    });
    orbit.add(new Line(rg, ringMat));

    // beam from the core to the planet (position computed in the shader from uEnd)
    const bseg = 48, bp = [], bt = [];
    for (let k = 0; k <= bseg; k++) { bp.push(0, 0, 0); bt.push(k / bseg); }
    const bg = new BufferGeometry();
    bg.setAttribute('position', new Float32BufferAttribute(bp, 3));
    bg.setAttribute('aT', new Float32BufferAttribute(bt, 1));
    const beamMat = new ShaderMaterial({
      uniforms: { uEnd: { value: new Vector3() }, uColor: { value: col }, uTime, uDim: { value: 1 }, uPh: { value: i * 0.37 } },
      transparent: true, depthWrite: false, blending: AdditiveBlending,
      vertexShader: `attribute float aT; uniform vec3 uEnd; varying float vT; void main(){ vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(uEnd * aT, 1.0); }`,
      fragmentShader: `uniform vec3 uColor; uniform float uTime; uniform float uDim; uniform float uPh; varying float vT;
        void main(){ float p = fract(vT * 1.0 - uTime * 0.35 - uPh); float pulse = smoothstep(0.0, 0.08, p) * smoothstep(0.22, 0.08, p);
          float a = (0.05 + pulse * 0.9) * smoothstep(0.12, 0.3, vT) * smoothstep(1.0, 0.85, vT);
          gl_FragColor = vec4(uColor * a * uDim, 1.0); ${TAIL} }`
    });
    const beam = new Line(bg, beamMat); beam.frustumCulled = false; orbit.add(beam);

    // planet body
    const size = 0.8 + Math.min(s.chapters.length, 12) * 0.045;
    const pMat = new ShaderMaterial({
      uniforms: { uTime, uColor: { value: col }, uDim: { value: 1 }, uHot: { value: 0 } },
      vertexShader: `varying vec3 vN; varying vec3 vV; varying vec3 vO;
        void main(){ vO = position; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform float uTime; uniform vec3 uColor; uniform float uDim; uniform float uHot; varying vec3 vN; varying vec3 vV; varying vec3 vO;
        void main(){
          float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.4);
          float lat = smoothstep(0.86, 1.0, abs(sin(vO.y * 9.0 + uTime * 0.8)));
          vec3 base = uColor * (0.10 + 0.18 * lat);
          vec3 c = base + uColor * f * (1.4 + uHot * 1.6) + vec3(1.0) * f * f * 0.35;
          gl_FragColor = vec4(c * (0.25 + 0.75 * uDim), 1.0); ${TAIL} }`
    });
    const holder = new Group(); orbit.add(holder);
    const body = new Mesh(planetGeo, pMat); body.scale.setScalar(size); holder.add(body);
    const shell = new LineSegments(new EdgesGeometry(new IcosahedronGeometry(size * 1.45, 0)),
      new LineBasicMaterial({ color: col, transparent: true, opacity: 0.5, blending: AdditiveBlending, depthWrite: false }));
    holder.add(shell);
    const glow = new Sprite(new SpriteMaterial({ map: glowTex, color: col, transparent: true, blending: AdditiveBlending, depthWrite: false, opacity: 0.75 }));
    glow.scale.setScalar(size * 6.5); holder.add(glow);
    const hit = new Mesh(hitGeo, new LineBasicMaterial({ visible: false })); hit.userData.idx = i; holder.add(hit);

    // chapter satellites
    let sats = null;
    const nc = s.chapters.length;
    if (nc) {
      const sp = [];
      for (let k = 0; k < nc; k++) { const th = k / nc * Math.PI * 2; sp.push(Math.cos(th) * size * 2.3, Math.sin(th * 3) * 0.12, Math.sin(th) * size * 2.3); }
      const sg = new BufferGeometry(); sg.setAttribute('position', new Float32BufferAttribute(sp, 3));
      sats = new Points(sg, new ShaderMaterial({
        uniforms: { uColor: { value: col }, uPR: { value: dpr }, uDim: { value: 1 } }, transparent: true, depthWrite: false, blending: AdditiveBlending,
        vertexShader: `uniform float uPR; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * mv; gl_PointSize = uPR * 5.0 * (40.0 / -mv.z); }`,
        fragmentShader: `uniform vec3 uColor; uniform float uDim; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d);
          gl_FragColor = vec4((uColor * 0.6 + 0.5) * a * uDim, 1.0); ${TAIL} }`
      }));
      sats.rotation.x = 0.5; holder.add(sats);
    }

    // label
    const lb = document.createElement('button');
    lb.type = 'button'; lb.className = 'plabel'; lb.style.setProperty('--c', COLORS[i % COLORS.length]);
    lb.innerHTML = '<i></i><b></b><span></span>';
    lb.querySelector('b').textContent = s.title;
    lb.querySelector('span').textContent = String(i + 1).padStart(2, '0') + ' · ' + (nc ? nc + ' 页' : '交互讲义');
    lb.addEventListener('click', () => pick(i));
    lb.addEventListener('pointerenter', () => { hoverIdx = i; });
    lb.addEventListener('pointerleave', () => { if (hoverIdx === i) hoverIdx = -1; });
    labelBox.appendChild(lb);

    const speed = 0.11 * Math.pow(R0 / r, 1.5);
    planets.push({ id: s.id, r, orbit, holder, body, shell, glow, sats, hit, pMat, ringMat, beamMat, lb, speed,
      ang: i * 2.39996 + 0.6, dim: 1, dimT: 1, hot: 0, w: 0, h: 0, size });
  });

  // ---------- post processing (desktop only) ----------
  let composer = null, bloom = null;
  if (!PHONE) {
    // canvas MSAA is useless behind the composer; antialias its render target instead
    composer = new EffectComposer(renderer, new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }));
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(256, 256), 0.9, 0.55, 0.14);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());
  }

  // ---------- sizing ----------
  let W = 1, H = 1, wide = false;
  const Rmax = R0 + (N - 1) * DR + 2;
  function resize(w, h) {
    W = Math.max(1, Math.round(w)); H = Math.max(1, Math.round(h));
    wide = W / H > 1.15;
    camera.aspect = W / H;
    // fit the outer orbit: on wide screens the system sits right of the title (centre at 70% width),
    // on narrow screens below it. fw/fh = half-extent available to the system, in NDC units.
    const tanV = Math.tan(camera.fov * Math.PI / 360);
    const fw = wide ? 0.56 : 1.0, fh = wide ? 0.8 : 0.55;
    camElev = wide ? 0.42 : 0.78;
    baseDist = Math.max(Rmax * (wide ? 1.2 : 1.05) / (tanV * camera.aspect * fw), Rmax * Math.sin(camElev) * 1.25 / (tanV * fh), 30);
    if (wide) camera.setViewOffset(W, H, -W * 0.2, 0, W, H);
    else camera.setViewOffset(W, H, 0, -H * 0.16, W, H);
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
    if (composer) { composer.setPixelRatio(dpr); composer.setSize(W, H); bloom.resolution.set(W / 2, H / 2); }
    if (REDUCE) frame(0);
  }
  let baseDist = 60, camElev = 0.42;

  // ---------- interaction ----------
  const ray = new Raycaster(), ptr = new Vector2(9, 9);
  let hoverIdx = -1, rayIdx = -1, dragging = false, dragX = 0, yaw = 0, yawV = 0, par = new Vector2(), parT = new Vector2();
  const hits = planets.map(p => p.hit);
  canvas.addEventListener('pointermove', e => {
    ptr.set(e.offsetX / W * 2 - 1, -(e.offsetY / H) * 2 + 1);
    parT.set(ptr.x, ptr.y);
    if (dragging) { const dx = e.clientX - dragX; dragX = e.clientX; yawV = dx * 0.004; yaw += yawV; }
  });
  canvas.addEventListener('pointerleave', () => { ptr.set(9, 9); parT.set(0, 0); rayIdx = -1; });
  canvas.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse') return;
    dragging = true; dragX = e.clientX; downX = e.clientX; downY = e.clientY; canvas.setPointerCapture(e.pointerId);
  });
  let downX = 0, downY = 0;
  canvas.addEventListener('pointerup', e => {
    if (e.pointerType === 'mouse') { dragging = false; if (Math.hypot(e.clientX - downX, e.clientY - downY) > 4) return; }
    ptr.set(e.offsetX / W * 2 - 1, -(e.offsetY / H) * 2 + 1);
    ray.setFromCamera(ptr, camera);
    const h = ray.intersectObjects(hits, false)[0];
    if (h) pick(h.object.userData.idx);
  });
  function pick(i) { window.dispatchEvent(new CustomEvent('scene:pick', { detail: { id: planets[i].id } })); }

  window.__scene = {
    setMatch(ids) { planets.forEach(p => { p.dimT = !ids || ids.indexOf(p.id) >= 0 ? 1 : 0.12; }); if (REDUCE) frame(0); },
    focus(id) { hoverIdx = planets.findIndex(p => p.id === id); }
  };

  // label sizes are measured once (after fonts settle), never per frame
  function measure() { planets.forEach(p => { p.w = p.lb.offsetWidth; p.h = p.lb.offsetHeight; }); }
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

  // ---------- loop ----------
  const timer = new Timer();
  const v = new Vector3(), rects = [];
  let t = 0, running = false, raf = 0, firstFrame = true, ro = 0, frames = 0, slowSum = 0, last = performance.now();

  function frame(dt) {
    t += dt; uTime.value = t;
    if (!dragging) { yawV *= 0.94; yaw += yawV + dt * 0.035; }
    par.lerp(parT, 0.04);
    const dist = baseDist;
    const elev = camElev;
    camera.position.set(Math.sin(yaw) * Math.cos(elev) * dist + par.x * 3, Math.sin(elev) * dist + par.y * 3, Math.cos(yaw) * Math.cos(elev) * dist);
    camera.lookAt(0, -1.2, 0);
    camera.updateMatrixWorld();

    core.rotation.y += dt * 0.25; ico.rotation.x += dt * 0.18; ico2.rotation.z -= dt * 0.12;
    core.userData.dots.rotation.y -= dt * 0.08;
    scene.userData.stars.rotation.y += dt * 0.004;

    // raycast hover (desktop only)
    if (!PHONE && ptr.x < 2) { ray.setFromCamera(ptr, camera); const h = ray.intersectObjects(hits, false)[0]; rayIdx = h ? h.object.userData.idx : -1; }
    const hov = hoverIdx >= 0 ? hoverIdx : rayIdx;
    canvas.style.cursor = rayIdx >= 0 ? 'pointer' : (dragging ? 'grabbing' : 'grab');

    rects.length = 0;
    const order = [];
    planets.forEach((p, i) => {
      p.ang += dt * p.speed;
      const x = Math.cos(p.ang) * p.r, z = Math.sin(p.ang) * p.r;
      p.holder.position.set(x, 0, z);
      p.body.rotation.y += dt * 0.5; p.shell.rotation.y -= dt * 0.35; p.shell.rotation.x += dt * 0.2;
      if (p.sats) p.sats.rotation.y += dt * 0.9;
      p.ringMat.uniforms.uHead.value = (p.ang / (Math.PI * 2)) % 1;
      p.beamMat.uniforms.uEnd.value.set(x, 0, z);
      p.dim += (p.dimT - p.dim) * Math.min(1, dt * 6 || 1);
      p.hot += ((hov === i ? 1 : 0) - p.hot) * Math.min(1, dt * 8 || 1);
      p.pMat.uniforms.uDim.value = p.dim; p.pMat.uniforms.uHot.value = p.hot;
      p.ringMat.uniforms.uDim.value = p.dim; p.beamMat.uniforms.uDim.value = p.dim * (1 + p.hot * 2);
      if (p.sats) p.sats.material.uniforms.uDim.value = p.dim;
      p.glow.material.opacity = (0.55 + p.hot * 0.5) * p.dim;
      p.holder.scale.setScalar(1 + p.hot * 0.25);
      // project label
      p.holder.getWorldPosition(v); v.project(camera);
      const sx = (v.x * 0.5 + 0.5) * W, sy = (-v.y * 0.5 + 0.5) * H;
      p.sx = sx; p.sy = sy - p.size * 26 - 16; p.depth = v.z;
      order.push(p);
    });
    // declutter: nearer planets and the hovered one win; overlapping farther labels fade out
    order.sort((a, b) => (b.hot - a.hot) || (a.depth - b.depth));
    for (const p of order) {
      const r = { x: p.sx - p.w / 2, y: p.sy - p.h, w: p.w, h: p.h };
      const off = r.x < 4 || r.x + r.w > W - 4 || r.y < 56 || r.y + r.h > H - 8;
      let clash = off;
      if (!clash) for (const q of rects) if (r.x < q.x + q.w + 6 && q.x < r.x + r.w + 6 && r.y < q.y + q.h + 4 && q.y < r.y + r.h + 4) { clash = true; break; }
      if (!clash) rects.push(r);
      const show = !clash && p.dim > 0.5;
      p.lb.style.transform = 'translate3d(' + r.x.toFixed(1) + 'px,' + r.y.toFixed(1) + 'px,0)';
      if (p.shown !== show) { p.shown = show; p.lb.classList.toggle('off', !show); }
      if ((p.hot > 0.5) !== p.hotOn) { p.hotOn = p.hot > 0.5; p.lb.classList.toggle('hot', p.hotOn); }
    }

    if (composer) composer.render(); else renderer.render(scene, camera);
    if (readout && (ro += dt) > 0.12) {
      ro = 0;
      const deg = ((yaw * 180 / Math.PI) % 360 + 360) % 360;
      readout.textContent = 'AZ ' + deg.toFixed(1).padStart(5, '0') + '°  T+' + t.toFixed(1) + 's  FPS ' + fps;
    }
    if (firstFrame) { firstFrame = false; window.__sceneOK = true; document.documentElement.classList.add('gl-on'); }
  }
  let fps = 0, fpsAcc = 0, fpsN = 0;

  function loop(now) {
    raf = requestAnimationFrame(loop);
    timer.update(now);
    const dt = Math.min(timer.getDelta(), 0.05);
    fpsAcc += dt; fpsN++; if (fpsAcc > 0.5) { fps = Math.round(fpsN / fpsAcc); fpsAcc = 0; fpsN = 0; }
    // adaptive quality: if the first ~90 frames are slow, drop bloom and pixel ratio
    if (frames < 90) {
      frames++; const ms = now - last; last = now; if (frames > 10) slowSum += ms;
      if (frames === 90 && slowSum / 80 > 30) {
        composer = null; dpr = 1; renderer.setPixelRatio(1); renderer.setSize(W, H, false);
      }
    }
    frame(dt);
  }
  function play() { if (running || REDUCE) return; running = true; timer.reset(); last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  let visible = true;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible && !document.hidden ? play() : stop(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { visible && !document.hidden ? play() : stop(); });
  new ResizeObserver(es => { const c = es[0].contentRect; resize(c.width, c.height); }).observe(hero);
  if (REDUCE) { yaw = 0.6; }
}

const go = () => { try { start(); } catch (e) { console.warn('3D scene disabled: ' + (e && (e.stack || e.message) || e)); } };
if ('requestIdleCallback' in window) requestIdleCallback(go, { timeout: 600 }); else setTimeout(go, 60);
