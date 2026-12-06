import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { FontLoader } from "three/addons/loaders/FontLoader.js";
import { TextGeometry } from "three/addons/geometries/TextGeometry.js";

export { THREE };

/* ---------- palette ---------- */
/* Design system: bright white canvas, electric indigo accent, calm 500/600-level service accents */
export const C = {
  ink: "#0f172a",
  bg: "#ffffff",
  violet: "#4f46e5",
  lav: "#6366f1",
  lavender: "#e0e7ff",
  magenta: "#818cf8",
  sky: "#0ea5e9",
  pink: "#db2777",
  purple: "#6366f1",
  cyan: "#0ea5e9",
  orange: "#f59e0b",
  green: "#16a34a",
  teal: "#0d9488",
  periwinkle: "#a5b4fc",
  fg: "#0f172a",
  panel: "#f8fafc",
};

/* ---------- stage ---------- */
export function stage({ w, h, transparent = false, accent = C.violet, glow2 = C.violet, fov = 30, exposure = 1.0 }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: transparent, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(w, h);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = exposure;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  if (transparent) renderer.setClearColor(0x000000, 0);
  document.body.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.85;
  if (!transparent) scene.background = backdrop(w, h, accent, glow2);

  const camera = new THREE.PerspectiveCamera(fov, w / h, 0.1, 200);

  const key = new THREE.DirectionalLight(0xffffff, 2.4);
  key.position.set(4, 9, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  const s = 8;
  Object.assign(key.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.5, far: 40 });
  key.shadow.radius = 7;
  key.shadow.blurSamples = 20;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);

  const hemi = new THREE.HemisphereLight(0xffffff, 0xe2e8f0, 1.1);
  scene.add(hemi);

  const rim = new THREE.PointLight(new THREE.Color(accent), 35, 0, 2);
  rim.position.set(-6, 5, -4);
  scene.add(rim);

  const fill = new THREE.PointLight(new THREE.Color("#ffffff"), 45, 0, 2);
  fill.position.set(6, 2.5, 5);
  scene.add(fill);

  // soft indigo wash from behind
  const wash = new THREE.PointLight(new THREE.Color(C.magenta), 22, 0, 2);
  wash.position.set(5, 4.5, -5);
  scene.add(wash);

  return { renderer, scene, camera, key, rim, fill, hemi };
}

function backdrop(w, h, accent, glow2) {
  // Bright white studio: white canvas, faint cool floor tone and a whisper of indigo
  return canvasTex(w, h, (x) => {
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, w, h);
    const floor = x.createLinearGradient(0, h * 0.45, 0, h);
    floor.addColorStop(0, "rgba(241,245,249,0)");
    floor.addColorStop(1, "rgba(241,245,249,0.9)");
    x.fillStyle = floor;
    x.fillRect(0, 0, w, h);
    radial(x, w * 0.88, h * 0.04, w * 0.7, "#eef2ff", 0.9);
    radial(x, w * 0.85, h * 0.1, w * 0.45, accent, 0.06);
    radial(x, w * 0.08, h * 0.95, w * 0.5, glow2, 0.05);
  });
}

function ribbon(x, w, h, y0, dir, color, a) {
  x.beginPath();
  x.moveTo(0, h * y0);
  x.bezierCurveTo(w * 0.3, h * (y0 - 0.16 * dir), w * 0.6, h * (y0 + 0.18 * dir), w, h * (y0 - 0.08 * dir));
  x.lineTo(w, h);
  x.lineTo(0, h);
  x.closePath();
  const g = x.createLinearGradient(0, 0, w, 0);
  g.addColorStop(0, hexA(color, a));
  g.addColorStop(0.5, hexA(color, a * 0.3));
  g.addColorStop(1, hexA(color, a));
  x.fillStyle = g;
  x.fill();
  x.strokeStyle = hexA("#a5b4fc", a * 1.4);
  x.lineWidth = Math.max(1.5, w / 900);
  x.stroke();
}

