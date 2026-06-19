// ── THREE.JS SCENE ──────────────────────────────────────────────
const canvas = document.getElementById('three-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.setPixelRatio(window.devicePixelRatio);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f0f2);
scene.fog = new THREE.Fog(0xf0f0f2, 30, 80);

const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 200);
camera.position.set(14, 10, 18);
camera.lookAt(0, 1, 0);

window.togglePanel = function() {
  const panel = document.getElementById('side-panel');
  panel.classList.toggle('open')};

// Materials
const wallMat  = new THREE.MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.6, metalness: 0.05 });
const roofMat  = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.8, metalness: 0.1 });
const glassMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, roughness: 0.05, metalness: 0.3, transparent: true, opacity: 0.55 });
const trimMat  = new THREE.MeshStandardMaterial({ color: 0xf9fafb, roughness: 0.4, metalness: 0.5 });
const groundMat= new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.9 });

function box(w,h,d,mat,x,y,z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat);
  m.position.set(x,y,z);
  m.castShadow = true;
  m.receiveShadow = true;
  scene.add(m);
  return m;
}

// Ground
const ground = new THREE.Mesh(new THREE.PlaneGeometry(80,80), groundMat);
ground.rotation.x = -Math.PI/2;
ground.receiveShadow = true;
scene.add(ground);

// ── MODERN VILLA ──
// Main body lower
box(8, 3.2, 6, wallMat,   0, 1.6, 0);
// Upper volume (offset)
box(5, 2.4, 5, wallMat,   1.2, 4.4, 0);
// Flat roof lower
box(8.4, 0.25, 6.4, roofMat, 0, 3.28, 0);
// Flat roof upper
box(5.4, 0.25, 5.4, roofMat, 1.2, 5.72, 0);

// Windows lower floor
box(2.0, 1.4, 0.1, glassMat, -1.6, 2.0, 3.06);
box(1.0, 1.4, 0.1, glassMat,  1.4, 2.0, 3.06);
box(1.0, 1.4, 0.1, glassMat,  2.8, 2.0, 3.06);
// Windows upper
box(1.6, 1.0, 0.1, glassMat,  0.6, 4.8, 2.56);
box(1.2, 1.0, 0.1, glassMat,  2.4, 4.8, 2.56);

// Entrance canopy
box(2.8, 0.18, 1.8, roofMat,  0, 2.6, 4.2);
box(0.15, 1.2, 0.15, trimMat,-0.9, 2.0, 4.9);
box(0.15, 1.2, 0.15, trimMat, 0.9, 2.0, 4.9);

// Door
box(0.85, 1.9, 0.1, glassMat, 0, 0.95, 3.06);

// Side garage volume
box(3.5, 2.4, 5, wallMat,  -4.75, 1.2, -0.3);
box(3.7, 0.2, 5.2, roofMat,-4.75, 2.45, -0.3);
// Garage door
box(2.6, 1.8, 0.1, trimMat, -4.75, 0.9, 2.15);

// Chimney
box(0.5, 2.0, 0.5, wallMat, 2.8, 6.72, -1.2);

// Pathway
const pathGeo = new THREE.BoxGeometry(1.8, 0.05, 5);
const pathMat = new THREE.MeshStandardMaterial({ color: 0xb0b0b0, roughness:0.95 });
const path = new THREE.Mesh(pathGeo, pathMat);
path.position.set(0, 0.025, 6);
path.receiveShadow = true;
scene.add(path);

// Low decorative wall
box(0.2, 0.6, 2.5, trimMat,  2.1, 0.3, 4.5);
box(0.2, 0.6, 2.5, trimMat, -2.1, 0.3, 4.5);

// ── LIGHTS ──
const ambient = new THREE.AmbientLight(0xffffff, 0.55);
scene.add(ambient);

