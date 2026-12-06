import { THREE, C, stage, ground, mat, rbox, panel, extrude, heartShape, starShape, playShape, tube, arrowHead, sphere, cyl, torus, lathe, text3d, canvasTex, rr, lg, txt, dots, lines, look, radial, hexA, shadowed, roundedPlane } from "./kit.js";

const q = new URLSearchParams(location.search);
const W = +q.get("w");
const H = +q.get("h");

const place = (o, p, r = [0, 0, 0], s = 1) => {
  o.position.set(...p);
  o.rotation.set(...r);
  typeof s === "number" ? o.scale.setScalar(s) : o.scale.set(...s);
  return o;
};

/* ---------- shared props ---------- */
export function laptop({ screenTex, body = mat.metal("#c8cbe6", { roughness: 0.32 }), open = 1.82, w = 3.4, d = 2.2, kbBase = "#b9bcd8", kbKey = "#2a2e52", kbPad = "#a9acc9" }) {
  const g = new THREE.Group();
  const kb = canvasTex(1024, 660, (x, cw, ch) => {
    x.fillStyle = kbBase;
    x.fillRect(0, 0, cw, ch);
    const kw = 58, gap = 9;
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 14; c++) rr(x, 70 + c * (kw + gap), 50 + r * (kw + gap), kw, kw, 9, kbKey);
    rr(x, 300, 420, 420, 210, 18, kbPad);
  });
  const base = rbox(w, 0.12, d, 0.05, body);
  g.add(base);
  const top = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.12, d - 0.12), new THREE.MeshPhysicalMaterial({ map: kb, roughness: 0.5 }));
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.062;
  top.receiveShadow = true;
  g.add(top);
  const hinge = new THREE.Group();
  hinge.position.set(0, 0.06, -d / 2 + 0.03);
  const lid = panel({ w, h: d, d: 0.07, r: 0.05, body, inset: 0.0 });
  const bez = new THREE.Mesh(roundedPlane(w - 0.06, d - 0.06, 0.05), new THREE.MeshStandardMaterial({ color: "#0b0e22", roughness: 0.3 }));
  bez.position.z = 0.037;
  const scr = new THREE.Mesh(roundedPlane(w - 0.2, d - 0.22, 0.03), mat.screen(screenTex, 1.05));
  scr.position.z = 0.04;
  lid.add(bez, scr);
  lid.position.set(0, d / 2, 0);
  hinge.add(lid);
  hinge.rotation.x = -(open - Math.PI / 2); // tilt the lid back
  g.add(hinge);
  return shadowed(g);
}

function phone({ tex, w = 1.25, h = 2.6, d = 0.13, body = mat.dark({ color: new THREE.Color("#1a1e44") }) }) {
  const g = new THREE.Group();
  g.add(rbox(w, h, d, 0.2, body, 6));
  const s = new THREE.Mesh(roundedPlane(w - 0.1, h - 0.1, 0.16), mat.screen(tex, 1.05));
  s.position.z = d / 2 + 0.003;
  g.add(s);
  const isl = rbox(0.32, 0.08, 0.02, 0.04, new THREE.MeshStandardMaterial({ color: "#05060f", roughness: 0.3 }));
  isl.position.set(0, h / 2 - 0.15, d / 2 + 0.008);
  g.add(isl);
  return shadowed(g);
}

function browserTex(cw, ch, accent, body) {
  return canvasTex(cw, ch, (x) => {
    x.fillStyle = "#0d1130";
    x.fillRect(0, 0, cw, ch);
    x.fillStyle = "#151a3d";
    x.fillRect(0, 0, cw, 64);
    dots(x, 36, 32, 3, 9, 30, "rgba(255,255,255,0.25)");
    rr(x, 150, 16, cw - 300, 32, 16, "rgba(255,255,255,0.07)");
    body(x, cw, ch);
  });
}

function blob(x, cx, cy, r, color, a = 1) {
  radial(x, cx, cy, r, color, a);
}

export function rocket(accent) {
  const g = new THREE.Group();
  const white = mat.gloss("#f8f6ff", { roughness: 0.22 });
  const body = lathe([[0, -0.72], [0.24, -0.7], [0.32, -0.35], [0.34, 0.05], [0.29, 0.42], [0.17, 0.72], [0.0, 0.9]], white);
  const band = torus(0.3, 0.035, mat.gloss(accent));
  band.rotation.x = Math.PI / 2;
  band.position.y = 0.42;
  const port = torus(0.12, 0.03, mat.metal("#e0e7ff"));
  port.position.set(0, 0.12, 0.33);
  const glass = sphere(0.1, mat.gloss("#1b0f3a", { roughness: 0.05, iridescence: 0.8 }));
  glass.scale.set(1, 1, 0.45);
  glass.position.set(0, 0.12, 0.33);
  g.add(body, band, port, glass);
  const fin = new THREE.Shape();
  fin.moveTo(0, 0);
  fin.lineTo(0.3, -0.24);
  fin.lineTo(0.3, -0.56);
  fin.lineTo(0, -0.36);
  for (let i = 0; i < 3; i++) {
    const f = extrude(fin, 0.05, mat.gloss(accent, { roughness: 0.2 }), 0.015);
    f.position.set(0.36, -0.5, 0);
    const holder = new THREE.Group();
    holder.add(f);
    holder.rotation.y = (i / 3) * Math.PI * 2 + 0.5;
    g.add(holder);
  }
  const nozzle = cyl(0.17, 0.23, 0.18, mat.dark());
  nozzle.position.y = -0.8;
  const flameOuter = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.75, 40), new THREE.MeshStandardMaterial({ color: "#ff7a1c", emissive: "#ff7a1c", emissiveIntensity: 2.2, transparent: true, opacity: 0.85 }));
  flameOuter.rotation.x = Math.PI;
  flameOuter.position.y = -1.27;
  const flameInner = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.45, 40), new THREE.MeshStandardMaterial({ color: "#fff1b8", emissive: "#ffe08a", emissiveIntensity: 2.5 }));
  flameInner.rotation.x = Math.PI;
  flameInner.position.y = -1.12;
  g.add(nozzle, flameOuter, flameInner);
  return shadowed(g);
}

export function dslr() {
  const g = new THREE.Group();
  const black = mat.matte("#17141d", { roughness: 0.55, sheen: 0.2 });
  const gloss = mat.gloss("#1d1a24", { roughness: 0.3 });
  const body = rbox(1.55, 0.95, 0.62, 0.12, black);
  body.position.y = 0.48;
  const grip = rbox(0.46, 0.92, 0.82, 0.16, black);
  grip.position.set(-0.6, 0.47, 0.1);
  const hump = rbox(0.6, 0.34, 0.56, 0.08, gloss);
  hump.position.set(0.05, 1.05, -0.02);
  const dial = cyl(0.15, 0.15, 0.09, mat.metal("#3a3644"));
  dial.position.set(0.52, 1.0, -0.05);
  const shutter = cyl(0.07, 0.07, 0.05, mat.metal("#6a6478"));
  shutter.position.set(-0.6, 0.96, 0.25);
  g.add(body, grip, hump, dial, shutter);
  // lens along +z
  const lens = new THREE.Group();
  const ridges = canvasTex(512, 64, (x, cw, ch) => {
    x.fillStyle = "#121016";
    x.fillRect(0, 0, cw, ch);
    x.fillStyle = "#26222e";
    for (let i = 0; i < cw; i += 10) x.fillRect(i, 0, 5, ch);
  });
  ridges.wrapS = THREE.RepeatWrapping;
  const mount = cyl(0.44, 0.44, 0.14, mat.metal("#2c2834"));
  mount.position.y = 0.07;
  const barrel = cyl(0.46, 0.46, 0.5, new THREE.MeshPhysicalMaterial({ map: ridges, roughness: 0.6 }));
  barrel.position.y = 0.39;
  const ring = cyl(0.475, 0.475, 0.03, new THREE.MeshStandardMaterial({ color: "#4f46e5", emissive: "#4f46e5", emissiveIntensity: 0.9 }));
  ring.position.y = 0.66;
  const front = cyl(0.5, 0.48, 0.16, gloss);
  front.position.y = 0.75;
  const glass = sphere(0.36, new THREE.MeshPhysicalMaterial({ color: "#0d0b18", roughness: 0.02, metalness: 0.3, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.8, envMapIntensity: 2.5 }));
  glass.scale.set(1, 0.32, 1);
  glass.position.y = 0.8;
  lens.add(mount, barrel, ring, front, glass);
  lens.rotation.x = Math.PI / 2;
  lens.position.set(0.12, 0.45, 0.3);
  g.add(lens);
  return shadowed(g);
}

