import { gallery } from "../data/gallery";
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

function display(index) {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1120;
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const item = gallery[index - 1];
  const color = item?.tint || "#8950ff";
  const sky = c.createLinearGradient(0, 0, 0, 540);
  sky.addColorStop(0, "#120f30");
  sky.addColorStop(0.65, color);
  sky.addColorStop(1, "#ffc48a");
  c.fillStyle = sky;
  c.fillRect(0, 0, 800, 560);
  for (let i = 0; i < 90; i++) {
    c.fillStyle = "#ffffff99";
    c.fillRect((i * 317) % 800, (i * i) % 340, (i % 4) + 1, (i % 4) + 1);
  }
  c.fillStyle = "#ffa593";
  c.beginPath();
  c.arc(632, 350, 92, 0, Math.PI * 2);
  c.fill();
  for (let j = 0; j < 3; j++) {
    c.fillStyle = ["#502e8888", "#231b5fcc", "#131133"][j];
    for (let x = 0; x < 800; x += 8) {
      const y =
        8 *
        Math.floor(
          (390 +
            48 * j -
            65 * Math.cos(x * 0.01 + j * 3) -
            23 * Math.sin(x * 0.04 + j) -
            12 * Math.cos(x * 0.09)) /
            8,
        );
      c.fillRect(x, y, 8, 560 - y);
    }
  }
  c.fillStyle = "white";
  c.textAlign = "center";
  c.shadowColor = "#ffffffaa";
  c.shadowBlur = 6;
  c.font = "bold 30px monospace";
  c.fillText("M A N O J   /   O S", 400, 72);
  const title = item?.title.split(" - ")[0] || "Hello, world";
  c.font =
    "bold " + Math.min(96, Math.floor(1210 / title.length)) + "px monospace";
  c.fillText(title, 400, 244, 746);
  c.font = "bold 36px monospace";
  c.fillText(
    "> " + (item?.label.split(" · ")[0] || "run projects") + "_",
    400,
    324,
    720,
  );
  c.shadowBlur = 0;
  c.fillStyle = "#0d082b26";
  for (let y = 0; y < 560; y += 5) c.fillRect(0, y, 800, 2);
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

export function mount(canvas, next) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-4, 4, 4, -4, 0.1, 50);
  camera.position.z = 15;
  const rig = new T.Group();
  scene.add(rig);
  const model = new T.Group();
  rig.add(model);
  model.position.set(0.26, -0.03, -0.58);
  const mats = new Map();
  function box(w, h, d, x, y, z, color, r = 0.06) {
    if (!mats.has(color))
      mats.set(
        color,
        new T.MeshStandardMaterial({ color, roughness: 0.36, metalness: 0.1 }),
      );
    const mesh = new T.Mesh(
      new RoundedBoxGeometry(w, h, d, 3, r),
      mats.get(color),
    );
    mesh.position.set(x, y, z);
    model.add(mesh);
    return mesh;
  }
  const cream = "#e0dafa",
    purple = "#8961ff",
    dark = "#211934",
    shade = "#8478ad",
    pink = "#ff796d";
  // CRT housing, inset glass, vents and front controls
  box(4.23, 3.78, 3.42, 0, 0.73, -0.52, "#ac99e6", 0.42);
  box(4.5, 3.98, 0.92, 0, 0.73, 1.06, cream, 0.32);
  box(4.02, 3.15, 0.28, 0, 0.94, 1.49, shade, 0.14);
  box(3.83, 2.96, 0.24, 0, 0.94, 1.59, dark, 0.12);
  const face = new T.Shape();
  const w = 1.8,
    h = 1.31,
    r = 0.22;
  face.moveTo(-w + r, -h);
  face.lineTo(w - r, -h);
  face.quadraticCurveTo(w, -h, w, -h + r);
  face.lineTo(w, h - r);
  face.quadraticCurveTo(w, h, w - r, h);
  face.lineTo(-w + r, h);
  face.quadraticCurveTo(-w, h, -w, h - r);
  face.lineTo(-w, -h + r);
  face.quadraticCurveTo(-w, -h, -w + r, -h);
  const glass = new T.ShapeGeometry(face),
    p = glass.attributes.position,
    uv = glass.attributes.uv;
  for (let i = 0; i < p.count; i++)
    uv.setXY(i, p.getX(i) / (2 * w) + 0.5, p.getY(i) / (2 * h) + 0.5);
  const screen = new T.Mesh(
    glass,
    new T.MeshBasicMaterial({ map: display(0) }),
  );
  screen.position.set(0, 0.94, 1.72);
  model.add(screen);
  for (let i = 0; i < 13; i++)
    box(0.045, 1.14, 0.065, 2.115, 1.55, -1.63 + i * 0.148, dark, 0.02);
  for (let i = 0; i < 9; i++)
    box(0.072, 0.21, 0.05, -1.74 + i * 0.13, -0.86, 1.52, shade, 0.02);
  box(0.84, 0.12, 0.06, 1.12, -0.84, 1.51, dark);
  box(0.25, 0.25, 0.15, 1.75, -0.84, 1.55, pink);
  box(0.26, 0.09, 0.07, 0.17, -0.86, 1.53, "#76ffd0");
  // Drive bay and narrow seam under the monitor
  box(3.64, 0.25, 2.95, 0, -1.34, -0.16, dark);
  box(4.45, 0.85, 3.56, 0, -1.84, -0.18, "#b0a0e5", 0.17);
  box(4.35, 0.72, 0.22, 0, -1.84, 1.56, cream, 0.09);
  box(1.92, 0.21, 0.06, 0.83, -1.83, 1.68, shade);
  box(1.65, 0.063, 0.06, 0.83, -1.83, 1.72, dark);
  for (let i = 0; i < 3; i++)
    box(
      0.17,
      0.27,
      0.08,
      -1.72 + i * 0.2,
      -1.83,
      1.68,
      [purple, pink, "#ffcb63"][i],
      0.03,
    );
  // Mechanical keyboard with accent keys, space bar and wired mouse
  box(4.35, 0.27, 1.54, -0.24, -2.13, 2.85, "#c2b3fc", 0.11);
  box(4.12, 0.07, 1.35, -0.24, -1.995, 2.85, dark);
  for (let j = 0; j < 4; j++)
    for (let i = 0; i < 13; i++) {
      const space = j === 3 && i === 4;
      if (j === 3 && i > 4 && i < 10) continue;
      box(
        space ? 1.81 : 0.276,
        0.17,
        0.276,
        -2.08 + i * 0.307 + (space ? 0.768 : 0),
        -1.89,
        2.38 + j * 0.313,
        i === 0 && j === 0
          ? pink
          : space || i === 12 || i === 0 || j === 3
            ? purple
            : cream,
        0.045,
      );
    }
  box(0.79, 0.41, 1.11, 2.63, -2.06, 2.35, cream, 0.2);
  box(0.1, 0.1, 0.29, 2.63, -1.85, 2.18, dark);
  const wire = new T.CatmullRomCurve3(
    [
      [2.63, -2.1, 1.93],
      [2.93, -2.16, 1.1],
      [3.36, -2.15, 0.67],
      [3.13, -2.14, -0.36],
      [2, -2.1, -0.72],
    ].map((v) => new T.Vector3(...v)),
  );
  model.add(
    new T.Mesh(new T.TubeGeometry(wire, 50, 0.044, 8, false), mats.get(purple)),
  );
  scene.add(new T.HemisphereLight(0xffeeff, 0x6745ca, 1.38));
  for (const [color, intensity, x, y, z] of [
    [0xffefe1, 2.15, -4, 7, 5],
    [0x9872ff, 2.3, 5, 2, -3],
    [0xff96de, 1.5, -4, 1, -3],
  ]) {
    const light = new T.DirectionalLight(color, intensity);
    light.position.set(x, y, z);
    scene.add(light);
  }
  let frame,
    turn = 0,
    tilt = 0,
    drag,
    scroll = 0,
    gx = 0,
    gy = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  rig.rotation.set(0.28, reduced ? -0.46 : -1.25, 0);
  function draw() {
    frame = 0;
    const a = 0.28 + tilt + gy,
      b = -0.46 + turn + scroll + gx;
    rig.rotation.x += (a - rig.rotation.x) * (reduced ? 1 : 0.13);
    rig.rotation.y += (b - rig.rotation.y) * (reduced ? 1 : 0.13);
    renderer.render(scene, camera);
    if (Math.abs(a - rig.rotation.x) + Math.abs(b - rig.rotation.y) > 0.001)
      request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(() => {
    const size = canvas.clientWidth;
    if (!size) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, 1900 / size));
    renderer.setSize(size, size, false);
    request();
  });
  resize.observe(canvas);
  function onScroll() {
    scroll = Math.min(0.44, (window.scrollY / innerHeight) * 0.7);
    if (window.scrollY < innerHeight) request();
  }
  if (!reduced) window.addEventListener("scroll", onScroll, { passive: true });
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, turn, tilt };
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    turn = T.MathUtils.clamp(
      drag.turn + (e.clientX - drag.x) * 0.009,
      -0.55,
      1.2,
    );
    tilt = T.MathUtils.clamp(
      drag.tilt + (e.clientY - drag.y) * 0.004,
      -0.22,
      0.24,
    );
    request();
  };
  canvas.onpointerup = (e) => {
    if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) next();
    drag = null;
  };
  canvas.onlostpointercapture = () => {
    drag = null;
  };
  canvas.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      next();
    }
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      turn = T.MathUtils.clamp(
        turn + (e.key === "ArrowLeft" ? -0.17 : 0.17),
        -0.55,
        1.2,
      );
      request();
    }
  };
  return {
    tilt(x, y) {
      gx = x;
      gy = y * 0.55;
      request();
    },
    show(i) {
      screen.material.map.dispose();
      screen.material.map = display(i);
      turn = i ? 0.43 : 0;
      tilt = 0;
      request();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", onScroll);
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onpointerup =
        canvas.onlostpointercapture =
        canvas.onkeydown =
          null;
      model.traverse((o) => o.geometry?.dispose());
      mats.forEach((m) => m.dispose());
      screen.material.map.dispose();
      screen.material.dispose();
      renderer.dispose();
    },
  };
}
