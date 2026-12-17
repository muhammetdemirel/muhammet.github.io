// İstatistik rakamları ekrana gelince sayarak yükselir
const gozlemci = new IntersectionObserver((girdiler) => {
  girdiler.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    gozlemci.unobserve(target);

    const son = Number(target.dataset.n);
    const baslangic = performance.now();

    (function adim(simdi) {
      const oran = Math.min(Math.max((simdi - baslangic) / 1500, 0), 1);
      target.textContent = Math.round(son * (1 - (1 - oran) ** 3)).toLocaleString('tr-TR');
      if (oran < 1) requestAnimationFrame(adim);
    })(baslangic);
  });
});

document.querySelectorAll('[data-n]').forEach((rakam) => gozlemci.observe(rakam));
