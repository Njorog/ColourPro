const houses = [
  { id: 'Country-villa', name: 'Country Villa', meta: 'Revision 2.4 · Active Elements: 1,420',
     thumb: '2d/Project2.png' },

  { id: 'Modern-Villa',      name: 'Modern Villa', meta: 'Add details here',                   
     thumb: '2d/Whole-house.png' }
  // add one line per house
];

const badge = document.getElementById('house-badge');
const menu  = document.getElementById('house-menu');

houses.forEach((h, i) => {
  const b = document.createElement('button');
  b.className = 'house-item' + (i === 0 ? ' active' : '');
  b.innerHTML = `<img alt=""><div><b></b><span></span></div>`;
  b.querySelector('img').src = h.thumb;
  b.querySelector('b').textContent = h.name;
  b.querySelector('span').textContent = h.meta;
  b.onclick = () => {
    document.getElementById('house-title').textContent = h.name;
    document.getElementById('house-sub').textContent = h.meta;
    [...menu.children].forEach(el => el.classList.toggle('active', el === b));
    toggle(false);
    document.dispatchEvent(new CustomEvent('house-change', { detail: { id: h.id } }));
  };
  menu.appendChild(b);
});

function toggle(open = !menu.classList.contains('open')) {
  menu.classList.toggle('open', open);
  badge.setAttribute('aria-expanded', open);
}

function placeMenu() {
    menu.style.top = (badge.offsetTop + badge.offsetHeight + 8) + 'px';
    menu.style.left = badge.offsetLeft + 'px';
}

function toggle(open = !menu.classList.contains('open')) {
    if (open) placeMenu();
    menu.classList.toggle('open', open);
    badge.setAttribute('aria-expanded', open);
}

badge.onclick = e => { e.stopPropagation(); toggle(); };
menu.onclick  = e => e.stopPropagation();
document.addEventListener('click', () => toggle(false));
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });