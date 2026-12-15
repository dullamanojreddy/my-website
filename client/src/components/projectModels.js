import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function buildModel(id, tint) {
  const root = new T.Group();
  const light = "#f8f3ff",
    ink = "#282141",
    gold = "#ffbb53",
    red = "#ff657d",
    green = "#47d9a7";
  const materials = new Map();
  function part(geometry, color, x = 0, y = 0, z = 0) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({ color, metalness: 0.19, roughness: 0.28 }),
      );
    const m = new T.Mesh(geometry, materials.get(color));
    m.position.set(x, y, z);
    root.add(m);
    return m;
  }
  const box = (x, y, z, w, h, d, c, r = 0.08) =>
    part(new RoundedBoxGeometry(w, h, d, 3, r), c, x, y, z);
  const ball = (x, y, z, r, c) =>
    part(new T.SphereGeometry(r, 32, 24), c, x, y, z);
  const cylinder = (x, y, z, r, h, c) =>
    part(new T.CylinderGeometry(r, r, h, 48), c, x, y, z);
  const ring = (x, y, z, r, t, c) =>
    part(new T.TorusGeometry(r, t, 16, 64), c, x, y, z);
  function bar(a, b, r, c) {
    const from = new T.Vector3(...a),
      to = new T.Vector3(...b),
      v = to.clone().sub(from);
    const m = cylinder(0, 0, 0, r, v.length(), c);
    m.position.lerpVectors(from, to, 0.5);
    m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize());
    return m;
  }
  function panel(points, depth, c, z) {
    const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
    shape.closePath();
    return part(
      new T.ExtrudeGeometry(shape, {
        depth,
        bevelThickness: 0.07,
        bevelSize: 0.055,
        bevelSegments: 5,
      }),
      c,
      0,
      0,
      z,
    );
  }
  function laptop() {
    box(0, 0.25, 0, 3.65, 2.42, 0.3, tint, 0.15);
    box(0, 0.25, 0.16, 3.36, 2.15, 0.1, ink);
    box(0, -1, 1, 3.72, 0.2, 2.3, light);
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 3; j++)
        box(
          -1.43 + i * 0.32,
          -0.87,
          0.41 + j * 0.32,
          0.275,
          0.07,
          0.26,
          i === 9 ? tint : ink,
          0.03,
        );
    box(0, -0.9, 1.75, 1.1, 0.04, 0.58, "#aba4d2");
  }
  function leaf(x, y, z, sign) {
    const m = ball(x, y, z, 0.65, sign === 1 ? green : tint);
    m.scale.set(1.22, 0.49, 0.35);
    m.rotation.z = sign * 0.57;
  }
  switch (id) {
    case "Bastion": {
      const path = [
        [0, 1.78],
        [-1.6, 1.13],
        [-1.49, -0.35],
        [-1.12, -1.02],
        [0, -1.87],
        [1.12, -1.02],
        [1.49, -0.35],
        [1.6, 1.13],
      ];
      panel(path, 0.4, light, -0.22);
      panel(
        path.map(([x, y]) => [x * 0.9, y * 0.9]),
        0.16,
        tint,
        0.26,
      );
      ring(0, 0.31, 0.58, 0.42, 0.12, ink);
      box(0, -0.24, 0.64, 1.31, 1.02, 0.36, ink, 0.15);
      ball(0, -0.14, 0.83, 0.15, gold);
      box(0, -0.32, 0.84, 0.115, 0.32, 0.05, gold);
      break;
    }
    case "NyayAI":
      cylinder(0, -1.51, 0, 1.12, 0.26, ink);
      cylinder(0, -1.31, 0, 0.86, 0.16, gold);
      cylinder(0, 0.02, 0, 0.108, 2.61, gold);
      ball(0, 1.4, 0, 0.23, gold);
      box(0, 1.12, 0, 3.54, 0.15, 0.16, gold);
      for (const x of [-1.47, 1.47]) {
        for (const d of [-1, 1])
          bar([x, 1.16, 0], [x + d * 0.69, -0.48, 0], 0.035, light);
        ball(x, -0.47, 0, 0.73, tint).scale.y = 0.32;
        ring(x, -0.4, 0, 0.71, 0.055, gold).rotation.x = Math.PI / 2;
      }
      break;
    case "MediReminder":
      box(0, 0, 0, 3.86, 2.73, 0.62, light, 0.25);
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 2; j++) {
          const x = (i - 1) * 1.22,
            y = (j - 0.5) * 1.26;
          box(x, y, 0.31, 1.1, 1.13, 0.17, ink);
          const cap = part(
            new T.CapsuleGeometry(0.235, 0.47, 12, 24),
            j ? tint : gold,
            x,
            y,
            0.55,
          );
          cap.rotation.z = 0.64;
          bar(
            [x - 0.14, y + 0.18, 0.55],
            [x + 0.14, y - 0.18, 0.55],
            0.244,
            light,
          );
        }
      break;
    case "AI":
      laptop();
      for (const x of [-1, 1])
        for (const y of [-1, 1])
          bar(
            [x * 0.98, 0.25, 0.32],
            [x * 0.53, 0.25 + y * 0.43, 0.32],
            0.09,
            tint,
          );
      bar([-0.22, -0.35, 0.32], [0.22, 0.85, 0.32], 0.08, light);
      break;
    case "Banking":
      box(0, -1.23, 0, 4, 0.3, 1.72, tint);
      box(0, -1.49, 0, 4.3, 0.21, 1.99, light);
      for (let x of [-1.46, -0.48, 0.48, 1.46]) {
        cylinder(x, -0.15, 0.21, 0.21, 2, light);
        cylinder(x, 0.74, 0.21, 0.32, 0.16, gold);
      }
      panel(
        [
          [-2.12, 0.87],
          [2.12, 0.87],
          [0, 1.98],
        ],
        1.6,
        tint,
        -0.84,
      );
      ball(0, 1.29, 0.88, 0.22, gold);
      break;
    case "Binary":
      box(0, 0, 0, 3.88, 1.94, 1.1, tint, 0.47);
      for (const x of [-1.33, 1.33])
        box(x, -0.59, 0, 1.18, 2.27, 1.05, tint, 0.47).rotation.z = x * 0.16;
      box(-1, 0.09, 0.6, 1, 0.31, 0.15, ink);
      box(-1, 0.09, 0.6, 0.31, 1, 0.15, ink);
      [red, gold, green, light].forEach((c, i) =>
        ball(
          1 + 0.39 * Math.cos(i * 1.57),
          0.08 + 0.39 * Math.sin(i * 1.57),
          0.56,
          0.18,
          c,
        ),
      );
      box(0, -0.42, 0.56, 0.53, 0.13, 0.12, light);
      break;
    case "Distributed":
      for (const s of [-1, 1]) {
        const path = new T.CatmullRomCurve3(
          [
            [-0.48, 0.53],
            [0.48, 0.53],
            [0.95, 0],
            [0.48, -0.53],
            [-0.48, -0.53],
            [-0.95, 0],
          ].map(([x, y]) => new T.Vector3(x, y, 0)),
          true,
        );
        const link = part(
          new T.TubeGeometry(path, 100, 0.19, 18, true),
          s === 1 ? tint : light,
          0.74 * s,
          0.47 * s,
          0,
        );
        link.rotation.order = "ZXY";
        link.rotation.z = 0.58;
        link.rotation.x = s * 0.86;
      }
      break;
    case "Dynamic":
      for (let i = 0; i < 7; i++) {
        const a = (i * 2 * Math.PI) / 7,
          v = [1.82 * Math.cos(a), 1.82 * Math.sin(a), Math.sin(3 * a)];
        ball(...v, 0.32, i % 2 ? gold : light);
        bar([0, 0, 0], v, 0.067, tint);
      }
      ball(0, 0, 0, 0.71, tint);
      break;
    case "KisanSetu":
      cylinder(0, -1.03, 0, 0.94, 1.18, "#ff8566");
      cylinder(0, -0.48, 0, 1.1, 0.32, gold);
      cylinder(0, -0.31, 0, 0.92, 0.045, ink);
      cylinder(0, 0.51, 0, 0.065, 1.74, green);
      leaf(-0.56, 0.52, 0, -1);
      leaf(0.56, 1.11, 0, 1);
      break;
    case "Mana":
      ball(1, 1, -0.4, 0.78, gold);
      for (const [x, y, r] of [
        [-0.99, 0.32, 0.73],
        [0, 0.76, 0.95],
        [0.94, 0.3, 0.69],
      ])
        ball(x, y, 0, r, light);
      box(0, 0.12, 0, 3.1, 0.96, 1.23, light, 0.44);
      for (let x of [-0.96, 0, 0.96])
        part(
          new T.CapsuleGeometry(0.14, 0.57, 8, 16),
          tint,
          x,
          -1.04,
          0,
        ).rotation.z = -0.39;
      break;
    case "Personal":
      laptop();
      for (let x of [-0.54, 0.54]) ball(x, 0.52, 0.24, 0.16, tint);
      part(
        new T.TorusGeometry(0.63, 0.078, 12, 36, Math.PI),
        tint,
        0,
        0.22,
        0.26,
      ).rotation.z = Math.PI;
      break;
    case "Result":
      box(0, 0, 0, 2.8, 3.5, 0.37, tint, 0.16);
      box(0, -0.04, 0.21, 2.48, 3.12, 0.11, light);
      box(0, 1.55, 0.33, 1.31, 0.47, 0.2, gold);
      for (let j = 0; j < 3; j++) {
        box(0.33, 0.72 - j * 0.8, 0.29, 1.22, 0.14, 0.06, ink);
        ball(-0.76, 0.72 - j * 0.8, 0.33, 0.18, green);
      }
      break;
    case "Smart":
      for (const [x, y, z] of [
        [-0.89, -0.74, 0.24],
        [0.89, -0.74, 0.24],
        [0, 0.98, -0.12],
      ]) {
        box(x, y, z, 1.69, 1.62, 1.76, tint);
        box(x, y, z, 0.41, 1.64, 1.8, light);
        box(x - 0.49, y - 0.31, z + 0.9, 0.47, 0.33, 0.044, ink);
      }
      break;
    default:
      cylinder(0, -0.33, 0, 1.13, 1.25, tint);
      box(0, 0.43, 0, 3.1, 0.18, 3.1, ink).rotation.y = 0.76;
      bar([0, 0.58, 0], [1.68, 0.58, 0], 0.048, gold);
      bar([1.68, 0.58, 0], [1.68, -0.6, 0], 0.048, gold);
      ball(1.68, -0.69, 0, 0.16, gold);
  }
  const bounds = new T.Box3().setFromObject(root);
  root.position.sub(bounds.getCenter(new T.Vector3()));
  return root;
}
