import * as THREE from "three";

// Closed trefoil with enough separation at crossings for a thick polished tube.
class Knot extends THREE.Curve {
  getPoint(t) {
    const a = t * Math.PI * 2;
    return new THREE.Vector3(
      Math.sin(a) + 2 * Math.sin(2 * a),
      Math.cos(a) - 2 * Math.cos(2 * a),
      -1.12 * Math.sin(3 * a),
    );
  }
}

const vertexShader = `
varying vec3 n, pos;
varying vec2 st;
void main(){
 st=uv;
 n=normalMatrix*normal;
 pos=(modelViewMatrix*vec4(position,1.)).xyz;
 gl_Position=projectionMatrix*vec4(pos,1.);
}`;

// Analytic studio reflections keep the material independent of an HDR download.
const fragmentShader = `
varying vec3 n, pos;
varying vec2 st;
float band(float d,float width){return exp(-d*d/(width*width));}
void main(){
 vec3 N=normalize(n), V=normalize(-pos), R=reflect(-V,N);
 float edge=pow(1.-max(0.,dot(N,V)),2.);
 float h=R.y+.26*R.x+.14*sin(4.*R.z);
 vec3 violet=vec3(.39,.18,.94), rose=vec3(1.,.52,.84), ice=vec3(.44,.77,1.);
 vec3 tint=mix(violet,ice,smoothstep(-.8,.9,R.x));
 tint=mix(tint,rose,smoothstep(.15,.92,-R.x+.35*R.z));
 vec3 c=vec3(.055,.022,.14)+tint*(.15+.43*R.z*R.z);
 c+=tint*.65*band(h-.38,.38);
 c+=vec3(.86,.8,1.)*(.72*band(h-.51,.17)+.45*band(h-.66,.035));
 c+=mix(rose,ice,.5+.5*R.x)*(.88*band(h+.64,.14)+.58*band(h+.44,.035));
 c+=vec3(.95,.78,1.)*band(R.x+.34*R.z-.74,.09)*smoothstep(-.5,.1,R.y);
 c+=vec3(.62,.47,1.)*band(R.x+.82,.045);
 c*=.66+.34*smoothstep(-10.,-7.,pos.z);
 c+=edge*vec3(.64,.52,.96);
 float line=st.y*160.;
 c+=.048*cos(6.283185*line)*(1.-smoothstep(.18,.5,fwidth(line)));
 gl_FragColor=vec4(c,1.);
}`;

export function mount(canvas, motion) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(47, 1, 0.1, 30);
  camera.position.z = 10.55;
  const material = new THREE.ShaderMaterial({ vertexShader, fragmentShader });
  const geometry = new THREE.TubeGeometry(new Knot(), 360, 0.78, 96, true);
  geometry.center();
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);
  const bead = new THREE.SphereGeometry(1, 40, 32);
  for (const [x, y, s] of [
    [-3.12, 2.3, 0.21],
    [2.87, -2.4, 0.32],
    [3.44, 1.58, 0.105],
  ]) {
    const sphere = new THREE.Mesh(bead, material);
    sphere.position.set(x, y, 0.1);
    sphere.scale.setScalar(s);
    scene.add(sphere);
  }
  let tx = 0,
    ty = 0,
    rx = 0,
    ry = 0,
    x = 0,
    y = 0,
    drag = false,
    visible = false,
    frame,
    time = 0,
    last = 0;
  const draw = (now) => {
    frame = 0;
    if (!visible) return;
    const auto = motion.current;
    if (auto) time += Math.min(0.05, (now - last) / 1000);
    last = now;
    rx += (tx - rx) * 0.14;
    ry += (ty - ry) * 0.14;
    mesh.rotation.set(
      0.24 + rx + 0.18 * Math.sin(time * 0.65),
      ry + 0.34 * Math.sin(time * 0.43),
      -0.35 + time * 0.105 + (auto ? window.scrollY * 0.001 : 0),
    );
    scene.position.y = 0.07 * Math.sin(time * 1.2);
    renderer.render(scene, camera);
    if (auto || Math.abs(tx - rx) + Math.abs(ty - ry) > 0.001) request();
  };
  function request() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(() => {
    const size = canvas.clientWidth;
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.75, 1250 / size),
    );
    renderer.setSize(size, size, false);
    request();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  observer.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = true;
    x = e.clientX;
    y = e.clientY;
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    ty += (e.clientX - x) * 0.012;
    tx += (e.clientY - y) * 0.012;
    x = e.clientX;
    y = e.clientY;
    request();
  };
  canvas.onlostpointercapture = () => {
    drag = false;
  };
  canvas.onkeydown = (e) => {
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    tx += e.key === "ArrowUp" ? -0.25 : e.key === "ArrowDown" ? 0.25 : 0;
    ty += e.key === "ArrowLeft" ? -0.25 : e.key === "ArrowRight" ? 0.25 : 0;
    request();
  };
  return {
    request,
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      resize.disconnect();
      canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onlostpointercapture =
        canvas.onkeydown =
          null;
      geometry.dispose();
      bead.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
