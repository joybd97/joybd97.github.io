// One swarm of binary digits that rains down and reassembles into a structure for each section.
import * as THREE from 'three';

const SIDE = 11;
const COUNT = SIDE ** 3; // 1331

// Deterministic noise so formations look the same on every visit.
const rand = (i, k = 1) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

function build(fn) {
  const pos = new Float32Array(COUNT * 3);
  const size = new Float32Array(COUNT);
  const tag = new Int8Array(COUNT).fill(-1);
  for (let i = 0; i < COUNT; i++) {
    const p = fn(i);
    pos.set([p[0], p[1], p[2]], i * 3);
    size[i] = p[3] ?? 1;
    tag[i] = p[4] ?? -1;
  }
  return { pos, size, tag };
}

// Gateway: a solid lattice cube.
const lattice = () => build((i) => {
  const x = i % SIDE, y = Math.floor(i / SIDE) % SIDE, z = Math.floor(i / (SIDE * SIDE));
  const h = (SIDE - 1) / 2;
  const shell = Math.max(Math.abs(x - h), Math.abs(y - h), Math.abs(z - h)) === h;
  return [(x - h) * 0.52, (y - h) * 0.52, (z - h) * 0.52, shell ? 1 : 0.45];
});

// About: five stacked architecture layers. Tag = layer index (0 is the top).
const layers = () => build((i) => {
  const per = Math.ceil(COUNT / 5), cols = 17;
  const layer = Math.floor(i / per), n = i % per;
  const x = (n % cols) - (cols - 1) / 2;
  const z = Math.floor(n / cols) - (Math.ceil(per / cols) - 1) / 2;
  return [x * 0.34, (2 - layer) * 1.45, z * 0.34, 0.85, layer];
});

// Skills: five clusters on a ring. Tag = group index.
export const clusterCentres = Array.from({ length: 5 }, (_, g) => {
  const a = (g / 5) * Math.PI * 2 + Math.PI / 2;
  return new THREE.Vector3(Math.cos(a) * 3.3, Math.sin(a) * 3.0, g % 2 ? 0.8 : -0.8);
});
const clusters = () => build((i) => {
  const g = i % 5, c = clusterCentres[g];
  const u = rand(i, 1) * 2 - 1, a = rand(i, 2) * Math.PI * 2;
  const r = 0.95 * Math.cbrt(rand(i, 3)), s = Math.sqrt(1 - u * u);
  return [c.x + r * s * Math.cos(a), c.y + r * s * Math.sin(a), c.z + r * u, 0.6, g];
});

// Projects: one shape each.
const shapes = {
  knot: () => build((i) => {
    const t = (i / COUNT) * Math.PI * 2, r = 2 + Math.cos(3 * t);
    const j = (k) => (rand(i, k) - 0.5) * 0.55;
    return [r * Math.cos(2 * t) + j(1), r * Math.sin(2 * t) + j(2), Math.sin(3 * t) * 1.4 + j(3), 0.8];
  }),
  wave: () => build((i) => {
    const cols = 37, x = (i % cols) - 18, z = Math.floor(i / cols) - 18;
    return [x * 0.2, Math.sin(x * 0.35) * Math.cos(z * 0.3) * 1.3, z * 0.2, 0.65];
  }),
  rings: () => build((i) => {
    const ring = i % 3, a = rand(i, 1) * Math.PI * 2, r = 1.5 + ring * 1.05 + (rand(i, 2) - 0.5) * 0.2;
    const c = Math.cos(a) * r, s = Math.sin(a) * r;
    if (ring === 0) return [c, s, 0, 0.75];
    if (ring === 1) return [c, s * 0.3, s * 0.95, 0.75];
    return [c * 0.35, s, c * 0.93, 0.75];
  }),
  tower: () => build((i) => {
    const side = 7, x = (i % side) - 3, z = (Math.floor(i / side) % side) - 3;
    const y = Math.floor(i / (side * side));
    const gap = Math.floor(y / 4) * 0.28; // visible "ledger pages"
    return [x * 0.34, y * 0.19 + gap - 3.4, z * 0.34, 0.75];
  }),
};

// Experience: a commit graph — a main line with a branch per job. Tag = job index.
const history = () => build((i) => {
  const t = i / COUNT, job = Math.min(2, Math.floor(t * 3));
  const y = 3.6 - t * 7.2, a = t * Math.PI * 7;
  const branch = i % 3 === 0;
  const r = branch ? 1.1 + Math.sin(((t * 3) % 1) * Math.PI) * 1.1 : 1.1;
  const j = (k) => (rand(i, k) - 0.5) * 0.16;
  return [Math.cos(a) * r + j(1), y + j(2), Math.sin(a) * r + j(3), branch ? 0.55 : 0.75, job];
});