/* ================= SERVICES ================= */
export const services = {
  /* ---- Video editing ---- */
  async video() {
    const A = C.purple;
    const s = stage({ w: W, h: H, accent: A, glow2: C.magenta, fov: 28 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.28, glowSize: 10 });

    const frameTex = canvasTex(1600, 900, (x, cw, ch) => {
      x.fillStyle = lg(x, 0, 0, 0, ch, [[0, "#2b1a5c"], [0.55, "#7a2f86"], [1, "#f472b6"]]);
      x.fillRect(0, 0, cw, ch);
      blob(x, cw * 0.68, ch * 0.42, 260, "#ffd0e6", 0.95);
      x.fillStyle = "#1c1442";
      x.beginPath();
      x.moveTo(0, ch * 0.78);
      x.bezierCurveTo(cw * 0.25, ch * 0.55, cw * 0.45, ch * 0.7, cw * 0.62, ch * 0.66);
      x.bezierCurveTo(cw * 0.8, ch * 0.62, cw * 0.9, ch * 0.72, cw, ch * 0.68);
      x.lineTo(cw, ch);
      x.lineTo(0, ch);
      x.fill();
      x.fillStyle = "#0f0b2a";
      x.beginPath();
      x.moveTo(0, ch * 0.9);
      x.bezierCurveTo(cw * 0.3, ch * 0.76, cw * 0.6, ch * 0.92, cw, ch * 0.82);
      x.lineTo(cw, ch);
      x.lineTo(0, ch);
      x.fill();
      rr(x, 60, ch - 70, cw - 120, 10, 5, "rgba(255,255,255,0.25)");
      rr(x, 60, ch - 70, (cw - 120) * 0.38, 10, 5, "#ffffff");
      txt(x, "00:12", 60, ch - 100, 40, "rgba(255,255,255,0.85)", 600);
      rr(x, cw - 230, 50, 170, 54, 27, "rgba(0,0,0,0.35)");
      x.beginPath();
      x.arc(cw - 200, 77, 10, 0, 7);
      x.fillStyle = "#ff4d7a";
      x.fill();
      txt(x, "REC", cw - 180, 91, 34, "#fff", 700);
    });
    const mon = panel({ w: 3.6, h: 2.1, d: 0.14, r: 0.12, body: mat.dark(), face: frameTex, inset: 0.08 });
    place(mon, [-0.15, 1.55, -0.3], [-0.04, 0.32, 0]);
    scene.add(mon);
    const standNeck = rbox(0.18, 0.6, 0.12, 0.05, mat.dark());
    place(standNeck, [0.05, 0.3, -0.62], [0, 0.32, 0]);
    const standBase = rbox(1.1, 0.06, 0.6, 0.03, mat.dark());
    place(standBase, [0.05, 0.03, -0.55], [0, 0.32, 0]);
    scene.add(standNeck, standBase);

    // big glossy play button
    const disc = cyl(0.58, 0.58, 0.2, mat.gloss(A, { roughness: 0.2 }));
    place(disc, [1.15, 1.05, 1.05], [Math.PI / 2, 0, 0]);
    const tri = extrude(playShape(0.62), 0.08, mat.gloss("#ffffff"), 0.03);
    place(tri, [1.18, 1.05, 1.2], [0, 0, 0]);
    const playG = new THREE.Group();
    playG.add(disc, tri);
    playG.rotation.y = 0.18;
    scene.add(playG);

    // clapperboard
    const stripes = canvasTex(512, 96, (x, cw, ch) => {
      x.fillStyle = "#f6f3ff";
      x.fillRect(0, 0, cw, ch);
      x.fillStyle = "#1b1640";
      for (let i = -2; i < 10; i++) {
        x.beginPath();
        x.moveTo(i * 64, ch);
        x.lineTo(i * 64 + 32, ch);
        x.lineTo(i * 64 + 64, 0);
        x.lineTo(i * 64 + 32, 0);
        x.fill();
      }
    });
    const clap = new THREE.Group();
    const board = rbox(1.5, 1.05, 0.12, 0.05, mat.dark({ color: new THREE.Color("#1b1640") }));
    board.position.y = 0.525;
    const boardFace = canvasTex(512, 360, (x, cw, ch) => {
      x.fillStyle = "#1b1640";
      x.fillRect(0, 0, cw, ch);
      x.strokeStyle = "rgba(255,255,255,0.35)";
      x.lineWidth = 4;
      for (let i = 1; i < 3; i++) {
        x.beginPath();
        x.moveTo(20, (ch / 3) * i);
        x.lineTo(cw - 20, (ch / 3) * i);
        x.stroke();
      }
      x.beginPath();
      x.moveTo(cw / 2, ch / 3);
      x.lineTo(cw / 2, ch);
      x.stroke();
      txt(x, "SCENE", 40, 80, 38, "rgba(255,255,255,0.7)", 700);
      txt(x, "TAKE", cw / 2 + 30, 200, 34, "rgba(255,255,255,0.7)", 700);
      txt(x, "01", 40, 220, 64, "#f472b6", 800);
    });
    const bf = new THREE.Mesh(new THREE.PlaneGeometry(1.44, 1.0), new THREE.MeshPhysicalMaterial({ map: boardFace, roughness: 0.45 }));
    bf.position.set(0, 0.525, 0.062);
    const bar1 = rbox(1.5, 0.22, 0.12, 0.03, new THREE.MeshPhysicalMaterial({ map: stripes, roughness: 0.4, clearcoat: 0.6 }));
    bar1.position.set(0, 1.16, 0);
    const hingeG = new THREE.Group();
    hingeG.position.set(-0.75, 1.3, 0);
    const bar2 = rbox(1.5, 0.22, 0.12, 0.03, new THREE.MeshPhysicalMaterial({ map: stripes, roughness: 0.4, clearcoat: 0.6 }));
    bar2.position.set(0.75, 0.11, 0);
    hingeG.add(bar2);
    hingeG.rotation.z = 0.38;
    clap.add(board, bf, bar1, hingeG);
    place(clap, [-2.35, 0, 0.9], [0, 0.55, 0], 0.95);
    scene.add(shadowed(clap));

    // timeline clips lying on the floor
    const clips = [
      [0.9, C.pink], [0.55, C.violet], [1.2, C.purple], [0.5, C.sky], [0.8, C.pink],
    ];
    let cx = -1.2;
    clips.forEach(([w, c], i) => {
      const b = rbox(w, 0.14, 0.42, 0.06, mat.gloss(c, { roughness: 0.28 }));
      place(b, [cx + w / 2, 0.07, 2.05], [0, 0.06, 0]);
      cx += w + 0.08;
      scene.add(b);
    });
    const track2 = rbox(2.6, 0.1, 0.3, 0.05, mat.gloss("#2a2f64"));
    place(track2, [0.1, 0.05, 2.6], [0, 0.06, 0]);
    scene.add(track2);

    const sp = sphere(0.2, mat.gloss(C.lav));
    place(sp, [2.6, 2.6, -0.6]);
    const sp2 = sphere(0.12, mat.gloss(C.pink));
    place(sp2, [-2.9, 2.3, 0.2]);
    scene.add(sp, sp2);

    look(camera, [0.6, 3.1, 9.2], [-0.05, 1.05, 0.6]);
    return s;
  },

  /* ---- Graphic design ---- */
  async design() {
    const A = C.orange;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 28 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.3 });

    // fan of colour swatches
    const fan = new THREE.Group();
    const colors = ["#f8f6ff", "#ff9f1c", "#4f46e5", "#6366f1", "#ec4899"];
    colors.forEach((c, i) => {
      const t = canvasTex(256, 512, (x, cw, ch) => {
        x.fillStyle = "#f7f6fd";
        x.fillRect(0, 0, cw, ch);
        rr(x, 18, 18, cw - 36, ch * 0.66, 14, c);
        rr(x, 24, ch * 0.74, cw * 0.55, 20, 10, "#2a2e52");
        rr(x, 24, ch * 0.83, cw * 0.35, 14, 7, "#a9acc9");
      });
      const card = panel({ w: 0.95, h: 2.1, d: 0.04, r: 0.06, body: mat.matte("#f7f6fd"), faceMat: new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.45 }), inset: 0.01 });
      card.position.y = 0.95;
      const pivot = new THREE.Group();
      pivot.add(card);
      pivot.rotation.z = 0.62 - i * 0.31;
      pivot.position.z = i * 0.05;
      fan.add(pivot);
    });
    const pin = cyl(0.07, 0.07, 0.4, mat.metal("#d8d4ff"));
    pin.rotation.x = Math.PI / 2;
    pin.position.set(0, 0, 0.15);
    fan.add(pin);
    place(fan, [-1.35, 0.35, -0.2], [-0.18, 0.28, 0]);
    scene.add(shadowed(fan));

    // pen nib
    const nib = new THREE.Shape();
    nib.moveTo(0, 1.1);
    nib.bezierCurveTo(0.55, 0.7, 0.62, 0.05, 0.45, -0.55);
    nib.lineTo(-0.45, -0.55);
    nib.bezierCurveTo(-0.62, 0.05, -0.55, 0.7, 0, 1.1);
    const hole = new THREE.Path();
    hole.absarc(0, 0.05, 0.12, 0, Math.PI * 2, true);
    nib.holes.push(hole);
    const nibM = extrude(nib, 0.16, mat.gloss("#d9d2ff", { roughness: 0.2, iridescence: 0.5, iridescenceIOR: 1.4 }), 0.05);
    const collar = rbox(1.05, 0.38, 0.32, 0.08, mat.gloss(C.violet));
    collar.position.y = -0.78;
    const slit = rbox(0.03, 0.75, 0.3, 0.01, mat.dark());
    slit.position.y = 0.55;
    const nibG = new THREE.Group();
    nibG.add(nibM, collar, slit);
    place(nibG, [1.55, 1.55, 0.3], [0.15, -0.35, -0.55], 1.05);
    scene.add(shadowed(nibG));

    // bezier path with handles
    const { mesh: path } = tube([[-2.6, 0.25, 1.7], [-1.4, 1.4, 1.6], [0.2, 0.3, 1.9], [1.2, 0.9, 2.1], [2.5, 0.35, 1.6]], 0.045, mat.gloss(A, { emissive: new THREE.Color("#8a4a00"), emissiveIntensity: 0.45 }));
    scene.add(path);
    [[-2.6, 0.25, 1.7], [0.2, 0.3, 1.9], [2.5, 0.35, 1.6]].forEach((p) => {
      const n = rbox(0.18, 0.18, 0.18, 0.03, mat.gloss("#ffffff"));
      place(n, p, [0.3, 0.6, 0]);
      scene.add(n);
    });

    // primitives
    const sph = sphere(0.48, mat.gloss(C.violet, { roughness: 0.15 }));
    place(sph, [2.65, 0.48, 0.6]);
    const tor = torus(0.36, 0.13, mat.gloss(C.sky));
    place(tor, [-2.9, 0.49, 0.3], [0, 0.6, 0]);
    const cone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.7, 64), mat.gloss("#f3f2fb")));
    place(cone, [0.5, 0.35, 1.0]);
    const cube = rbox(0.5, 0.5, 0.5, 0.1, mat.gloss(A));
    place(cube, [2.9, 2.5, -0.5], [0.5, 0.7, 0.3]);
    scene.add(sph, tor, cone, cube);

    look(camera, [0.2, 2.9, 9.4], [0, 1.05, 0.4]);
    return s;
  },

  /* ---- Digital marketing ---- */
  async marketing() {
    const A = C.green;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 28 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.3 });

    // megaphone
    const meg = new THREE.Group();
    const horn = lathe([[0.0, 0], [0.26, 0], [0.3, 0.1], [0.52, 0.9], [0.86, 1.6], [0.92, 1.66], [0.88, 1.68], [0.8, 1.62]], mat.gloss(A, { side: THREE.DoubleSide, roughness: 0.22 }));
    const inner = lathe([[0.79, 1.61], [0.46, 0.95], [0.25, 0.2], [0.0, 0.18]], mat.gloss("#0e4a2a", { side: THREE.DoubleSide }));
    const capR = cyl(0.3, 0.3, 0.3, mat.gloss("#f3f2fb"));
    capR.position.y = -0.12;
    const rimT = torus(0.9, 0.06, mat.gloss("#f3f2fb"));
    rimT.rotation.x = Math.PI / 2;
    rimT.position.y = 1.66;
    const handle = rbox(0.22, 0.75, 0.3, 0.08, mat.gloss("#f3f2fb"));
    handle.position.set(0.45, 0.45, 0);
    handle.rotation.z = -0.35;
    meg.add(horn, inner, capR, rimT, handle);
    place(meg, [-1.3, 1.2, 0.4], [0.25, 0.5, -1.05], 1.05);
    scene.add(shadowed(meg));

    // sound waves
    [1.2, 1.65, 2.1].forEach((R, i) => {
      const arc = torus(R, 0.045, mat.gloss(C.lav, { emissive: new THREE.Color("#3b2aa8"), emissiveIntensity: 0.6 }), 1.0);
      place(arc, [-0.6, 1.55 + i * 0.05, 0.6], [0.25, -0.35, -0.5 - 0.0]);
      scene.add(arc);
    });

    // growth bars
    const hs = [0.55, 0.9, 1.3, 1.8, 2.45];
    const cols = ["#4c1d95", "#6d28d9", "#4f46e5", "#6366f1", "#818cf8"];
    hs.forEach((h, i) => {
      const b = rbox(0.42, h, 0.42, 0.08, mat.gloss(cols[i], { roughness: 0.25 }));
      place(b, [0.75 + i * 0.58, h / 2, -0.55 + i * 0.05]);
      scene.add(b);
    });
    const { mesh: tr, curve } = tube([[0.6, 0.9, 0.2], [1.4, 1.2, 0.25], [2.1, 1.6, 0.25], [2.9, 2.6, 0.2], [3.25, 3.05, 0.2]], 0.05, mat.gloss("#ffffff"));
    scene.add(tr);
    const tip = arrowHead(0.15, 0.36, mat.gloss("#ffffff"));
    const end = curve.getPoint(1);
    const dir = curve.getTangent(1);
    tip.position.copy(end);
    tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    scene.add(tip);

    // floating social bubbles
    const heart = extrude(heartShape(0.32), 0.14, mat.gloss(C.pink, { roughness: 0.18 }), 0.05);
    place(heart, [-2.55, 2.7, -0.2], [0.1, 0.4, 0.15]);
    const bubbleTex = canvasTex(256, 256, (x) => {
      rr(x, 0, 0, 256, 256, 60, "#f3f2fb");
      x.fillStyle = "#6366f1";
      [70, 128, 186].forEach((cx) => {
        x.beginPath();
        x.arc(cx, 128, 20, 0, 7);
        x.fill();
      });
    });
    const bub = panel({ w: 0.8, h: 0.62, d: 0.16, r: 0.16, body: mat.gloss("#f3f2fb"), faceMat: new THREE.MeshPhysicalMaterial({ map: bubbleTex, roughness: 0.3, clearcoat: 1 }), inset: 0.08 });
    place(bub, [0.15, 3.0, -0.6], [0.05, -0.2, -0.05]);
    const at = sphere(0.2, mat.gloss(C.sky));
    place(at, [2.9, 0.2, 1.4]);
    scene.add(heart, bub, at);

    look(camera, [0.4, 3.0, 9.6], [0.15, 1.35, 0.2]);
    return s;
  },

  /* ---- Web development ---- */
  async web() {
    const A = C.cyan;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 28 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.28 });

    const site = browserTex(1600, 1040, A, (x, cw, ch) => {
      txt(x, "Brand", 70, 140, 40, "#fff", 700);
      ["Work", "Services", "About"].forEach((t, i) => txt(x, t, cw - 520 + i * 150, 138, 30, "rgba(255,255,255,0.6)", 500));
      rr(x, 70, 250, 640, 70, 14, "rgba(255,255,255,0.92)");
      rr(x, 70, 340, 460, 70, 14, "rgba(255,255,255,0.92)");
      lines(x, 70, 460, [600, 520, 380], 18, 36);
      rr(x, 70, 600, 240, 72, 36, A);
      rr(x, 330, 600, 200, 72, 36, "rgba(255,255,255,0.1)");
      const g = x.createLinearGradient(800, 220, 1530, 720);
      g.addColorStop(0, "#38bdf8");
      g.addColorStop(1, "#5b21b6");
      rr(x, 800, 220, 730, 500, 28, g);
      blob(x, 1250, 400, 170, "#cfe0ff", 0.8);
      [0, 1, 2].forEach((i) => {
        rr(x, 70 + i * 495, 780, 465, 200, 22, "rgba(255,255,255,0.06)");
        rr(x, 100 + i * 495, 815, 60, 60, 14, i === 1 ? "#6366f1" : "rgba(122,162,255,0.6)");
        lines(x, 100 + i * 495, 900, [300, 200], 14, 30);
      });
    });
    const lap = laptop({ screenTex: site, open: 1.95 });
    place(lap, [0.1, 0, 0.2], [0, -0.22, 0], 1.05);
    scene.add(lap);

    // floating code card (glass)
    const code = canvasTex(800, 520, (x, cw, ch) => {
      rr(x, 0, 0, cw, ch, 40, "rgba(14,18,48,0.92)");
      dots(x, 50, 50, 3, 9, 30, "rgba(255,255,255,0.3)");
      const rows = [
        [["export", "#818cf8"], [" default ", "#e8e6ff"], ["function", "#7aa2ff"]],
        [["  return", "#818cf8"], [" <Hero />", "#5ec8f2"]],
        [["  const", "#818cf8"], [" fast", "#e8e6ff"], [" = ", "#9b9db9"], ["true", "#f472b6"]],
        [["}", "#e8e6ff"]],
      ];
      x.font = `600 38px Consolas, "Courier New", monospace`;
      rows.forEach((r, i) => {
        let px = 50;
        r.forEach(([t, c]) => {
          x.fillStyle = c;
          x.fillText(t, px, 150 + i * 80);
          px += x.measureText(t).width;
        });
      });
    });
    const card = panel({ w: 1.9, h: 1.24, d: 0.08, r: 0.12, body: mat.frosted("#9db8ff", { transmission: 0.85, roughness: 0.25 }), faceMat: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: code, emissiveIntensity: 1, transparent: true, map: code, roughness: 0.2 }), inset: 0.04 });
    place(card, [-2.45, 2.45, -0.4], [0.05, 0.42, 0.06]);
    scene.add(card);

    const tag = await text3d("</>", 0.62, 0.22, mat.gloss(A, { roughness: 0.18, emissive: new THREE.Color("#1d3a8a"), emissiveIntensity: 0.35 }), 0.03);
    place(tag, [2.55, 2.75, 0.1], [0.08, -0.4, 0.05]);
    scene.add(tag);

    const c1 = rbox(0.4, 0.4, 0.4, 0.08, mat.gloss(C.violet));
    place(c1, [2.6, 0.2, 1.6], [0, 0.5, 0]);
    const c2 = sphere(0.16, mat.gloss(C.lavender));
    place(c2, [-2.8, 0.16, 1.5]);
    scene.add(c1, c2);

    look(camera, [0.3, 3.3, 9.8], [0, 1.25, 0]);
    return s;
  },

  /* ---- SEO ---- */
  async seo() {
    const A = C.pink;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 28 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.26 });

    const searchTex = canvasTex(1400, 200, (x, cw, ch) => {
      rr(x, 0, 0, cw, ch, 100, "#f6f7ff");
      x.strokeStyle = "#6c6f8f";
      x.lineWidth = 12;
      x.beginPath();
      x.arc(110, 92, 34, 0, 7);
      x.stroke();
      x.beginPath();
      x.moveTo(134, 118);
      x.lineTo(160, 144);
      x.stroke();
      txt(x, "best service near me", 200, 122, 64, "#2a2e52", 500);
      rr(x, cw - 220, 40, 160, 120, 60, A);
    });
    const bar = panel({ w: 3.9, h: 0.56, d: 0.14, r: 0.27, body: mat.gloss("#f6f7ff"), faceMat: new THREE.MeshPhysicalMaterial({ map: searchTex, roughness: 0.35, clearcoat: 1 }), inset: 0.0 });
    place(bar, [-0.35, 3.05, -1.2], [-0.12, 0.12, 0]);
    scene.add(bar);

    const result = (hl) =>
      canvasTex(1400, 360, (x, cw, ch) => {
        rr(x, 0, 0, cw, ch, 40, hl ? "#2a0c26" : "#150d2c");
        if (hl) {
          x.lineWidth = 10;
          x.strokeStyle = A;
          rr(x, 5, 5, cw - 10, ch - 10, 36);
          x.stroke();
        }
        x.beginPath();
        x.arc(90, 90, 34, 0, 7);
        x.fillStyle = hl ? A : "rgba(255,255,255,0.2)";
        x.fill();
        txt(x, hl ? "yourbrand.com" : "example.com", 150, 104, 46, hl ? A : "rgba(255,255,255,0.45)", 600);
        rr(x, 60, 160, hl ? 980 : 760, 52, 14, hl ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.35)");
        rr(x, 60, 250, 1180, 28, 14, "rgba(255,255,255,0.18)");
        rr(x, 60, 296, 860, 28, 14, "rgba(255,255,255,0.12)");
      });
    [0, 1, 2].forEach((i) => {
      const p = panel({ w: 3.6, h: 0.92, d: 0.1, r: 0.12, body: i === 0 ? mat.gloss("#3a0f34") : mat.dark(), face: result(i === 0), inset: 0.03 });
      place(p, [-0.45 + i * 0.12, 2.15 - i * 1.0, -0.9 + i * 0.25], [-0.12, 0.12, 0]);
      if (i) p.traverse((m) => m.isMesh && m.material.emissiveIntensity && (m.material.emissiveIntensity = 0.7));
      scene.add(p);
    });

    // magnifying glass
    const mg = new THREE.Group();
    const ring = torus(0.78, 0.13, mat.metal("#dfe6ff", { roughness: 0.2 }));
    const lens = cyl(0.76, 0.76, 0.08, mat.glass("#ffe3f3", { thickness: 0.25 }));
    lens.rotation.x = Math.PI / 2;
    const handle = cyl(0.13, 0.15, 1.5, mat.gloss(C.violet, { roughness: 0.25 }));
    handle.position.set(0, -1.6, 0);
    const neck = cyl(0.17, 0.17, 0.3, mat.metal("#dfe6ff"));
    neck.position.set(0, -0.92, 0);
    const capS = sphere(0.15, mat.gloss(C.violet));
    capS.position.y = -2.35;
    mg.add(ring, lens, handle, neck, capS);
    place(mg, [1.75, 1.95, 0.9], [0.15, -0.3, 0.62], 1.0);
    scene.add(shadowed(mg));

    // rank-up arrow
    const up = rocket(A);
    place(up, [-2.6, 1.45, 0.9], [0.1, 0.4, -0.55], 1.05);
    scene.add(up);
    const st = extrude(starShape(5, 0.32, 0.14), 0.1, mat.gloss("#ffd36e", { roughness: 0.25 }), 0.03);
    place(st, [2.95, 3.25, -0.6], [0.1, -0.3, 0.2]);
    scene.add(st);

    look(camera, [0.3, 2.8, 10], [0, 1.45, 0]);
    return s;
  },

  /* ---- App development ---- */
  async app() {
    const A = C.teal;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 28 });
    const { scene, camera } = s;
    ground(scene, { glow: C.violet, glowOpacity: 0.3 });

    const appA = canvasTex(600, 1250, (x, cw, ch) => {
      x.fillStyle = lg(x, 0, 0, 0, ch, [[0, "#171c46"], [1, "#0d1130"]]);
      x.fillRect(0, 0, cw, ch);
      txt(x, "9:41", 50, 80, 30, "rgba(255,255,255,0.8)", 600);
      txt(x, "Hello 👋", 50, 190, 50, "#fff", 700);
      rr(x, 50, 230, 320, 22, 11, "rgba(255,255,255,0.25)");
      const g = x.createLinearGradient(50, 290, 550, 680);
      g.addColorStop(0, "#2dd4bf");
      g.addColorStop(1, "#6366f1");
      rr(x, 50, 290, 500, 380, 36, g);
      blob(x, 420, 400, 150, "#ffffff", 0.45);
      rr(x, 90, 590, 200, 26, 13, "rgba(255,255,255,0.85)");
      [0, 1].forEach((i) => {
        rr(x, 50 + i * 260, 710, 240, 200, 30, "rgba(255,255,255,0.07)");
        rr(x, 80 + i * 260, 740, 60, 60, 16, i ? "#f472b6" : "#7aa2ff");
        rr(x, 80 + i * 260, 840, 150, 18, 9, "rgba(255,255,255,0.3)");
      });
      rr(x, 50, 1080, 500, 100, 50, "#6366f1");
      txt(x, "Get started", 300, 1145, 40, "#fff", 700, "center");
    });
    const appB = canvasTex(600, 1250, (x, cw, ch) => {
      x.fillStyle = lg(x, 0, 0, 0, ch, [[0, "#141a40"], [1, "#0c1029"]]);
      x.fillRect(0, 0, cw, ch);
      txt(x, "9:41", 50, 80, 30, "rgba(255,255,255,0.8)", 600);
      txt(x, "Activity", 50, 190, 50, "#fff", 700);
      // ring chart
      x.lineWidth = 34;
      x.strokeStyle = "rgba(255,255,255,0.08)";
      x.beginPath();
      x.arc(300, 400, 130, 0, 7);
      x.stroke();
      x.strokeStyle = "#2dd4bf";
      x.lineCap = "round";
      x.beginPath();
      x.arc(300, 400, 130, -Math.PI / 2, Math.PI * 0.9);
      x.stroke();
      txt(x, "72%", 300, 420, 64, "#fff", 700, "center");
      ["#4f46e5", "#ec4899", "#38bdf8", "#2dd4bf"].forEach((c, i) => {
        rr(x, 50, 620 + i * 140, 500, 110, 26, "rgba(255,255,255,0.06)");
        rr(x, 75, 645 + i * 140, 60, 60, 16, c);
        rr(x, 160, 655 + i * 140, 220, 18, 9, "rgba(255,255,255,0.4)");
        rr(x, 160, 688 + i * 140, 140, 14, 7, "rgba(255,255,255,0.18)");
      });
    });
    const pA = phone({ tex: appA });
    place(pA, [-0.85, 1.48, 0.3], [-0.06, 0.38, 0.06], 1.05);
    const pB = phone({ tex: appB, body: mat.metal("#c9cde9", { roughness: 0.3 }) });
    place(pB, [0.95, 1.6, -0.45], [-0.06, -0.32, -0.05], 1.05);
    scene.add(pA, pB);

    const tile = (c, glyph, p, r) => {
      const t = canvasTex(256, 256, (x) => {
        rr(x, 0, 0, 256, 256, 64, c);
        x.fillStyle = "rgba(255,255,255,0.95)";
        if (glyph === "circle") {
          x.beginPath();
          x.arc(128, 128, 56, 0, 7);
          x.fill();
        } else if (glyph === "square") rr(x, 74, 74, 108, 108, 22, "rgba(255,255,255,0.95)");
        else {
          x.beginPath();
          x.moveTo(128, 60);
          x.lineTo(196, 190);
          x.lineTo(60, 190);
          x.fill();
        }
      });
      const m = panel({ w: 0.62, h: 0.62, d: 0.16, r: 0.16, body: mat.gloss(c), faceMat: new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.25, clearcoat: 1 }), inset: 0.0 });
      place(m, p, r);
      scene.add(m);
    };
    tile("#6366f1", "circle", [-2.55, 2.4, -0.3], [0.1, 0.5, 0.15]);
    tile("#f472b6", "tri", [2.55, 2.85, -0.8], [0.1, -0.5, -0.12]);
    tile("#5ec8f2", "square", [2.45, 0.55, 1.2], [-0.2, -0.4, 0.1]);
    const sp = sphere(0.22, mat.gloss(C.lavender));
    place(sp, [-2.3, 0.22, 1.4]);
    const tor = torus(0.25, 0.08, mat.gloss(C.sky));
    place(tor, [-0.1, 3.5, -1.2], [0.6, 0.4, 0]);
    scene.add(sp, tor);

    look(camera, [0.2, 2.6, 9.6], [0, 1.5, 0]);
    return s;
  },

  /* ================= WHY: growth ================= */
  async growth() {
    const s = stage({ w: W, h: H, accent: C.violet, glow2: C.magenta, fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: C.violet, glowOpacity: 0.35, glowSize: 11 });

    const base = cyl(2.7, 2.8, 0.22, mat.dark({ color: new THREE.Color("#161a44") }));
    base.position.y = 0.11;
    const rim = torus(2.72, 0.035, new THREE.MeshStandardMaterial({ color: "#a594ff", emissive: "#6366f1", emissiveIntensity: 2 }));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.22;
    scene.add(base, rim);

    const hs = [0.6, 1.05, 1.55, 2.15, 2.9];
    const cols = ["#4338ca", "#5b46e0", "#6366f1", "#9a86ff", "#7aa2ff"];
    hs.forEach((h, i) => {
      const b = rbox(0.6, h, 0.6, 0.1, mat.gloss(cols[i], { roughness: 0.2 }));
      place(b, [-1.7 + i * 0.85, 0.22 + h / 2, 0.2 - i * 0.12]);
      scene.add(b);
      const capT = rbox(0.62, 0.06, 0.62, 0.03, mat.gloss("#e9e5ff"));
      place(capT, [-1.7 + i * 0.85, 0.22 + h + 0.0, 0.2 - i * 0.12]);
      scene.add(capT);
    });

    const pts = [[-2.4, 1.0, 1.1], [-1.3, 1.5, 1.1], [-0.3, 1.6, 1.0], [0.7, 2.4, 0.9], [1.6, 3.4, 0.7], [2.15, 4.15, 0.5]];
    const { mesh, curve } = tube(pts, 0.11, mat.gloss("#f4f1ff", { roughness: 0.18 }));
    scene.add(mesh);
    const tip = arrowHead(0.3, 0.6, mat.gloss("#f4f1ff", { roughness: 0.18 }));
    tip.position.copy(curve.getPoint(1));
    tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), curve.getTangent(1));
    scene.add(tip);

    const coin = (p, r) => {
      const g = new THREE.Group();
      const c = cyl(0.36, 0.36, 0.1, mat.metal("#ffd27a", { roughness: 0.2 }));
      const st = extrude(starShape(5, 0.18, 0.08), 0.04, mat.metal("#ffe3a3", { roughness: 0.2 }), 0.01);
      st.rotation.x = -Math.PI / 2;
      st.position.y = 0.07;
      g.add(c, st);
      place(g, p, r);
      scene.add(shadowed(g));
    };
    coin([-2.15, 2.4, -0.2], [1.2, 0.3, 0.4]);
    coin([2.55, 1.2, 0.9], [1.4, -0.2, -0.3]);
    const s1 = sphere(0.18, mat.gloss(C.pink));
    place(s1, [-0.2, 3.4, -0.6]);
    const s2 = sphere(0.12, mat.gloss(C.lavender));
    place(s2, [2.6, 3.0, -0.8]);
    scene.add(s1, s2);

    look(camera, [0.6, 4.0, 10.2], [0.05, 1.75, 0]);
    return s;
  },

  /* ================= ABOUT: studio desk ================= */
  async studio() {
    const s = stage({ w: W, h: H, accent: C.violet, glow2: C.magenta, fov: 30 });
    const { scene, camera, key } = s;
    ground(scene, { glow: C.violet, glowOpacity: 0.3, glowSize: 14 });
    key.position.set(5, 10, 5);

    // desk slab
    const desk = rbox(6.4, 0.22, 3.3, 0.08, mat.matte("#2a2f63", { roughness: 0.5, clearcoat: 0.5 }));
    desk.position.y = 0.11;
    const top = rbox(6.2, 0.05, 3.1, 0.02, mat.matte("#e7e3f7", { roughness: 0.55 }));
    top.position.y = 0.245;
    scene.add(desk, top);
    const Y = 0.27;

    // monitor with a design canvas
    const designTex = canvasTex(1600, 900, (x, cw, ch) => {
      x.fillStyle = "#0e1230";
      x.fillRect(0, 0, cw, ch);
      x.fillStyle = "#151a3e";
      x.fillRect(0, 0, 180, ch);
      x.fillRect(cw - 260, 0, 260, ch);
      for (let i = 0; i < 7; i++) rr(x, 50, 60 + i * 110, 80, 80, 18, i === 1 ? "#6366f1" : "rgba(255,255,255,0.08)");
      rr(x, 300, 90, 1000, 720, 24, "#151b45");
      rr(x, 340, 130, 120, 26, 13, "rgba(255,255,255,0.5)");
      rr(x, 1120, 120, 140, 50, 25, "#6366f1");
      rr(x, 340, 240, 700, 70, 14, "rgba(255,255,255,0.9)");
      rr(x, 340, 330, 480, 70, 14, "rgba(255,255,255,0.9)");
      ["#818cf8", "#7aa2ff", "#f472b6"].forEach((c, i) => rr(x, 340 + i * 310, 480, 280, 220, 20, hexA(c, 0.55)));
      x.setLineDash([16, 12]);
      x.strokeStyle = "#a594ff";
      x.lineWidth = 5;
      rr(x, 296, 86, 1008, 728, 26);
      x.stroke();
      x.setLineDash([]);
      ["#6366f1", "#818cf8", "#7aa2ff", "#f472b6", "#f3f2fb"].forEach((c, i) => rr(x, cw - 220, 80 + i * 90, 180, 60, 14, c));
    });
    const mon = panel({ w: 3.0, h: 1.75, d: 0.1, r: 0.08, body: mat.dark(), face: designTex, inset: 0.06 });
    place(mon, [-0.35, Y + 1.35, -0.95], [0, 0.12, 0]);
    const neck = rbox(0.2, 0.55, 0.1, 0.04, mat.metal("#c8cbe6"));
    place(neck, [-0.33, Y + 0.3, -1.05], [0, 0.12, 0]);
    const foot = rbox(0.9, 0.05, 0.5, 0.025, mat.metal("#c8cbe6"));
    place(foot, [-0.33, Y + 0.025, -0.98], [0, 0.12, 0]);
    scene.add(mon, neck, foot);

    // laptop with code
    const codeTex = canvasTex(1200, 780, (x, cw, ch) => {
      x.fillStyle = "#0b0f26";
      x.fillRect(0, 0, cw, ch);
      x.fillStyle = "#121738";
      x.fillRect(0, 0, 240, ch);
      lines(x, 30, 60, [150, 120, 170, 100, 140], 14, 44, "rgba(255,255,255,0.18)");
      const cols = ["#818cf8", "#7aa2ff", "#5ec8f2", "#f472b6", "#e8e6ff"];
      for (let i = 0; i < 13; i++) {
        const ind = [0, 1, 2, 2, 1, 2, 3, 3, 2, 1, 1, 2, 0][i] * 50;
        rr(x, 290 + ind, 60 + i * 52, 80 + ((i * 37) % 120), 18, 9, cols[i % 5]);
        rr(x, 290 + ind + 100 + ((i * 37) % 120), 60 + i * 52, 120 + ((i * 53) % 260), 18, 9, "rgba(255,255,255,0.2)");
      }
    });
    const lap = laptop({ screenTex: codeTex, open: 1.9, w: 1.9, d: 1.25 });
    place(lap, [2.05, Y, -0.15], [0, -0.55, 0]);
    scene.add(lap);

    // plant
    const pot = lathe([[0, 0], [0.32, 0], [0.4, 0.55], [0.42, 0.6], [0, 0.6]], mat.gloss(C.violet, { roughness: 0.3 }));
    place(pot, [-2.55, Y, -1.0]);
    scene.add(pot);
    const leafM = mat.gloss("#36c99a", { roughness: 0.35 });
    const leafM2 = mat.gloss("#2aa57f", { roughness: 0.35 });
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const leaf = sphere(0.22, i % 2 ? leafM : leafM2);
      leaf.scale.set(0.55, 1.4, 0.3);
      const tilt = 0.5 + (i % 3) * 0.15;
      place(leaf, [-2.55 + Math.cos(a) * 0.22, Y + 0.95 + (i % 3) * 0.12, -1.0 + Math.sin(a) * 0.22], [Math.sin(a) * tilt, 0, -Math.cos(a) * tilt], [0.55, 1.4, 0.3]);
      leaf.rotation.y = -a;
      scene.add(leaf);
    }

    // mug
    const mug = new THREE.Group();
    const body = lathe([[0, 0], [0.24, 0], [0.26, 0.5], [0.22, 0.5], [0.2, 0.06], [0, 0.06]], mat.gloss("#f3f2fb"));
    const coffee = cyl(0.21, 0.21, 0.02, mat.gloss("#4a2c1d", { roughness: 0.2 }));
    coffee.position.y = 0.42;
    const handle = torus(0.13, 0.04, mat.gloss("#f3f2fb"));
    handle.position.set(0.27, 0.27, 0);
    mug.add(body, coffee, handle);
    place(mug, [-2.25, Y, 0.65], [0, -0.6, 0]);
    scene.add(shadowed(mug));

    // tablet + stylus
    const tabTex = canvasTex(900, 640, (x, cw, ch) => {
      x.fillStyle = "#f6f4ff";
      x.fillRect(0, 0, cw, ch);
      x.strokeStyle = "#6366f1";
      x.lineWidth = 14;
      x.lineCap = "round";
      x.beginPath();
      x.moveTo(120, 460);
      x.bezierCurveTo(240, 120, 520, 120, 600, 380);
      x.stroke();
      x.strokeStyle = "#f472b6";
      x.beginPath();
      x.arc(640, 250, 90, 0, 7);
      x.stroke();
      rr(x, 120, 520, 300, 30, 15, "#c9c4ea");
    });
    const tab = panel({ w: 1.55, h: 1.1, d: 0.06, r: 0.08, body: mat.dark(), face: tabTex, inset: 0.05 });
    place(tab, [-0.15, Y + 0.03, 0.75], [-Math.PI / 2, 0, 0.12]);
    const sty = cyl(0.035, 0.035, 1.05, mat.gloss("#f3f2fb"));
    place(sty, [0.82, Y + 0.04, 0.85], [0, 0, Math.PI / 2]);
    sty.rotation.y = 0.5;
    scene.add(tab, sty);

    // sticky notes + notebook
    const note = (c, p, r) => {
      const n = rbox(0.42, 0.012, 0.42, 0.006, mat.matte(c));
      place(n, p, r);
      scene.add(n);
    };
    note("#f7e27a", [1.1, Y + 0.01, 1.05], [0, 0.3, 0]);
    note("#f9a8d4", [1.25, Y + 0.025, 1.2], [0, -0.2, 0]);
    const book = rbox(0.95, 0.09, 1.25, 0.03, mat.gloss(C.sky, { roughness: 0.4 }));
    place(book, [-1.4, Y + 0.045, 0.75], [0, 0.35, 0]);
    scene.add(book);

    // lamp
    const lamp = new THREE.Group();
    const lb = cyl(0.26, 0.3, 0.07, mat.dark());
    const arm1 = cyl(0.035, 0.035, 1.1, mat.metal("#c8cbe6"));
    arm1.position.set(0.18, 0.55, 0);
    arm1.rotation.z = -0.35;
    const arm2 = cyl(0.035, 0.035, 0.8, mat.metal("#c8cbe6"));
    arm2.position.set(0.6, 1.2, 0);
    arm2.rotation.z = 1.1;
    const shade = lathe([[0.0, 0], [0.08, 0], [0.26, -0.28], [0.27, -0.3], [0, -0.3]], mat.gloss(C.pink, { side: THREE.DoubleSide }));
    shade.position.set(0.95, 1.4, 0);
    shade.rotation.z = 0.5;
    const bulb = new THREE.PointLight("#ffd9b0", 4, 3, 2);
    bulb.position.set(1.0, 1.0, 0);
    lamp.add(lb, arm1, arm2, shade, bulb);
    place(lamp, [1.75, Y, -1.15], [0, -0.3, 0]);
    void lamp;

    // headphones-ish orb speaker
    const orb = sphere(0.2, mat.gloss(C.lavender));
    place(orb, [2.75, Y + 0.2, 0.95]);
    scene.add(orb);

    look(camera, [0.4, 6.4, 8.6], [0, 0.8, 0]);
    return s;
  },

  /* ================= CONTACT: paper plane ================= */
  async send() {
    const s = stage({ w: W, h: H, transparent: true, accent: C.violet, fov: 28 });
    const { scene, camera } = s;

    const v = (a, b, c) => [...a, ...b, ...c];
    const N = [2.0, 0, 0], T = [-1.5, 0.08, 0], Lw = [-1.7, 0.28, 1.25], Rw = [-1.7, 0.28, -1.25], K = [-1.45, -0.45, 0];
    const wingG = new THREE.BufferGeometry();
    wingG.setAttribute("position", new THREE.Float32BufferAttribute([...v(N, T, Lw), ...v(N, Rw, T)], 3));
    wingG.computeVertexNormals();
    const keelG = new THREE.BufferGeometry();
    keelG.setAttribute("position", new THREE.Float32BufferAttribute([...v(N, K, T), ...v(N, T, K)], 3));
    keelG.computeVertexNormals();
    const plane = new THREE.Group();
    plane.add(
      shadowed(new THREE.Mesh(wingG, mat.gloss("#f6f4ff", { side: THREE.DoubleSide, roughness: 0.35, flatShading: true }))),
      shadowed(new THREE.Mesh(keelG, mat.gloss("#b8abff", { side: THREE.DoubleSide, roughness: 0.35, flatShading: true }))),
    );
    plane.rotation.set(0.5, -0.42, 0.3);
    plane.position.set(0.7, 0.45, 0);
    plane.scale.setScalar(1.25);
    scene.add(plane);

    // dotted trail
    const curve = new THREE.CatmullRomCurve3(
      [[-4.2, -1.9, -0.6], [-3.2, -0.6, 0.3], [-2.0, -1.3, 0.8], [-1.4, -0.2, 0.4], [-0.6, 0.0, 0.1]].map((p) => new THREE.Vector3(...p)),
    );
    const n = 26;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const d = sphere(0.03 + t * 0.035, new THREE.MeshStandardMaterial({ color: "#a594ff", emissive: "#6366f1", emissiveIntensity: 1.2, transparent: true, opacity: 0.25 + t * 0.75 }));
      d.castShadow = false;
      d.position.copy(curve.getPoint(t));
      scene.add(d);
    }

    // soft clouds
    const cloud = (p, sc) => {
      const g = new THREE.Group();
      const m = mat.frosted("#cfc6ff", { transmission: 0.6, roughness: 0.5 });
      [[0, 0, 0, 0.5], [0.5, 0.1, 0, 0.38], [-0.5, -0.05, 0, 0.36], [0.2, 0.3, 0, 0.34]].forEach(([x, y, z, r]) => {
        const sp = sphere(r, m);
        sp.position.set(x, y, z);
        g.add(sp);
      });
      place(g, p, [0, 0, 0], sc);
      scene.add(g);
    };
    cloud([2.6, -1.6, -1.2], 0.8);
    cloud([-2.6, 1.7, -1.6], 0.6);

    const s1 = sphere(0.14, mat.gloss(C.pink));
    place(s1, [2.9, 1.5, -0.5]);
    const s2 = sphere(0.09, mat.gloss(C.sky));
    place(s2, [-0.6, 1.9, 0]);
    scene.add(s1, s2);

    s.rim.intensity = 150;
    look(camera, [0, 1.6, 11], [0, 0, 0]);
    return s;
  },
};

/* ================= WORK (sample project previews) ================= */
export const work = {
  async cafe() {
    const A = "#8b7cff";
    const s = stage({ w: W, h: H, accent: A, glow2: "#f2a65a", fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: "#c98a5a", glowOpacity: 0.22 });

    const siteTex = browserTex(1400, 950, A, (x, cw, ch) => {
      x.fillStyle = lg(x, 0, 64, 0, 560, [[0, "#3a2418"], [1, "#6b3f25"]]);
      x.fillRect(0, 64, cw, 500);
      blob(x, 1050, 300, 260, "#f2b27a", 0.55);
      txt(x, "Brew & Bloom", 70, 150, 34, "#fbe9d7", 700);
      ["Menu", "Order", "Book a table"].forEach((t, i) => txt(x, t, cw - 560 + i * 160, 150, 28, "rgba(251,233,215,0.7)", 500));
      txt(x, "Fresh coffee,", 70, 300, 76, "#fff6ec", 800);
      txt(x, "slow mornings.", 70, 385, 76, "#fff6ec", 800);
      rr(x, 70, 440, 230, 66, 33, "#f2a65a");
      txt(x, "Order online", 185, 484, 28, "#2b170c", 700, "center");
      // cup illustration
      rr(x, 930, 200, 230, 240, 40, "#fff6ec");
      rr(x, 960, 200, 170, 40, 14, "#8a5434");
      x.lineWidth = 22;
      x.strokeStyle = "#fff6ec";
      x.beginPath();
      x.arc(1170, 310, 50, -1.3, 1.3);
      x.stroke();
      [0, 1, 2].forEach((i) => {
        rr(x, 70 + i * 430, 620, 400, 280, 26, "#151a3d");
        rr(x, 95 + i * 430, 645, 120, 120, 20, ["#c98a5a", "#e8c39e", "#8a5434"][i]);
        rr(x, 240 + i * 430, 660, 180, 22, 11, "rgba(255,255,255,0.6)");
        rr(x, 240 + i * 430, 700, 120, 16, 8, "rgba(255,255,255,0.25)");
        txt(x, ["₹180", "₹220", "₹160"][i], 95 + i * 430, 850, 34, "#f2a65a", 700);
      });
    });
    const win = panel({ w: 3.7, h: 2.5, d: 0.1, r: 0.1, body: mat.dark(), face: siteTex, inset: 0.04 });
    place(win, [-0.35, 1.55, -0.5], [-0.05, 0.28, 0]);
    scene.add(win);

    const cup = new THREE.Group();
    const ceramic = mat.gloss("#fbf6f0", { roughness: 0.22 });
    const body = lathe([[0, 0], [0.32, 0], [0.4, 0.15], [0.46, 0.62], [0.43, 0.62], [0.37, 0.16], [0, 0.12]], ceramic);
    const coffee = cyl(0.41, 0.41, 0.02, mat.gloss("#5a3320", { roughness: 0.15 }));
    coffee.position.y = 0.55;
    const foam = new THREE.Mesh(new THREE.CircleGeometry(0.16, 48), mat.matte("#e8c9a6"));
    foam.rotation.x = -Math.PI / 2;
    foam.position.y = 0.562;
    const handle = torus(0.15, 0.045, ceramic);
    handle.position.set(0.5, 0.36, 0);
    const saucer = lathe([[0, 0], [0.75, 0.02], [0.8, 0.09], [0.74, 0.08], [0.0, 0.05]], ceramic);
    cup.add(body, coffee, foam, handle);
    cup.position.y = 0.06;
    const cupG = new THREE.Group();
    cupG.add(saucer, cup);
    place(cupG, [1.75, 0, 1.0], [0, -0.5, 0]);
    scene.add(shadowed(cupG));

    const beanM = mat.gloss("#6b3f25", { roughness: 0.3 });
    [[0.4, 0.07, 1.85, 0.4], [0.75, 0.07, 2.05, 1.6], [2.85, 0.07, 1.9, 2.4]].forEach(([x, y, z, r]) => {
      const b = sphere(0.1, beanM);
      b.scale.set(1, 0.6, 0.72);
      place(b, [x, y, z], [0, r, 0], [1, 0.6, 0.72]);
      scene.add(b);
    });

    look(camera, [0.4, 2.7, 8.6], [0.1, 1.15, 0.3]);
    return s;
  },

  async fitness() {
    const A = C.purple;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.3 });

    const logoTex = canvasTex(800, 800, (x, cw, ch) => {
      x.fillStyle = lg(x, 0, 0, cw, ch, [[0, "#d4a5ff"], [1, "#8b5cf6"]]);
      x.fillRect(0, 0, cw, ch);
      txt(x, "Fs", cw / 2, 500, 340, "#120d2e", 800, "center");
      rr(x, 250, 600, 300, 18, 9, "rgba(18,13,46,0.6)");
    });
    const logo = panel({ w: 2.0, h: 2.0, d: 0.18, r: 0.2, body: mat.gloss("#a46cf6"), faceMat: new THREE.MeshPhysicalMaterial({ map: logoTex, roughness: 0.3, clearcoat: 1 }), inset: 0.0 });
    place(logo, [-1.1, 1.5, -0.4], [-0.04, 0.35, 0.03]);
    scene.add(logo);

    const cardTex = canvasTex(700, 400, (x, cw, ch) => {
      x.fillStyle = "#120d2e";
      x.fillRect(0, 0, cw, ch);
      txt(x, "Fs", 60, 140, 110, "#818cf8", 800);
      rr(x, 60, 250, 280, 22, 11, "rgba(255,255,255,0.75)");
      rr(x, 60, 295, 200, 16, 8, "rgba(255,255,255,0.3)");
      rr(x, cw - 160, 0, 160, ch, 0, "#818cf8");
    });
    const card1 = panel({ w: 1.75, h: 1.0, d: 0.03, r: 0.06, body: mat.matte("#120d2e"), faceMat: new THREE.MeshPhysicalMaterial({ map: cardTex, roughness: 0.4, clearcoat: 0.6 }), inset: 0.0 });
    place(card1, [1.25, 0.03, 1.05], [-Math.PI / 2, 0, 0.35]);
    const card2 = rbox(1.75, 0.03, 1.0, 0.04, mat.matte("#f3f2fb"));
    place(card2, [1.4, 0.015, 0.85], [0, -0.1, 0]);
    scene.add(card2, card1);

    // dumbbell
    const db = new THREE.Group();
    const barM = mat.metal("#d8d4ff", { roughness: 0.25 });
    const bar = cyl(0.06, 0.06, 1.5, barM);
    bar.rotation.z = Math.PI / 2;
    const plateM = mat.gloss("#1b1640", { roughness: 0.35 });
    [-0.58, 0.58].forEach((px) => {
      const p = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 6), plateM));
      p.rotation.z = Math.PI / 2;
      p.position.x = px;
      const ring = torus(0.2, 0.035, mat.gloss(A));
      ring.rotation.y = Math.PI / 2;
      ring.position.x = px + Math.sign(px) * 0.11;
      db.add(p, ring);
    });
    db.add(bar);
    place(db, [1.6, 0.34, -0.6], [0, -0.6, 0]);
    scene.add(shadowed(db));

    // swatch discs
    ["#818cf8", "#120d2e", "#f3f2fb", "#6366f1"].forEach((c, i) => {
      const d = cyl(0.26, 0.26, 0.1, mat.gloss(c));
      place(d, [-1.55 + i * 0.58, 0.05, 1.3]);
      scene.add(d);
    });
    const sp = sphere(0.18, mat.gloss(C.pink));
    place(sp, [2.6, 2.4, -0.8]);
    scene.add(sp);

    look(camera, [0.3, 3.0, 8.6], [0.1, 1.0, 0.3]);
    return s;
  },

  async property() {
    const A = C.sky;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.28 });

    const adTex = canvasTex(600, 1250, (x, cw, ch) => {
      x.fillStyle = "#0d1130";
      x.fillRect(0, 0, cw, ch);
      rr(x, 30, 90, 60, 60, 30, "#7aa2ff");
      rr(x, 110, 105, 180, 20, 10, "rgba(255,255,255,0.7)");
      txt(x, "Sponsored", 110, 145, 22, "rgba(255,255,255,0.45)", 500);
      x.fillStyle = lg(x, 0, 190, 0, 830, [[0, "#9cc0ff"], [1, "#3b4fb8"]]);
      x.fillRect(0, 190, cw, 640);
      // building silhouettes
      x.fillStyle = "#1a2363";
      [[70, 420, 140, 410], [230, 300, 150, 530], [400, 470, 140, 360]].forEach(([bx, by, bw, bh]) => {
        x.fillRect(bx, by, bw, bh);
        x.fillStyle = "rgba(255,230,160,0.8)";
        for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) if ((r + c) % 3) x.fillRect(bx + 20 + c * 40, by + 30 + r * 50, 20, 26);
        x.fillStyle = "#1a2363";
      });
      txt(x, "New launch", 40, 900, 52, "#fff", 800);
      txt(x, "2 & 3 BHK homes", 40, 960, 34, "rgba(255,255,255,0.7)", 500);
      rr(x, 40, 1040, 520, 96, 48, "#7aa2ff");
      txt(x, "Book a site visit", 300, 1102, 36, "#0d1130", 700, "center");
    });
    const ph = phone({ tex: adTex });
    place(ph, [-0.95, 1.5, -0.1], [-0.05, 0.38, 0.05], 1.05);
    scene.add(ph);

    // little house
    const house = new THREE.Group();
    const walls = rbox(1.2, 0.9, 1.0, 0.04, mat.matte("#f3f2fb"));
    walls.position.y = 0.45;
    const roofS = new THREE.Shape();
    roofS.moveTo(-0.75, 0);
    roofS.lineTo(0, 0.6);
    roofS.lineTo(0.75, 0);
    roofS.closePath();
    const roof = extrude(roofS, 1.15, mat.gloss(C.violet), 0.03);
    roof.position.y = 1.18;
    const door = rbox(0.3, 0.5, 0.04, 0.03, mat.gloss("#1a2363"));
    door.position.set(0, 0.25, 0.51);
    const winM = new THREE.MeshStandardMaterial({ color: "#ffe7a6", emissive: "#ffcf6e", emissiveIntensity: 0.8 });
    [-0.38, 0.38].forEach((wx) => {
      const w = rbox(0.24, 0.24, 0.04, 0.02, winM);
      w.position.set(wx, 0.58, 0.51);
      house.add(w);
    });
    house.add(walls, roof, door);
    place(house, [1.35, 0, 0.6], [0, -0.55, 0]);
    scene.add(shadowed(house));

    // location pin
    const pin = new THREE.Group();
    const head = sphere(0.36, mat.gloss(C.sky, { roughness: 0.18 }));
    head.position.y = 0.62;
    const cone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.62, 48), mat.gloss(C.sky, { roughness: 0.18 })));
    cone.rotation.z = Math.PI;
    cone.position.y = 0.28;
    const dot = sphere(0.14, mat.gloss("#ffffff"));
    dot.position.set(0, 0.64, 0.26);
    pin.add(head, cone, dot);
    place(pin, [1.6, 2.1, 0.4], [0.1, -0.3, 0]);
    scene.add(shadowed(pin));

    // floating ad cards
    const t2 = canvasTex(500, 600, (x, cw, ch) => {
      x.fillStyle = "#121638";
      x.fillRect(0, 0, cw, ch);
      x.fillStyle = lg(x, 0, 0, 0, 380, [[0, "#818cf8"], [1, "#4b3fb0"]]);
      x.fillRect(0, 0, cw, 380);
      rr(x, 40, 420, 300, 26, 13, "rgba(255,255,255,0.8)");
      rr(x, 40, 470, 200, 18, 9, "rgba(255,255,255,0.3)");
      rr(x, 40, 520, 160, 50, 25, "#7aa2ff");
    });
    const c2 = panel({ w: 1.0, h: 1.2, d: 0.05, r: 0.08, body: mat.dark(), face: t2, inset: 0.03 });
    place(c2, [2.75, 1.3, -0.9], [0, -0.45, 0.06]);
    scene.add(c2);

    look(camera, [0.4, 2.8, 8.8], [0.3, 1.2, 0.2]);
    return s;
  },

  async reels() {
    const A = C.pink;
    const s = stage({ w: W, h: H, accent: A, glow2: C.violet, fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.28 });

    const reelTex = (i) =>
      canvasTex(600, 1250, (x, cw, ch) => {
        const g = [["#f9a8d4", "#7c2d6b"], ["#fbcfe8", "#be185d"], ["#c4b5fd", "#5b21b6"]][i];
        x.fillStyle = lg(x, 0, 0, cw, ch, [[0, g[0]], [1, g[1]]]);
        x.fillRect(0, 0, cw, ch);
        blob(x, cw * 0.6, ch * 0.35, 260, "#ffffff", 0.35);
        // stylised figure / garment silhouette
        x.fillStyle = "rgba(20,10,40,0.55)";
        x.beginPath();
        x.arc(cw / 2, 360, 80, 0, 7);
        x.fill();
        x.beginPath();
        x.moveTo(cw / 2 - 110, 470);
        x.lineTo(cw / 2 + 110, 470);
        x.lineTo(cw / 2 + 190, 1000);
        x.lineTo(cw / 2 - 190, 1000);
        x.closePath();
        x.fill();
        rr(x, 40, ch - 150, 300, 22, 11, "rgba(255,255,255,0.85)");
        rr(x, 40, ch - 110, 200, 16, 8, "rgba(255,255,255,0.5)");
        [0, 1, 2].forEach((k) => {
          x.beginPath();
          x.arc(cw - 70, ch - 420 + k * 110, 30, 0, 7);
          x.fillStyle = "rgba(255,255,255,0.8)";
          x.fill();
        });
        rr(x, 0, 30, cw, 6, 3, "rgba(255,255,255,0.25)");
        rr(x, 0, 30, cw * (0.3 + i * 0.2), 6, 3, "#ffffff");
      });
    [[-1.6, 1.4, 0.1, 0.42, 0.12], [0, 1.6, 0.5, 0, 0], [1.6, 1.4, 0.1, -0.42, -0.12]].forEach(([px, py, pz, ry, rz], i) => {
      const p = phone({ tex: reelTex(i), w: 1.2, h: 2.5 });
      place(p, [px, py, pz], [-0.04, ry, rz], i === 1 ? 1.1 : 0.98);
      scene.add(p);
    });
    const disc = cyl(0.36, 0.36, 0.14, mat.gloss("#ffffff", { roughness: 0.2 }));
    const tri = extrude(playShape(0.4), 0.06, mat.gloss(A), 0.02);
    tri.position.z = 0.1;
    disc.rotation.x = Math.PI / 2;
    const pg = new THREE.Group();
    pg.add(disc, tri);
    place(pg, [0.05, 1.65, 1.2]);
    scene.add(pg);

    const heart = extrude(heartShape(0.28), 0.14, mat.gloss(A, { roughness: 0.18 }), 0.05);
    place(heart, [2.6, 2.9, -0.2], [0.1, -0.4, -0.15]);
    const h2 = extrude(heartShape(0.16), 0.1, mat.gloss("#f9a8d4", { roughness: 0.18 }), 0.04);
    place(h2, [-2.65, 2.75, 0], [0.1, 0.4, 0.2]);
    const sp = sphere(0.14, mat.gloss(C.lavender));
    place(sp, [-2.4, 0.14, 1.4]);
    scene.add(heart, h2, sp);

    look(camera, [0, 2.4, 8.8], [0, 1.5, 0.2]);
    return s;
  },

  async jewellery() {
    const A = C.periwinkle;
    const s = stage({ w: W, h: H, accent: A, glow2: "#f2c86b", fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: "#d9b45f", glowOpacity: 0.2 });

    const shopTex = browserTex(1400, 950, A, (x, cw, ch) => {
      txt(x, "AURA", 70, 150, 40, "#f2d08a", 800);
      ["Rings", "Necklaces", "Earrings"].forEach((t, i) => txt(x, t, cw - 560 + i * 170, 148, 28, "rgba(255,255,255,0.6)", 500));
      for (let i = 0; i < 6; i++) {
        const cx = 70 + (i % 3) * 430;
        const cy = 220 + Math.floor(i / 3) * 360;
        rr(x, cx, cy, 400, 330, 24, "#151a3d");
        blob(x, cx + 200, cy + 130, 120, ["#f2d08a", "#a5b4fc", "#f9a8d4"][i % 3], 0.6);
        x.lineWidth = 14;
        x.strokeStyle = "#f2d08a";
        x.beginPath();
        x.arc(cx + 200, cy + 140, 54, 0, 7);
        x.stroke();
        rr(x, cx + 30, cy + 250, 180, 18, 9, "rgba(255,255,255,0.6)");
        rr(x, cx + 30, cy + 285, 110, 14, 7, "rgba(242,208,138,0.7)");
      }
    });
    const win = panel({ w: 3.7, h: 2.5, d: 0.1, r: 0.1, body: mat.dark(), face: shopTex, inset: 0.04 });
    place(win, [-0.45, 1.55, -0.6], [-0.05, 0.28, 0]);
    scene.add(win);

    // ring with gem
    const ring = new THREE.Group();
    const band = torus(0.5, 0.08, mat.metal("#f2c86b", { roughness: 0.15 }));
    const setting = cyl(0.14, 0.09, 0.14, mat.metal("#f2c86b", { roughness: 0.15 }));
    setting.position.y = 0.6;
    const gem = shadowed(new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), new THREE.MeshPhysicalMaterial({ color: "#f1f4ff", roughness: 0.02, metalness: 0.1, transmission: 0.35, thickness: 0.4, ior: 2.4, iridescence: 1, iridescenceIOR: 1.8, clearcoat: 1, envMapIntensity: 3.5, flatShading: true })));
    gem.scale.set(1, 0.85, 1);
    gem.position.y = 0.86;
    ring.add(band, setting, gem);
    place(ring, [1.55, 0.6, 1.0], [0, -0.4, -0.12]);
    scene.add(shadowed(ring));

    // gift box
    const box = new THREE.Group();
    const bx = rbox(0.9, 0.7, 0.9, 0.05, mat.gloss("#1f2357", { roughness: 0.35 }));
    bx.position.y = 0.35;
    const lid = rbox(0.98, 0.18, 0.98, 0.05, mat.gloss("#1f2357", { roughness: 0.35 }));
    lid.position.y = 0.76;
    const ribM = mat.metal("#f2c86b", { roughness: 0.25 });
    const r1 = rbox(0.14, 0.9, 0.995, 0.02, ribM);
    r1.position.y = 0.43;
    const r2 = rbox(0.995, 0.9, 0.14, 0.02, ribM);
    r2.position.y = 0.43;
    const bow1 = torus(0.15, 0.045, ribM);
    bow1.position.set(-0.13, 0.95, 0);
    bow1.rotation.y = 0.3;
    const bow2 = torus(0.15, 0.045, ribM);
    bow2.position.set(0.13, 0.95, 0);
    bow2.rotation.y = -0.3;
    box.add(bx, lid, r1, r2, bow1, bow2);
    place(box, [-2.15, 0, 1.2], [0, 0.5, 0]);
    scene.add(shadowed(box));

    const pearl = (p, r) => {
      const m = sphere(r, mat.gloss("#fbf7ff", { roughness: 0.12, iridescence: 0.6, iridescenceIOR: 1.6 }));
      place(m, p);
      scene.add(m);
    };
    pearl([0.35, 0.12, 1.85], 0.12);
    pearl([0.62, 0.1, 2.0], 0.1);
    pearl([2.35, 0.13, 1.55], 0.13);

    look(camera, [0.3, 2.7, 8.6], [0, 1.15, 0.3]);
    return s;
  },

  async dental() {
    const A = C.cyan;
    const s = stage({ w: W, h: H, accent: A, glow2: C.magenta, fov: 30 });
    const { scene, camera } = s;
    ground(scene, { glow: A, glowOpacity: 0.26 });

    const signTex = canvasTex(1200, 700, (x, cw, ch) => {
      x.fillStyle = "#f4fbff";
      x.fillRect(0, 0, cw, ch);
      rr(x, 90, 170, 300, 300, 80, "#5ec8f2");
      txt(x, "Dc", 240, 380, 170, "#ffffff", 800, "center");
      txt(x, "Dental Care", 450, 320, 96, "#0f2a44", 800);
      txt(x, "Family clinic", 455, 400, 52, "#4b7a99", 500);
      rr(x, 455, 450, 260, 12, 6, "#5ec8f2");
    });
    const sign = panel({ w: 3.4, h: 2.0, d: 0.16, r: 0.14, body: mat.gloss("#e8f6ff"), faceMat: new THREE.MeshPhysicalMaterial({ map: signTex, roughness: 0.35, clearcoat: 1 }), inset: 0.05 });
    place(sign, [-0.4, 1.55, -0.6], [-0.03, 0.25, 0]);
    scene.add(sign);
    [-1.6, 0.8].forEach((px) => {
      const leg = cyl(0.04, 0.04, 0.6, mat.metal("#c8cbe6"));
      place(leg, [px, 0.3, -0.85]);
      scene.add(leg);
    });

    const cardTex = canvasTex(700, 400, (x, cw, ch) => {
      x.fillStyle = "#ffffff";
      x.fillRect(0, 0, cw, ch);
      rr(x, 50, 50, 110, 110, 30, "#5ec8f2");
      txt(x, "Dc", 105, 130, 60, "#fff", 800, "center");
      rr(x, 50, 240, 300, 22, 11, "#0f2a44");
      rr(x, 50, 285, 220, 16, 8, "#9fb6c7");
      rr(x, 0, ch - 30, cw, 30, 0, "#5ec8f2");
    });
    [0, 1, 2].forEach((i) => {
      const c = panel({ w: 1.75, h: 1.0, d: 0.025, r: 0.05, body: mat.matte("#ffffff"), faceMat: new THREE.MeshPhysicalMaterial({ map: cardTex, roughness: 0.45 }), inset: 0.0 });
      place(c, [1.35 + i * 0.04, 0.03 + i * 0.03, 1.05 - i * 0.03], [-Math.PI / 2, 0, 0.3 - i * 0.18]);
      scene.add(c);
    });

    const letter = canvasTex(600, 840, (x, cw, ch) => {
      x.fillStyle = "#ffffff";
      x.fillRect(0, 0, cw, ch);
      rr(x, 50, 50, 80, 80, 22, "#5ec8f2");
      lines(x, 50, 200, [480, 440, 500, 380, 460, 300, 420], 14, 40, "#d6e3ec");
      rr(x, 0, ch - 24, cw, 24, 0, "#5ec8f2");
    });
    const paper = panel({ w: 1.4, h: 1.95, d: 0.01, r: 0.01, body: mat.matte("#ffffff"), faceMat: new THREE.MeshPhysicalMaterial({ map: letter, roughness: 0.5 }), inset: 0.0 });
    place(paper, [-2.1, 0.01, 1.0], [-Math.PI / 2, 0, -0.35]);
    scene.add(paper);

    const sparkle = extrude(starShape(4, 0.42, 0.12), 0.12, mat.gloss(A, { roughness: 0.15 }), 0.04);
    place(sparkle, [2.15, 2.45, -0.3], [0.1, -0.4, 0.1]);
    const sp2 = extrude(starShape(4, 0.22, 0.07), 0.08, mat.gloss("#ffffff", { roughness: 0.15 }), 0.03);
    place(sp2, [1.55, 3.0, -0.4], [0.1, -0.4, 0.4]);
    const plus = new THREE.Group();
    const pm = mat.gloss("#ffffff");
    plus.add(rbox(0.5, 0.16, 0.16, 0.05, pm), rbox(0.16, 0.5, 0.16, 0.05, pm));
    place(plus, [-2.55, 1.15, 0.9], [0.2, 0.5, 0.2]);
    scene.add(sparkle, sp2, plus);

    look(camera, [0.3, 2.9, 8.6], [0, 1.1, 0.3]);
    return s;
  },
};
