// Własny kursor: czerwona kropka + pierścień, który podąża z lekkim opóźnieniem.
// Nad linkami pierścień rośnie, nad elementami z data-cursor="Tekst" pokazuje etykietę (np. "View").
// Działa tylko z myszą (pointer: fine); na dotyku i przy prefers-reduced-motion opóźnienie jest wyłączone.
export function initCursor() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  const label = document.createElement('span');
  ring.appendChild(label);
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  dot.style.opacity = ring.style.opacity = '0'; // pokaż dopiero po pierwszym ruchu myszy
  document.body.append(dot, ring);
  document.documentElement.classList.add('has-cursor');

  let x = -100, y = -100, rx = -100, ry = -100;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (x === -100) dot.style.opacity = ring.style.opacity = '';
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      const el = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button, label, [role="button"]');
      const text = el?.dataset.cursor ?? '';
      label.textContent = text;
      ring.classList.toggle('is-label', !!text);
      ring.classList.toggle('is-link', !!el && !text);
      dot.classList.toggle('is-hidden', !!text);
    },
    { passive: true },
  );
  document.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  document.addEventListener('pointerup', () => ring.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', () => {
    dot.style.opacity = ring.style.opacity = '0';
  });
  document.documentElement.addEventListener('pointerenter', () => {
    dot.style.opacity = ring.style.opacity = '';
  });

  const tick = () => {
    const k = reduced ? 1 : 0.18;
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(tick);
  };
  tick();
}
