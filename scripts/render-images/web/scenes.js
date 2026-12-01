import { THREE, C, stage, mat, rbox, panel, tube, arrowHead, sphere, cyl, torus, lathe, canvasTex, rr, lg, txt, lines, look, radial, hexA, shadowed } from "./kit.js";
import { services, work, laptop, dslr } from "./scenes-more.js";

const q = new URLSearchParams(location.search);
const W = +q.get("w");
const H = +q.get("h");

export async function run() {
  const name = q.get("scene");
  const all = { desk, ...services, ...work };
  const fn = all[name];
  if (!fn) throw new Error("unknown scene " + name);
  const s = await fn();
  s.renderer.render(s.scene, s.camera);
  // second frame so transmission / shadows settle
  s.renderer.render(s.scene, s.camera);
  window.__png = s.renderer.domElement.toDataURL("image/png");
}

const place = (o, p, r = [0, 0, 0], sc = 1) => {
  o.position.set(...p);
  o.rotation.set(...r);
  typeof sc === "number" ? o.scale.setScalar(sc) : o.scale.set(...sc);
  return o;
};

/* ================= HERO: purple-lit creative workspace (from the brand banner) ================= */
async function desk() {
  const s = stage({ w: W, h: H, accent: C.violet, glow2: C.magenta, fov: 30, exposure: 1.05 });
  const { scene, camera, key, rim } = s;
  key.position.set(-3, 9, 6);
  key.intensity = 1.8;
  rim.position.set(6, 5, -3);
  rim.intensity = 160;
  s.fill.intensity = 12;
  s.fill.position.set(-5, 3, 6);

  // dark wooden desk that catches the purple light
  const wood = canvasTex(2048, 1024, (x, cw, ch) => {
    x.fillStyle = lg(x, 0, 0, cw, 0, [[0, "#20121f"], [0.5, "#2c1826"], [1, "#1c0f1d"]]);
    x.fillRect(0, 0, cw, ch);
    for (let i = 0; i < 140; i++) {
      const y = (i / 140) * ch + Math.sin(i * 1.7) * 6;
      x.strokeStyle = `rgba(${i % 3 ? "70,40,60" : "15,8,14"},${0.25 + (i % 5) * 0.06})`;
      x.lineWidth = 1 + (i % 4);
      x.beginPath();
      x.moveTo(0, y);
      for (let px = 0; px <= cw; px += 64) x.lineTo(px, y + Math.sin(px / 180 + i) * 5);
      x.stroke();
    }
  });
  wood.wrapS = wood.wrapT = THREE.RepeatWrapping;
  const top = rbox(16, 0.3, 8, 0.06, new THREE.MeshPhysicalMaterial({ map: wood, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.18 }));
  top.position.set(0, -0.15, 0.6);
  top.receiveShadow = true;
  scene.add(top);

  // laptop running a video editor
  const editor = canvasTex(1600, 1040, (x, cw, ch) => {
    x.fillStyle = "#14111c";
    x.fillRect(0, 0, cw, ch);
    x.fillStyle = "#1c1826";
    x.fillRect(0, 0, cw, 50);
    x.fillRect(0, 50, 260, 620);
    x.fillRect(cw - 300, 50, 300, 620);
    lines(x, 24, 90, [180, 140, 200, 120, 170, 150, 190, 110, 160], 14, 46, "rgba(255,255,255,0.14)");
    lines(x, cw - 276, 90, [220, 160, 240, 140, 200, 180], 14, 46, "rgba(255,255,255,0.14)");
    [0, 1, 2, 3].forEach((i) => rr(x, cw - 276, 400 + i * 56, 250, 12, 6, i === 1 ? "#a855f7" : "rgba(255,255,255,0.1)"));
    // preview: sunset over mountains and a lake
    const px = 290, py = 80, pw = cw - 620, ph = 540;
    x.save();
    x.beginPath();
    x.rect(px, py, pw, ph);
    x.clip();
    x.fillStyle = lg(x, 0, py, 0, py + ph, [[0, "#2a1b6b"], [0.38, "#8f3fd0"], [0.58, "#ff8a5c"], [0.62, "#ffb36b"], [1, "#2a1440"]]);
    x.fillRect(px, py, pw, ph);
    radial(x, px + pw * 0.55, py + ph * 0.56, 150, "#ffd9a0", 0.95);
    const ridge = (base, amp, col, seed) => {
      x.fillStyle = col;
      x.beginPath();
      x.moveTo(px, py + ph);
      for (let i = 0; i <= 24; i++) {
        const t = i / 24;
        x.lineTo(px + t * pw, py + ph * base - Math.abs(Math.sin(t * 7 + seed)) * amp - Math.sin(t * 3 + seed) * amp * 0.4);
      }
      x.lineTo(px + pw, py + ph);
      x.fill();
    };
    ridge(0.62, 90, "#3b1d5e", 1);
    ridge(0.66, 60, "#24123d", 3);
    x.fillStyle = lg(x, 0, py + ph * 0.68, 0, py + ph, [[0, "#6d3a8c"], [1, "#1b0d2c"]]);
    x.fillRect(px, py + ph * 0.68, pw, ph * 0.32);
    radial(x, px + pw * 0.55, py + ph * 0.78, 110, "#ffb36b", 0.45);
    x.restore();
    // timeline
    x.fillStyle = "#100d17";
    x.fillRect(0, 690, cw, ch - 690);
    for (let i = 0; i < 26; i++) rr(x, 40 + i * 58, 712, 50, 32, 4, `hsl(${270 + (i % 5) * 12},45%,${30 + (i % 3) * 8}%)`);
    const track = (y, clips) => clips.forEach(([s0, w0, c]) => rr(x, s0, y, w0, 48, 8, c));
    track(770, [[40, 380, "#7c3aed"], [430, 260, "#a855f7"], [700, 520, "#6d28d9"], [1230, 330, "#8b3dff"]]);
    track(832, [[40, 300, "#0ea5e9"], [350, 460, "#38bdf8"], [820, 380, "#0284c7"]]);
    track(894, [[40, 620, "#16a34a"], [670, 300, "#22c55e"], [980, 560, "#15803d"]]);
    x.fillStyle = "rgba(255,255,255,0.15)";
    for (let i = 0; i < 300; i++) x.fillRect(40 + i * 5, 990 - Math.abs(Math.sin(i * 0.4)) * 26, 3, Math.abs(Math.sin(i * 0.4)) * 26 + 2);
    x.fillStyle = "#ffffff";
    x.fillRect(560, 700, 4, 320);
    x.beginPath();
    x.moveTo(548, 700);
    x.lineTo(576, 700);
    x.lineTo(562, 718);
    x.fill();
  });
  const lap = laptop({
    screenTex: editor,
    body: mat.metal("#45434f", { roughness: 0.34, envMapIntensity: 1.6 }),
    w: 3.9,
    d: 2.55,
    open: 1.86,
    kbBase: "#2e2c36",
    kbKey: "#121118",
    kbPad: "#3a3843",
  });
  place(lap, [0.15, 0, 0.35], [0, -0.32, 0]);
  scene.add(lap);

  // second screen with analytics
  const stats = canvasTex(900, 1200, (x, cw, ch) => {
    x.fillStyle = "#120e1c";
    x.fillRect(0, 0, cw, ch);
    txt(x, "Analytics", 50, 90, 46, "rgba(255,255,255,0.85)", 700);
    // spectrum
    for (let i = 0; i < 34; i++) {
      const h = 40 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 190;
      x.fillStyle = lg(x, 0, 380 - h, 0, 380, [[0, "#ec4899"], [1, "#8b3dff"]]);
      x.fillRect(50 + i * 24, 380 - h, 16, h);
    }
    // line chart
    x.strokeStyle = "#22c55e";
    x.lineWidth = 6;
    x.beginPath();
    for (let i = 0; i <= 20; i++) x.lineTo(50 + i * 40, 700 - i * 12 - Math.sin(i) * 30);
    x.stroke();
    x.strokeStyle = "#38bdf8";
    x.beginPath();
    for (let i = 0; i <= 20; i++) x.lineTo(50 + i * 40, 760 - i * 6 - Math.cos(i * 0.8) * 26);
    x.stroke();
    [0, 1, 2].forEach((i) => {
      rr(x, 50, 860 + i * 100, cw - 100, 76, 14, "rgba(255,255,255,0.05)");
      rr(x, 76, 885 + i * 100, 26, 26, 8, ["#a855f7", "#22c55e", "#ec4899"][i]);
      rr(x, 124, 890 + i * 100, 260 + i * 60, 16, 8, "rgba(255,255,255,0.3)");
    });
  });
  const mon = panel({ w: 1.75, h: 2.35, d: 0.1, r: 0.07, body: mat.dark({ color: new THREE.Color("#1b1824") }), face: stats, inset: 0.06 });
  place(mon, [2.75, 1.55, -1.15], [0, -0.62, 0]);
  const neck = rbox(0.16, 0.5, 0.1, 0.04, mat.metal("#45434f"));
  place(neck, [2.85, 0.25, -1.28], [0, -0.62, 0]);
  const foot = rbox(0.8, 0.05, 0.45, 0.02, mat.metal("#45434f"));
  place(foot, [2.85, 0.025, -1.22], [0, -0.62, 0]);
  scene.add(mon, neck, foot);

  // DSLR camera
  const cam = dslr();
  place(cam, [2.55, 0, 1.55], [0, -0.78, 0], 0.95);
  scene.add(cam);

  // drawing tablet and stylus
  const pad = canvasTex(1024, 680, (x, cw, ch) => {
    x.fillStyle = "#16131e";
    x.fillRect(0, 0, cw, ch);
    rr(x, 110, 70, cw - 180, ch - 140, 20, "#1d1928");
    x.strokeStyle = "rgba(255,255,255,0.05)";
    x.lineWidth = 2;
    for (let i = 1; i < 8; i++) {
      x.beginPath();
      x.moveTo(110 + (i * (cw - 180)) / 8, 70);
      x.lineTo(110 + (i * (cw - 180)) / 8, ch - 70);
      x.stroke();
    }
    [0, 1, 2, 3].forEach((i) => rr(x, 30, 110 + i * 110, 48, 70, 10, "#242031"));
  });
  const tablet = panel({ w: 3.0, h: 1.95, d: 0.06, r: 0.1, body: mat.dark({ color: new THREE.Color("#18151f") }), faceMat: new THREE.MeshPhysicalMaterial({ map: pad, roughness: 0.45, clearcoat: 0.6 }), inset: 0.02 });
  place(tablet, [0.1, 0.035, 2.75], [-Math.PI / 2, 0, -0.06]);
  scene.add(tablet);
  const pen = new THREE.Group();
  const shaft = cyl(0.045, 0.045, 1.5, mat.gloss("#1d1a24", { roughness: 0.3 }));
  const tip = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.16, 32), mat.metal("#9a94a8")));
  tip.position.y = -0.83;
  tip.rotation.x = Math.PI;
  const band = cyl(0.048, 0.048, 0.05, new THREE.MeshStandardMaterial({ color: "#8b3dff", emissive: "#8b3dff", emissiveIntensity: 1 }));
  band.position.y = 0.45;
  pen.add(shaft, tip, band);
  place(pen, [0.35, 0.11, 2.8], [0, 0, Math.PI / 2]);
  pen.rotation.y = -0.18;
  scene.add(pen);

  // plant
  const pot = lathe([[0, 0], [0.42, 0], [0.5, 0.7], [0.53, 0.76], [0, 0.76]], mat.matte("#efe9f7", { roughness: 0.5 }));
  place(pot, [-3.1, 0, -1.3]);
  scene.add(pot);
  const leafA = mat.gloss("#2fae5a", { roughness: 0.35 });
  const leafB = mat.gloss("#1f8a45", { roughness: 0.35 });
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + (i % 2) * 0.3;
    const tier = i % 3;
    const leaf = sphere(0.26, i % 2 ? leafA : leafB);
    const r = 0.25 + tier * 0.17;
    place(leaf, [-3.1 + Math.cos(a) * r, 1.05 + tier * 0.28 - (tier === 2 ? 0.3 : 0), -1.3 + Math.sin(a) * r], [0, 0, 0], [0.5, 1.25, 0.18]);
    leaf.rotation.set(Math.sin(a) * (0.6 + tier * 0.3), -a, -Math.cos(a) * (0.6 + tier * 0.3));
    scene.add(leaf);
  }

  // glowing growth bars and a rising arrow
  const barCols = ["#4f8dff", "#5f7bff", "#7a62ff", "#8b3dff", "#a24dff", "#b85cff"];
  const heights = [0.9, 1.35, 1.2, 1.9, 2.5, 3.2];
  heights.forEach((h, i) => {
    const m = new THREE.MeshStandardMaterial({ color: barCols[i], emissive: barCols[i], emissiveIntensity: 0.32, roughness: 0.45, metalness: 0.1 });
    const b = rbox(0.34, h, 0.34, 0.05, m);
    place(b, [-1.75 + i * 0.52, h / 2 + 0.75, -2.7]);
    b.castShadow = false;
    scene.add(b);
  });
  const arrowMat = new THREE.MeshStandardMaterial({ color: "#c9a2ff", emissive: "#8b3dff", emissiveIntensity: 0.55, roughness: 0.25 });
  const { mesh: arc, curve } = tube([[-2.1, 1.9, -2.5], [-1.0, 2.4, -2.5], [0.0, 2.6, -2.5], [0.8, 3.4, -2.5], [1.45, 4.35, -2.5]], 0.06, arrowMat);
  arc.castShadow = false;
  scene.add(arc);
  const head = arrowHead(0.17, 0.38, arrowMat);
  head.position.copy(curve.getPoint(1));
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangent(1));
  scene.add(head);

  // target with an arrow
  const target = new THREE.Group();
  const ringMats = [
    new THREE.MeshStandardMaterial({ color: "#7c3aed", emissive: "#6d28d9", emissiveIntensity: 0.35, roughness: 0.3 }),
    new THREE.MeshStandardMaterial({ color: "#cdb6ff", emissive: "#8b3dff", emissiveIntensity: 0.15, roughness: 0.3 }),
  ];
  [0.95, 0.74, 0.53, 0.32, 0.13].forEach((r, i) => {
    const d = cyl(r, r, 0.08 + i * 0.015, ringMats[i % 2]);
    d.rotation.x = Math.PI / 2;
    d.position.z = i * 0.02;
    d.castShadow = false;
    target.add(d);
  });
  const dart = new THREE.Group();
  const dShaft = cyl(0.03, 0.03, 1.5, mat.gloss("#d9c7ff"));
  dShaft.position.y = 0.75;
  const fl = new THREE.Shape();
  fl.moveTo(0, 0);
  fl.lineTo(0.22, 0.12);
  fl.lineTo(0.22, 0.42);
  fl.lineTo(0, 0.3);
  const fletchMat = new THREE.MeshStandardMaterial({ color: "#38bdf8", emissive: "#38bdf8", emissiveIntensity: 0.9, side: THREE.DoubleSide });
  [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((a) => {
    const f = new THREE.Mesh(new THREE.ShapeGeometry(fl), fletchMat);
    f.position.y = 1.15;
    const h = new THREE.Group();
    h.add(f);
    h.rotation.y = a;
    dart.add(h);
  });
  dart.add(dShaft);
  dart.rotation.set(0.9, 0, -0.75);
  dart.position.z = 0.05;
  target.add(dart);
  place(target, [3.35, 4.15, -2.4], [0.1, -0.4, 0], 0.95);
  scene.add(target);

  // soft purple practical light behind the screens
  const glow = new THREE.PointLight("#b13cff", 25, 6, 2);
  glow.position.set(0.5, 2.5, -2);
  scene.add(glow);

  look(camera, [1.0, 5.0, 13.6], [0.25, 1.45, 0]);
  return s;
}