export function radial(x, cx, cy, r, color, a) {
  const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
  g.addColorStop(0, hexA(color, a));
  g.addColorStop(1, hexA(color, 0));
  x.fillStyle = g;
  x.fillRect(cx - r, cy - r, r * 2, r * 2);
}

export function hexA(hex, a) {
  const c = new THREE.Color(hex);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
}

/* ---------- ground: shadow catcher + soft floor glow ---------- */
export function ground(scene, { y = 0, opacity = 0.42, glow = C.violet, glowSize = 9, glowOpacity = 0.35 } = {}) {
  // light theme: softer, cool-tinted shadows and a faint (non-additive) accent pool
  const sh = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: opacity * 0.45, color: new THREE.Color("#1e1b4b") }));
  sh.rotation.x = -Math.PI / 2;
  sh.position.y = y;
  sh.receiveShadow = true;
  scene.add(sh);
  if (glow) {
    const t = canvasTex(512, 512, (x) => radial(x, 256, 256, 256, glow, 1));
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(glowSize, glowSize),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: glowOpacity * 0.25, depthWrite: false }),
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = y - 0.001;
    scene.add(m);
  }
  return sh;
}

/* ---------- materials ---------- */
export const mat = {
  gloss: (color, o = {}) =>
    new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, ...o }),
  matte: (color, o = {}) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), roughness: 0.62, metalness: 0, sheen: 0.4, sheenColor: new THREE.Color("#ffffff"), ...o }),
  metal: (color, o = {}) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), roughness: 0.28, metalness: 0.85, clearcoat: 0.4, envMapIntensity: 2.6, ...o }),
  glass: (color = "#ffffff", o = {}) =>
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(color),
      transmission: 1,
      thickness: 0.5,
      roughness: 0.06,
      ior: 1.45,
      metalness: 0,
      clearcoat: 1,
      attenuationColor: new THREE.Color(color),
      attenuationDistance: 2.5,
      ...o,
    }),
  frosted: (color = "#c7d2fe", o = {}) =>
    new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), transmission: 0.9, thickness: 0.6, roughness: 0.35, ior: 1.4, clearcoat: 0.6, ...o }),
  dark: (o = {}) => new THREE.MeshPhysicalMaterial({ color: new THREE.Color("#171b40"), roughness: 0.42, metalness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2, ...o }),
  screen: (map, intensity = 1.1) =>
    new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: intensity, roughness: 0.4, metalness: 0, envMapIntensity: 0.25 }),
  printed: (map, o = {}) => new THREE.MeshPhysicalMaterial({ map, roughness: 0.5, clearcoat: 0.3, ...o }),
};

/* ---------- geometry helpers ---------- */
export function shadowed(o) {
  o.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
  return o;
}

export function rbox(w, h, d, r, material, seg = 5) {
  const m = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2)), material);
  return shadowed(m);
}

/** A slab with a textured face on +Z (screens, cards, signs). */
export function panel({ w, h, d = 0.1, r = 0.08, body, face, inset = 0.06, faceMat }) {
  const g = new THREE.Group();
  g.add(rbox(w, h, d, r, body));
  if (face || faceMat) {
    const fw = w - inset * 2;
    const fh = h - inset * 2;
    const p = new THREE.Mesh(roundedPlane(fw, fh, Math.max(0.01, r - inset * 0.6)), faceMat ?? mat.screen(face));
    p.position.z = d / 2 + 0.003;
    p.receiveShadow = true;
    g.add(p);
  }
  return g;
}

export function roundedPlane(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 12);
  // map UVs 0..1 across the plane
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) - x) / w;
    uv[i * 2 + 1] = (pos.getY(i) - y) / h;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

export function extrude(shape, depth, material, bevel = 0.04, seg = 4) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: bevel > 0,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: seg,
    curveSegments: 32,
  });
  g.center();
  return shadowed(new THREE.Mesh(g, material));
}

