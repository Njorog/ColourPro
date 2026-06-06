 const tabClasses = ['active', 'active-1', 'active-2', 'active-3'];
 
 const tabs = document.querySelectorAll('.color-selector');
  const track = document.getElementById('sliderTrack');
  let current = 0;
 
  tabs.forEach(function(tab) {
    tab.addEventListener('click', function(e) {
      e.preventDefault();
      var idx = parseInt(tab.dataset.tab);
      tabs[current].classList.remove(...tabClasses);
      tab.classList.add(tabClasses[idx]);
      current = idx;
      track.style.transform = 'translateX(-' + (idx * 100) + '%)';
    });
  });
 
  function toggleLike(btn) {
    btn.classList.toggle('liked');
  }