// Community: a globe of connected people.
const globe = () => build((i) => {
  const y = 1 - (i / (COUNT - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963;
  return [Math.cos(a) * r * 3, y * 3, Math.sin(a) * r * 3, 0.65];
});

// Education: four rising steps, newest highest. Tag = school index.
const steps = () => build((i) => {
  const per = Math.ceil(COUNT / 4), step = Math.floor(i / per), n = i % per;
  const x = (n % 6) - 2.5, z = Math.floor(n / 6) % 7 - 3, y = Math.floor(n / 42);
  const height = 1 - step * 0.2;
  return [(1.5 - step) * 1.75 + x * 0.24, -2.6 + y * 0.6 * height, z * 0.24, 0.8, step];
});

// Contact: the response, "200 OK", sampled from a 2D canvas.
function response() {
  const c = document.createElement('canvas');
  c.width = 240; c.height = 70;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.font = '700 54px Arial, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('200 OK', 120, 37);
  const data = g.getImageData(0, 0, 240, 70).data;
  const pts = [];
  for (let y = 0; y < 70; y += 2) {
    for (let x = 0; x < 240; x += 2) if (data[(y * 240 + x) * 4 + 3] > 128) pts.push([x, y]);
  }
  return build((i) => {
    const [x, y] = pts[Math.floor((i * pts.length) / COUNT)] ?? [120, 35];
    return [(x - 120) * 0.036, (35 - y) * 0.036, (rand(i) - 0.5) * 0.5, 0.55];
  });
}

const PALETTES = {
  dark: { base: 0x2fbf62, accent: 0xc8ffd8, dim: 0x0f3a1f, bg: 0x000302, line: 0x1f7a3f, rain: 0x1f9a4a, rainAlpha: 0.42 },
  light: { base: 0x1c7a40, accent: 0x04351a, dim: 0xb4d6bf, bg: 0xeef7f0, line: 0x5f9a74, rain: 0x2f8a52, rainAlpha: 0.22 },
};

// Both digits side by side in one texture.
function glyphAtlas() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 64;
  const g = c.getContext('2d');
  g.fillStyle = '#fff';
  g.font = '700 60px Consolas, "Courier New", monospace';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText('0', 32, 35);
  g.fillText('1', 96, 35);
  const texture = new THREE.CanvasTexture(c);
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  return texture;
}

// Points that always face the viewer, each drawn as a 0 or a 1.
function glyphCloud(count, atlas, alpha) {
  const geometry = new THREE.BufferGeometry();
  const attribute = (n) => new THREE.BufferAttribute(new Float32Array(count * n), n).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('position', attribute(3));
  geometry.setAttribute('color', attribute(3));
  geometry.setAttribute('size', attribute(1));
  geometry.setAttribute('glyph', attribute(1));
  const material = new THREE.ShaderMaterial({
    uniforms: { atlas: { value: atlas }, scale: { value: 1 }, alpha: { value: alpha } },
    vertexShader: `
      attribute vec3 color;
      attribute float size;
      attribute float glyph;
      uniform float scale;
      varying vec3 vColor;
      varying float vGlyph;
      varying float vDepth;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = size * scale / -mv.z;
        vColor = color;
        vGlyph = glyph;
        vDepth = clamp(1.0 - (-mv.z - 14.0) * 0.14, 0.3, 1.0);
      }`,
    fragmentShader: `
      uniform sampler2D atlas;
      uniform float alpha;
      varying vec3 vColor;
      varying float vGlyph;
      varying float vDepth;
      void main() {
        float a = texture2D(atlas, vec2((gl_PointCoord.x + vGlyph) * 0.5, 1.0 - gl_PointCoord.y)).a;
        if (a < 0.25) discard;
        gl_FragColor = vec4(vColor, a * alpha * vDepth);
        #include <colorspace_fragment>
      }`,
    transparent: true,
    depthWrite: false,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  return points;
}

export function createScene(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 16);

  const atlas = glyphAtlas();

  // Background rain: columns of digits falling behind everything.
  const COLUMNS = 70, TRAIL = 16;
  const rain = glyphCloud(COLUMNS * TRAIL, atlas, 0.4);
  rain.renderOrder = -1;
  scene.add(rain);

  const group = new THREE.Group();
  scene.add(group);

  const cloud = glyphCloud(COUNT, atlas, 1);
  group.add(cloud);

  // Edges of the skills graph.
  const edgePts = [];
  for (let a = 0; a < 5; a++) {
    for (let b = a + 1; b < 5; b++) edgePts.push(clusterCentres[a], clusterCentres[b]);
  }
  const edges = new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(edgePts),
    new THREE.LineBasicMaterial({ transparent: true, opacity: 0 }),
  );
  group.add(edges);

  const forms = [lattice(), layers(), clusters(), shapes.knot(), history(), globe(), steps(), response()];
  const cache = { knot: forms[3] };
  // Resting orientation per section, and whether it keeps spinning.
  const poses = [
    { x: 0.5, y: 0.7, spin: 0.12 },
    { x: 0.36, y: 0.6, spin: 0 },
    { x: 0, y: 0, spin: 0 },
    { x: 0.35, y: 0, spin: 0.22 },
    { x: 0.1, y: 0, spin: 0.16 },
    { x: 0.25, y: 0, spin: 0.14 },
    { x: 0.3, y: 0.45, spin: 0 },
    { x: 0, y: 0, spin: 0 },
  ];

  const current = cloud.geometry.attributes.position.array;
  current.set(forms[0].pos);
  const currentSize = new Float32Array(COUNT).fill(0);
  // Start above the screen so the first load rains into the cube.
  if (!reducedMotion) {
    for (let i = 0; i < COUNT; i++) current[i * 3 + 1] += 9 + rand(i, 9) * 22;
  }

  let progress = 0, highlight = -1, palette = PALETTES.dark, running = true, spin = 0;
  let layout = { offset: [0, 0, 0, 0, 0, 0, 0, 0], scale: 1, lift: 0 };
  const target = new THREE.Color();
  const colours = Array.from({ length: COUNT }, () => new THREE.Color(PALETTES.dark.base));
  const pointer = new THREE.Vector2(9, 9);
  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const hit = new THREE.Vector3();
  const listeners = [];

  addEventListener('pointermove', (e) => {
    pointer.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
  });
  document.documentElement.addEventListener('pointerleave', () => pointer.set(9, 9));

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    // Converts a world-unit size into pixels for the point shader.
    const pixels = (h * renderer.getPixelRatio()) / (2 * Math.tan(THREE.MathUtils.degToRad(20)));
    rain.material.uniforms.scale.value = pixels;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const narrow = w < 900;
    // Visible half-width at z=0, used to park the model beside the text column.
    const half = Math.tan(THREE.MathUtils.degToRad(20)) * camera.position.z * camera.aspect;
    const side = half * 0.49;
    layout = narrow
      ? { offset: [0, 0, 0, 0, 0, 0, 0, 0], scale: Math.min(0.72, half / 5), lift: 2.9 }
      : { offset: [side, -side, side, -side, side, -side, side, 0], scale: Math.min(1, half / 10.5), lift: 0, raise: h < 880 ? 2.1 : 1.1 };
    // Digits shrink along with the model, so small screens don't turn into a solid mass.
    cloud.material.uniforms.scale.value = pixels * layout.scale;
  }
  addEventListener('resize', resize);
  resize();

  const clock = new THREE.Clock();
  const rainColour = new THREE.Color(), headColour = new THREE.Color();

  function fall(time) {
    const { position, color, size, glyph } = rain.geometry.attributes;
    const depth = camera.position.z + 6;
    const top = Math.tan(THREE.MathUtils.degToRad(20)) * depth, side = top * camera.aspect;
    const used = Math.min(COLUMNS, Math.ceil(innerWidth / 26));
    const step = 0.42, span = top * 2 + TRAIL * step;
    rainColour.setHex(palette.rain);
    headColour.setHex(palette.accent);
    for (let c = 0; c < COLUMNS; c++) {
      const head = top - ((time * (1.4 + rand(c, 11) * 2.6) + rand(c, 12) * span) % span);
      const x = -side + ((c + 0.5) / used) * side * 2;
      for (let t = 0; t < TRAIL; t++) {
        const i = c * TRAIL + t;
        const fade = t === 0 ? 1 : (1 - t / TRAIL) * 0.8;
        const tone = t === 0 ? headColour : rainColour;
        position.setXYZ(i, x, head + t * step, -6);
        color.setXYZ(i, tone.r, tone.g, tone.b);
        size.setX(i, c < used ? 0.36 * Math.sqrt(fade) : 0);
        glyph.setX(i, rand(i + Math.floor(time * 2 + rand(i, 13) * 7), 14) > 0.5 ? 1 : 0);
      }
    }
    position.needsUpdate = color.needsUpdate = size.needsUpdate = glyph.needsUpdate = true;
  }

  function frame() {
    if (!running) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const time = clock.elapsedTime;
    const ease = reducedMotion ? 1 : 1 - Math.exp(-dt * 6);

    const a = Math.floor(progress), b = Math.min(a + 1, forms.length - 1);
    const f = THREE.MathUtils.smoothstep(progress - a, 0.15, 0.85);
    const A = forms[a], B = forms[b], near = f < 0.5 ? a : b, N = forms[near];
    const mix = THREE.MathUtils.lerp;

    if (!reducedMotion) spin += dt * mix(poses[a].spin, poses[b].spin, f);
    // Wrap the accumulated spin so flat formations settle facing the viewer.
    const turn = poses[near].spin ? spin : Math.round(spin / (Math.PI * 2)) * Math.PI * 2;
    const px = pointer.x > 2 ? 0 : pointer.x, py = pointer.y > 2 ? 0 : pointer.y;
    group.rotation.x += (mix(poses[a].x, poses[b].x, f) - py * 0.08 - group.rotation.x) * ease;
    group.rotation.y += (mix(poses[a].y, poses[b].y, f) + turn + px * 0.14 - group.rotation.y) * ease;
    group.position.x += (mix(layout.offset[a], layout.offset[b], f) - group.position.x) * ease;
    // The contact card is tall, so the reply floats a little higher above it.
    const raise = THREE.MathUtils.clamp(progress - (forms.length - 2), 0, 1) * (layout.raise ?? 0);
    group.position.y += (layout.lift + raise - group.position.y) * ease;
    group.scale.setScalar(layout.scale);
    group.updateMatrixWorld();

    // Pointer position in the model's own space, so nearby blocks can move aside.
    let repel = false;
    if (!reducedMotion && pointer.x < 2) {
      raycaster.setFromCamera(pointer, camera);
      plane.constant = -group.position.z;
      if (raycaster.ray.intersectPlane(plane, hit)) { group.worldToLocal(hit); repel = true; }
    }

    const { color, size, glyph } = cloud.geometry.attributes;
    const dimmable = highlight >= 0;
    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      let x = mix(A.pos[k], B.pos[k], f);
      let y = mix(A.pos[k + 1], B.pos[k + 1], f);
      let z = mix(A.pos[k + 2], B.pos[k + 2], f);
      // Between formations the digits spread out and streak downwards like rain.
      const travel = Math.sin(f * Math.PI);
      x *= 1 + travel * rand(i, 4) * 0.3;
      y -= travel * rand(i, 5) * 3.5;
      if (repel) {
        const dx = x - hit.x, dy = y - hit.y, dz = z - hit.z;
        const d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 1.6) {
          const push = ((1.6 - d2) / 1.6) * 0.55 / (Math.sqrt(d2) + 0.2);
          x += dx * push; y += dy * push; z += dz * push;
        }
      }
      current[k] += (x - current[k]) * ease;
      current[k + 1] += (y - current[k + 1]) * ease;
      current[k + 2] += (z - current[k + 2]) * ease;

      const lit = dimmable && N.tag[i] === highlight;
      const wanted = mix(A.size[i], B.size[i], f) * (lit ? 1.35 : 1);
      currentSize[i] += (wanted - currentSize[i]) * ease;

      size.setX(i, currentSize[i] * 0.3);
      // Digits flip now and then, so the structure reads as live data.
      const beat = reducedMotion ? 0 : Math.floor(time * 1.5 + rand(i, 6) * 9);
      glyph.setX(i, rand(i + beat * 17, 7) > 0.5 ? 1 : 0);

      // A "packet" of accent blocks keeps flowing through whatever is on screen.
      const packet = !reducedMotion && (i / COUNT - time * 0.09 + 100) % 1 < 0.035;
      if (lit) target.setHex(palette.accent);
      else if (dimmable && N.tag[i] >= 0) target.setHex(palette.dim);
      else target.setHex(packet || i % 23 === 0 ? palette.accent : palette.base);
      colours[i].lerp(target, ease);
      color.setXYZ(i, colours[i].r, colours[i].g, colours[i].b);
    }
    cloud.geometry.attributes.position.needsUpdate = true;
    color.needsUpdate = size.needsUpdate = glyph.needsUpdate = true;
    fall(reducedMotion ? 3 : time);

    edges.material.opacity = Math.max(0, 1 - Math.abs(progress - 2) * 2.5) * 0.45;
    renderer.render(scene, camera);
    for (const fn of listeners) fn({ camera, group, progress });
  }

  function setTheme(name) {
    palette = PALETTES[name];
    scene.background = new THREE.Color(palette.bg);
    edges.material.color.setHex(palette.line);
    rain.material.uniforms.alpha.value = palette.rainAlpha;
  }
  setTheme('dark');
  renderer.setAnimationLoop(frame);

  return {
    setTheme,
    setProgress(p) { progress = THREE.MathUtils.clamp(p, 0, forms.length - 1); },
    setHighlight(i) { highlight = i; },
    setProject(shape) { forms[3] = cache[shape] ??= (shapes[shape] ?? shapes.knot)(); },
    setRunning(on) {
      running = on;
      clock.getDelta();
      renderer.setAnimationLoop(on ? frame : null);
    },
    onFrame(fn) { listeners.push(fn); },
  };
}
