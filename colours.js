/*const colors=[
    { name: "AliceBlue", code: "#F0F8FF" },
    { name: "AntiqueWhite", code: "#FAEBD7" },
    { name: "Aqua", code: "#00FFFF" },
    { name: "Aquamarine", code: "#7FFFD4" },
    { name: "Azure", code: "#F0FFFF" },
    { name: "Beige", code: "#F5F5DC" },
    { name: "Bisque", code: "#FFE4C4" },
    { name: "Black", code: "#000000" },
    { name: "BlanchedAlmond", code: "#FFEBCD" },
    { name: "Blue", code: "#0000FF" },
    { name: "BlueViolet", code: "#8A2BE2" },
    { name: "Brown", code: "#A52A2A" },
    { name: "BurlyWood", code: "#DEB887" },
    { name: "CadetBlue", code: "#5F9EA0" },
    { name: "Chartreuse", code: "#7FFF00" },
    { name: "Chocolate", code: "#D2691E" },
    { name: "Coral", code: "#FF7F50" },
    { name: "CornflowerBlue", code: "#6495ED" },
    { name: "Cornsilk", code: "#FFF8DC" },
    { name: "Crimson", code: "#DC143C" },
    { name: "Cyan", code: "#00FFFF" },
    { name: "DarkBlue", code: "#00008B" },
    { name: "DarkCyan", code: "#008B8B" },
    { name: "DarkGoldenRod", code: "#B8860B" },
    { name: "DarkGray", code: "#A9A9A9" },
    { name: "DarkGrey", code: "#A9A9A9" },
    { name: "DarkGreen", code: "#006400" },
    { name: "DarkKhaki", code: "#BDB76B" },
    { name: "DarkMagenta", code: "#8B008B" },
    { name: "DarkOliveGreen", code: "#556B2F" },
    { name: "DarkOrange", code: "#FF8C00" },
    { name: "DarkOrchid", code: "#9932CC" },
    { name: "DarkRed", code: "#8B0000" },
    { name: "DarkSalmon", code: "#E9967A" },
    { name: "DarkSeaGreen", code: "#8FBC8F" },
    { name: "DarkSlateBlue", code: "#483D8B" },
    { name: "DarkSlateGray", code: "#708090" },
    { name: "DarkSlateGrey", code: "#708090" },
    { name: "DarkTurquoise", code: "#40E0D0" },
    { name: "DarkViolet", code: "#9400D3" },
    { name: "DeepPink", code: "#FF1493" },
    { name: "DeepSkyBlue", code: "#00BFFF" },
    { name: "DimGray", code: "#696969" },
    { name: "DimGrey", code: "#696969" },
    { name: "DodgerBlue", code: "#1E90FF" },
    { name: "FireBrick", code: "#B22222" },
  { name: "FloralWhite", code: "#FFFAF0" },
  { name: "ForestGreen", code: "#228B22" },
  { name: "Fuchsia", code: "#FF00FF" },
  { name: "Gainsboro", code: "#DCDCDC" },
  { name: "GhostWhite", code: "#F8F8FF" },
  { name: "Gold", code: "#FFD700" },
  { name: "GoldenRod", code: "#DAA520" },
  { name: "Gray", code: "#808080" },
  { name: "Grey", code: "#808080" },
  { name: "Green", code: "#008000" },
  { name: "GreenYellow", code: "#ADFF2F" },
  { name: "HoneyDew", code: "#F0FFF0" },
  { name: "HotPink", code: "#FF69B4" },
  { name: "IndianRed", code: "#CD5C5C" },
  { name: "Indigo", code: "#4B0082" },
  { name: "Ivory", code: "#FFFFF0" },
  { name: "Khaki", code: "#F0E68C" },
  { name: "Lavender", code: "#E6E6FA" },
  { name: "LavenderBlush", code: "#FFF0F5" },
  { name: "LawnGreen", code: "#7CFC00" },
  { name: "LemonChiffon", code: "#FFFACD" },
  { name: "LightBlue", code: "#ADD8E6" },
  { name: "LightCoral", code: "#F08080" },
  { name: "LightCyan", code: "#E0FFFF" },
  { name: "LightGoldenRodYellow", code: "#FAFAD2" },
  { name: "LightGray", code: "#D3D3D3" },
  { name: "LightGrey", code: "#D3D3D3" },
  { name: "LightGreen", code: "#90EE90" },
  { name: "LightPink", code: "#FFB6C1" },
  { name: "LightSalmon", code: "#FFA07A" },
  { name: "LightSeaGreen", code: "#2E8B57" },
  { name: "LightSkyBlue", code: "#87CEFA" },
  { name: "LightSlateGray", code: "#778899" },
  { name: "LightSlateGrey", code: "#778899" },
  { name: "LightSteelBlue", code: "#B0C4DE" },
  { name: "LightYellow", code: "#FFFFE0" },
  { name: "Lime", code: "#00FF00" },
  { name: "LimeGreen", code: "#32CD32" },
  { name: "Linen", code: "#FAF0E6" },
  { name: "Magenta", code: "#FF00FF" },
  { name: "Maroon", code: "#800000" },
  { name: "MediumAquaMarine", code: "#66CDAA" },
  { name: "MediumBlue", code: "#0000CD" },
  { name: "MediumOrchid", code: "#BA55D3" },
  { name: "MediumPurple", code: "#9370DB" },
  { name: "MediumSeaGreen", code: "#3CB371" },
  { name: "MediumSlateBlue", code: "#7B68EE" },
  { name: "MediumSpringGreen", code: "#00FA9A" },
  { name: "MediumTurquoise", code: "#48D1CC" },
  { name: "MediumVioletRed", code: "#C71585" },
  { name: "MidnightBlue", code: "#191970" },
  { name: "MintCream", code: "#F5FFFA" },
  { name: "MistyRose", code: "#FFE4E1" },
  { name: "Moccasin", code: "#FFE4B5" },
  { name: "NavajoWhite", code: "#FFDEAD" },
  { name: "Navy", code: "#000080" },
  { name: "OldLace", code: "#FDF5E6" },
  { name: "Olive", code: "#808000" },
  { name: "OliveDrab", code: "#6B8E23" },
  { name: "Orange", code: "#FFA500" },
  { name: "OrangeRed", code: "#FF4500" },
  { name: "Orchid", code: "#DA70D6" },
  { name: "PaleGoldenRod", code: "#EEE8AA" },
  { name: "PaleGreen", code: "#98FB98" },
  { name: "PaleTurquoise", code: "#AFEEEE" },
  { name: "PaleVioletRed", code: "#DB7093" },
  { name: "PapayaWhip", code: "#FFEFD5" },
  { name: "PeachPuff", code: "#FFDAB9" },
  { name: "Peru", code: "#CD853F" },
  { name: "Pink", code: "#FFC0CB" },
  { name: "Plum", code: "#DDA0DD" },
  { name: "PowderBlue", code: "#B0E0E6" },
  { name: "Purple", code: "#800080" },
  { name: "RebeccaPurple", code: "#663399" },
  { name: "Red", code: "#FF0000" },
  { name: "RosyBrown", code: "#BC8F8F" },
  { name: "RoyalBlue", code: "#4169E1" },
  { name: "SaddleBrown", code: "#8B4513" },
  { name: "Salmon", code: "#FA8072" },
  { name: "SandyBrown", code: "#F4A460" },
  { name: "SeaGreen", code: "#2E8B57" },
  { name: "SeaShell", code: "#FFF5EE" },
  { name: "Sienna", code: "#A0522D" },
  { name: "Silver", code: "#C0C0C0" },
  { name: "SkyBlue", code: "#87CEEB" },
  { name: "SlateBlue", code: "#6A5ACD" },
  { name: "SlateGray", code: "#708090" },
  { name: "SlateGrey", code: "#708090" },
  { name: "Snow", code: "#FFFAFA" },
  { name: "SpringGreen", code: "#00FF7F" },
  { name: "SteelBlue", code: "#4682B4" },
  { name: "Tan", code: "#D2B48C" },
  { name: "Teal", code: "#008080" },
  { name: "Thistle", code: "#D8BFD8" },
  { name: "Tomato", code: "#FF6347" },
  { name: "Turquoise", code: "#40E0D0" },
  { name: "Violet", code: "#EE82EE" },
  { name: "Wheat", code: "#F5DEB3" },
  { name: "White", code: "#FFFFFF" },
  { name: "WhiteSmoke", code: "#F5F5F5" },
  { name: "Yellow", code: "#FFFF00" },
  { name: "YellowGreen", code: "#9ACD32" }

];


const colorGrid=document.getElementById('colorGrid');
const searchInput=document.getElementById('searchInput');
const toast=document.getElementById('toast');

const colorsPerPage = 18;
let currentPage = 1;
let filteredColors = [...colors];

function renderColors(colorsToRender){
    colorGrid.innerHTML='';
    colorsToRender.forEach(color => {
        const card= document.createElement('div')
        card.className= 'color-card';

        card.innerHTML= `
        <div class="color-swatch" style="background-color: ${color.code}"></div>
        <div class="color-info">
             <div class="color-name">${color.name}</div>
                        <div class="color-code">${color.code}</div>
                    </div>
                `;
                card.addEventListener('click', () => copyToClipboard(color.code));
                colorGrid.appendChild(card);
            });
        }

        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                toast.classList.add('show');
                setTimeout(() => {
                    toast.classList.remove('show');
                }, 2000);
            });
        }


function displayPage(page) {
  currentPage = page;

  const start = (page - 1) * colorsPerPage;
  const end = start + colorsPerPage;
  renderColors(filteredColors.slice(start, end));
  renderPagination();
}


function renderPagination() {
  const pagination = document.getElementById('pagination');
  pagination.innerHTML = '';
 const totalPages = Math.ceil(filteredColors.length / colorsPerPage);
//--wrapper--//
 pagination.className= 'pg-wrap'

// -- left arrows +pg numbers--//
 const pagesGroup = document.createElement('div');
 pagesGroup.style.cssText= 'display: flex; align-items:center;gap:4px;';

 const prevBtn = document.createElement('button');
  prevBtn.textContent = '<';
  prevBtn.className = 'pg-btn arrow';
  prevBtn.disabled = currentPage === 1;
  prevBtn.addEventListener('click', () => displayPage(currentPage - 1));
  pagesGroup.appendChild(prevBtn);


   const pages = getPageList(currentPage, totalPages);
  pages.forEach(p => {
    if (p === '...') {
      const el = document.createElement('span');
      el.className = 'pg-ellipsis';
      el.textContent = '…';
      pagesGroup.appendChild(el);
    } else {
      const btn = document.createElement('button');
      btn.textContent = p;
      btn.className = 'pg-btn' + (p === currentPage ? ' active' : '');
      btn.addEventListener('click', () => displayPage(p));
      pagesGroup.appendChild(btn);
    }
  });



  const nextBtn = document.createElement('button');
  nextBtn.textContent = '>';
  nextBtn.className = 'pg-btn arrow';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.addEventListener('click', () => displayPage(currentPage + 1));
  pagesGroup.appendChild(nextBtn);
  pagination.appendChild(pagesGroup);

  const info = document.createElement('span');
  info.className = 'pg-info';
  const showing = Math.min(colorsPerPage, filteredColors.length - (currentPage - 1) * colorsPerPage);
  info.textContent = `Showing ${showing.toLocaleString()} of ${filteredColors.length.toLocaleString()} results`;
  pagination.appendChild(info);
}

// helper — keeps middle pages visible, collapses the rest with ellipsis
function getPageList(cur, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (cur <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (cur >= total - 3) return [1, '...', total-4, total-3, total-2, total-1, total];
  return [1, '...', cur - 1, cur, cur + 1, '...', total];



}





        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
           const filtered = colors.filter(color => 
                color.name.toLowerCase().includes(query) || 
                color.code.toLowerCase().includes(query)
            );
            filteredColors = filtered;
            displayPage(1);
        });

        displayPage(1); */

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
document.querySelectorAll('.ptab').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.ptab').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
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






        