export function heartShape(s = 1) {
  const h = new THREE.Shape();
  h.moveTo(0, -0.9 * s);
  h.bezierCurveTo(-0.15 * s, -0.75 * s, -1 * s, -0.25 * s, -1 * s, 0.25 * s);
  h.bezierCurveTo(-1 * s, 0.75 * s, -0.4 * s, 0.95 * s, 0, 0.5 * s);
  h.bezierCurveTo(0.4 * s, 0.95 * s, 1 * s, 0.75 * s, 1 * s, 0.25 * s);
  h.bezierCurveTo(1 * s, -0.25 * s, 0.15 * s, -0.75 * s, 0, -0.9 * s);
  return h;
}

export function starShape(points = 4, outer = 1, inner = 0.35) {
  const s = new THREE.Shape();
  for (let i = 0; i <= points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 + Math.PI / 2;
    const r = i % 2 === 0 ? outer : inner;
    const px = Math.cos(a) * r;
    const py = Math.sin(a) * r;
    i === 0 ? s.moveTo(px, py) : s.lineTo(px, py);
  }
  return s;
}

export function playShape(s = 1) {
  const p = new THREE.Shape();
  p.moveTo(-0.38 * s, -0.5 * s);
  p.lineTo(0.55 * s, 0);
  p.lineTo(-0.38 * s, 0.5 * s);
  p.closePath();
  return p;
}

export function tube(points, radius, material, closed = false, segs = 120) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), closed, "catmullrom", 0.5);
  return { mesh: shadowed(new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 20, closed), material)), curve };
}

export function arrowHead(radius, height, material) {
  return shadowed(new THREE.Mesh(new THREE.ConeGeometry(radius, height, 40), material));
}

export function sphere(r, material) {
  return shadowed(new THREE.Mesh(new THREE.SphereGeometry(r, 64, 48), material));
}

export function cyl(rt, rb, h, material, seg = 64) {
  return shadowed(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), material));
}

export function torus(R, r, material, arc = Math.PI * 2) {
  return shadowed(new THREE.Mesh(new THREE.TorusGeometry(R, r, 32, 96, arc), material));
}

export function lathe(points, material, seg = 96) {
  const g = new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), seg);
  return shadowed(new THREE.Mesh(g, material));
}

let fontPromise;
export function font() {
  fontPromise ??= new FontLoader().loadAsync("/node_modules/three/examples/fonts/helvetiker_bold.typeface.json");
  return fontPromise;
}

export async function text3d(str, size, depth, material, bevel = 0.02) {
  const f = await font();
  const g = new TextGeometry(str, {
    font: f,
    size,
    depth,
    curveSegments: 16,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 4,
  });
  g.center();
  return shadowed(new THREE.Mesh(g, material));
}

/* ---------- 2D canvas textures (screens, cards) ---------- */
export function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  draw(x, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function rr(x, X, Y, W, H, R, fill) {
  x.beginPath();
  x.roundRect(X, Y, W, H, R);
  if (fill) {
    x.fillStyle = fill;
    x.fill();
  }
}

export function lg(x, x0, y0, x1, y1, stops) {
  const g = x.createLinearGradient(x0, y0, x1, y1);
  stops.forEach(([o, c]) => g.addColorStop(o, c));
  return g;
}

export function txt(x, s, X, Y, size, color, weight = 600, align = "left") {
  x.font = `${weight} ${size}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;
  x.fillStyle = color;
  x.textAlign = align;
  x.textBaseline = "alphabetic";
  x.fillText(s, X, Y);
}

export function dots(x, X, Y, n = 3, r = 7, gap = 24, color = "rgba(255,255,255,0.22)") {
  for (let i = 0; i < n; i++) {
    x.beginPath();
    x.arc(X + i * gap, Y, r, 0, Math.PI * 2);
    x.fillStyle = color;
    x.fill();
  }
}

export function lines(x, X, Y, widths, h = 12, gap = 22, color = "rgba(255,255,255,0.18)") {
  widths.forEach((w, i) => rr(x, X, Y + i * gap, w, h, h / 2, color));
}

/** Utility: aim the camera. */
export function look(camera, pos, target) {
  camera.position.set(...pos);
  camera.lookAt(new THREE.Vector3(...target));
}
