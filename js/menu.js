// Sayfa içi bağlantılar (menü, footer, "Başa dön") ve mobil menü
const mobilMenu = document.getElementById('mm');
const sakin = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stoneSections = ['quartz', 'traverten', 'mermer'];

document.addEventListener('click', (olay) => {
  const baglanti = olay.target.closest('a[href^="#"]');
  if (!baglanti) return;

  olay.preventDefault();

  const hedef = document.getElementById(
    baglanti.getAttribute('href').slice(1)
  );

  const behavior = sakin ? 'auto' : 'smooth';

  let top = 0;

  if (hedef) {
    // Bölümün üst boşluğunu atlayıp başlığı doğrudan ekranın üstüne getir
    const rect = hedef.getBoundingClientRect();
    const padding = parseFloat(getComputedStyle(hedef).paddingTop) || 0;

    // Üst bar görünecekse (taşlar bölümü veya yukarı gidiş) ona yer bırak
    const headerVisible =
      stoneSections.includes(hedef.id) || rect.top < 0;

    top = window.scrollY + rect.top + padding - (headerVisible ? 110 : 50);
  }

  window.scrollTo({ top, behavior });

  if (mobilMenu) mobilMenu.open = false;
});