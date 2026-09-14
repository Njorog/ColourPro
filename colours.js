
  /* ---------------- helpers ---------------- */
function hslToHex(h,s,l){
  s/=100; l/=100;
  const k = n => (n + h/30) % 12;
  const a = s * Math.min(l,1-l);
  const f = n => l - a*Math.max(-1, Math.min(k(n)-3, Math.min(9-k(n),1)));
  const toHex = x => Math.round(255*x).toString(16).padStart(2,'0');
  return '#' + toHex(f(0)) + toHex(f(8)) + toHex(f(4));
}
function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function isValidHex(v){return /^[0-9a-fA-F]{6}$/.test(v);}

/* ---------------- tabs ---------------- */
const ptabs = document.querySelectorAll('.ptab');
const indicator = document.getElementById('ptabIndicator');
const track = document.getElementById('ptrack');
const pviews = document.querySelector('.pviews');
const views = document.querySelectorAll('.view');

function setIndicator(btn) {
  indicator.style.left = btn.offsetLeft + 'px';
  indicator.style.width = btn.offsetWidth + 'px';
}

function setPanelHeight(idx) {
 if (idx === undefined) {
    idx = [...document.querySelectorAll('.ptab')].findIndex(b => b.classList.contains('active'));
  }
  pviews.style.height = views[idx].scrollHeight + 'px';
}




ptabs.forEach((btn, idx) => {
  btn.addEventListener('click', () => {
    ptabs.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    setIndicator(btn);
    track.style.transform = 'translateX(-' + (idx * 50) + '%)';
    setPanelHeight(idx);
  });
});

window.addEventListener('load', () => {
  setIndicator(document.querySelector('.ptab.active'));
  setPanelHeight(0);
});

/* ---------------- lighting ---------------- */
document.querySelectorAll('.light-btn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.light-btn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
  });
});

/* ---------------- swatch selection within a grid ---------------- */
function wireSwatch(swatchEl, labelEl){
  swatchEl.addEventListener('click', e=>{
    const sw = e.target.closest('.swatch');
    if(!sw) return;
    swatchEl.querySelectorAll('.swatch').forEach(s=>s.classList.remove('selected'));
    sw.classList.add('selected');
    if(labelEl) labelEl.textContent = sw.dataset.name || 'Custom Colour';
  });
}
wireSwatch(document.getElementById('wall-swatches'), document.querySelector('#wall-section .value-label') || null);
wireSwatch(document.getElementById('trim-swatches'), null);
wireSwatch(document.getElementById('roof-swatches'), document.querySelector('#roof-section .value-label') || null);
document.querySelectorAll('.section .swatch-swatches').forEach(g=>{
  if(g.id!=='wall-swatches' && g.id!=='trim-swatches' && g.id!=='roof-swatches') wireSwatch(g, g.closest('.section').querySelector('.value-label'));
});

/* ---------------- hex apply pills (Wall / Trim) ---------------- */
function wireHexPill(inputId, previewId, swatchId){
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  const grid = document.getElementById(swatchId);
  const btn = document.querySelector(`button[data-target="${swatchId.split('-')[0]}"]`);
  const labelEl = grid.closest('.section').querySelector('.value-label');

  input.addEventListener('input', ()=>{
    input.value = input.value.replace(/[^0-9a-fA-F]/g,'').toUpperCase();
  });

  function apply(){
    const v = input.value;
    if(!isValidHex(v)){
      input.style.color = '#ef5b5b';
      setTimeout(()=>{input.style.color='';}, 700);
      return;
    }
    const hex = '#'+v;
    preview.style.background = hex;
    let custom = grid.querySelector('.swatch.custom');
    if(!custom){
      custom = document.createElement('div');
      custom.className = 'swatch custom';
      grid.prepend(custom);
    }
    custom.style.background = hex;
    custom.dataset.name = 'Custom ' + hex.toUpperCase();
    grid.querySelectorAll('.swatch').forEach(s=>s.classList.remove('selected'));
    custom.classList.add('selected');
    if(labelEl) labelEl.textContent = hex.toUpperCase();
    input.value = '';
    setPanelHeight();

    // apply the colour to the viewport
    const type = swatchId.split('-')[0]; // 'wall' | 'trim' | 'roof'
    custom.onclick = () => window.selectSwatch(custom, type, hex);
    window.selectSwatch(custom, type, hex);
  }
  btn.addEventListener('click', apply);
  input.addEventListener('keydown', e=>{ if(e.key==='Enter') apply(); });
}
wireHexPill('wall-hex-input','wall-hex-preview','wall-swatches');
wireHexPill('roof-hex-input','roof-hex-preview','roof-swatches');
wireHexPill('trim-hex-input','trim-hex-preview','trim-swatches');

/* ---------------- palette builder ---------------- */
const MAX_PALETTE = 12;
let palette = []; // array of hex strings
const tray = document.getElementById('palette-tray');
const addSlot = document.getElementById('add-slot');
const popover = document.getElementById('add-popover');
const countLabel = document.getElementById('palette-count');
const nativeColor = document.getElementById('native-color');
const paletteHexInput = document.getElementById('palette-hex-input');

function renderPalette(){
  tray.querySelectorAll('.chip:not(#add-slot)').forEach(c=>c.remove());
  palette.forEach((hex, i)=>{
    const chip = document.createElement('div');
    chip.className = 'chip';
    chip.innerHTML = `
      <div class="swatch-box" style="background:${hex}">
        <div class="remove" data-i="${i}">&times;</div>
      </div>
      <span class="hex-tag">${hex.toUpperCase()}</span>`;
    tray.insertBefore(chip, addSlot);
  });
  countLabel.textContent = `${palette.length} of ${MAX_PALETTE} colours`;
  addSlot.style.display = palette.length >= MAX_PALETTE ? 'none' : '';
}
renderPalette();

tray.addEventListener('click', e=>{
  const rm = e.target.closest('.remove');
  if(rm){ palette.splice(+rm.dataset.i,1); renderPalette(); return; }
  if(e.target.closest('#add-slot')){ popover.classList.toggle('open'); }
});

function addToPalette(hex, opts={}){
  const prefix = opts.toastPrefix ? opts.toastPrefix + ' · ' : '';
  hex = hex.toLowerCase();
  if(palette.includes(hex)) { showToast(prefix + 'Already in your palette', hex); return; }
  if(palette.length >= MAX_PALETTE){ showToast(prefix + 'Palette is full (12 max)', '#14161c'); return; }
  palette.push(hex);
  renderPalette();
  showToast(prefix + 'Added to palette', hex);
}

function copyToClipboard(text){
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).catch(()=>fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text){
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try{ document.execCommand('copy'); }catch(e){}
  document.body.removeChild(ta);
}

nativeColor.addEventListener('input', ()=>{
  paletteHexInput.value = nativeColor.value.replace('#','').toUpperCase();
});
paletteHexInput.addEventListener('input', ()=>{
  paletteHexInput.value = paletteHexInput.value.replace(/[^0-9a-fA-F]/g,'').toUpperCase();
});
document.getElementById('palette-add-btn').addEventListener('click', ()=>{
  const v = paletteHexInput.value;
  if(isValidHex(v)){
    addToPalette('#'+v);
    paletteHexInput.value='';
  } else {
    paletteHexInput.style.color = '#ef5b5b';
    setTimeout(()=>{paletteHexInput.style.color='';}, 700);
  }
});
paletteHexInput.addEventListener('keydown', e=>{
  if(e.key==='Enter') document.getElementById('palette-add-btn').click();
});

/* ---------------- toast ---------------- */
const toast = document.getElementById('toast');
const toastDot = document.getElementById('toast-dot');
const toastText = document.getElementById('toast-text');
let toastTimer;
function showToast(text, hex){
  toastText.textContent = text;
  toastDot.style.background = hex;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove('show'), 1600);
}

/* ---------------- Variety: build 198 colours in 10 collections ---------------- */
function nameList(count, adjectives, nouns){
  const combos = [];
  for(let a=0; a<adjectives.length; a++){
    for(let n=0; n<nouns.length; n++){
      combos.push(adjectives[a] + ' ' + nouns[n]);
    }
  }
  return combos.slice(0, count);
}

