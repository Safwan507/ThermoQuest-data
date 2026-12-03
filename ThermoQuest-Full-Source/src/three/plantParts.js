// Recovered from the ThermoQuest production bundle (no source maps were published).
// Module-level names were re-assigned during extraction; local variable names are the minifier's.
import {
  BoxGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  RepeatWrapping,
  RingGeometry,
  SRGBColorSpace,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  TorusGeometry,
  Vector3,
} from "three";

function makeCanvasTexture(r, e, n = 1) {
  const a = document.createElement("canvas");
  a.width = a.height = r;
  const l = a.getContext("2d");
  e(l, r);
  const c = new CanvasTexture(a);
  return (
    (c.wrapS = c.wrapT = RepeatWrapping),
    c.repeat.set(n, n),
    (c.colorSpace = SRGBColorSpace),
    (c.anisotropy = 4),
    c
  );
}
function paintNoise(r, e, n, a = 0.12) {
  for (let l = 0; l < n; l++) {
    const c = Math.floor(70 + Math.random() * 150);
    r.fillStyle = `rgba(${c},${c},${c},${Math.random() * a})`;
    const u = Math.random() * 2 + 0.3;
    r.fillRect(Math.random() * e, Math.random() * e, u, u);
  }
}
export function createPlantMaterials() {
  const r = makeCanvasTexture(
      256,
      (u, m) => {
        ((u.fillStyle = "#858b89"),
          u.fillRect(0, 0, m, m),
          paintNoise(u, m, 7e3, 0.17),
          (u.strokeStyle = "rgba(40,48,48,.24)"),
          (u.lineWidth = 1));
        for (let g = 0; g < 9; g++)
          (u.beginPath(),
            u.moveTo(Math.random() * m, Math.random() * m),
            u.lineTo(Math.random() * m, Math.random() * m),
            u.stroke());
      },
      12,
    ),
    e = makeCanvasTexture(
      256,
      (u, m) => {
        ((u.fillStyle = "#666e70"),
          u.fillRect(0, 0, m, m),
          paintNoise(u, m, 5e3, 0.14),
          (u.strokeStyle = "rgba(28,35,38,.5)"),
          (u.lineWidth = 2),
          u.strokeRect(1, 1, m - 2, m - 2),
          (u.strokeStyle = "rgba(220,225,220,.08)"),
          (u.lineWidth = 1),
          u.strokeRect(4, 4, m - 8, m - 8));
      },
      18,
    ),
    n = makeCanvasTexture(
      256,
      (u, m) => {
        const g = u.createLinearGradient(0, 0, m, 0);
        (g.addColorStop(0, "#89979e"),
          g.addColorStop(0.45, "#d2d9da"),
          g.addColorStop(0.7, "#8b999e"),
          g.addColorStop(1, "#bac4c6"),
          (u.fillStyle = g),
          u.fillRect(0, 0, m, m));
        for (let p = 0; p < m; p += 2)
          ((u.fillStyle = `rgba(255,255,255,${Math.random() * 0.09})`), u.fillRect(0, p, m, 1));
        paintNoise(u, m, 1600, 0.06);
      },
      2,
    ),
    a = makeCanvasTexture(
      128,
      (u, m) => {
        ((u.fillStyle = "#d5d9d4"), u.fillRect(0, 0, m, m), paintNoise(u, m, 2800, 0.16));
        for (let g = 0; g < 18; g++)
          ((u.fillStyle = "rgba(40,48,48,.08)"),
            u.fillRect(Math.random() * m, Math.random() * m, Math.random() * 8, 1));
      },
      3,
    ),
    l = makeCanvasTexture(
      128,
      (u, m) => {
        ((u.fillStyle = "#e5b62f"),
          u.fillRect(0, 0, m, m),
          (u.strokeStyle = "#20272b"),
          (u.lineWidth = 22));
        for (let g = -m; g < m * 2; g += 44)
          (u.beginPath(), u.moveTo(g, m), u.lineTo(g + m, 0), u.stroke());
      },
      3,
    );
  return {
    concrete: new MeshStandardMaterial({
      map: r,
      bumpMap: r,
      bumpScale: 0.055,
      roughness: 0.94,
      metalness: 0.02,
      color: "#b7b9b4",
    }),
    floor: new MeshStandardMaterial({
      map: e,
      bumpMap: e,
      bumpScale: 0.035,
      roughness: 0.88,
      metalness: 0.08,
      color: "#a3aaab",
    }),
    steel: new MeshStandardMaterial({
      map: n,
      roughness: 0.31,
      metalness: 0.86,
      color: "#c3cccf",
    }),
    darkSteel: new MeshStandardMaterial({
      map: n,
      roughness: 0.42,
      metalness: 0.78,
      color: "#46545b",
    }),
    teal: new MeshStandardMaterial({
      map: a,
      roughness: 0.43,
      metalness: 0.48,
      color: "#168b92",
    }),
    navy: new MeshStandardMaterial({
      map: a,
      roughness: 0.48,
      metalness: 0.4,
      color: "#17354a",
    }),
    yellow: new MeshStandardMaterial({
      map: a,
      roughness: 0.48,
      metalness: 0.35,
      color: "#e5ad25",
    }),
    copper: new MeshStandardMaterial({
      roughness: 0.35,
      metalness: 0.82,
      color: "#b66b3c",
    }),
    rubber: new MeshStandardMaterial({
      roughness: 0.92,
      metalness: 0.03,
      color: "#161c20",
    }),
    white: new MeshStandardMaterial({
      map: a,
      roughness: 0.48,
      metalness: 0.25,
      color: "#d8dedd",
    }),
    hazard: new MeshStandardMaterial({
      map: l,
      roughness: 0.62,
      metalness: 0.2,
    }),
    glass: new MeshPhysicalMaterial({
      color: "#87cbd0",
      roughness: 0.14,
      metalness: 0.1,
      transmission: 0.25,
      transparent: true,
      opacity: 0.72,
    }),
    red: new MeshStandardMaterial({
      roughness: 0.42,
      metalness: 0.4,
      color: "#a93832",
    }),
    lamp: new MeshStandardMaterial({
      color: "#ffd890",
      emissive: "#ffb13b",
      emissiveIntensity: 1.4,
      roughness: 0.35,
    }),
    screen: new MeshStandardMaterial({
      color: "#123c43",
      emissive: "#20c8c4",
      emissiveIntensity: 0.72,
      roughness: 0.28,
      metalness: 0.15,
    }),
  };
}
function createLabelSprite(r, e, n = "#37d7d1") {
  const a = document.createElement("canvas");
  ((a.width = 512), (a.height = 144));
  const l = a.getContext("2d");
  ((l.fillStyle = "rgba(7,20,30,.94)"),
    l.beginPath(),
    l.roundRect(4, 4, 504, 136, 18),
    l.fill(),
    (l.strokeStyle = n),
    (l.lineWidth = 3),
    l.stroke(),
    (l.fillStyle = n),
    l.fillRect(20, 20, 5, 102),
    (l.fillStyle = "#f3f7f5"),
    (l.font = "600 34px Arial"),
    l.fillText(r, 42, 61),
    (l.fillStyle = "#9fb6bd"),
    (l.font = "22px Arial"),
    l.fillText(e, 42, 103));
  const c = new CanvasTexture(a);
  c.colorSpace = SRGBColorSpace;
  const u = new Sprite(
    new SpriteMaterial({
      map: c,
      transparent: true,
      depthTest: true,
    }),
  );
  return (u.scale.set(3.6, 1.01, 1), u);
}
function addMesh(r, e, n, a = 0, l = 0, c = 0) {
  const u = new Mesh(e, n);
  return (u.position.set(a, l, c), (u.castShadow = true), (u.receiveShadow = true), r.add(u), u);
}
function addBox(r, e, n, a) {
  return addMesh(r, new BoxGeometry(...n), e, ...a);
}
function addCylinder(r, e, n, a, l, c = 20) {
  return addMesh(r, new CylinderGeometry(n, n, a, c), e, ...l);
}
export function addPipe(r, e, n, a, l = 0.09) {
  const c = new Vector3().subVectors(a, n),
    u = c.length(),
    m = addMesh(r, new CylinderGeometry(l, l, u, 12), e);
  return (
    m.position.copy(n).add(a).multiplyScalar(0.5),
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), c.normalize()),
    m
  );
}
function addFlange(r, e, n, a = [Math.PI / 2, 0, 0], l = 0.2) {
  const c = new Group();
  (c.position.set(...n),
    c.rotation.set(...a),
    r.add(c),
    addCylinder(c, e.darkSteel, l, 0.08, [0, 0, 0], 16));
  for (let u = 0; u < 6; u++) {
    const m = (u / 6) * Math.PI * 2;
    addCylinder(c, e.steel, 0.025, 0.11, [Math.cos(m) * l * 0.72, 0, Math.sin(m) * l * 0.72], 6);
  }
  return c;
}
function addGauge(r, e, n, a, l) {
  const c = new Group();
  (c.position.set(n, a, l), r.add(c));
  const u = addMesh(c, new TorusGeometry(0.17, 0.035, 8, 20), e.steel);
  ((u.position.z = 0.015), addMesh(c, new CircleGeometry(0.15, 24), e.white, 0, 0, 0));
  for (let g = 0; g < 7; g++) {
    const p = -0.8 + g * 0.27,
      v = addBox(
        c,
        e.darkSteel,
        [0.008, 0.038, 0.008],
        [Math.sin(p) * 0.115, Math.cos(p) * 0.115, 0.012],
      );
    v.rotation.z = -p;
  }
  const m = addBox(c, e.red, [0.012, 0.115, 0.012], [0.03, 0.035, 0.025]);
  return ((m.rotation.z = -0.6), c);
}
function addValve(r, e, n, a, l, c = 1) {
  const u = new Group();
  (u.position.set(n, a, l),
    u.scale.setScalar(c),
    r.add(u),
    addCylinder(u, e.darkSteel, 0.045, 0.35, [0, 0, 0]));
  const m = addMesh(u, new TorusGeometry(0.24, 0.035, 8, 20), e.red, 0, 0.2, 0);
  m.rotation.x = Math.PI / 2;
  for (let g = 0; g < 4; g++) {
    const p = addBox(u, e.red, [0.035, 0.035, 0.43], [0, 0.2, 0]);
    p.rotation.y = (g * Math.PI) / 4;
  }
  return u;
}
function addMotor(r, e, n, a, l, c) {
  const u = new Group();
  (u.position.set(n, a, l), r.add(u));
  const m = addCylinder(u, e.teal, 0.42, 1.25, [0, 0, 0]);
  m.rotation.z = Math.PI / 2;
  for (let p = -4; p <= 4; p++) {
    const v = addMesh(u, new TorusGeometry(0.43, 0.025, 5, 18), e.darkSteel, p * 0.12, 0, 0);
    v.rotation.y = Math.PI / 2;
  }
  const g = addCylinder(u, e.steel, 0.1, 0.48, [0.84, 0, 0]);
  return (
    (g.rotation.z = Math.PI / 2),
    c.push(g),
    addBox(u, e.darkSteel, [0.75, 0.12, 0.65], [0, -0.46, 0]),
    addBox(u, e.navy, [0.35, 0.24, 0.35], [0, 0.42, 0]),
    u
  );
}
function addFanUnit(r, e, n, a = false) {
  (addBox(r, e.white, [a ? 2.5 : 1.8, 1.75, 1.05], [0, 1.15, 0]),
    addBox(r, e.darkSteel, [a ? 2.25 : 1.55, 0.85, 0.04], [0, 1.35, 0.55]));
  const l = a ? 2 : 1;
  for (let c = 0; c < l; c++) {
    const u = a ? (c === 0 ? -0.58 : 0.58) : 0,
      m = new Group();
    (m.position.set(u, 1.38, 0.61),
      r.add(m),
      addMesh(m, new TorusGeometry(0.39, 0.035, 8, 24), e.steel));
    for (let g = 0; g < 6; g++) {
      const p = addBox(m, e.darkSteel, [0.1, 0.34, 0.035], [0, 0.17, 0]);
      ((p.rotation.z = (g * Math.PI) / 3),
        p.position.set(Math.sin((g * Math.PI) / 3) * 0.17, Math.cos((g * Math.PI) / 3) * 0.17, 0));
    }
    (addMesh(m, new SphereGeometry(0.09, 12, 8), e.steel, 0, 0, 0.04), n.push(m));
  }
  for (let c = 0; c < 10; c++)
    addBox(r, e.steel, [a ? 2.25 : 1.5, 0.025, 0.06], [0, 0.55 + c * 0.065, 0.57]);
  for (const c of [-0.65, 0.65]) addBox(r, e.darkSteel, [0.12, 0.35, 0.7], [c, 0.2, 0]);
}
function addVessel(r, e, n = 3.1, a = 0.85) {
  addCylinder(r, e.steel, a, n, [0, n / 2 + 0.35, 0], 28);
  const l = addMesh(
    r,
    new SphereGeometry(a, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    e.steel,
    0,
    n + 0.35,
    0,
  );
  l.scale.y = 0.45;
  const c = addMesh(
    r,
    new SphereGeometry(a, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
    e.steel,
    0,
    0.35,
    0,
  );
  c.scale.y = 0.45;
  for (const u of [0.65, n * 0.55, n]) {
    const m = addMesh(r, new TorusGeometry(a + 0.025, 0.045, 8, 28), e.darkSteel, 0, u, 0);
    m.rotation.x = Math.PI / 2;
  }
  for (const u of [-0.55, 0.55]) addBox(r, e.darkSteel, [0.14, 0.45, 0.14], [u, 0.2, 0]);
  (addPipe(r, e.copper, new Vector3(a, 1, 0), new Vector3(a + 0.65, 1, 0), 0.12),
    addFlange(r, e, [a + 0.48, 1, 0], [0, 0, Math.PI / 2], 0.22),
    addGauge(r, e, 0, n * 0.65, a + 0.02));
}
function addRotorMachine(r, e, n, a = false) {
  const l = a ? 3.3 : 2.6,
    c = addCylinder(r, a ? e.navy : e.steel, a ? 0.72 : 0.62, l, [0, 1.25, 0], 28);
  c.rotation.z = Math.PI / 2;
  for (let g = -2; g <= 2; g++) {
    const p = addMesh(
      r,
      new TorusGeometry((a ? 0.72 : 0.62) + 0.035, 0.055, 8, 24),
      e.darkSteel,
      (g * l) / 5,
      1.25,
      0,
    );
    p.rotation.y = Math.PI / 2;
  }
  const u = addMesh(r, new ConeGeometry(a ? 0.7 : 0.6, 0.8, 24), e.steel, l / 2 + 0.38, 1.25, 0);
  u.rotation.z = -Math.PI / 2;
  const m = new Group();
  (m.position.set(-l / 2 - 0.05, 1.25, 0), (m.rotation.z = Math.PI / 2), r.add(m));
  for (let g = 0; g < 10; g++) {
    const p = addBox(m, e.steel, [0.07, 0.55, 0.16], [0, 0.28, 0]);
    ((p.rotation.y = (g * Math.PI) / 5),
      p.position.set(Math.cos((g * Math.PI) / 5) * 0.27, 0, Math.sin((g * Math.PI) / 5) * 0.27));
  }
  n.push(m);
  for (const g of [-0.8, 0.8]) addBox(r, e.darkSteel, [0.3, 0.65, 1.1], [g, 0.55, 0]);
  (addBox(r, e.hazard, [l + 0.7, 0.15, 1.55], [0, 0.17, 0]), addGauge(r, e, 0.4, 2.05, 0.45));
}
function addEngineBlock(r, e, n, a) {
  (addBox(r, n ? e.yellow : e.red, [2.6, 1.05, 1.25], [0, 0.95, 0]),
    addBox(r, e.darkSteel, [2.85, 0.22, 1.5], [0, 0.3, 0]));
  for (let c = 0; c < 6; c++) {
    const u = -1.05 + c * 0.42;
    (addCylinder(r, e.steel, 0.16, 0.45, [u, 1.67, 0], 12),
      addBox(r, e.darkSteel, [0.3, 0.12, 0.65], [u, 1.92, 0]),
      addPipe(r, e.copper, new Vector3(u, 1.7, -0.25), new Vector3(u, 1.45, -0.8), 0.055));
  }
  addPipe(r, e.copper, new Vector3(-1.2, 1.45, -0.8), new Vector3(1.35, 1.45, -0.8), 0.11);
  const l = addMesh(r, new TorusGeometry(0.55, 0.13, 10, 24), e.darkSteel, 1.5, 0.95, 0);
  ((l.rotation.y = Math.PI / 2), a.push(l));
  for (let c = 0; c < 4; c++) addBox(r, e.steel, [0.04, 0.8, 0.04], [-1.32, 0.95, -0.4 + c * 0.27]);
  addGauge(r, e, -0.7, 1.25, 0.65);
}
export function buildStationModel(r, e) {
  const n = new Group();
  n.name = r.equipment;
  const a = [];
  if (
    (addBox(n, e.concrete, [4.2, 0.24, 3.3], [0, 0.12, 0]),
    addBox(n, e.hazard, [4.25, 0.07, 0.18], [0, 0.26, 1.56]),
    r.id === 1 || r.id === 8)
  )
    (addMotor(n, e, -0.65, 0.92, 0, a),
      addRotorMachine(n, e, a, r.id === 8),
      (n.children[n.children.length - 1].position.x += 0));
  else if (r.id === 2 || r.id === 4) addFanUnit(n, e, a, r.id === 4);
  else if (r.id === 3) (addFanUnit(n, e, a, true), addVessel(n, e, 1.8, 0.43));
  else if (r.id === 5)
    (addVessel(n, e, 3.4, 0.92),
      addCylinder(n, e.darkSteel, 0.22, 2.3, [0.45, 4.35, 0]),
      addBox(n, e.navy, [1.2, 0.8, 0.65], [0, 0.7, 0.85]),
      addValve(n, e, 1.35, 1.35, 0.25));
  else if (r.id === 6 || r.id === 9) addRotorMachine(n, e, a, r.id === 9);
  else if (r.id === 7)
    (addFanUnit(n, e, a, true),
      addPipe(n, e.teal, new Vector3(-1.4, 0.5, -0.8), new Vector3(-1.4, 2.4, -0.8), 0.14),
      addValve(n, e, -1.4, 2.6, -0.8));
  else if (r.id === 10 || r.id === 11) addEngineBlock(n, e, r.id === 11, a);
  else {
    addBox(n, e.navy, [3.4, 1.05, 1.15], [0, 0.75, 0]);
    const v = addBox(n, e.darkSteel, [3.5, 0.16, 1.35], [0, 1.38, 0]);
    v.rotation.x = -0.16;
    for (const S of [-1.05, 0, 1.05]) {
      const _ = addBox(n, e.screen, [0.86, 0.56, 0.06], [S, 1.78, -0.25]);
      _.rotation.x = -0.18;
    }
    for (let S = 0; S < 9; S++)
      addMesh(
        n,
        new SphereGeometry(0.035, 8, 6),
        S % 3 === 0 ? e.red : e.lamp,
        -1.25 + S * 0.31,
        1.5,
        0.45,
      );
  }
  [3, 5, 12].includes(r.id) ||
    (addGauge(n, e, -1.35, 1.15, 1), addValve(n, e, 1.4, 0.8, 0.85, 0.8));
  const l = new Group();
  (l.position.set(0, 0, 2), n.add(l), addBox(l, e.darkSteel, [0.15, 1.05, 0.15], [0, 0.65, 0]));
  const c = addBox(l, e.navy, [0.82, 0.62, 0.18], [0, 1.2, 0]);
  c.rotation.x = -0.15;
  const u = e.screen.clone();
  ((u.emissive = new Color(r.color)),
    (u.emissiveIntensity = 0.7),
    addBox(l, u, [0.66, 0.39, 0.025], [0, 1.22, 0.105]));
  const m = new MeshBasicMaterial({
      color: r.color,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
    g = addMesh(n, new RingGeometry(2.15, 2.23, 48), m, 0, 0.28, 0);
  ((g.rotation.x = -Math.PI / 2), (g.castShadow = false));
  const p = createLabelSprite(`${String(r.id).padStart(2, "0")}  ${r.equipment}`, r.title, r.color);
  return (
    p.position.set(0, 3.65, 0),
    n.add(p),
    (n.userData = {
      missionId: r.id,
      rotors: a,
      ring: g,
      screenMaterial: u,
      label: p,
    }),
    n
  );
}
export function buildTowerModel(r, e = 1) {
  const n = new Group();
  (addVessel(n, r, 4.5, 1.45), n.scale.setScalar(e));
  for (let a = 0; a < 11; a++)
    addBox(n, r.darkSteel, [0.55, 0.055, 0.07], [-1.52, 0.5 + a * 0.4, 0]);
  return (
    addPipe(n, r.darkSteel, new Vector3(-1.52, 0.3, -0.3), new Vector3(-1.52, 4.9, -0.3), 0.035),
    addPipe(n, r.darkSteel, new Vector3(-1.52, 0.3, 0.3), new Vector3(-1.52, 4.9, 0.3), 0.035),
    n
  );
}