const sun = new THREE.DirectionalLight(0xfff5e0, 1.3);
sun.position.set(12, 20, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 0.1;
sun.shadow.camera.far  = 100;
sun.shadow.camera.left = -20;
sun.shadow.camera.right = 20;
sun.shadow.camera.top  = 20;
sun.shadow.camera.bottom = -20;
scene.add(sun);

const fill = new THREE.DirectionalLight(0xddeeff, 0.35);
fill.position.set(-8, 6, -10);
scene.add(fill);

// ── ORBIT-LIKE CONTROLS (manual) ──
let isDown = false, lastX = 0, lastY = 0;
let theta = 0.62, phi = 0.54, radius = 26;
let targetTheta = theta, targetPhi = phi, targetRadius = radius;

function updateCamera() {
  camera.position.x = radius * Math.sin(phi) * Math.sin(theta);
  camera.position.y = radius * Math.cos(phi);
  camera.position.z = radius * Math.sin(phi) * Math.cos(theta);
  camera.lookAt(0, 1.5, 0);
}

canvas.addEventListener('mousedown', e => { isDown = true; lastX = e.clientX; lastY = e.clientY; });
window.addEventListener('mouseup',   () => { isDown = false; });
window.addEventListener('mousemove', e => {
  if (!isDown) return;
  const dx = e.clientX - lastX, dy = e.clientY - lastY;
  targetTheta -= dx * 0.008;
  targetPhi   = Math.max(0.15, Math.min(Math.PI/2 - 0.05, targetPhi + dy * 0.006));
  lastX = e.clientX; lastY = e.clientY;
});
canvas.addEventListener('wheel', e => {
  targetRadius = Math.max(8, Math.min(50, targetRadius + e.deltaY * 0.03));
  e.preventDefault();
}, { passive: false });

// Touch
let lastTouchX = 0, lastTouchY = 0;
canvas.addEventListener('touchstart', e => { lastTouchX = e.touches[0].clientX; lastTouchY = e.touches[0].clientY; });
canvas.addEventListener('touchmove', e => {
  const dx = e.touches[0].clientX - lastTouchX;
  const dy = e.touches[0].clientY - lastTouchY;
  targetTheta -= dx * 0.008;
  targetPhi   = Math.max(0.15, Math.min(Math.PI/2 - 0.05, targetPhi + dy * 0.006));
  lastTouchX = e.touches[0].clientX; lastTouchY = e.touches[0].clientY;
  e.preventDefault();
}, { passive: false });

// ── RESIZE ──
function onResize() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
const ro = new ResizeObserver(onResize);
ro.observe(canvas);
onResize();

// ── ANIMATION LOOP ──
function lerp(a, b, t) { return a + (b - a) * t; }
function animate() {
  requestAnimationFrame(animate);
  theta  = lerp(theta, targetTheta, 0.1);
  phi    = lerp(phi,   targetPhi,   0.1);
  radius = lerp(radius, targetRadius, 0.1);
  updateCamera();
  renderer.render(scene, camera);
}
animate();

// ── PANEL INTERACTIVITY ──
window.switchTab = function(el) {
  document.querySelectorAll('.ptab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
};

window.setLight = function(mode, btn) {
  document.querySelectorAll('.light-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const configs = {
    daylight: { bg: 0xf0f0f2, fog: 0xf0f0f2, sunColor: 0xfff5e0, sunInt: 1.3, ambInt: 0.55 },
    golden:   { bg: 0xf5e9d0, fog: 0xf5e9d0, sunColor: 0xffaa44, sunInt: 1.6, ambInt: 0.35 },
    night:    { bg: 0x0f1117, fog: 0x0f1117, sunColor: 0x4466bb, sunInt: 0.3, ambInt: 0.15 },
  };
  const c = configs[mode];
  scene.background = new THREE.Color(c.bg);
  scene.fog.color.set(c.fog);
  sun.color.set(c.sunColor);
  sun.intensity = c.sunInt;
  ambient.intensity = c.ambInt;
};

window.selectSwatch = function(el, type, color) {
  const containerId = type + '-swatches';
  document.querySelectorAll('#' + containerId + ' .swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');

  const hex = parseInt(color.replace('#',''), 16);
  if (type === 'wall')  wallMat.color.setHex(hex);
  if (type === 'roof')  roofMat.color.setHex(hex);
  if (type === 'trim')  trimMat.color.setHex(hex);
};






