// Efekty przewijania. Wszystko sterowane zmiennymi CSS, które ten skrypt aktualizuje raz na klatkę.
// - nagłówek: przezroczysty na górze strony głównej -> kompaktowy z tłem po przewinięciu;
//   chowa się przy przewijaniu w dół, wraca przy przewijaniu w górę
// - hero ([data-hero]): --p od 0 do 1 w trakcie przewijania sekcji (obraz rośnie, napis się rozjeżdża)
// - paralaksa ([data-parallax]): --py przesunięcie obrazu w ramce
// - pasek narzędzi (.marquee): --skew zależny od prędkości przewijania
// Przy prefers-reduced-motion efekty ruchu są wyłączone (zostaje tylko zmiana nagłówka).

export function initScroll() {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector<HTMLElement>('.site-header');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const marquee = document.querySelector<HTMLElement>('.marquee');
  const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

  if (reduced) {
    // Bez automatycznie odtwarzanego ruchu: zatrzymaj filmy w tle (zostaje kadr startowy).
    document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => {
      v.removeAttribute('autoplay');
      v.pause();
    });
  }

  let lastY = scrollY;
  let velocity = 0;
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = scrollY;
    const dy = y - lastY;
    lastY = y;
    const vh = innerHeight;

    // Nagłówek
    if (header) {
      root.toggleAttribute('data-scrolled', y > 24);
      const menuOpen = root.classList.contains('menu-open');
      if (!menuOpen && Math.abs(dy) > 4) root.toggleAttribute('data-header-hidden', dy > 0 && y > vh * 0.6);
      if (y < vh * 0.6) root.removeAttribute('data-header-hidden');
    }

    if (reduced) return;

    // Hero
    if (hero) {
      const r = hero.getBoundingClientRect();
      const range = Math.max(1, r.height - vh);
      const p = Math.min(1, Math.max(0, -r.top / range));
      hero.style.setProperty('--p', p.toFixed(4));
    }

    // Paralaksa obrazów
    for (const el of parallax) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const center = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      el.style.setProperty('--py', `${(center * -6).toFixed(2)}%`);
    }

    // Pasek narzędzi
    if (marquee) {
      velocity += (dy - velocity) * 0.2;
      const skew = Math.max(-8, Math.min(8, velocity * -0.25));
      marquee.style.setProperty('--skew', `${skew.toFixed(2)}deg`);
      if (Math.abs(velocity) > 0.1) requestTick(); // wygaszanie do zera
    }
  };

  const requestTick = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  addEventListener('scroll', requestTick, { passive: true });
  addEventListener('resize', requestTick);
  update();
}
