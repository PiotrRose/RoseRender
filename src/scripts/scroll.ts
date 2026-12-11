// Efekty przewijania. Wszystko sterowane zmiennymi CSS, które ten skrypt aktualizuje raz na klatkę.
// - nagłówek: przezroczysty na górze strony głównej -> kompaktowy z tłem po przewinięciu;
//   chowa się przy przewijaniu w dół, wraca przy przewijaniu w górę
// - hero ([data-hero]): --p od 0 do 1 w trakcie przewijania sekcji (film w masce sygnetu rośnie, napis się rozjeżdża)
// - paralaksa ([data-parallax]): --py przesunięcie obrazu w ramce
// - pasek narzędzi (.marquee): --skew zależny od prędkości przewijania
// Przy prefers-reduced-motion efekty ruchu są wyłączone (zostaje tylko zmiana nagłówka).

export function initScroll() {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector<HTMLElement>('.site-header');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  const heroFrame = hero?.querySelector<HTMLElement>('.hero-frame') ?? null;
  const marquee = document.querySelector<HTMLElement>('.marquee');
  const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'));

  if (reduced) {
    // Bez automatycznie odtwarzanego ruchu: zatrzymaj filmy w tle (zostaje kadr startowy).
    document.querySelectorAll<HTMLVideoElement>('video[autoplay]').forEach((v) => {
      v.removeAttribute('autoplay');
      v.pause();
    });
  }

  // Hero: kadr filmowy (prostokąt) powiększa się do pełnego ekranu, a w tym samym ruchu z jego środka
  // wychodzi obracająca się maska w kształcie sygnetu (ramiona wysuwają się poza kadr), aż film wypełni ekran.
  // Maska to <clipPath id="hero-clip"> w Home.astro (suma: prostokąt + sygnet; <g> w clipPath nie działa).
  const clipG = hero?.querySelector<SVGPathElement>('[data-clip-g]') ?? null;
  const clipRect = hero?.querySelector<SVGRectElement>('[data-clip-rect]') ?? null;
  const N = 2214; // rozmiar viewBox sygnetu
  const heroSygnet = (p: number) => {
    if (!heroFrame || !clipG || !clipRect) return;
    const vw = innerWidth;
    const vh = innerHeight;
    const mobile = vw <= 860;
    const clamp = (v: number) => Math.min(1, Math.max(0, v));
    const smooth = (v: number) => v * v * (3 - 2 * v);
    // Kadr startowy: [lewo, góra, prawo, dół] w ułamkach ekranu
    const [l, t, r, b] = mobile ? [0.06, 0.16, 0.94, 0.42] : [0.52, 0.24, 0.92, 0.7];
    const g = Math.pow(clamp(p / 0.85), 1.6); // kadr: rośnie powoli, potem przyspiesza
    const L = l * (1 - g) * vw;
    const T = t * (1 - g) * vh;
    const R = (r + (1 - r) * g) * vw;
    const B = (b + (1 - b) * g) * vh;
    clipRect.setAttribute('x', L.toFixed(1));
    clipRect.setAttribute('y', T.toFixed(1));
    clipRect.setAttribute('width', (R - L).toFixed(1));
    clipRect.setAttribute('height', (B - T).toFixed(1));
    // Sygnet: zaczyna schowany w kadrze, rośnie szybciej niż kadr i obraca się zgodnie z wirem
    const fw = (r - l) * vw;
    const fh = (b - t) * vh;
    const s0 = Math.min(fw, fh) * 0.8;
    const s1 = Math.max(vw, vh) * 5.5;
    const ex = clamp((p - 0.03) / 0.8);
    const e = 1 - (1 - ex) * (1 - ex); // sygnet: szybki start, wysuwa się z kadru od razu
    const size = s0 * Math.pow(s1 / s0, e);
    const cx = (L + R) / 2;
    const cy = (T + B) / 2;
    const rot = -120 * (1 - e);
    clipG.setAttribute(
      'transform',
      `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(${rot.toFixed(2)}) scale(${(size / N).toFixed(5)}) translate(${-N / 2} ${-N / 2})`,
    );
    heroFrame.classList.toggle('is-open', p >= 0.85);
  };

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

    if (reduced) {
      heroSygnet(0);
      return;
    }

    // Hero
    if (hero) {
      const r = hero.getBoundingClientRect();
      const range = Math.max(1, r.height - vh);
      const p = Math.min(1, Math.max(0, -r.top / range));
      hero.style.setProperty('--p', p.toFixed(4));
      heroSygnet(p);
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
