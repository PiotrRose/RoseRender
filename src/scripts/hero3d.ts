// Interaktywny obiekt 3D w hero.
// Domyślnie: przestrzenna interpretacja znaku Rose Render (czerwony kafel z wirującymi łopatkami).
// Jeśli istnieje plik /models/hero.glb, ładowany jest zamiast niego (np. własny model Piotra).
// Obiekt reaguje na ruch myszy, można go obracać przeciągając (też palcem), a sam powoli się kręci.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const RED = 0xda0d2c;
const DARK = 0x23253a;

function bladeShape(): THREE.Shape {
  // Łopatka: wycinek pierścienia (łuk), jak w znaku z logo.
  const rOuter = 0.8;
  const rInner = 0.6;
  const cx = 0.5;
  const cy = 0.0;
  const a0 = Math.PI * 0.52;
  const a1 = Math.PI * 1.18;
  const s = new THREE.Shape();
  s.absarc(cx, cy, rOuter, a0, a1, false);
  s.absarc(cx, cy, rInner, a1, a0, true);
  s.closePath();
  return s;
}

function buildMark(): THREE.Group {
  const group = new THREE.Group();
  const tile = new THREE.Mesh(
    new RoundedBoxGeometry(2.4, 2.4, 0.42, 6, 0.12),
    new THREE.MeshPhysicalMaterial({ color: RED, roughness: 0.5, metalness: 0.05, clearcoat: 0.45, clearcoatRoughness: 0.35 }),
  );
  group.add(tile);

  const bladeMat = new THREE.MeshPhysicalMaterial({ color: DARK, roughness: 0.45, metalness: 0.0, clearcoat: 0.6 });
  const geo = new THREE.ExtrudeGeometry(bladeShape(), { depth: 0.16, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 3, curveSegments: 48 });
  for (const side of [1, -1]) {
    for (let k = 0; k < 4; k++) {
      const blade = new THREE.Mesh(geo, bladeMat);
      blade.rotation.z = (k * Math.PI) / 2;
      blade.position.z = side * 0.2;
      if (side === -1) blade.rotation.y = Math.PI; // tył kafla też ma wzór
      group.add(blade);
    }
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.5, 48), bladeMat);
  hub.rotation.x = Math.PI / 2;
  group.add(hub);
  return group;
}

async function loadCustomModel(): Promise<THREE.Object3D | null> {
  try {
    const res = await fetch('/models/hero.glb', { method: 'HEAD' });
    if (!res.ok || (res.headers.get('content-type') ?? '').includes('text/html')) return null;
    const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js');
    const gltf = await new GLTFLoader().loadAsync('/models/hero.glb');
    const obj = gltf.scene;
    // Wyśrodkuj i przeskaluj do podobnego rozmiaru jak znak.
    const box = new THREE.Box3().setFromObject(obj);
    const size = box.getSize(new THREE.Vector3()).length();
    const center = box.getCenter(new THREE.Vector3());
    obj.position.sub(center);
    const wrap = new THREE.Group();
    wrap.add(obj);
    wrap.scale.setScalar(3.6 / size);
    return wrap;
  } catch {
    return null;
  }
}

export async function initHero3D(container: HTMLElement) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.8;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 9);

  const key = new THREE.DirectionalLight(0xffffff, 1.1);
  key.position.set(3, 4, 5);
  const rim = new THREE.PointLight(0xff2a4a, 40, 20);
  rim.position.set(-4, -2, -3);
  scene.add(key, rim, new THREE.AmbientLight(0x8890b0, 0.35));

  const pivot = new THREE.Group();
  scene.add(pivot);
  const model = (await loadCustomModel()) ?? buildMark();
  pivot.add(model);
  pivot.rotation.set(-0.25, -0.5, 0.1);

  // Interakcja
  const target = { x: 0, y: 0 };
  const spin = { vel: 0, dragging: false, lastX: 0, lastY: 0, tiltX: 0 };
  const onMove = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
    if (spin.dragging) {
      spin.vel = (e.clientX - spin.lastX) * 0.004;
      spin.tiltX += (e.clientY - spin.lastY) * 0.004;
      spin.lastX = e.clientX;
      spin.lastY = e.clientY;
    }
  };
  window.addEventListener('pointermove', onMove, { passive: true });
  renderer.domElement.addEventListener('pointerdown', (e) => {
    spin.dragging = true;
    spin.lastX = e.clientX;
    spin.lastY = e.clientY;
    renderer.domElement.setPointerCapture(e.pointerId);
  });
  const stop = () => (spin.dragging = false);
  renderer.domElement.addEventListener('pointerup', stop);
  renderer.domElement.addEventListener('pointercancel', stop);

  const resize = () => {
    const { width, height } = container.getBoundingClientRect();
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    // Na wąskich ekranach oddal kamerę, żeby obiekt się mieścił.
    camera.position.z = width / height < 0.9 ? 13 : 10;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(container);
  resize();

  let visible = true;
  new IntersectionObserver(([entry]) => (visible = entry.isIntersecting)).observe(container);

  const clock = new THREE.Clock();
  const loop = () => {
    requestAnimationFrame(loop);
    if (!visible || document.hidden) return;
    const t = clock.getElapsedTime();
    // Bez interakcji obiekt kołysze się, pokazując front; po przeciągnięciu kręci się z bezwładnością
    // i łagodnie wraca do kołysania.
    const idleYaw = -0.45 + (reduced ? 0 : Math.sin(t * 0.45) * 0.55) + target.x * 0.35;
    if (!spin.dragging) {
      spin.vel *= 0.95;
      const diff = Math.atan2(Math.sin(idleYaw - pivot.rotation.y), Math.cos(idleYaw - pivot.rotation.y));
      pivot.rotation.y += Math.abs(spin.vel) > 0.002 ? spin.vel : diff * 0.04;
    } else {
      pivot.rotation.y += spin.vel;
    }
    spin.tiltX *= 0.95;
    const tx = -0.25 + target.y * 0.25 + spin.tiltX;
    pivot.rotation.x += (tx - pivot.rotation.x) * 0.06;
    pivot.rotation.z += (target.x * -0.12 - pivot.rotation.z) * 0.06;
    pivot.position.y = reduced ? 0 : Math.sin(t * 0.9) * 0.08;
    rim.position.x = -4 + target.x * 3;
    renderer.render(scene, camera);
  };
  loop();
  container.classList.add('is-ready');
}
