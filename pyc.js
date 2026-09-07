const canvas = document.getElementById('three-canvas');
const ctx = canvas.getContext('2d');
let W, H;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${src}`));
    img.src = src;
  });
}
//LOAD RENDERS
const [beauty, wallMask, trimMask, doorMask] = await Promise.all([
  loadImage('2d/image-side.png'),
  loadImage('2d/first-floor-side.png'),
  loadImage('2d/slab-side.png'),
  loadImage('2d/lw-wall-side.png'),
]);

W = beauty.width;
H = beauty.height;
canvas.width = W;
canvas.height = H;

const masks = { wall: wallMask, trim: trimMask, door: doorMask };
const chosenColor = {wall:null, trim:null, door:null};


//COMPOSITING
const buffer = document.createElement('canvas');
buffer.width = W;
buffer.height = H;
const bctx = buffer.getContext('2d');

function paintSurface(color,mask){
  if (!color || !mask) return;
  bctx.clearRect(0, 0, W, H);
  bctx.globalCompositeOperation = 'source-over';
  bctx.fillStyle = color;
  bctx.fillRect(0, 0, W, H);
  bctx.globalCompositeOperation = 'destination-in';
  bctx.drawImage(mask, 0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(buffer, 0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

}

function render() {
  ctx.clearRect(0, 0, W, H);
  ctx.drawImage(beauty, 0, 0, W, H);
  paintSurface(chosenColor.wall, masks.wall);
  paintSurface(chosenColor.trim, masks.trim);
  paintSurface(chosenColor.door, masks.door);
}
render();


//RESIZE
function onResize(){}
document.addEventListener('fullscreenchange', onResize);



// ── PANEL ──
window.togglePanel = function() {
  document.getElementById('device-panel').classList.toggle('open');
};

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
  chosenColor[type] = color;
  render();
 
};
// stylish text 
const titleEl = document.querySelector('header.panel-title h1');
const titleText = titleEl.textContent;
titleEl.innerHTML = '';
const letters = [...titleText].filter(c => c !== ' ');
const perLetter = 0.6;
const total = letters.length * perLetter;
let li = 0;
[...titleText].forEach((ch) => {
  const span = document.createElement('span');
  span.textContent = ch === ' ' ? '\u00A0' : ch;
  if (ch !== ' ') {
    span.style.animation = `letterScan ${total}s linear infinite`;
    span.style.animationDelay = (li * perLetter) + 's';
    li++;
  }
  titleEl.appendChild(span);
}); 











































































