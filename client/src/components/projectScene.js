import * as T from "three";
import { buildModel } from "./projectModels";

export function mountProject(canvas, id, tint) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3, 3, 3, -3, 0.1, 40);
  camera.position.z = 10;
  const pivot = new T.Group();
  scene.add(pivot);
  const model = buildModel(id, tint);
  pivot.add(model);
  const reduced = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const pitch = ["AI", "Personal"].includes(id) ? 0.47 : 0.26;
  pivot.rotation.set(pitch, reduced ? -0.39 : -1.55, 0);
  scene.add(new T.HemisphereLight(0xfffaff, 0x9884e8, 1.72));
  for (const [c, x, y, z] of [
    [0xffefd9, -3, 5, 4],
    [tint, 4, 3, -3],
    [0xffffff, 3, -1, 1],
  ]) {
    const light = new T.DirectionalLight(c, z === 1 ? 0.54 : 2.55);
    light.position.set(x, y, z);
    scene.add(light);
  }
  let frame,
    yaw = -0.39,
    angle = pitch,
    dx = 0,
    dy = 0,
    start;
  function draw() {
    frame = 0;
    pivot.rotation.x += (angle + dy - pivot.rotation.x) * (reduced ? 1 : 0.13);
    pivot.rotation.y += (yaw + dx - pivot.rotation.y) * (reduced ? 1 : 0.13);
    renderer.render(scene, camera);
    if (
      Math.abs(yaw + dx - pivot.rotation.y) +
        Math.abs(angle + dy - pivot.rotation.x) >
      0.001
    )
      request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  const observer = new ResizeObserver(() => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, 1700 / w));
    renderer.setSize(w, h, false);
    const span = 2.9 * Math.max(1, h / w);
    camera.top = span;
    camera.bottom = -span;
    camera.right = (span * w) / h;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    request();
  });
  observer.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    start = { x: e.clientX, y: e.clientY, yaw, angle };
  };
  canvas.onpointermove = (e) => {
    if (start) {
      yaw = start.yaw + (e.clientX - start.x) * 0.014;
      angle = start.angle + (e.clientY - start.y) * 0.009;
    } else if (!reduced && e.pointerType === "mouse") {
      yaw = -0.39 + (e.offsetX / canvas.clientWidth - 0.5) * 0.93;
      angle = pitch + (e.offsetY / canvas.clientHeight - 0.5) * 0.5;
    }
    request();
  };
  canvas.onlostpointercapture = () => {
    start = null;
  };
  canvas.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
      e.preventDefault();
      yaw += e.key === "ArrowRight" ? 0.3 : -0.3;
      request();
    }
  };
  return {
    tilt(x, y) {
      dx = x;
      dy = y;
      request();
    },
    dispose() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onkeydown =
        canvas.onlostpointercapture =
          null;
      const materials = new Set();
      model.traverse((o) => {
        if (o.geometry) {
          o.geometry.dispose();
          materials.add(o.material);
        }
      });
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    },
  };
}
