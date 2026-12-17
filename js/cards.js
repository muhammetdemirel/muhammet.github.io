// Taş kartları: kaç kart eklenirse eklensin otomatik çalışır
const sections = ['#quartz', '#traverten', '#mermer'];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

const cardGroups = sections.map((selector) => {
  const cards = [...document.querySelectorAll(`${selector} article`)];
  const lastState = [];

  cards.forEach((card, i) => {
    const badge = document.createElement('span');
    badge.className = 'card-count';
    badge.textContent = `${i + 1} / ${cards.length}`;
    card.append(badge);
  });

  return { cards, lastState };
});

// Değer değişmediyse sayfaya hiç dokunma
function updateCards() {
  const height = window.innerHeight;

  cardGroups.forEach(({ cards, lastState }) => {
    const tops = cards.map((card) => card.getBoundingClientRect().top);

    cards.forEach((card, i) => {
      const nextTop = tops[i + 1] ?? Infinity;

      // Sonraki kart tam üstüne oturduysa bu kartı hiç çizdirme
      const hidden = nextTop <= 102;
      const inView = tops[i] < height * 0.6;

      const covered = hidden || reduceMotion
        ? 0
        : Math.min(Math.max((height - nextTop) / (height - 100), 0), 1);

      const state = `${hidden}|${inView}|${covered.toFixed(2)}`;
      if (lastState[i] === state) return;
      lastState[i] = state;

      card.style.visibility = hidden ? 'hidden' : '';
      card.classList.toggle('in-view', inView);
      card.style.transform = covered ? `scale(${1 - covered * 0.08})` : '';
      card.style.setProperty('--dim', (covered * 0.6).toFixed(2));
    });
  });
}

let waiting = false;

window.addEventListener('scroll', () => {
  if (waiting) return;
  waiting = true;

  requestAnimationFrame(() => {
    updateCards();
    waiting = false;
  });
}, { passive: true });

window.addEventListener('resize', updateCards);

updateCards();