// Üst bar: Taş bölümleri geçilene kadar hep görünür.
// Bölümlerden sonra aşağı kaydırırken gizlenir, yukarı kaydırırken görünür.
const header = document.querySelector('header');
const stones = ['quartz', 'traverten', 'mermer']
  .map(id => document.getElementById(id))
  .filter(Boolean);

let lastY = window.scrollY;
let wasPassed = false;

function update() {
  const y = Math.max(window.scrollY, 0);
  const passed = stones.length > 0 &&
    stones.every(stone => stone.getBoundingClientRect().bottom <= 120);

  const moved = Math.abs(y - lastY) >= 6;
  const menu = header.querySelector('details');
  const menuOpen = menu?.open ?? false;

  if (!passed || menuOpen) {
    header.classList.remove('is-hidden');
  } else if (!wasPassed) {
    header.classList.add('is-hidden');
  } else if (moved) {
    header.classList.toggle('is-hidden', y > lastY);
  }

  wasPassed = passed;
  if (moved) lastY = y;
}

window.addEventListener('scroll', update, { passive: true });
update();

// Klavyeyle menüye gelindiğinde bar görünür olsun
header.addEventListener('focusin', () => {
  header.classList.remove('is-hidden');
});