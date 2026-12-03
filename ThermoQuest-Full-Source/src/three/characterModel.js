// Recovered from the ThermoQuest production bundle (no source maps were published).
// Module-level names were re-assigned during extraction; local variable names are the minifier's.
import {
  BoxGeometry,
  CapsuleGeometry,
  CircleGeometry,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
} from "three";

const addCharacterPart = (r, e, n, a) => {
  const l = new Mesh(r, e);
  return (l.position.set(...a), (l.castShadow = true), (l.receiveShadow = true), n.add(l), l);
};
export function buildCharacterModel(r) {
  const e = new Group();
  e.name = r.name;
  const n = new MeshStandardMaterial({
      color: r.skin,
      roughness: 0.72,
    }),
    a = new MeshStandardMaterial({
      color: r.hair,
      roughness: 0.88,
    }),
    l = new MeshStandardMaterial({
      color: r.id === "ibrahim" ? "#263d52" : "#184f63",
      roughness: 0.75,
    }),
    c = new MeshStandardMaterial({
      color: r.id === "amjad" ? "#e9a928" : "#d7b638",
      roughness: 0.67,
    }),
    u = new MeshStandardMaterial({
      color: "#15232c",
      roughness: 0.7,
      metalness: 0.12,
    }),
    m = new MeshStandardMaterial({
      color: "#dce5e3",
      roughness: 0.65,
    }),
    g = new MeshPhysicalMaterial({
      color: "#9dd8df",
      transparent: true,
      opacity: 0.45,
      roughness: 0.08,
      metalness: 0.15,
    }),
    p = r.build === "rectangular" ? 0.62 : r.build === "muscular" ? 0.53 : 0.38,
    v = r.build === "muscular" ? 0.39 : p * 0.64,
    S = new Group();
  ((S.position.y = 0.86),
    e.add(S),
    addCharacterPart(new BoxGeometry(p * 0.86, 0.22, 0.29), l, S, [0, 0, 0]));
  const _ =
      r.build === "rectangular"
        ? new BoxGeometry(p, 0.69, 0.35)
        : new CapsuleGeometry(p * 0.48, 0.43, 5, 12),
    b = addCharacterPart(_, l, e, [0, 1.22, 0]);
  b.scale.z = 0.72;
  const T = addCharacterPart(new BoxGeometry(p * 0.91, 0.48, 0.035), c, e, [0, 1.26, 0.22]);
  (addCharacterPart(new BoxGeometry(p * 0.2, 0.48, 0.042), l, e, [0, 1.26, 0.245]),
    addCharacterPart(new BoxGeometry(p * 0.82, 0.035, 0.045), m, e, [0, 1.11, 0.25]),
    addCharacterPart(new BoxGeometry(0.11, 0.15, 0.025), m, e, [p * 0.25, 1.36, 0.255]),
    (T.castShadow = true));
  const L = [];
  for (const P of [-1, 1]) {
    const D = new Group();
    (D.position.set(P * p * 0.25, 0.86, 0),
      e.add(D),
      L.push(D),
      addCharacterPart(
        new CapsuleGeometry(r.build === "muscular" ? 0.12 : 0.095, 0.5, 4, 8),
        l,
        D,
        [0, -0.33, 0],
      ),
      addCharacterPart(new CapsuleGeometry(0.09, 0.38, 4, 8), u, D, [0, -0.76, 0]));
    const x = addCharacterPart(new BoxGeometry(0.22, 0.15, 0.36), u, D, [0, -1.01, 0.07]);
    ((x.rotation.x = -0.05),
      addCharacterPart(new BoxGeometry(0.225, 0.035, 0.37), m, D, [0, -1.075, 0.07]));
  }
  const E = [];
  for (const P of [-1, 1]) {
    const D = new Group();
    (D.position.set(P * (v + 0.06), 1.47, 0),
      e.add(D),
      E.push(D),
      addCharacterPart(
        new SphereGeometry(r.build === "muscular" ? 0.17 : 0.125, 12, 8),
        l,
        D,
        [0, 0, 0],
      ),
      addCharacterPart(
        new CapsuleGeometry(r.build === "muscular" ? 0.115 : 0.085, 0.35, 4, 8),
        l,
        D,
        [0, -0.25, 0],
      ),
      addCharacterPart(new CapsuleGeometry(0.075, 0.29, 4, 8), n, D, [0, -0.58, 0]),
      addCharacterPart(new SphereGeometry(0.095, 10, 8), n, D, [0, -0.81, 0]),
      (D.rotation.z = P * -0.06));
  }
  addCharacterPart(new CylinderGeometry(0.105, 0.12, 0.16, 12), n, e, [0, 1.66, 0]);
  const y = new Group();
  (y.position.set(0, 1.82, 0),
    e.add(y),
    addCharacterPart(new SphereGeometry(0.22, 20, 16), n, y, [0, 0, 0]).scale.set(0.86, 1.08, 0.9),
    addCharacterPart(new SphereGeometry(0.035, 8, 6), n, y, [0, -0.015, 0.205]));
  for (const P of [-1, 1])
    addCharacterPart(new SphereGeometry(0.045, 8, 6), n, y, [P * 0.195, 0, 0]);
  for (const P of [-1, 1]) {
    const D = addCharacterPart(new SphereGeometry(0.018, 8, 6), u, y, [P * 0.075, 0.035, 0.193]);
    D.scale.y = 0.65;
  }
  if (
    (addCharacterPart(
      new SphereGeometry(0.225, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
      a,
      y,
      [0, 0.055, -0.01],
    ).scale.set(0.9, 1.05, 0.93),
    r.hairUp)
  )
    for (let P = -2; P <= 2; P++) {
      const D = addCharacterPart(new ConeGeometry(0.055, 0.18 + Math.abs(P) * 0.015, 7), a, y, [
        P * 0.065,
        0.26,
        -0.015,
      ]);
      D.rotation.z = -P * 0.09;
    }
  else
    for (let P = -2; P <= 2; P++) {
      const D = addCharacterPart(new BoxGeometry(0.075, 0.06, 0.07), a, y, [
        P * 0.065,
        0.18 - Math.abs(P) * 0.008,
        0.13,
      ]);
      D.rotation.z = P * 0.08;
    }
  if (r.glasses) {
    for (const P of [-1, 1]) {
      const D = addCharacterPart(new TorusGeometry(0.071, 0.009, 6, 18), u, y, [
        P * 0.079,
        0.035,
        0.213,
      ]);
      D.scale.y = 0.72;
      const x = addCharacterPart(new CircleGeometry(0.063, 18), g, y, [P * 0.079, 0.035, 0.211]);
      x.scale.y = 0.72;
    }
    addCharacterPart(new BoxGeometry(0.045, 0.012, 0.012), u, y, [0, 0.04, 0.215]);
  }
  r.beard
    ? (addCharacterPart(
        new SphereGeometry(0.207, 16, 10, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.48),
        a,
        y,
        [0, -0.01, 0.008],
      ).scale.set(0.87, 1.12, 0.93),
      addCharacterPart(new BoxGeometry(0.13, 0.025, 0.025), a, y, [0, -0.075, 0.203]))
    : addCharacterPart(new BoxGeometry(0.09, 0.014, 0.014), u, y, [0, -0.09, 0.199]);
  const U = r.height / 2.02;
  return (
    e.scale.setScalar(U),
    (e.userData = {
      arms: E,
      legs: L,
      head: y,
      baseY: 0,
      characterId: r.id,
    }),
    e
  );
}
export function animateCharacterModel(r, e, n = false) {
  const { arms: a, legs: l, head: c } = r.userData,
    u = n ? Math.sin(e * 8) * 0.52 : Math.sin(e * 1.7) * 0.025;
  ((a[0].rotation.x = u),
    (a[1].rotation.x = -u),
    (l[0].rotation.x = -u),
    (l[1].rotation.x = u),
    (c.rotation.y = Math.sin(e * 0.7) * 0.08));
}