const collections = [
  { name:"Neutrals", count:24, dot:"#b9bcc4",
    adjectives:["Soft","Warm","Cool","Muted","Pale","Deep"], nouns:["Grey","Stone","Fog","Linen"],
    gen:(i,n)=>{ const l = 95 - (i/(n-1))*88; const h = 40; const s = 4; return hslToHex(h,s,l); } },
  { name:"Monochrome", count:16, dot:"#333",
    adjectives:["Pure","Deep","Ash","Smoke"], nouns:["Black","Charcoal","Slate","White"],
    gen:(i,n)=>{ const l = 96 - (i/(n-1))*94; return hslToHex(0,0,l); } },
  { name:"Earth Tones", count:20, dot:"#a9744f",
    adjectives:["Warm","Burnt","Dusty","Golden","Rich"], nouns:["Clay","Terracotta","Umber","Sienna"],
    gen:(i,n)=>{ const h = 22 + (i/(n-1))*30; const s = 38 + (i%3)*10; const l = 62 - (i%4)*10; return hslToHex(h,s,l); } },
  { name:"Wood & Timber", count:20, dot:"#8a5a34",
    adjectives:["Weathered","Honeyed","Toasted","Smoked","Natural"], nouns:["Oak","Walnut","Cedar","Teak"],
    gen:(i,n)=>{ const h = 26 + (i/(n-1))*18; const s = 45 + (i%3)*8; const l = 55 - (i%4)*9; return hslToHex(h,s,l); } },
  { name:"Water & Sky", count:20, dot:"#4a90c4",
    adjectives:["Clear","Deep","Misty","Pale","Bright"], nouns:["Sky","Ocean","Lagoon","Horizon"],
    gen:(i,n)=>{ const h = 188 + (i/(n-1))*48; const s = 55 + (i%3)*10; const l = 68 - (i%4)*11; return hslToHex(h,s,l); } },
  { name:"Fire & Sunset", count:20, dot:"#e0603f",
    adjectives:["Blazing","Warm","Molten","Ember","Golden"], nouns:["Sunset","Flame","Coral","Amber"],
    gen:(i,n)=>{ const h = (i/(n-1))*32; const s = 70 + (i%3)*8; const l = 65 - (i%4)*10; return hslToHex(h,s,l); } },
  { name:"Foliage & Botanicals", count:20, dot:"#4f9d5e",
    adjectives:["Fresh","Deep","Sage","Mossy","Verdant"], nouns:["Leaf","Fern","Meadow","Ivy"],
    gen:(i,n)=>{ const h = 78 + (i/(n-1))*66; const s = 40 + (i%3)*12; const l = 58 - (i%4)*9; return hslToHex(h,s,l); } },
  { name:"Metals & Minerals", count:18, dot:"#9a9a8c",
    adjectives:["Brushed","Polished","Antique","Oxidized","Raw"], nouns:["Steel","Bronze","Copper","Mineral"],
    gen:(i,n)=>{ const h = (i*47) % 360; const s = 12 + (i%3)*6; const l = 70 - (i%5)*11; return hslToHex(h,s,l); } },
  { name:"Pastels", count:20, dot:"#f2c9d8",
    adjectives:["Soft","Sweet","Powder","Milky","Whisper"], nouns:["Blush","Petal","Cream","Sky"],
    gen:(i,n)=>{ const h = (i/(n-1))*340; const s = 55 + (i%2)*10; const l = 86 - (i%3)*6; return hslToHex(h,s,l); } },
  { name:"Jewel Tones", count:20, dot:"#7c3fae",
    adjectives:["Royal","Deep","Rich","Midnight","Vivid"], nouns:["Emerald","Sapphire","Amethyst","Ruby"],
    gen:(i,n)=>{ const h = (i/(n-1))*330; const s = 60 + (i%3)*12; const l = 34 - (i%3)*6; return hslToHex(h,s,clamp(l,18,44)); } },
];

const totalCount = collections.reduce((a,c)=>a+c.count,0);
document.getElementById('variety-meta').textContent = `${totalCount} colours across ${collections.length} collections`;

const scroll = document.getElementById('variety-scroll');
collections.forEach(col=>{
  const catEl = document.createElement('div');
  catEl.className = 'cat';
  catEl.dataset.cat = col.name.toLowerCase();

  const head = document.createElement('div');
  head.className = 'cat-head';
  head.innerHTML = `<span class="cat-name"><span class="dot" style="background:${col.dot}"></span>${col.name}</span><span class="cat-count">${col.count}</span>`;
  catEl.appendChild(head);

  const swatch = document.createElement('div');
  swatch.className = 'cat-swatch';
  const names = nameList(col.count, col.adjectives, col.nouns);
  for(let i=0;i<col.count;i++){
    const hex = col.gen(i, col.count);
    const name = names[i] || `${col.name} ${String(i+1).padStart(2,'0')}`;
    const sw = document.createElement('div');
    sw.className = 'v-swatch';
    sw.dataset.hex = hex.toLowerCase();
    sw.dataset.name = name.toLowerCase();
    sw.title = hex.toUpperCase();
    sw.innerHTML = `<div class="box" style="background:${hex}"></div><span class="lbl">${name}</span>`;
    sw.addEventListener('click', ()=>{
      sw.querySelector('.box').classList.add('just-added');
      setTimeout(()=>sw.querySelector('.box').classList.remove('just-added'), 500);
      copyToClipboard(hex.toUpperCase());
      addToPalette(hex, { toastPrefix:`Copied ${hex.toUpperCase()}` });
    });
    swatch.appendChild(sw);
  }
  catEl.appendChild(swatch);
  scroll.appendChild(catEl);
});

/* ---------------- Variety search filter ---------------- */
document.getElementById('variety-search-input').addEventListener('input', e=>{
  const q = e.target.value.trim().toLowerCase().replace('#','');
  let visibleTotal = 0;
  document.querySelectorAll('.cat').forEach(cat=>{
    let visibleInCat = 0;
    cat.querySelectorAll('.v-swatch').forEach(sw=>{
      const match = !q || sw.dataset.hex.includes(q) || sw.dataset.name.includes(q) || cat.dataset.cat.includes(q);
      sw.classList.toggle('hidden', !match);
      if(match) visibleInCat++;
    });
    cat.classList.toggle('hidden', visibleInCat===0);
    visibleTotal += visibleInCat;
  });
  document.getElementById('variety-meta').textContent = q ? `${visibleTotal} colours match "${q}"` : `${totalCount} colours across ${collections.length} collections`;
});





