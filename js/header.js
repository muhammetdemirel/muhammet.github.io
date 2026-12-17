// Üst bar: "Taşınızı seçin" bölümü geçilene kadar hep görünür.
// Bölümden sonra aşağı kaydırırken gizlenir, yukarı kaydırırken görünür.
const header = document.querySelector('header');
const stones = document.getElementById('urunler');
let lastY = window.scrollY;
let wasPassed = false;

function update() {
  const y = Math.max(window.scrollY, 0);
  const passed = stones.getBoundingClientRect().bottom <= 120;
  const moved = Math.abs(y - lastY) >= 6; // küçük titremeleri yok say
  const menuOpen = header.querySelector('details').open;

  if (!passed || menuOpen) {
    header.classList.remove('is-hidden');
  } else if (!wasPassed) {
    header.classList.add('is-hidden'); // bölüm yeni geçildi
  } else if (moved) {
    header.classList.toggle('is-hidden', y > lastY);
  }

  wasPassed = passed;
  if (moved) lastY = y;
}

window.addEventListener('scroll', update, { passive: true });
update();

// Klavyeyle menüye gelindiğinde bar görünür olsun
header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
