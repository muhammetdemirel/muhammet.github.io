// Ana vitrin slider'ı: oklar, alt seçiciler, kaydırma ve otomatik geçiş
const slider = document.getElementById('sl');
const slaytlar = [...slider.querySelectorAll('.slide')];
const secenekler = [...slider.querySelectorAll('.pick')];
let aktif = 0;
let dokunmaX = 0;

function goster(sira) {
  const yeni = (sira + slaytlar.length) % slaytlar.length;
  if (yeni === aktif) return;
  slaytlar.forEach((slayt, i) => {
    slayt.classList.toggle('was', i === aktif);
    slayt.classList.toggle('on', i === yeni);
  });
  secenekler.forEach((secenek, i) => secenek.classList.toggle('on', i === yeni));
  aktif = yeni;
}

secenekler.forEach((secenek, i) => {
  secenek.addEventListener('click', () => goster(i));
  // İlerleme çubuğu dolunca sıradaki slayta geç
  secenek.querySelector('i').addEventListener('animationend', () => goster(aktif + 1));
});

slider.querySelectorAll('[data-d]').forEach((ok) => {
  ok.addEventListener('click', () => goster(aktif + Number(ok.dataset.d)));
});

slider.addEventListener('touchstart', (e) => { dokunmaX = e.touches[0].clientX; }, { passive: true });
slider.addEventListener('touchend', (e) => {
  const fark = e.changedTouches[0].clientX - dokunmaX;
  if (Math.abs(fark) > 50) goster(aktif + (fark < 0 ? 1 : -1));
});
