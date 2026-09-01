 const colours = [
    { name:"Ice Blue",     tag:"Cool · Water & Sky", hex:"#A9C6D9" },
    { name:"Plum",         tag:"Bold · Jewel Tones",  hex:"#6B3F5C" },
    { name:"Poppy Red",    tag:"Warm · Fire & Sunset",hex:"#C1432E" },
    { name:"Sage",         tag:"Soft · Foliage",      hex:"#8CA68C" },
    { name:"Butter",       tag:"Light · Pastels",     hex:"#E8C468" },
    { name:"Charcoal Slate",tag:"Deep · Monochrome",  hex:"#4A4E52" },
    { name:"Terracotta",   tag:"Warm · Earth Tones",  hex:"#C4703A" },
    { name:"Dusty Rose",   tag:"Soft · Pastels",      hex:"#C48A8A" },
    { name:"Ochre",        tag:"Warm · Earth Tones",  hex:"#D4A24C" },
    { name:"Midnight",     tag:"Deep · Monochrome",   hex:"#2E3A59" },
  ];
 
  // Shade helpers so the illustration reads as one painted house, not a flat swatch
  function shade(hex, amt){
    const n = parseInt(hex.slice(1),16);
    let r = (n>>16)+amt, g = (n>>8 & 0xff)+amt, b=(n & 0xff)+amt;
    r = Math.max(0,Math.min(255,r)); g = Math.max(0,Math.min(255,g)); b = Math.max(0,Math.min(255,b));
    return "#" + (1<<24 | r<<16 | g<<8 | b).toString(16).slice(1);
  }
 
  function houseSVG(hex){
    const wall = hex;
    const wallShade = shade(hex, -26);   // side wall, slightly darker for depth
    const trim = shade(hex, -55);        // roof / trim, darker still
    const skyTop = shade(hex, 70);
    const skyBottom = shade(hex, 40);
    const id = hex.replace('#','');
    return `
    <svg class="house-illustration" viewBox="0 0 600 480" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sky-${id}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="${skyTop}"/>
          <stop offset="1" stop-color="${skyBottom}"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="600" height="480" fill="url(#sky-${id})"/>
      <rect x="0" y="330" width="600" height="150" fill="${shade(hex,-70)}" opacity="0.18"/>
 
      <!-- roof -->
      <polygon points="120,210 300,110 480,210" fill="${trim}"/>
      <polygon points="120,210 300,110 300,130 150,215" fill="${shade(hex,-40)}" opacity="0.5"/>
 
      <!-- main facade -->
      <rect x="150" y="210" width="300" height="200" fill="${wall}"/>
      <!-- side wall for depth -->
      <rect x="450" y="210" width="30" height="200" fill="${wallShade}"/>
 
      <!-- door -->
      <rect x="278" y="320" width="44" height="90" rx="3" fill="${trim}"/>
      <circle cx="312" cy="368" r="3.2" fill="${skyTop}"/>
 
      <!-- windows -->
      <rect x="186" y="250" width="56" height="56" rx="3" fill="${skyTop}" stroke="${trim}" stroke-width="5"/>
      <line x1="214" y1="250" x2="214" y2="306" stroke="${trim}" stroke-width="4"/>
      <line x1="186" y1="278" x2="242" y2="278" stroke="${trim}" stroke-width="4"/>
 
      <rect x="358" y="250" width="56" height="56" rx="3" fill="${skyTop}" stroke="${trim}" stroke-width="5"/>
      <line x1="386" y1="250" x2="386" y2="306" stroke="${trim}" stroke-width="4"/>
      <line x1="358" y1="278" x2="414" y2="278" stroke="${trim}" stroke-width="4"/>
 
      <!-- ground -->
      <rect x="0" y="410" width="600" height="70" fill="${shade(hex,-62)}" opacity="0.85"/>
      <rect x="0" y="410" width="600" height="6" fill="${trim}" opacity="0.5"/>
    </svg>`;
  }
 
  function chip(c){
    return `<div class="chip">
      ${houseSVG(c.hex)}
      <div class="chip-caption">
        <div class="chip-text">
          <span class="chip-name">${c.name}</span>
          <span class="chip-tag">${c.tag}</span>
        </div>
        <span class="chip-hex">${c.hex}</span>
      </div>
    </div>`;
  }
 
  const trackA = document.getElementById('track-a');
  trackA.innerHTML = colours.map(chip).join('') + colours.map(chip).join('');
 
  document.getElementById('welcomeClose').addEventListener('click', () => {
    document.getElementById('welcomeBox').classList.add('welcome-hidden');
  });