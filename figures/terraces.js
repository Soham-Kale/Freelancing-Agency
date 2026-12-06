/**
 * Terraces: five terraces stepping up a hillside, one per stage of a project,
 * from Discover to Grow. The pointer picks a terrace: it and every terrace
 * before it stand at full height with their rows planted, the ones after it
 * sink to their footings, staggered outwards from the one picked. At rest the
 * whole flight stands and one bright dot marks the top, where it ends: Grow.
 * The slider is the stagger, in ms.
 *
 * The pattern: discrete items, on the riffle's clock. Tweens, a stagger by
 * distance, and a hit test against each terrace's rest top, never the pose on screen.
 */
const {
  Cam, fit, facing, prism, proj, rings, unproj, clamp,
  tween, tset, tval, tdone, mk, solid, put, place, pointer, register, disposer,
} = HL;

const N = 5, TW = 30, GAP = 4, DP = 64, H0 = 14, STEP = 13, LOW = 5, LIFT = 6, R = 4, B = 1.4;
const NAMES = ["discover", "strategize", "create", "launch", "grow"];
/** Discover sits nearest the viewer and Grow at the back, so the flight climbs away up the hill. */
const X = (i) => (N - 1 - i) * (TW + GAP);
const H = (i) => H0 + i * STEP;
const ROWS = 3, PER = 4;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  // Fitted to the tallest pose: the last terrace at full height and lifted.
  const XE = X(0) + TW;
  const C = Cam(45, 0.5, 1.72);
  fit(C, [[-6, -6, -3], [XE + 6, DP + 6, -3], [XE + 6, -6, -3], [-6, DP + 6, -3], [0, 0, H(N - 1) + LIFT], [TW, DP, H(N - 1) + LIFT], [XE, DP, H(0) + LIFT]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the hillside: one low plinth under the whole flight
  const [pr, pi] = rings(-6, -6, XE + 6, DP + 6, 8, 2);
  put(solid(g), prism(P, front, pr, pi, -3, 0));

  // Terraces share one y band, so ascending x is back to front: Grow first, Discover last.
  const ts = new Array(N);
  for (let i = N - 1; i >= 0; i--) {
    const x0 = X(i), x1 = x0 + TW;
    const [ring, inner] = rings(x0, 0, x1, DP, R, B);
    const s = solid(g);
    // planted rows: dots along the top, across the slope
    const crops = [];
    for (let r = 0; r < ROWS; r++) for (let k = 0; k < PER; k++) {
      const u = x0 + (TW / (ROWS + 1)) * (r + 1), v = (DP / (PER + 1)) * (k + 1);
      crops.push({ u, v, el: mk("circle", { r: 1.15, class: "dot off" }, s.g) });
    }
    ts[i] = { ring, inner, s, crops, h: tween(H(i)), z: tween(0), last: "" };
  }
  // the rest mark: one bright dot on the top terrace, where the climb ends
  const mark = mk("circle", { r: 2.2, class: "dot" }, ts[N - 1].s.g);

  function draw(i, h, z) {
    const t = ts[i], key = h.toFixed(2) + "|" + z.toFixed(2);
    if (key === t.last) return;
    t.last = key;
    put(t.s, prism(P, front, t.ring, t.inner, z, z + h));
    t.crops.forEach((c) => place(c.el, P(c.u, c.v, z + h)));
    if (i === N - 1) place(mark, P(X(i) + TW / 2, DP / 2, z + h));
  }

  const loop = register(stage, (_dt, now) => {
    let moving = false;
    ts.forEach((t, i) => { draw(i, tval(t.h, now), tval(t.z, now)); if (!tdone(t.h, now) || !tdone(t.z, now)) moving = true; });
    return moving;
  });
  bag.add(loop.unregister);

  /** The terrace under a viewBox point, read on each terrace's rest top and on the ground; -1 for none. */
  function hit([sx, sy]) {
    let best = -1;
    for (let i = N - 1; i >= 0; i--) {
      const x0 = X(i) - GAP / 2, x1 = X(i) + TW + GAP / 2;
      const inside = ([wx, wy]) => wx >= x0 && wx <= x1 && wy >= -2 && wy <= DP + 2;
      // the top, or the front face between the ground and the top
      const top = unproj(C, sx, sy, H(i)), foot = unproj(C, sx, sy, 0);
      const face = foot[1] >= DP - 2 && top[1] >= -2 && top[1] <= DP + 2 && clamp(foot[0], x0, x1) === foot[0];
      if (inside(top) || face) best = i; // nearer terraces are painted over farther ones, so the last match wins
    }
    return best;
  }

  let act = -1;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : act;
    act = a;
    ts.forEach((t, i) => {
      const delay = Math.abs(i - from) * stag;
      const built = a < 0 || i <= a;
      tset(t.h, built ? H(i) : LOW, now, delay);
      tset(t.z, i === a ? LIFT : 0, now, delay);
      t.s.sil.classList.toggle("hi", i === a);
      t.crops.forEach((c) => c.el.setAttribute("class", a >= 0 && i <= a ? "dot m" : "dot off"));
    });
    mark.setAttribute("class", a < 0 ? "dot" : "dot off");
    read.textContent = a < 0 ? "rest" : `${a + 1} ${NAMES[a]}`;
    loop.wake();
  }

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "terraces",
  means: "Five terraces climb a hillside, one per stage: point at one, and the climb is built up to it while the rest wait.",
  rules: [1, 2, 5, 8],
  range: [0, 45, 90],
  tour: [[283, 234], [202, 155], [117, 74], null],
  mount,
});
