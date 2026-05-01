document.addEventListener('DOMContentLoaded', function() {
  const nav = document.getElementById('navLinks');
  const btn = document.getElementById('hamburger');
  if (!nav || !btn) return;
  btn.addEventListener('click', function() {
    nav.classList.toggle('open');
    btn.classList.toggle('open');
  });
});