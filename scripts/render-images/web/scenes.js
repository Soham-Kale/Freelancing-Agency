import { THREE, C, stage, ground, mat, rbox, panel, extrude, heartShape, starShape, playShape, tube, arrowHead, sphere, cyl, torus, lathe, text3d, canvasTex, rr, lg, txt, dots, lines, look, radial, hexA, shadowed, roundedPlane } from "./kit.js";
import { services, work } from "./scenes-more.js";

const q = new URLSearchParams(location.search);
const W = +q.get("w");
const H = +q.get("h");
const T = q.get("t") === "1";

export async function run() {
  const name = q.get("scene");
  const all = { hero, ...services, ...work };
  const fn = all[name];
  if (!fn) throw new Error("unknown scene " + name);
  const s = await fn({ W, H, T });
  s.renderer.render(s.scene, s.camera);
  // second frame so transmission / shadows settle
  s.renderer.render(s.scene, s.camera);
  window.__png = s.renderer.domElement.toDataURL("image/png");
}

/* ================= HERO: floating 3D FA monogram ================= */
async function hero() {
  const s = stage({ w: W, h: H, transparent: true, accent: C.violet, fov: 26, exposure: 1.05 });
  const { scene, camera } = s;
  const k = 0.1;
  // SVG viewBox 48x48, y down -> flip
  const P = (x, y) => [(x - 24) * k, (24 - y) * k];
  const shapeFrom = (pts) => {
    const sh = new THREE.Shape();
    pts.forEach(([x, y], i) => (i ? sh.lineTo(...P(x, y)) : sh.moveTo(...P(x, y))));
    return sh;
  };
  const F = shapeFrom([[8, 7], [27, 7], [27, 13], [14, 13], [14, 22], [29.5, 22], [29.5, 28], [14, 28], [14, 41], [8, 41]]);
  const L = shapeFrom([[24, 7], [30, 7], [40, 41], [34, 41]]);

  const mk = (shape, depth, material) => {
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.07, bevelSegments: 6, curveSegments: 8 });
    return shadowed(new THREE.Mesh(g, material));
  };
  const group = new THREE.Group();
  const fMat = mat.gloss("#f4f1ff", { roughness: 0.26, sheen: 0.5, sheenColor: new THREE.Color(C.lavender) });
  const fMesh = new THREE.Group();
  const bar = (x0, y0, x1, y1) => {
    const [ax, ay] = P(x0, y0);
    const [bx, by] = P(x1, y1);
    const b = rbox(Math.abs(bx - ax), Math.abs(by - ay), 0.62, 0.11, fMat, 6);
    b.position.set((ax + bx) / 2, (ay + by) / 2, 0.31);
    fMesh.add(b);
  };
  bar(8, 7, 14, 41);
  bar(8, 7, 27, 13);
  bar(8, 22, 29.5, 28);
  const lMesh = mk(L, 0.75, mat.gloss("#7c5cff", { roughness: 0.18, iridescence: 0.35, iridescenceIOR: 1.3, emissive: new THREE.Color("#2a1680"), emissiveIntensity: 0.35 }));
  fMesh.position.z = -0.275;
  lMesh.position.z = -0.3;
  group.add(fMesh, lMesh);
  group.rotation.set(0.18, -0.5, 0.06);
  scene.add(group);

  // orbiting accents
  const ring = torus(2.05, 0.035, mat.gloss(C.lav, { emissive: new THREE.Color("#4b35c9"), emissiveIntensity: 0.5 }));
  ring.rotation.set(1.25, 0.25, 0.3);
  scene.add(ring);
  const b1 = sphere(0.26, mat.gloss(C.sky));
  b1.position.set(1.85, 1.35, 0.4);
  const b2 = sphere(0.16, mat.gloss(C.pink));
  b2.position.set(-1.9, -1.25, 0.8);
  const b3 = rbox(0.34, 0.34, 0.34, 0.08, mat.gloss(C.lavender));
  b3.position.set(-2.15, 0.2, -0.8);
  b3.rotation.set(0.6, 0.7, 0.2);
  const b4 = sphere(0.1, mat.gloss("#ffffff"));
  b4.position.set(1.4, -1.7, 0.6);
  scene.add(b1, b2, b3, b4);

  s.rim.position.set(-4, 3, -3);
  s.rim.intensity = 140;
  s.fill.position.set(4, -1, 5);
  s.key.position.set(3, 6, 7);
  look(camera, [0, 0.1, 11.4], [0, 0, 0]);
  return s;
}
